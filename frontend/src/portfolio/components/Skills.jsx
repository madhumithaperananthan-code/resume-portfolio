import { useEffect, useRef, useState } from "react";
import { SKILLS, SKILL_CATS } from "@/portfolio/data";
import { subscribe } from "@/portfolio/loop";
import { SectionTitle } from "@/portfolio/components/Reveal";

const FONT = { 1: 0.95, 2: 1.12, 3: 1.4 };

// even spacing on a sphere, no clumping
const fib = (n) =>
  Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = Math.PI * (3 - Math.sqrt(5)) * i;
    return [Math.cos(th) * r, y, Math.sin(th) * r];
  });

export const Skills = () => {
  const [filter, setFilter] = useState("all");
  const [flat, setFlat] = useState(false);
  const stage = useRef(null);
  const tags = useRef([]);
  const spin = useRef({ ax: 0.3, ay: 0, vx: 0.0012, vy: 0.003, drag: null });

  useEffect(() => {
    const check = () => setFlat(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (flat) return undefined;
    const pts = fib(SKILLS.length);
    return subscribe(() => {
      const el = stage.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const S = spin.current;
      if (!S.drag) {
        S.vx += (0.0012 - S.vx) * 0.02;
        S.vy += (0.003 - S.vy) * 0.02;
      }
      S.ax += S.vx; S.ay += S.vy;
      const R = Math.min(r.width * 0.3, r.height * 0.4);
      const cx = r.width / 2, cy = r.height / 2;
      const [sx, cxr, sy, cyr] = [Math.sin(S.ax), Math.cos(S.ax), Math.sin(S.ay), Math.cos(S.ay)];
      pts.forEach((p, i) => {
        const t = tags.current[i];
        if (!t) return;
        let [x, y, z] = p;
        const x1 = x * cyr + z * sy, z1 = -x * sy + z * cyr;
        const y1 = y * cxr - z1 * sx, z2 = y * sx + z1 * cxr;
        const f = 2.2 / (2.2 - z2);
        const scale = 0.55 + (f - 0.6) * 0.9;
        t.style.left = `${cx + x1 * R * f}px`;
        t.style.top = `${cy + y1 * R * f}px`;
        t.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        t.style.zIndex = String(Math.round(f * 200));
        t.style.opacity = String(Math.min(1, 0.38 + (z2 + 1) * 0.4).toFixed(3));
      });
    });
  }, [flat]);

  useEffect(() => {
    const el = stage.current;
    const S = spin.current;
    const down = (e) => { S.drag = { x: e.clientX, y: e.clientY }; };
    const move = (e) => {
      if (!S.drag) return;
      S.vy = (e.clientX - S.drag.x) * 0.0009;
      S.vx = (e.clientY - S.drag.y) * 0.0009;
      S.drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => { S.drag = null; };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <section className="section" id="skills" data-testid="skills-section">
      <SectionTitle id="skills">Skills</SectionTitle>
      <div className="skills-filters">
        <button className={`skills-filter${filter === "all" ? " active" : ""}`} onClick={() => setFilter("all")} data-testid="skills-filter-all">All</button>
        {SKILL_CATS.map((c) => (
          <button key={c.id} className={`skills-filter${filter === c.id ? " active" : ""}`} onClick={() => setFilter(c.id)} data-testid={`skills-filter-${c.id}`}>
            <span className="filter-dot" style={{ background: c.color }} />{c.label}
          </button>
        ))}
      </div>
      <div className={`cloud-stage${flat ? " flat" : ""}`} ref={stage} data-testid="skills-cloud">
        {SKILLS.map((s, i) => {
          const dim = filter !== "all" && filter !== s.c;
          const match = filter !== "all" && filter === s.c;
          return (
            <span
              key={s.t}
              ref={(e) => { tags.current[i] = e; }}
              className={`cloud-tag${dim ? " dim" : ""}${match ? " match" : ""}`}
              style={{ fontSize: `${FONT[s.w]}rem`, color: SKILL_CATS.find((c) => c.id === s.c).color }}
              data-testid={`skill-tag-${i}`}
            >
              {s.t}
            </span>
          );
        })}
      </div>
      <p className="cloud-hint">Drag to spin</p>
    </section>
  );
};
