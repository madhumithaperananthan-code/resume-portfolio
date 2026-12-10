import { PROJECTS } from "@/portfolio/data";
import { Reveal, SectionTitle } from "@/portfolio/components/Reveal";

export const Projects = () => (
  <section className="section" id="projects" data-testid="projects-section">
    <SectionTitle id="projects">Projects</SectionTitle>
    <div className="system">
      {PROJECTS.map((p, i) => (
        <Reveal
          key={p.id}
          delay={i % 3}
          className="planet-card"
          tabIndex={0}
          data-testid={`project-${p.id}`}
          style={{ "--size": `${p.size}px`, "--glow": p.glow, "--fallback": p.fallback }}
        >
          <div className="planet-slot" data-world={p.id} />
          <p className="planet-name">{p.name}</p>
          <div className="planet-info">
            <span className="planet-drop" /><span className="planet-rule" />
            <div className="planet-readout">
              <p className="planet-desc" data-testid={`project-${p.id}-desc`}>{p.desc}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);
