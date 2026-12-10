import { useEffect, useRef } from "react";
import { PROFILE } from "@/portfolio/data";
import { subscribe } from "@/portfolio/loop";

const Satellite = () => (
  <svg viewBox="0 0 100 60" fill="none">
    <rect x="2" y="22" width="30" height="16" rx="1.5" fill="#1e3f8f" stroke="#8fcaff" strokeWidth="1.2" />
    <line x1="12" y1="22" x2="12" y2="38" stroke="#8fcaff" strokeWidth="0.8" />
    <line x1="22" y1="22" x2="22" y2="38" stroke="#8fcaff" strokeWidth="0.8" />
    <rect x="68" y="22" width="30" height="16" rx="1.5" fill="#1e3f8f" stroke="#8fcaff" strokeWidth="1.2" />
    <line x1="78" y1="22" x2="78" y2="38" stroke="#8fcaff" strokeWidth="0.8" />
    <line x1="88" y1="22" x2="88" y2="38" stroke="#8fcaff" strokeWidth="0.8" />
    <line x1="32" y1="30" x2="40" y2="30" stroke="#cddffa" strokeWidth="1.6" />
    <line x1="60" y1="30" x2="68" y2="30" stroke="#cddffa" strokeWidth="1.6" />
    <rect x="40" y="20" width="20" height="20" rx="2.5" fill="#dbe6f7" stroke="#fff" strokeWidth="1.2" />
    <rect x="44" y="24" width="12" height="6" rx="1" fill="#3b86ff" />
    <ellipse cx="50" cy="14" rx="8" ry="4" fill="#eef4ff" stroke="#fff" strokeWidth="1" />
    <line x1="50" y1="18" x2="50" y2="21" stroke="#fff" strokeWidth="1.4" />
  </svg>
);

const Line = ({ text, offset }) => (
  <span className="hero-line">
    {[...text].map((c, i) => (
      <span key={i} className="ch" style={{ transitionDelay: `${(offset + i) * 0.045}s` }}>{c}</span>
    ))}
  </span>
);

export const Hero = ({ lit }) => {
  const wrap = useRef(null);
  const sat = useRef(null);

  // the satellite runs an ellipse around the name, passing behind on the far side
  useEffect(() => subscribe((s, now) => {
    const w = wrap.current, el = sat.current;
    if (!w || !el || s.heroOut >= 1) return;
    const a = now * 0.00042;
    const rx = w.offsetWidth * 0.56, ry = w.offsetHeight * 0.62;
    const cx = w.offsetWidth / 2, cy = w.offsetHeight / 2;
    const x = cx + Math.cos(a) * rx;
    const y = cy + Math.sin(a) * ry * 0.5 - Math.cos(a) * ry * 0.25;
    const depth = Math.sin(a);
    el.style.transform = `translate(${x}px, ${y}px) scale(${1 + depth * 0.2}) rotate(${Math.cos(a) * 8}deg)`;
    el.style.zIndex = depth > 0 ? 3 : 1;
    el.style.filter = `brightness(${0.75 + (depth + 1) * 0.15})`;
  }), []);

  return (
    <section className="hero-pin" id="hero-pin" data-testid="hero-section">
      <div className="hero-stage">
        <div className="hero-inner">
          <div className={`hero-tag${lit ? " lit" : ""}`} data-testid="hero-tag"><i />Personal portfolio</div>
          <div className="hero-name-wrap" ref={wrap}>
            <h1 className={`hero-name${lit ? " lit" : ""}`} data-testid="hero-name" aria-label={PROFILE.full}>
              <Line text={PROFILE.first} offset={0} />
              <Line text={PROFILE.last} offset={PROFILE.first.length} />
            </h1>
            <div className="name-sat" ref={sat} aria-hidden="true"><Satellite /></div>
          </div>
          <p className={`hero-lead${lit ? " lit" : ""}`} data-testid="hero-lead">Computer Science Engineering · AI for social good</p>
        </div>
        <div className="scroll-cue"><span>Scroll</span><i /></div>
      </div>
    </section>
  );
};
