import type { Metadata } from "next";
import { HoursTable, OpenStatus } from "@/components/site/OpenStatus";
import { Plate } from "@/components/site/Plate";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reservations",
  description: "Reservations at Il Localetto Rossi are by phone. Call 505-355-5953 and we’ll find you a table.",
};

export default function ReservationsPage() {
  return (
    <section className="rsvp">
      <h1 className="rsvp-h">We book the <span className="nb">old-fashioned</span> way.</h1>
      <a className="rsvp-tel" href={BUSINESS.phoneHref} aria-label={`Call ${BUSINESS.phone}`}>{BUSINESS.phone}</a>
      <div className="rsvp-row">
        <div className="rsvp-copy">
          <OpenStatus />
          <p>Call and we’ll find you a table. For bigger groups, call ahead and it’ll be ready when you get here. Walk-ins are always welcome.</p>
        </div>
        <HoursTable />
      </div>
      <Plate name="marsala" className="rsvp-plate" sizes="(max-width: 899px) 80vw, 44vw" decorative priority />
    </section>
  );
}
