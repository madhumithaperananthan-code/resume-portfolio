import Lenis from "lenis";

let lenis = null;

export const initSmooth = () => {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  return lenis;
};

export const getLenis = () => lenis;

export const scrollToId = (id) => {
  const el = id === "top" ? 0 : document.getElementById(id);
  if (lenis) lenis.scrollTo(el, { duration: 1.6 });
  else if (el) el.scrollIntoView({ behavior: "smooth" });
  else window.scrollTo({ top: 0, behavior: "smooth" });
};
