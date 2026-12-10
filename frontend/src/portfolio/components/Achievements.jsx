import { useMemo } from "react";
import { ACHIEVEMENTS, PROFILE } from "@/portfolio/data";
import { rng } from "@/portfolio/sky/textures";
import { Reveal, SectionTitle } from "@/portfolio/components/Reveal";
import { Patch } from "@/portfolio/components/Patch";

// a noisy trace drawn twice end to end so the scroll loops seamlessly
const trace = (seed) => {
  const r = rng(seed);
  const half = Array.from({ length: 50 }, () => {
    const burst = r() > 0.88 ? (r() - 0.5) * 16 : 0;
    return (11 + (r() - 0.5) * 5 + burst).toFixed(1);
  });
  const ys = [...half, ...half, half[0]];
  return ys.map((y, i) => `${i * 2},${y}`).join(" ");
};

const Row = ({ id, name, desc, fmt, sig, seed, href, cta, testid, patch }) => {
  const points = useMemo(() => trace(seed), [seed]);
  const Tag = href ? "a" : "div";
  const linkProps = href ? { href, target: "_blank", rel: "noopener noreferrer", download: true } : { tabIndex: 0 };
  return (
    <Tag className="dsn-row" style={{ "--sig": `${sig}%` }} data-testid={testid} {...linkProps}>
      <span className="dsn-id">{id}</span>
      {patch ? <Patch type={patch} id={seed} /> : <span className="patch patch-doc" aria-hidden="true">PDF</span>}
      <span className="dsn-body">
        <span className="dsn-name">{name}</span>
        <span className="dsn-desc"><span>{desc}</span></span>
      </span>
      <span className="dsn-wave" aria-hidden="true">
        <svg viewBox="0 0 200 22" preserveAspectRatio="none"><polyline points={points} /></svg>
      </span>
      <span className="dsn-meta">
        <span className="dsn-sig" aria-hidden="true"><i /></span>
        <span className="dsn-fmt">{fmt}</span>
      </span>
      {cta && <span className="dsn-cta">{cta} <i>→</i></span>}
    </Tag>
  );
};

const Panel = ({ tag, status, children, testid }) => (
  <div className="dsn" data-testid={testid}>
    <div className="dsn-head">
      <span className="dsn-tag">{tag}</span>
      <span className="dsn-head-rule" />
      <span className="dsn-status"><i className="dsn-led" />{status}</span>
    </div>
    <div className="dsn-list">{children}</div>
  </div>
);

export const Achievements = () => (
  <section className="section" id="achievements" data-testid="achievements-section">
    <SectionTitle id="achievements">Achievements</SectionTitle>
    <Reveal delay={2}>
      <Panel tag="Deep Space Network" status={`Signal lock · ${String(ACHIEVEMENTS.length).padStart(2, "0")} packets`} testid="achievements-panel">
        {ACHIEVEMENTS.map((a, i) => (
          <Row key={a.name} id={`TX‑${String(i + 1).padStart(3, "0")}`} {...a} seed={i * 13 + 5} testid={`achievement-row-${i}`} />
        ))}
      </Panel>
    </Reveal>
    <Reveal delay={1} className="dossier">
      <Panel tag="Mission Dossier" status="Ready for downlink" testid="resume-panel">
        <Row
          id="RX‑001"
          name={`Résumé · ${PROFILE.full}`}
          desc="Education, projects, internship and achievements on a single page."
          fmt="PDF · 1P"
          sig={100}
          seed={77}
          href={PROFILE.resume}
          cta="Downlink"
          testid="resume-download"
        />
      </Panel>
    </Reveal>
  </section>
);
