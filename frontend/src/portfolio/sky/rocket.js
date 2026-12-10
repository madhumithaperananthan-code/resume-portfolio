import * as THREE from "three";
import { hullTexture } from "./textures";

// a single-stage rocket: lathed hull + ogive nose, four fins, engine bell, flame
export const buildRocket = (glowTex) => {
  const rocket = new THREE.Group();

  const pts = [];
  pts.push(new THREE.Vector2(0, -42));
  pts.push(new THREE.Vector2(5.4, -42));
  pts.push(new THREE.Vector2(6.4, -37));
  for (let i = 0; i <= 14; i++) pts.push(new THREE.Vector2(6.4, -37 + i * 5.4));
  const base = 38.6, nose = 22;
  for (let i = 1; i <= 16; i++) {
    const t = i / 16;
    pts.push(new THREE.Vector2(6.4 * Math.sqrt(1 - t * t), base + t * nose));
  }
  const hull = new THREE.Mesh(
    new THREE.LatheGeometry(pts, 48),
    new THREE.MeshStandardMaterial({ map: hullTexture(), metalness: 0.45, roughness: 0.38 })
  );
  rocket.add(hull);

  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(6, -9);
  finShape.lineTo(6.5, -17);
  finShape.lineTo(0, -12);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 1.2, bevelEnabled: false });
  const finMat = new THREE.MeshStandardMaterial({ color: "#c7cfdb", metalness: 0.5, roughness: 0.35 });
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(finGeo, finMat);
    const holder = new THREE.Group();
    fin.position.set(5.6, -24, -0.5);
    holder.add(fin);
    holder.rotation.y = (i * Math.PI) / 2 + Math.PI / 4;
    rocket.add(holder);
  }

  const bellPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    bellPts.push(new THREE.Vector2(2.6 + t * t * 3.4, -42 - t * 7));
  }
  const bell = new THREE.Mesh(
    new THREE.LatheGeometry(bellPts, 32),
    new THREE.MeshStandardMaterial({ color: "#2a2e36", metalness: 0.8, roughness: 0.3, side: THREE.DoubleSide })
  );
  rocket.add(bell);

  const flames = [
    { color: "#ffffff", r: 3, h: 26, base: 0.95 },
    { color: "#ffb259", r: 6, h: 48, base: 0.7 },
    { color: "#ff6a2a", r: 9, h: 90, base: 0.28 },
  ].map((f) => {
    const geo = new THREE.ConeGeometry(f.r, f.h, 24, 1, true);
    geo.rotateX(Math.PI);
    geo.translate(0, -f.h / 2, 0);
    const mat = new THREE.MeshBasicMaterial({
      color: f.color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = -49;
    rocket.add(mesh);
    return { mesh, mat, base: f.base };
  });

  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTex, color: "#ffb36b", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  halo.position.y = -58;
  halo.scale.set(70, 70, 1);
  rocket.add(halo);

  rocket.scale.setScalar(1.05);
  return { rocket, flames, halo };
};

export const buildPuffs = (scene, glowTex, count = 70) => {
  const puffs = [];
  for (let i = 0; i < count; i++) {
    const mat = new THREE.SpriteMaterial({ map: glowTex, color: "#d9cbb8", transparent: true, opacity: 0, depthWrite: false });
    const sprite = new THREE.Sprite(mat);
    scene.add(sprite);
    puffs.push({ sprite, mat, life: 0, vx: 0, vy: 0, size: 0 });
  }
  let idx = 0;
  const emit = (x, y, z) => {
    const q = puffs[idx++ % puffs.length];
    q.life = 1;
    q.size = 30 + Math.random() * 30;
    q.vx = (Math.random() - 0.5) * 2.4;
    q.vy = -0.6 - Math.random() * 0.8;
    q.sprite.position.set(x + (Math.random() - 0.5) * 10, y, z);
  };
  const step = () => {
    for (const q of puffs) {
      if (q.life <= 0) { q.mat.opacity = 0; continue; }
      q.life -= 0.016;
      q.sprite.position.x += q.vx;
      q.sprite.position.y += q.vy;
      const g = q.size * (1 + (1 - q.life) * 1.8);
      q.sprite.scale.set(g, g, 1);
      q.mat.opacity = Math.max(0, q.life * q.life * 0.35);
    }
  };
  return { emit, step, puffs };
};
