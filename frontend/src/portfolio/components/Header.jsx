import { NAV, PROFILE } from "@/portfolio/data";
import { scrollToId } from "@/portfolio/smooth";

export const Mark = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <circle cx="16" cy="16" r="9" stroke="#eef1f6" strokeWidth="1.6" />
    <ellipse cx="16" cy="16" rx="15" ry="5.5" stroke="#8fcaff" strokeWidth="1.3" transform="rotate(-24 16 16)" />
    <circle cx="27.6" cy="10.8" r="2" fill="#8fcaff" />
  </svg>
);

export const Header = () => {
  const go = (e, id) => {
    e.preventDefault();
    scrollToId(id);
  };
  return (
    <>
      <div className="scroll-rail"><i /></div>
      <header className="site-header">
        <nav className="nav-inner">
          <a className="logo" href="#top" onClick={(e) => go(e, "top")} data-testid="nav-logo">
            <Mark />
            <span>{PROFILE.first}</span>
          </a>
          <ul className="nav-links">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} data-testid={`nav-link-${n.id}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
};
