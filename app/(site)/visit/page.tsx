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

            {/* Directions card */}
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 block overflow-hidden rounded border"
              style={{ borderColor: "var(--color-rule)" }}
            >
              <div className="relative flex h-[280px] items-center justify-center" style={{ background: "var(--color-espresso)" }}>
                {/* subtle street-grid motif */}
                <svg aria-hidden className="absolute inset-0 h-full w-full" style={{ opacity: 0.14 }} preserveAspectRatio="xMidYMid slice">
                  <defs>
                    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
                      <path d="M48 0H0V48" fill="none" stroke="var(--color-rule)" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  <path d="M0 190 L520 140" stroke="var(--color-rule)" strokeWidth="3" fill="none" opacity="0.6" />
                  <path d="M300 0 L340 280" stroke="var(--color-rule)" strokeWidth="3" fill="none" opacity="0.6" />
                </svg>
                <div className="relative text-center" style={{ color: "var(--color-ivory)" }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-terracotta)" strokeWidth="2" className="mx-auto" aria-hidden>
                    <path d="M12 21s-7-6.3-7-11a7 7 0 1 1 14 0c0 4.7-7 11-7 11Z" fill="var(--color-terracotta)" stroke="none" />
                    <circle cx="12" cy="10" r="2.5" fill="var(--color-ivory)" />
                  </svg>
                  <p className="t-small mt-3" style={{ color: "var(--color-ivory)" }}>106 Buena Vista Dr SE · Across from UNM</p>
                  <span className="btn btn-ivory mt-4">Open in Google Maps</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
