import Link from "next/link";
import type { ReactNode } from "react";
import { BUSINESS } from "@/lib/site";

export const MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Il Localetto Rossi, 106 Buena Vista Dr SE, Albuquerque, NM 87106",
)}&query_place_id=ChIJQzL8XAALIocRC3_03dUzLxw`;

/** Google's own "Embed a map" code for the restaurant's listing. No key. Terms and Privacy mention it. */
export const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3265.048220499948!2d-106.62385750000001!3d35.0805279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87220b005cfc3243%3A0x1c2f33d5ddf47f0b!2sIl%20Localetto%20Rossi!5e0!3m2!1sen!2s!4v1798493246557!5m2!1sen!2s";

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
