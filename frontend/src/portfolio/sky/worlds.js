import * as THREE from "three";
import { worldTexture, ringTexture } from "./textures";

const WORLDS = {
  civica: { seed: 11, colors: ["#2a3560", "#c9a24e", "#f3e2b0"], bands: 7, spot: 0.62, ring: "#f1dca0", tilt: 0.42 },
  aacdee: { seed: 23, colors: ["#06140e", "#145c3c", "#3dff9a"], spot: 0.6, craters: 18, moon: "#7dffc0" },
  chrono: { seed: 37, colors: ["#1c1648", "#6b55e0", "#c8bdff"], bands: 5, spot: 0.66, storm: "rgba(255,255,255,.55)", ring: "#b9a8ff", tilt: -0.5 },
  ally: { seed: 41, colors: ["#0c2d5a", "#2c8fd0", "#bfefff"], spot: 0.58, moon: "#dfefff" },
  naivara: { seed: 53, colors: ["#3a0d06", "#c2421f", "#ffb38a"], spot: 0.64, craters: 22, ring: "#ffd2b8", tilt: 0.25 },
};

const makeRing = (color, tilt) => {
  const geo = new THREE.RingGeometry(1.4, 2.15, 96, 1);
  const pos = geo.attributes.position, uv = geo.attributes.uv, v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    uv.setXY(i, (v.length() - 1.4) / 0.75, 0.5);
  }
  const ring = new THREE.Mesh(
    geo,
    new THREE.MeshBasicMaterial({ map: ringTexture(color), transparent: true, side: THREE.DoubleSide, depthWrite: false, opacity: 0.85 })
  );
  ring.rotation.x = -Math.PI / 2 + 0.32;
  ring.rotation.y = tilt;
  return ring;
};

export const buildWorlds = () => {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -2000, 2000);
  scene.add(new THREE.AmbientLight("#8aa0c8", 0.35));
  const sun = new THREE.DirectionalLight("#ffffff", 2.4);
  sun.position.set(-1, 0.8, 1.2);
  scene.add(sun);

  const worlds = [];
  const bind = () => {
    worlds.forEach((w) => scene.remove(w.group));
    worlds.length = 0;
    document.querySelectorAll(".planet-slot[data-world]").forEach((el) => {
      const cfg = WORLDS[el.dataset.world];
      if (!cfg) return;
      const group = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(1, 64, 48),
        new THREE.MeshStandardMaterial({ map: worldTexture(cfg), roughness: 0.85, metalness: 0.05 })
      );
      body.rotation.z = 0.25;
      group.add(body);
      const atmo = new THREE.Mesh(
        new THREE.SphereGeometry(1.06, 48, 32),
        new THREE.MeshBasicMaterial({ color: cfg.colors[2], transparent: true, opacity: 0.08, side: THREE.BackSide, depthWrite: false })
      );
      group.add(atmo);
      let moon = null;
      if (cfg.ring) group.add(makeRing(cfg.ring, cfg.tilt));
      if (cfg.moon) {
        moon = new THREE.Mesh(
          new THREE.SphereGeometry(0.16, 24, 16),
          new THREE.MeshStandardMaterial({ color: cfg.moon, roughness: 0.9 })
        );
        group.add(moon);
      }
      scene.add(group);
      worlds.push({ el, card: el.closest(".planet-card"), group, body, moon, spin: 0.004, phase: cfg.seed });
    });
  };

  const sync = (t) => {
    const W = window.innerWidth, H = window.innerHeight;
    camera.left = -W / 2; camera.right = W / 2; camera.top = H / 2; camera.bottom = -H / 2;
    camera.updateProjectionMatrix();
    let any = false;
    for (const w of worlds) {
      const r = w.el.getBoundingClientRect();
      const vis = r.bottom > -200 && r.top < H + 200 && r.width > 0;
      const op = parseFloat(getComputedStyle(w.card).opacity || "1");
      w.group.visible = vis && op > 0.02;
      if (!w.group.visible) continue;
      any = true;
      w.group.position.set(r.left + r.width / 2 - W / 2, H / 2 - (r.top + r.height / 2), 0);
      w.group.scale.setScalar((r.width / 2) * (0.85 + 0.15 * op));
      const hot = w.card && w.card.matches(":hover");
      w.spin += ((hot ? 0.02 : 0.004) - w.spin) * 0.06;
      w.body.rotation.y += w.spin;
      if (w.moon) {
        const a = t * 0.0006 + w.phase;
        w.moon.position.set(Math.cos(a) * 1.75, Math.sin(a) * 0.35, Math.sin(a) * 1.75);
      }
    }
    return any;
  };

  return { scene, camera, bind, sync };
};
