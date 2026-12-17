export function Sprig({ className = "", flip = false }) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 260"
      fill="none"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M80 258C78 190 82 110 96 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {[
        [84, 214, -1],
        [82, 178, 1],
        [84, 142, -1],
        [88, 106, 1],
        [92, 70, -1],
        [95, 38, 1],
      ].map(([x, y, d], i) => (
        <path
          key={i}
          d={`M${x} ${y}c${d * 34} -6 ${d * 56} -34 ${d * 54} -62c${-d * 30} 4 ${-d * 54} 28 ${-d * 54} 62z`}
          fill="currentColor"
          opacity={0.9 - i * 0.08}
        />
      ))}
    </svg>
  );
}

export function Jali({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 240 24" fill="none" aria-hidden="true">
      <path d="M0 12h92M148 12h92" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <path d="M120 2l10 10-10 10-10-10z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="120" cy="12" r="2.2" fill="currentColor" />
      <circle cx="100" cy="12" r="2" fill="currentColor" opacity="0.7" />
      <circle cx="140" cy="12" r="2" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

export function Mandala({ className = "" }) {
  const petals = Array.from({ length: 16 });
  return (
    <svg className={className} viewBox="-100 -100 200 200" fill="none" aria-hidden="true">
      {[92, 70, 48].map((r, ring) => (
        <g key={r} opacity={0.9 - ring * 0.15}>
          {petals.map((_, i) => (
            <path
              key={i}
              d={`M0 ${-r}c6 10 6 18 0 26c-6 -8 -6 -16 0 -26z`}
              transform={`rotate(${(360 / 16) * i + ring * 11})`}
              stroke="currentColor"
              strokeWidth="1"
            />
          ))}
          <circle r={r - 18} stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 4" />
        </g>
      ))}
      <circle r="12" stroke="currentColor" strokeWidth="1.2" />
      <circle r="4" fill="currentColor" />
    </svg>
  );
}
