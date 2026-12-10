import * as THREE from "three";

// seeded random so worlds look the same on every visit
export const rng = (seed) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

// value noise on a grid that wraps horizontally
export const makeNoise = (seed, gw = 64, gh = 32) => {
  const r = rng(seed);
  const g = new Float32Array(gw * gh).map(() => r());
  const at = (x, y) => g[((y % gh) + gh) % gh * gw + (((x % gw) + gw) % gw)];
  const sm = (t) => t * t * (3 - 2 * t);
  const n = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = sm(x - xi), yf = sm(y - yi);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  };
  return (u, v, oct = 5) => {
    let amp = 0.5, f = 1, sum = 0, norm = 0;
    for (let i = 0; i < oct; i++) {
      sum += n(u * gw * f, v * gh * f) * amp;
      norm += amp;
      amp *= 0.5;
      f *= 2;
    }
    return sum / norm;
  };
};

const canvasTex = (w, h, paint) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  paint(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
};

export const glowTexture = () =>
  canvasTex(64, 64, (ctx) => {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.18, "rgba(255,255,255,.85)");
    g.addColorStop(0.45, "rgba(255,255,255,.18)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  });

export const earthTextures = (mobile) => {
  const W = mobile ? 512 : 1024, H = W / 2;
  const land = makeNoise(7, 10, 5);
  const cloud = makeNoise(19, 20, 10);
  const surface = canvasTex(W, H, (ctx) => {
    const img = ctx.createImageData(W, H);
    for (let y = 0; y < H; y++) {
      const v = y / H;
      const lat = Math.abs(v - 0.5) * 2;
      for (let x = 0; x < W; x++) {
        const u = x / W;
        let h = land(u, v * 0.9);
        h -= (1 - lat) * 0.04;
        const ocean = [10 + 16 * h, 34 + 40 * h, 92 + 60 * h];
        let col = ocean;
        const k = Math.min(1, Math.max(0, (h - 0.53) / 0.04));
        if (k > 0) {
          const g = [34 + 50 * h, 74 + 40 * h, 40 + 20 * h];
          col = ocean.map((o, i) => o + (g[i] - o) * k);
        }
        if (lat > 0.9) col = col.map((c) => c + (225 - c) * (lat - 0.9) * 6);
        const i = (y * W + x) * 4;
        img.data[i] = col[0];
        img.data[i + 1] = col[1];
        img.data[i + 2] = col[2];
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  });
  const clouds = canvasTex(W, H, (ctx) => {
    const img = ctx.createImageData(W, H);
    for (let y = 0; y < H; y++) {
      const v = y / H;
      const lat = Math.abs(v - 0.5) * 2;
      for (let x = 0; x < W; x++) {
        const c = cloud(x / W, v, 6);
        const a = Math.max(0, (c - 0.56) * 2.4) * (1 - lat * 0.6);
        const i = (y * W + x) * 4;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = 255;
        img.data[i + 3] = Math.min(255, a * 255);
      }
    }
    ctx.putImageData(img, 0, 0);
  });
  return { surface, clouds };
};

// procedural world surface keyed to a palette
export const worldTexture = (cfg) =>
  canvasTex(512, 256, (ctx, W, H) => {
    const r = rng(cfg.seed);
    const noise = makeNoise(cfg.seed, 8, 4);
    const img = ctx.createImageData(W, H);
    const [a, b, c] = cfg.colors.map((hex) => new THREE.Color(hex));
    for (let y = 0; y < H; y++) {
      const v = y / H;
      const band = cfg.bands ? Math.sin(v * Math.PI * cfg.bands + noise(0.3, v, 2) * 4) * 0.5 + 0.5 : 0;
      for (let x = 0; x < W; x++) {
        const n = noise(x / W, v, 5);
        const t = cfg.bands ? band * 0.7 + n * 0.3 : n;
        const col = a.clone().lerp(b, Math.min(1, t * 1.4));
        if (n > cfg.spot) col.lerp(c, Math.min(1, (n - cfg.spot) * 6));
        const shade = 0.75 + 0.25 * Math.sin(v * Math.PI);
        const i = (y * W + x) * 4;
        img.data[i] = col.r * 255 * shade;
        img.data[i + 1] = col.g * 255 * shade;
        img.data[i + 2] = col.b * 255 * shade;
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    if (cfg.craters) {
      for (let k = 0; k < cfg.craters; k++) {
        const x = r() * W, y = H * (0.2 + r() * 0.6), rad = 3 + r() * 10;
        for (const dx of [0, -W, W]) {
          ctx.fillStyle = "rgba(0,0,0,.28)";
          ctx.beginPath();
          ctx.arc(x + dx, y, rad, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,.18)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(x + dx - 1, y - 1, rad, Math.PI * 0.9, Math.PI * 1.7);
          ctx.stroke();
        }
      }
    }
    if (cfg.storm) {
      ctx.fillStyle = cfg.storm;
      ctx.beginPath();
      ctx.ellipse(W * 0.62, H * 0.6, 22, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  });

export const ringTexture = (color) =>
  canvasTex(256, 8, (ctx, W, H) => {
    const r = rng(99);
    for (let x = 0; x < W; x++) {
      const edge = Math.sin((x / W) * Math.PI);
      const gap = r() > 0.92 ? 0.15 : 1;
      ctx.fillStyle = color;
      ctx.globalAlpha = Math.max(0, edge * (0.4 + r() * 0.6) * gap);
      ctx.fillRect(x, 0, 1, H);
    }
  });

export const hullTexture = () =>
  canvasTex(256, 512, (ctx, W, H) => {
    const g = ctx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, "#7d8798");
    g.addColorStop(0.35, "#f2f5fa");
    g.addColorStop(0.65, "#c9d1de");
    g.addColorStop(1, "#5d6676");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#16181d";
    ctx.fillRect(0, H * 0.2, W, 10);
    ctx.fillRect(0, H * 0.78, W, 4);
    ctx.strokeStyle = "rgba(40,48,60,.18)";
    for (let y = 40; y < H; y += 46) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  });
