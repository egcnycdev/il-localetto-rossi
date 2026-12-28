import Link from "next/link";
import type { ReactNode } from "react";
import { BUSINESS } from "@/lib/site";

export const MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Il Localetto Rossi, 106 Buena Vista Dr SE, Albuquerque, NM 87106",
)}&query_place_id=ChIJQzL8XAALIocRC3_03dUzLxw`;

export function Go({ href, look = "red", children }: { href: string; look?: "red" | "white" | "line"; children: ReactNode }) {
  const c = `btn-r btn-${look}`;
  if (href.startsWith("http")) return <a className={c} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
  if (href.startsWith("tel:")) return <a className={c} href={href}>{children}</a>;
  return <Link className={c} href={href}>{children}</Link>;
}
export const Order = ({ look }: { look?: "red" | "white" | "line" }) => <Go href={BUSINESS.ordering.url} look={look}>Order pickup</Go>;
export const Call = ({ look, children }: { look?: "red" | "white" | "line"; children?: ReactNode }) => (
  <Go href={BUSINESS.phoneHref} look={look}>{children ?? `Call ${BUSINESS.phone}`}</Go>
);

export function Price({ value, from }: { value: number; from?: boolean }) {
  return (
    <span className="price">
      {from && <small>from </small>}
      <span className="sr">$</span>
      {value % 1 === 0 ? value : value.toFixed(2)}
    </span>
  );
}
