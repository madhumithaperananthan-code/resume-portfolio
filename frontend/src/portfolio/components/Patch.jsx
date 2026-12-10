// embroidered mission patch: twill fill, satin border, running-stitch rings
const PATCHES = {
  winner: { bg: "#7a5414", rim: "#e8b94a", thread: "#ffe29a", label: "WIN" },
  finalist: { bg: "#1f3470", rim: "#8fb0ff", thread: "#dce6ff", label: "FINAL" },
  hack: { bg: "#6e1d22", rim: "#ff7a6b", thread: "#ffd2c9", label: "24H" },
  code: { bg: "#0f4a44", rim: "#5fe0c8", thread: "#c9fff4", label: "CODE" },
};

const Icon = ({ type, c }) => {
  if (type === "winner")
    return <path d="M22 17h12v5a6 6 0 0 1-12 0v-5Zm6 11v4m-4 2h8M22 19h-3a3 3 0 0 0 3 4m12-4h3a3 3 0 0 1-3 4" stroke={c} strokeWidth="1.8" fill="none" strokeLinecap="round" />;
  if (type === "finalist")
    return <path d="M23 34V17m0 1h10l-2.5 3.5L33 25H23" stroke={c} strokeWidth="1.8" fill="none" strokeLinejoin="round" strokeLinecap="round" />;
  if (type === "hack")
    return <g stroke={c} strokeWidth="1.8" fill="none" strokeLinecap="round"><circle cx="28" cy="25" r="7.5" /><path d="M28 20.5V25l3 2" /></g>;
  return <path d="M24 20l-5 5 5 5m8-10 5 5-5 5m-2.5-12-3 14" stroke={c} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />;
};

export const Patch = ({ type, id }) => {
  const p = PATCHES[type] || PATCHES.code;
  const tw = `twill-${id}`;
  return (
    <svg className="patch" viewBox="0 0 56 56" aria-hidden="true" data-testid={`patch-${id}`}>
      <defs>
        <pattern id={tw} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="3" height="3" fill={p.bg} />
          <line x1="0" y1="0" x2="0" y2="3" stroke="rgba(255,255,255,.09)" strokeWidth="1.2" />
        </pattern>
        <path id={`arc-${id}`} d="M12 30a16 16 0 0 0 32 0" />
      </defs>
      <circle cx="28" cy="28" r="26" fill={p.rim} />
      <circle cx="28" cy="28" r="26" fill="none" stroke="rgba(0,0,0,.35)" strokeWidth="1" />
      <circle cx="28" cy="28" r="22.5" fill={`url(#${tw})`} />
      <circle cx="28" cy="28" r="24.2" fill="none" stroke={p.thread} strokeWidth="0.9" strokeDasharray="1.6 1.4" opacity="0.9" />
      <circle cx="28" cy="28" r="19.5" fill="none" stroke={p.thread} strokeWidth="0.7" strokeDasharray="1.2 1.6" opacity="0.6" />
      <Icon type={type} c={p.thread} />
      <text fontFamily="JetBrains Mono, monospace" fontSize="5.2" fontWeight="700" fill={p.thread} letterSpacing="1">
        <textPath href={`#arc-${id}`} startOffset="50%" textAnchor="middle">{p.label}</textPath>
      </text>
    </svg>
  );
};
