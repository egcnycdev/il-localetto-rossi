"use client";

import { useEffect, useState } from "react";
import { HOURS, HOURS_ROW, nowInAlbuquerque, status } from "@/lib/hours";

function useMinute<T>(read: () => T, first: T) {
  const [v, set] = useState<T>(first);
  useEffect(() => {
    set(read());
    const t = setInterval(() => set(read()), 60_000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return v;
}

export function OpenStatus({ className = "" }: { className?: string }) {
  const s = useMinute(() => status(), { open: false, text: "Open every day" });
  return (
    <span className={`status ${className}`} data-open={s.open || undefined}>
      <span className="status-dot" aria-hidden />
      {s.text}
    </span>
  );
}

export function HoursTable({ className = "" }: { className?: string }) {
  const row = useMinute(() => HOURS_ROW[nowInAlbuquerque().day] ?? -1, -1);
  return (
    <dl className={`hours ${className}`}>
      {HOURS.map((h, i) => (
        <div key={h.days} data-today={i === row || undefined}>
          <dt>{h.days}{i === row && <span className="hours-today"> Today</span>}</dt>
          <dd>{h.time}</dd>
        </div>
      ))}
    </dl>
  );
}
