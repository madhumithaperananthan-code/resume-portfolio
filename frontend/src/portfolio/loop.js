export const state = {
  progress: 0,
  launchT: -1,
  clutter: 1,
  mouseX: 0,
  mouseY: 0,
  scrollY: 0,
  heroOut: 0,
  time: 0,
};

const subs = new Set();
let raf = 0;

export const subscribe = (fn) => {
  subs.add(fn);
  return () => subs.delete(fn);
};

export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const range = (v, a, b) => clamp01((v - a) / (b - a));
export const lerp = (a, b, t) => a + (b - a) * t;

function tick(now) {
  state.time = now;
  const root = document.documentElement;
  state.scrollY = window.scrollY;
  const max = root.scrollHeight - window.innerHeight;
  state.progress = max > 0 ? clamp01(state.scrollY / max) : 0;
  root.style.setProperty("--p", state.progress.toFixed(4));

  const hero = document.getElementById("hero-pin");
  if (hero) {
    const r = hero.getBoundingClientRect();
    state.heroOut = clamp01(-r.top / (r.height - window.innerHeight || 1));
    root.style.setProperty("--hero-out", state.heroOut.toFixed(4));
  }
  const skills = document.getElementById("skills");
  if (skills) {
    const top = skills.getBoundingClientRect().top + state.scrollY;
    const h = window.innerHeight;
    state.clutter = 1 - range(state.scrollY, top - h * 1.4, top - h * 0.35);
  }
  subs.forEach((fn) => fn(state, now));
  raf = requestAnimationFrame(tick);
}

export const startLoop = () => {
  if (!raf) raf = requestAnimationFrame(tick);
  const onMove = (e) => {
    state.mouseX = e.clientX / window.innerWidth - 0.5;
    state.mouseY = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  return () => {
    cancelAnimationFrame(raf);
    raf = 0;
    window.removeEventListener("pointermove", onMove);
  };
};
