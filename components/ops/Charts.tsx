// Dependency-free inline SVG / CSS charts.

export interface BarDatum {
  label: string;
  value: number;
  /** Optional display string for the value (e.g. "$1.2k"). */
  display?: string;
  /** Render muted (e.g. projected / today-in-progress). */
  muted?: boolean;
}

export function BarChart({
  data,
  valuePrefix = "",
  caption,
}: {
  data: BarDatum[];
  valuePrefix?: string;
  caption: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <figure role="group" aria-label={caption} style={{ margin: 0 }}>
      <div className="ops-bars">
        {data.map((d) => {
          const pct = Math.round((d.value / max) * 100);
          return (
            <div key={d.label} className="ops-bars__col">
              <span className="ops-bars__value">{d.display ?? `${valuePrefix}${d.value}`}</span>
              <div
                className={d.muted ? "ops-bars__bar ops-bars__bar--muted" : "ops-bars__bar"}
                style={{ height: `${Math.max(pct, 2)}%` }}
                title={`${d.label}: ${d.display ?? d.value}`}
              />
              <span className="ops-bars__label">{d.label}</span>
            </div>
          );
        })}
      </div>
      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  );
}

export function Sparkline({
  points,
  width = 240,
  height = 48,
  caption,
}: {
  points: number[];
  width?: number;
  height?: number;
  caption: string;
}) {
  if (points.length < 2) return null;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const stepX = width / (points.length - 1);
  const coords = points.map((p, i) => {
    const x = i * stepX;
    const y = height - ((p - min) / range) * (height - 6) - 3;
    return [x, y] as const;
  });
  const path = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${path} L${width},${height} L0,${height} Z`;
  const [lastX, lastY] = coords[coords.length - 1];
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={caption} style={{ display: "block", maxWidth: "100%" }}>
      <path d={area} fill="var(--color-terracotta)" opacity="0.1" />
      <path d={path} fill="none" stroke="var(--color-terracotta)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lastX} cy={lastY} r="2.6" fill="var(--color-terracotta)" />
    </svg>
  );
}
