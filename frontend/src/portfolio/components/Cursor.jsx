import { useEffect, useRef } from "react";

const TARGETS = "a, button, .planet-card, .dsn-row, .star-hit, .record-row";

// targeting reticle: four brackets that snap onto whatever you point at
export const Cursor = () => {
  const dot = useRef(null);
  const ret = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    document.body.classList.add("cursor-on");
    let x = -100, y = -100, raf = 0;
    const box = { x: -100, y: -100, w: 22, h: 22 };
    let target = null;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      target = e.target.closest ? e.target.closest(TARGETS) : null;
    };
    const frame = () => {
      dot.current.style.transform = `translate(${x}px, ${y}px)`;
      let goal = { x: x - 11, y: y - 11, w: 22, h: 22 };
      if (target && document.contains(target)) {
        const r = target.getBoundingClientRect();
        const pad = 6;
        goal = { x: r.left - pad, y: r.top - pad, w: r.width + pad * 2, h: r.height + pad * 2 };
      }
      for (const k of ["x", "y", "w", "h"]) box[k] += (goal[k] - box[k]) * 0.34;
      const el = ret.current;
      el.style.transform = `translate(${box.x}px, ${box.y}px)`;
      el.style.width = `${box.w}px`;
      el.style.height = `${box.h}px`;
      el.classList.toggle("locked", !!target);
      raf = requestAnimationFrame(frame);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(frame);
    return () => {
      document.body.classList.remove("cursor-on");
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dot} />
      <div className="reticle" ref={ret}><i /><i /><i /><i /></div>
    </>
  );
};
