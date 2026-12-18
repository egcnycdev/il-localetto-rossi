import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Reservations at Il Localetto Rossi are by phone. Call 505-355-5953 and we’ll find you a table.",
};

export default function ReservationsPage() {
  return (
    <>
      <PageHero
        title="Reservations"
        lead="Reservations are by phone. Give us a call and we’ll find you a table."
        image={{ src: "/images/savory-cakes-toast.jpg", alt: "A table set at Il Localetto Rossi" }}
        priority
      />

      <section className="section">
        <div className="container-rossi grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="t-heading">By phone, the old-fashioned way</h2>
            <p className="t-body mt-6 max-w-[46ch]" style={{ color: "var(--color-soft)" }}>
              We take reservations by phone so we can seat you right. Call ahead for larger groups and we’ll have a table ready. Walk-ins are always welcome, too.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={BUSINESS.phoneHref} look="primary">Call {BUSINESS.phone}</ButtonLink>
              <ButtonLink href="/visit" look="ghost">Visit &amp; hours</ButtonLink>
            </div>
          </div>

          <div className="rounded border p-6" style={{ borderColor: "var(--color-rule)", background: "var(--color-parchment)" }}>
            <p className="t-label" style={{ color: "var(--color-brass)" }}>Hours</p>
            <dl className="mt-4 t-body">
              {BUSINESS.hours.map((h) => (
                <div key={h.days} className="flex items-baseline justify-between gap-4 border-b py-2" style={{ borderColor: "var(--color-rule)" }}>
                  <dt>{h.days}</dt>
                  <dd style={{ color: "var(--color-soft)" }}>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
