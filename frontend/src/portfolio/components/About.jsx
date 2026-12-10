import { PROFILE, RECORD } from "@/portfolio/data";
import { Reveal, SectionTitle } from "@/portfolio/components/Reveal";

const Icon = {
  mail: (
    <svg className="stroked" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>
  ),
  linkedin: (
    <svg viewBox="0 0 448 512"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" /></svg>
  ),
};

const Porthole = () => (
  <div className="porthole-wrap">
    <svg className="porthole-arc" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" /></svg>
    <div className="porthole">
      <div className="porthole-glass" data-testid="about-photo">
        {PROFILE.photo ? (
          <img src={PROFILE.photo} alt={PROFILE.full} className="me_pic" />
        ) : (
          <div className="me_placeholder"><span>{PROFILE.initials}</span></div>
        )}
      </div>
      <span className="porthole-sweep" aria-hidden="true" />
    </div>
  </div>
);

export const About = () => (
  <section className="section" id="about" data-testid="about-section">
    <div className="about-grid">
      <Reveal><Porthole /></Reveal>
      <div className="about-body">
        <SectionTitle id="about">About Me</SectionTitle>
        <Reveal delay={2} className="record">
          {RECORD.map(([k, v]) => (
            <div className="record-row" key={k} data-testid={`record-${k.toLowerCase()}`}>
              <span className="record-key">{k}</span><span className="record-sep">:</span>
              <span className="record-val">{v}</span>
            </div>
          ))}
        </Reveal>
        <Reveal delay={3} className="social-card">
          <a href={`mailto:${PROFILE.email}`} aria-label="Email" data-testid="social-email">{Icon.mail}</a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-testid="social-github">{Icon.github}</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-testid="social-linkedin">{Icon.linkedin}</a>
        </Reveal>
      </div>
    </div>
  </section>
);
