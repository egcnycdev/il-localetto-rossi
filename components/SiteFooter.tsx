import Link from "next/link";
import { BUSINESS, FOOTER_EXPLORE, FOOTER_MORE } from "@/lib/site";

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="t-label" style={{ color: "var(--color-rule)" }}>{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer style={{ background: "var(--color-espresso)", color: "var(--color-ivory)" }}>
      <div className="container-rossi section" style={{ color: "var(--color-ivory)" }}>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          <Col title="Find us">
            <address className="t-body not-italic" style={{ color: "var(--color-ivory)" }}>
              {BUSINESS.address.street},<br />
              {BUSINESS.address.city}, {BUSINESS.address.state} {BUSINESS.address.zip}
              <div className="mt-4">
                <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
              </div>
              <div className="mt-4 t-small" style={{ color: "var(--color-rule)" }}>
                Reservations by phone only
              </div>
            </address>
          </Col>

          <Col title="Hours">
            <dl className="t-small space-y-2" style={{ color: "var(--color-ivory)" }}>
              {BUSINESS.hours.map((h) => (
                <div key={h.days} className="flex items-baseline justify-between gap-4 border-b pb-2" style={{ borderColor: "rgba(213,200,176,0.25)" }}>
                  <dt>{h.days}</dt>
                  <dd style={{ color: "var(--color-rule)" }}>{h.time}</dd>
                </div>
              ))}
            </dl>
          </Col>

          <Col title="Explore">
            <ul className="t-body space-y-3">
              {FOOTER_EXPLORE.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </Col>

          <Col title="More">
            <ul className="t-body space-y-3">
              {FOOTER_MORE.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </Col>
        </div>

        <p className="t-small mt-12" style={{ color: "var(--color-rule)" }}>
          Il Localetto Rossi · Family-style Italian across from UNM · Albuquerque, New Mexico.
        </p>
      </div>

      {/* Oversized wordmark with rising terracotta "moon" */}
      <div className="relative overflow-hidden" aria-hidden>
        <div
          className="absolute left-1/2 top-[38%] -translate-x-1/2 rounded-full"
          style={{ width: "48%", paddingBottom: "48%", background: "var(--color-terracotta)", maxWidth: 680 }}
        />
        <div className="container-rossi relative">
          <div
            className="t-display select-none"
            style={{ color: "var(--color-ivory)", textAlign: "center", fontSize: "clamp(56px, 13vw, 200px)", lineHeight: 1, paddingBottom: 24 }}
          >
            Il Localetto Rossi
          </div>
        </div>
      </div>
    </footer>
  );
}
