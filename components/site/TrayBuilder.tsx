"use client";

import { useMemo, useState } from "react";
import { BUSINESS } from "@/lib/site";

type Tray = { name: string; price: number };
type Group = { name: string; items: Tray[] };

export function TrayBuilder({ groups }: { groups: Group[] }) {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);
  const all = useMemo(() => groups.flatMap((g) => g.items.map((i) => ({ ...i, key: `${g.name}/${i.name}` }))), [groups]);
  const picked = all.filter((i) => qty[i.key]);
  const total = picked.reduce((n, i) => n + i.price * qty[i.key], 0);
  const count = picked.reduce((n, i) => n + qty[i.key], 0);
  const bump = (key: string, by: number) => {
    setCopied(false);
    setQty((q) => ({ ...q, [key]: Math.max(0, Math.min(20, (q[key] ?? 0) + by)) }));
  };
  const text = [...picked.map((i) => `${qty[i.key]} x ${i.name}`), `About $${total} before tax`].join("\n");
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); }
  };

  return (
    <div className="trays">
      <div className="trays-list">
        {groups.map((g) => (
          <section key={g.name}>
            <h3>{g.name}</h3>
            <ul>
              {g.items.map((i) => {
                const key = `${g.name}/${i.name}`;
                const n = qty[key] ?? 0;
                return (
                  <li key={key} data-on={n > 0 || undefined}>
                    <span className="tray-name">{i.name}</span>
                    <span className="tray-price"><span className="sr">$</span>{i.price}</span>
                    <span className="step">
                      <button type="button" onClick={() => bump(key, -1)} disabled={!n} aria-label={`One less ${i.name}`}>−</button>
                      <output aria-label={`${i.name}, quantity`}>{n}</output>
                      <button type="button" onClick={() => bump(key, 1)} aria-label={`One more ${i.name}`}>+</button>
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        {count > 0 && (
          <a className="tally" href="#slip"><span>{count} {count === 1 ? "tray" : "trays"}, about ${total}</span><span>See your order</span></a>
        )}
      </div>
      <aside id="slip" className="slip" aria-live="polite">
        <h3>Your order</h3>
        {picked.length === 0 ? (
          <p>Add trays and they’ll land here, ready to read out when you call.</p>
        ) : (
          <>
            <ul>{picked.map((i) => <li key={i.key}><span>{qty[i.key]} × {i.name}</span><span>${i.price * qty[i.key]}</span></li>)}</ul>
            <p className="slip-total"><span>About</span><strong>${total}</strong></p>
          </>
        )}
        <p className="slip-note">Before tax. We confirm prices and availability on the phone.</p>
        <div className="slip-act">
          <a className="btn-r btn-red" href={BUSINESS.phoneHref}>Call {BUSINESS.phone}</a>
          {count > 0 && <button type="button" className="btn-r btn-line" onClick={copy}>{copied ? "Copied" : "Copy the list"}</button>}
        </div>
      </aside>
    </div>
  );
}
