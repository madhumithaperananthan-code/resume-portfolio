import { MARQUEE, PROFILE } from "@/portfolio/data";

export const Footer = () => {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <footer className="site-footer" data-testid="site-footer">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <span className="marquee-set" key={k}>
              {items.map((t, i) => (
                <span key={i} className="marquee-item">{t}<i>✦</i></span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <p className="footer-meta" data-testid="footer-copyright">&copy; 2026 {PROFILE.full}</p>
    </footer>
  );
};
