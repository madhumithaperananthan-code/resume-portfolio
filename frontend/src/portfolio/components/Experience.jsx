import { useCallback, useEffect, useRef, useState } from "react";
import { FORMATIONS, MAX_ROLES } from "@/portfolio/formations";
import { subscribe } from "@/portfolio/loop";
import { Reveal, SectionTitle } from "@/portfolio/components/Reveal";

const MAX_STARS = 8;
const MAX_LINES = 9;
const EMPTY = { org: "", role: "", when: "" };

const Credential = ({ href, testid }) => (
  <a className="credential-link" href={href} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} data-testid={testid}>
    View credential <i>↗</i>
  </a>
);

// the stars' box inside the stage; wide on desktop so labels can sit outside the figure
const starBox = (w, h) => {
  const desk = w >= 700;
  const bw = w * (desk ? 0.5 : 0.74), bh = h * (desk ? 0.8 : 0.78);
  return { x: (w - bw) / 2, y: (h - bh) / 2, w: bw, h: bh, desk };
};

export const Experience = () => {
  const [idx, setIdx] = useState(0);
  const [active, setActive] = useState(-1);
  const stage = useRef(null);
  const roleEls = useRef([]);
  const minorEls = useRef([]);
  const lineEls = useRef([]);
  const pos = useRef({ roles: Array.from({ length: MAX_ROLES }, () => [0, 0]), minors: Array.from({ length: MAX_STARS }, () => [0, 0]), init: false });
  const idxRef = useRef(0);
  idxRef.current = idx;

  const n = FORMATIONS.length;
  const entries = FORMATIONS[idx].entries;
  const go = useCallback((d) => { setIdx((i) => (i + d + n) % n); setActive(-1); }, [n]);

  useEffect(() => subscribe(() => {
    const el = stage.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    const f = FORMATIONS[idxRef.current];
    const b = starBox(r.width, r.height);
    const at = (s) => [b.x + s[0] * b.w, b.y + s[1] * b.h];
    const P = pos.current;
    const k = P.init ? 0.12 : 1;
    P.init = true;
    const roleOf = new Map(f.roles.map((si, ri) => [si, ri]));

    f.roles.forEach((si, ri) => {
      const t = at(f.stars[si]);
      P.roles[ri][0] += (t[0] - P.roles[ri][0]) * k;
      P.roles[ri][1] += (t[1] - P.roles[ri][1]) * k;
      const node = roleEls.current[ri];
      if (node) {
        node.style.transform = `translate(${P.roles[ri][0]}px, ${P.roles[ri][1]}px)`;
        const sx = f.stars[si][0];
        node.dataset.side = b.desk ? (sx < 0.5 ? "left" : "right") : (sx > 0.55 ? "left" : "right");
        node.style.opacity = 1;
        node.style.pointerEvents = "";
      }
    });
    for (let ri = f.roles.length; ri < MAX_ROLES; ri++) {
      const node = roleEls.current[ri];
      P.roles[ri][0] += (b.x + b.w / 2 - P.roles[ri][0]) * k;
      P.roles[ri][1] += (b.y + b.h / 2 - P.roles[ri][1]) * k;
      if (node) {
        node.style.transform = `translate(${P.roles[ri][0]}px, ${P.roles[ri][1]}px)`;
        node.style.opacity = 0;
        node.style.pointerEvents = "none";
      }
    }
    for (let i = 0; i < MAX_STARS; i++) {
      const c = minorEls.current[i];
      const exists = i < f.stars.length && !roleOf.has(i);
      const t = i < f.stars.length ? at(f.stars[i]) : [b.x + b.w / 2, b.y + b.h / 2];
      P.minors[i][0] += (t[0] - P.minors[i][0]) * k;
      P.minors[i][1] += (t[1] - P.minors[i][1]) * k;
      if (c) {
        c.setAttribute("cx", P.minors[i][0]);
        c.setAttribute("cy", P.minors[i][1]);
        c.style.opacity = exists ? 1 : 0;
      }
    }
    const pt = (si) => (roleOf.has(si) ? P.roles[roleOf.get(si)] : P.minors[si]);
    for (let j = 0; j < MAX_LINES; j++) {
      const l = lineEls.current[j];
      if (!l) continue;
      const seg = f.lines[j];
      if (!seg) { l.style.opacity = 0; continue; }
      const a = pt(seg[0]), c = pt(seg[1]);
      l.setAttribute("x1", a[0]); l.setAttribute("y1", a[1]);
      l.setAttribute("x2", c[0]); l.setAttribute("y2", c[1]);
      l.style.opacity = 1;
      l.classList.toggle("tie", seg[2] === "tie");
    }
  }), []);

  // horizontal swipe / drag changes formation; vertical drags still scroll
  useEffect(() => {
    const el = stage.current;
    let sx = null, sy = 0;
    const down = (e) => { sx = e.clientX; sy = e.clientY; };
    const up = (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    };
    const key = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    el.addEventListener("keydown", key);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      el.removeEventListener("keydown", key);
    };
  }, [go]);

  return (
    <section className="section" id="experience" data-testid="experience-section">
      <SectionTitle id="experience">Experience</SectionTitle>
      <Reveal delay={2}>
        <div className="const-stage" ref={stage} tabIndex={0} role="group" aria-label="Constellation of roles. Use left and right arrow keys to change formation." data-testid="constellation-stage">
          <svg className="const-chart" aria-hidden="true">
            <circle cx="50%" cy="50%" r="34%" /><circle cx="50%" cy="50%" r="46%" />
            <line x1="50%" y1="0" x2="50%" y2="100%" /><line x1="0" y1="50%" x2="100%" y2="50%" />
          </svg>
          <svg className="const-svg" aria-hidden="true">
            {Array.from({ length: MAX_LINES }, (_, j) => (
              <line key={j} className="const-line" ref={(e) => { lineEls.current[j] = e; }} />
            ))}
            {Array.from({ length: MAX_STARS }, (_, i) => (
              <circle key={i} r="2.6" className="const-minor-star" ref={(e) => { minorEls.current[i] = e; }} />
            ))}
          </svg>
          {Array.from({ length: MAX_ROLES }, (_, i) => entries[i] || EMPTY).map((r, i) => (
            <div
              key={i}
              className={`star${active === i ? " on" : ""}${r.polaris ? " polaris" : ""}`}
              ref={(e) => { roleEls.current[i] = e; }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(-1)}
              data-testid={`exp-star-${i}`}
            >
              <button className="star-hit" aria-label={r.org} onClick={() => setActive(active === i ? -1 : i)} />
              <span className="star-dot" />
              <span className="star-num">{i + 1}</span>
              <span className="star-label">
                <span className="star-org">{r.org}</span>
                <span className="star-role">{r.role}</span>
                <span className="star-when">{r.when}</span>
                {r.link && <Credential href={r.link} testid="polaris-credential-link" />}
              </span>
            </div>
          ))}
        </div>
        <ol className="const-legend" data-testid="const-legend">
          {entries.map((r, i) => (
            <li key={r.org} className={`${active === i ? "on" : ""}${r.polaris ? " polaris" : ""}`} onClick={() => setActive(active === i ? -1 : i)}>
              <span className="legend-num">{i + 1}</span>
              <span><span className="star-org">{r.org}</span><span className="star-role">{r.role}</span><span className="star-when">{r.when}</span>{r.link && <Credential href={r.link} testid="legend-credential-link" />}</span>
            </li>
          ))}
        </ol>
        <div className="const-head">
          <button className="const-arrow" onClick={() => go(-1)} aria-label="Previous constellation" data-testid="const-prev">←</button>
          <div className="const-title">
            <p className="const-name" data-testid="const-name">{FORMATIONS[idx].name}</p>
            <p className="const-sub">{FORMATIONS[idx].sub} · {idx + 1} of {n}</p>
          </div>
          <button className="const-arrow" onClick={() => go(1)} aria-label="Next constellation" data-testid="const-next">→</button>
        </div>
        <div className="const-dots">
          {FORMATIONS.map((f, i) => (
            <button key={f.name} aria-label={f.name} aria-current={i === idx} onClick={() => setIdx(i)} data-testid={`const-dot-${i}`} />
          ))}
        </div>
      </Reveal>
    </section>
  );
};
