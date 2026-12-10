import * as THREE from "three";
import { glowTexture, earthTextures, rng } from "./textures";
import { buildRocket, buildPuffs } from "./rocket";
import { buildWorlds } from "./worlds";

const FIELD_DEPTH = 3200;
const sat = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));

const NEAR_TOP = new THREE.Color("#04060e");
const NEAR_BOT = new THREE.Color("#5674b4");
const FAR_TOP = new THREE.Color("#03040a");
const FAR_BOT = new THREE.Color("#070a16");

const buildBackground = () => {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    uTop: { value: NEAR_TOP.clone() },
    uBot: { value: NEAR_BOT.clone() },
    uGround: { value: 1 },
    uAspect: { value: 1 },
  };
  scene.add(
    new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms,
        depthTest: false,
        depthWrite: false,
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
        fragmentShader: `
          uniform vec3 uTop; uniform vec3 uBot; uniform float uGround; uniform float uAspect;
          varying vec2 vUv;
          float ridge(float x){ return 0.05 + 0.028*sin(x*6.0+0.5) + 0.016*sin(x*13.0+2.0) + 0.009*sin(x*27.0+4.0); }
          void main(){
            // a band of airglow sitting on the horizon
            float d = length(vec2((vUv.x-0.5)*1.3, (vUv.y+0.05)*1.6));
            float glow = smoothstep(1.05, 0.15, d) * uGround;
            vec3 col = mix(uBot, uTop, pow(vUv.y, 0.8));
            col = mix(uTop, col, max(glow, 1.0 - uGround) );
            float g = step(vUv.y, ridge(vUv.x) * uGround);
            col = mix(col, vec3(0.012,0.016,0.03), g);
            gl_FragColor = vec4(col, 1.0);
          }`,
      })
    )
  );
  return { scene, camera, uniforms };
};

const buildStars = (mobile, glow) => {
  const r = rng(3);
  const make = (count, size, spreadZ) => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [new THREE.Color("#ffffff"), new THREE.Color("#a9c8ff"), new THREE.Color("#ffd9b0"), new THREE.Color("#7fa8ff")];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (r() - 0.5) * 3600;
      pos[i * 3 + 1] = (r() - 0.5) * 2200;
      pos[i * 3 + 2] = 200 - r() * spreadZ;
      const c = palette[r() < 0.7 ? 0 : Math.floor(r() * 4)];
      col.set([c.r, c.g, c.b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size, map: glow, vertexColors: true, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, sizeAttenuation: true,
    });
    return new THREE.Points(geo, mat);
  };
  const fine = make(mobile ? 3500 : 9000, 7, FIELD_DEPTH * 1.4);
  const bright = make(mobile ? 260 : 600, 22, FIELD_DEPTH * 1.4);
  return { fine, bright };
};

const buildDust = (glow) => {
  const r = rng(5);
  const n = 400;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) pos.set([(r() - 0.5) * 900, (r() - 0.5) * 600, -r() * 600], i * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ size: 2.4, map: glow, color: "#cfe0ff", transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  return new THREE.Points(geo, mat);
};

const buildNebulae = (glow) => {
  const group = new THREE.Group();
  const r = rng(8);
  const colors = ["#3b3bff", "#7a2cff", "#c2307a", "#1f6bff", "#4a1fb0", "#2a7dff"];
  const mats = [];
  colors.forEach((c, i) => {
    const mat = new THREE.SpriteMaterial({ map: glow, color: c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const s = new THREE.Sprite(mat);
    const size = 900 + r() * 900;
    s.scale.set(size, size * 0.8, 1);
    s.position.set((r() - 0.5) * 1400, (r() - 0.5) * 700, -600 - i * 420);
    s.userData.drift = 0.15 + r() * 0.2;
    group.add(s);
    mats.push(mat);
  });
  return { group, mats };
};

const buildSatellite = () => {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: "#dbe6f7", metalness: 0.6, roughness: 0.3, transparent: true });
  const panelMat = new THREE.MeshStandardMaterial({ color: "#1e3f8f", emissive: "#0a1c4a", metalness: 0.4, roughness: 0.4, transparent: true });
  g.add(new THREE.Mesh(new THREE.BoxGeometry(8, 8, 10), bodyMat));
  [-1, 1].forEach((s) => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(16, 0.6, 7), panelMat);
    p.position.x = s * 13;
    g.add(p);
  });
  return g;
};

