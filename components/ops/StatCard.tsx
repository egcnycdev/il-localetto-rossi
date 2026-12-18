import type { ReactNode } from "react";

export function StatCard({
  label,
  value,
  meta,
  delta,
  icon,
  valueTone,
}: {
  label: string;
  value: ReactNode;
  meta?: ReactNode;
  delta?: { value: string; direction: "up" | "down" };
  icon?: ReactNode;
  valueTone?: "pos" | "neg";
}) {
  const toneClass = valueTone === "pos" ? " ops-pos" : valueTone === "neg" ? " ops-neg" : "";
  return (
    <div className="ops-stat">
      <div className="ops-stat__label">
        {icon}
        {label}
      </div>
      <div className={`ops-stat__value${toneClass}`}>{value}</div>
      {(meta || delta) && (
        <div className="ops-stat__meta">
          {delta && (
            <span className={`ops-stat__delta ops-stat__delta--${delta.direction}`}>
              {delta.direction === "up" ? "▲" : "▼"} {delta.value}
            </span>
          )}
          {delta && meta ? " · " : null}
          {meta}
        </div>
      )}
    </div>
  );
}

export function StatGrid({ children }: { children: ReactNode }) {
  return <div className="ops-stats">{children}</div>;
}
