import { useState } from "react";
import { PROFILE } from "@/portfolio/data";
import { Reveal, SectionTitle } from "@/portfolio/components/Reveal";

export const Contact = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      setCopied(false);
    }
  };
  return (
    <section className="section contact" id="contact" data-testid="contact-section">
      <div className="beacon" aria-hidden="true">
        <i /><i /><i />
        <span className="beacon-core" />
      </div>
      <Reveal className="contact-eyebrow"><span className="dsn-led" />Transmitter ready · Coimbatore, India</Reveal>
      <SectionTitle id="contact">Open a channel</SectionTitle>
      <Reveal delay={1} as="p" className="contact-lead">
        Internships, collaborations, hackathon teams or AI-for-good ideas. Send a signal and I'll reply.
      </Reveal>
      <Reveal delay={2} className="contact-actions">
        <a className="beacon-btn" href={`mailto:${PROFILE.email}`} data-testid="contact-email-button">
          <span>Transmit email</span><i>→</i>
        </a>
        <button className="contact-copy" onClick={copy} data-testid="contact-copy-email">
          {copied ? "Copied to clipboard" : PROFILE.email}
        </button>
      </Reveal>
    </section>
  );
};
