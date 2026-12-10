import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/portfolio/data";
import { Reveal, SectionTitle } from "@/portfolio/components/Reveal";

export const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(0);
  useEffect(() => {
    if (!sent) return undefined;
    const t = setTimeout(() => setSent(0), 3200);
    return () => clearTimeout(t);
  }, [sent]);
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
        <a className="beacon-btn" href={`mailto:${PROFILE.email}`} onClick={() => setSent(Date.now())} data-testid="contact-email-button">
          <span>Transmit email</span><i>→</i>
        </a>
        <button className="contact-copy" onClick={copy} data-testid="contact-copy-email">
          {copied ? "Copied to clipboard" : PROFILE.email}
        </button>
      </Reveal>
      <AnimatePresence>
        {sent > 0 && (
          <motion.div
            key={sent}
            className="tx-received"
            role="status"
            data-testid="transmission-received"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="tx-sat" aria-hidden="true">
              <svg viewBox="0 0 64 40" fill="none">
                <rect x="2" y="15" width="18" height="10" rx="1" fill="#1e3f8f" stroke="#8fcaff" />
                <rect x="44" y="15" width="18" height="10" rx="1" fill="#1e3f8f" stroke="#8fcaff" />
                <line x1="20" y1="20" x2="26" y2="20" stroke="#cddffa" strokeWidth="1.4" />
                <line x1="38" y1="20" x2="44" y2="20" stroke="#cddffa" strokeWidth="1.4" />
                <rect x="26" y="13" width="12" height="14" rx="2" fill="#dbe6f7" />
                <path d="M32 13V8" stroke="#fff" strokeWidth="1.4" />
              </svg>
              <i /><i /><i />
            </span>
            <span className="tx-text">
              <span className="tx-title">Transmission received</span>
              <span className="tx-sub">Your mail app is opening · signal locked</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