const buildOuterPlanets = () => {
  const defs = [
    { appear: 0.3, x: 380, y: 60, dist: 900, r: 70, color: "#4a63d8", ring: "#8f7dff", spin: 0.002 },
    { appear: 0.38, x: -480, y: 140, dist: 1100, r: 48, color: "#5a3aa8", spin: 0.0015 },
    { appear: 0.46, x: -560, y: -160, dist: 900, r: 85, color: "#2a4fb8", spin: 0.001 },
    { appear: 0.55, x: 620, y: 220, dist: 1200, r: 40, color: "#7a4ac8", spin: 0.003 },
  ];
  return defs.map((d) => {
    const group = new THREE.Group();
    const surface = new THREE.Mesh(
      new THREE.SphereGeometry(d.r, 32, 24),
      new THREE.MeshStandardMaterial({ color: d.color, transparent: true, opacity: 0, roughness: 0.7, emissive: d.color, emissiveIntensity: 0.25 })
    );
    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(d.r * 1.01, 3),
      new THREE.MeshBasicMaterial({ color: "#9fb8ff", wireframe: true, transparent: true, opacity: 0 })
    );
    group.add(surface, wire);
    let ringMesh = null;
    if (d.ring) {
      ringMesh = new THREE.Mesh(
        new THREE.RingGeometry(d.r * 1.4, d.r * 2.1, 64),
        new THREE.MeshBasicMaterial({ color: d.ring, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
      );
      ringMesh.rotation.x = -Math.PI / 2 + 0.35;
      ringMesh.rotation.y = -0.4;
      group.add(ringMesh);
    }
    group.position.set(d.x, d.y, -d.dist);
    return { ...d, group, surface, wire, ringMesh };
  });
};

const buildMeteors = (scene) =>
  Array.from({ length: 3 }, () => {
    const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(70, 30, 0)]);
    const mat = new THREE.LineBasicMaterial({ color: "#cfe3ff", transparent: true, opacity: 0 });
    const line = new THREE.Line(geo, mat);
    scene.add(line);
    return { line, mat, life: 0, wait: 120 + Math.random() * 600, vx: 0, vy: 0 };
  });

