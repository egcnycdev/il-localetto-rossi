import Link from "next/link";
import { BUSINESS, FOOTER_EXPLORE, FOOTER_MORE } from "@/lib/site";
import { HoursTable } from "./OpenStatus";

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
            {[...FOOTER_EXPLORE, ...FOOTER_MORE].map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="ftr-name" aria-hidden>Il Localetto Rossi</p>
      <div className="ftr-cloth cloth" aria-hidden />
    </footer>
  );
}
