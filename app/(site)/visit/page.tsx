import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit & Hours",
  description:
    "Find Il Localetto Rossi at 106 Buena Vista Dr SE, across from UNM in Albuquerque. Hours, directions and phone: 505-355-5953.",
};

const MAPS_QUERY = encodeURIComponent("Il Localetto Rossi, 106 Buena Vista Dr SE, Albuquerque, NM 87106");

export default function VisitPage() {
  return (
    <>
      <PageHero
        title="Visit"
        lead="106 Buena Vista Dr SE, Albuquerque, NM 87106. Across from UNM. Call 505-355-5953."
        image={{ src: "/images/ravioli-mushroom-cream.jpg", alt: "A plated dish at Il Localetto Rossi" }}
        priority
      />

      <section className="section">
        <div className="container-rossi grid gap-12 md:grid-cols-2">
          <div>
            {/* Contact */}
            <p className="t-label" style={{ color: "var(--color-brass)" }}>Find us</p>
            <address className="t-body not-italic mt-4" style={{ color: "var(--color-soft)" }}>
              {BUSINESS.address.full}
              <div className="mt-3">
                <a href={BUSINESS.phoneHref} style={{ color: "var(--color-espresso)", fontWeight: 500 }}>{BUSINESS.phone}</a>
              </div>
              <div className="mt-3">Reservations by phone only</div>
            </address>

            <h2 className="t-subheading mt-12">Getting here</h2>
            <p className="t-body mt-4 max-w-[46ch]" style={{ color: "var(--color-soft)" }}>
              Find us at 106 Buena Vista Dr SE, across from UNM in Albuquerque.
            </p>

            <h2 className="t-subheading mt-12">Accessibility</h2>
            <p className="t-body mt-4 max-w-[46ch]" style={{ color: "var(--color-soft)" }}>
              For questions about access or accommodations, please call 505-355-5953 before your visit.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href={BUSINESS.phoneHref} look="primary">Call for a table</ButtonLink>
              <ButtonLink href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`} look="ghost" external>Get directions</ButtonLink>
            </div>
          </div>

          <div>
            {/* Hours */}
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

            {/* Map */}
            <div className="mt-6 overflow-hidden rounded border" style={{ borderColor: "var(--color-rule)" }}>
              <iframe
                title="Map to Il Localetto Rossi"
                src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
                width="100%"
                height="320"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