export const createSky = (canvas) => {
  const mobile = window.innerWidth < 760;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.autoClear = false;

  const glow = glowTexture();
  const bg = buildBackground();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 1, 8000);

  scene.add(new THREE.AmbientLight("#5a6f9a", 0.45));
  const sunLight = new THREE.DirectionalLight("#ffffff", 2.2);
  sunLight.position.set(-600, 500, 400);
  scene.add(sunLight);

  const stars = buildStars(mobile, glow);
  scene.add(stars.fine, stars.bright);
  const dust = buildDust(glow);
  scene.add(dust);
  const neb = buildNebulae(glow);
  scene.add(neb.group);

  // Earth
  const tex = earthTextures(mobile);
  const home = new THREE.Group();
  const homeSurface = new THREE.Mesh(
    new THREE.SphereGeometry(1000, mobile ? 96 : 160, mobile ? 64 : 120),
    new THREE.MeshStandardMaterial({ map: tex.surface, roughness: 0.75, metalness: 0.05, transparent: true, opacity: 0 })
  );
  const homeClouds = new THREE.Mesh(
    new THREE.SphereGeometry(1012, mobile ? 96 : 160, mobile ? 64 : 120),
    new THREE.MeshStandardMaterial({ map: tex.clouds, transparent: true, opacity: 0, depthWrite: false })
  );
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(1060, 96, 64),
    new THREE.ShaderMaterial({
      transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
      uniforms: { uOp: { value: 0 } },
      vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",
      fragmentShader: "uniform float uOp; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(0.75 - dot(vN, vV), 3.0); gl_FragColor = vec4(0.35,0.6,1.0,1.0) * f * uOp; }",
    })
  );
  home.add(homeSurface, homeClouds, atmo);
  home.rotation.set(-1.05, 0, 0.25);
  scene.add(home);

  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(60, 32, 24),
    new THREE.MeshStandardMaterial({ color: "#c9c4bb", roughness: 1, transparent: true, opacity: 0 })
  );
  scene.add(moon);

  const satellites = [0, 1, 2].map(() => {
    const s = buildSatellite();
    scene.add(s);
    return s;
  });

  const planets = buildOuterPlanets();
  planets.forEach((p) => scene.add(p.group));

  const { rocket, flames, halo } = buildRocket(glow);
  scene.add(rocket);
  const puffs = buildPuffs(scene, glow);
  const meteors = buildMeteors(scene);

  const worlds = buildWorlds();

  let camX = 0, camY = 0, time = 0, puffTimer = 0;

  const update = (state, now) => {
    const p = state.progress;
    const L = state.launchT;
    const clutter = state.clutter;
    time += 0.016;

    const far = sat(p, 0.05, 0.45);
    bg.uniforms.uTop.value.copy(NEAR_TOP).lerp(FAR_TOP, far);
    bg.uniforms.uBot.value.copy(NEAR_BOT).lerp(FAR_BOT, far);
    bg.uniforms.uGround.value = L < 0 ? 1 : Math.max(0, 1 - L * 2.6);

    const flyZ = reduce ? 0 : -p * FIELD_DEPTH * 0.6;
    const starIn = 0.45 + 0.55 * sat(L < 0 ? 0 : L, 0.1, 0.7);
    stars.fine.material.opacity = starIn;
    stars.bright.material.opacity = starIn;
    dust.material.opacity = 0.5 * sat(p, 0.1, 0.4);
    dust.position.z = flyZ;

    const nebIn = sat(p, 0.22, 0.55);
    neb.mats.forEach((m, i) => { m.opacity = nebIn * (0.05 + i * 0.012) * clutter; });
    neb.group.children.forEach((s, i) => {
      s.position.x += Math.sin(time * 0.12 + i) * s.userData.drift * 0.5;
      s.position.y += Math.cos(time * 0.09 + i) * s.userData.drift * 0.3;
    });

    const homeIn = (L < 0 ? 0 : sat(L, 0.35, 0.9)) * (1 - sat(p, 0.06, 0.3));
    homeSurface.material.opacity = homeIn;
    homeClouds.material.opacity = homeIn * 0.85;
    atmo.material.uniforms.uOp.value = homeIn;
    home.visible = homeIn > 0.01;
    homeSurface.rotation.y += 0.00035;
    homeClouds.rotation.y += 0.0005;
    home.position.set(0, -1150 - p * 900, -700 + flyZ * 0.35);

    const ma = time * 0.06;
    moon.position.set(home.position.x + Math.cos(ma) * 1500, home.position.y + 700 + Math.sin(ma) * 220, home.position.z + Math.sin(ma) * 900);
    moon.material.opacity = homeIn;
    moon.visible = homeIn > 0.01;

    const satIn = (L < 0 ? 0 : sat(L, 0.5, 1)) * (1 - sat(p, 0.1, 0.24));
    satellites.forEach((s, i) => {
      const t = time * (0.05 + i * 0.02) + i * 2.2;
      s.position.set(Math.sin(t) * (360 + i * 170), Math.cos(t * 0.8) * (170 + i * 80) + 60, -620 - i * 300 + flyZ * 0.5);
      s.rotation.y = t * 0.6;
      s.rotation.x = Math.sin(t * 0.4) * 0.3;
      s.visible = satIn > 0.02;
      s.traverse((o) => { if (o.material) o.material.opacity = satIn; });
    });

    for (const pl of planets) {
      const inView = sat(p, pl.appear, pl.appear + 0.12) * clutter;
      pl.surface.material.opacity = inView * 0.55;
      pl.wire.material.opacity = inView * 0.12;
      if (pl.ringMesh) pl.ringMesh.material.opacity = inView * 0.4;
      pl.group.position.z = flyZ - pl.dist;
      pl.group.rotation.y += pl.spin;
      pl.group.visible = inView > 0.01;
    }

    const halfW = Math.tan(THREE.MathUtils.degToRad(31)) * 290 * camera.aspect;
    let thrust = 0, stretch = 1;
    if (reduce) {
      rocket.visible = false;
    } else if (L < 0) {
      rocket.position.set(halfW * (mobile ? 0.62 : 0.6), -80, -250);
      rocket.rotation.z = 0;
      rocket.visible = true;
      thrust = 0.16; stretch = 0.9;
    } else if (L < 1) {
      rocket.position.set(halfW * (mobile ? 0.62 : 0.6), -80 + Math.pow(L, 1.8) * 900, -250);
      rocket.rotation.z = -L * 0.22;
      rocket.visible = true;
      thrust = 1; stretch = 1 + L * 0.9;
    } else {
      rocket.visible = false;
    }
    const flick = 0.86 + Math.sin(time * 41) * 0.14;
    for (const f of flames) {
      f.mesh.scale.set(thrust * flick + 0.001, thrust * stretch * flick + 0.001, thrust * flick + 0.001);
      f.mat.opacity = thrust * f.base * flick;
    }
    halo.material.opacity = thrust * 0.8 * flick;
    if (rocket.visible && thrust > 0.3 && --puffTimer <= 0) {
      puffTimer = 2;
      puffs.emit(rocket.position.x, rocket.position.y - 90, rocket.position.z);
    }
    puffs.step();

    camX += (state.mouseX * 42 - camX) * 0.045;
    camY += (-state.mouseY * 28 - camY) * 0.045;
    const shake = L >= 0 && L < 1 ? sat(L, 0, 0.06) * (1 - sat(L, 0.1, 0.4)) * 4.5 : 0;
    camera.position.set(camX + (Math.random() - 0.5) * shake, camY + (Math.random() - 0.5) * shake, flyZ + 40);
    camera.lookAt(camX * 0.3, camY * 0.3, flyZ - 400);

    if (p > 0.25 && !reduce) {
      for (const m of meteors) {
        if (m.life > 0) {
          m.line.position.x += m.vx;
          m.line.position.y += m.vy;
          m.life -= 0.014;
          m.mat.opacity = Math.max(0, Math.sin(m.life * Math.PI)) * 0.85;
        } else if (--m.wait <= 0) {
          m.wait = 200 + Math.random() * 900;
          m.life = 1;
          m.vx = -9 - Math.random() * 5;
          m.vy = -4 - Math.random() * 3;
          m.line.position.set(camera.position.x + 200 + Math.random() * 600, camera.position.y + 100 + Math.random() * 300, flyZ - 600);
        }
      }
    }

    const worldsOn = worlds.sync(now);

    renderer.clear();
    renderer.render(bg.scene, bg.camera);
    renderer.clearDepth();
    renderer.render(scene, camera);
    if (worldsOn) {
      renderer.clearDepth();
      renderer.render(worlds.scene, worlds.camera);
    }
  };

  const resize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener("resize", resize);

  const dispose = () => {
    window.removeEventListener("resize", resize);
    renderer.dispose();
  };

  return { update, bindWorlds: worlds.bind, dispose };
};
