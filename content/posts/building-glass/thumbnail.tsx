export function Thumbnail() {
  return (
    <svg
      className="index-thumb"
      viewBox="0 0 1400 760"
      role="img"
      aria-hidden
    >
      <defs>
        <linearGradient id="thumb-wash" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.38" />
          <stop offset="100%" stopColor="var(--brand)" stopOpacity="0.14" />
        </linearGradient>
      </defs>
      <rect width="1400" height="760" fill="var(--bg-2)" rx="12" />
      <rect width="1400" height="760" fill="url(#thumb-wash)" rx="12" />
      {Array.from({ length: 8 }, (_, i) => (
        <line
          key={`v-${i}`}
          x1={175 * (i + 1)}
          y1="40"
          x2={175 * (i + 1)}
          y2="720"
          stroke="var(--brand)"
          strokeOpacity="0.28"
          strokeDasharray="5 10"
        />
      ))}
      {Array.from({ length: 4 }, (_, i) => (
        <line
          key={`h-${i}`}
          x1="40"
          y1={152 * (i + 1)}
          x2="1360"
          y2={152 * (i + 1)}
          stroke="var(--brand)"
          strokeOpacity="0.28"
          strokeDasharray="5 10"
        />
      ))}
      <rect
        x="370"
        y="250"
        width="660"
        height="260"
        rx="130"
        fill="color-mix(in srgb, var(--bg-max) 55%, transparent)"
        stroke="color-mix(in srgb, var(--brand) 55%, white)"
        strokeWidth="2"
      />
    </svg>
  );
}
