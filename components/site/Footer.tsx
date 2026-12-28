import Link from "next/link";
import { BUSINESS } from "@/lib/site";
import { HoursTable } from "./OpenStatus";

const LINKS = [
  ["Menu", "/menus"], ["Reservations", "/reservations"], ["Catering", "/catering"], ["Gift cards", "/gift-cards"], ["Our story", "/our-story"],
  ["Visit & hours", "/visit"], ["Gallery", "/gallery"], ["Privacy", "/privacy"], ["Terms", "/terms"],
];

export function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr-grid wrap">
        <address>
          <p className="ftr-big">{BUSINESS.address.street}<br />{BUSINESS.address.city}, {BUSINESS.address.state} {BUSINESS.address.zip}</p>
          <p><a className="ftr-big" href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></p>
          <p>Reservations by phone.</p>
        </address>
        <HoursTable />
        <nav aria-label="Footer">
          <ul>
            {LINKS.map(([label, href]) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="ftr-name" aria-hidden>Il Localetto Rossi</p>
      <div className="ftr-cloth cloth" aria-hidden />
    </footer>
  );
}
