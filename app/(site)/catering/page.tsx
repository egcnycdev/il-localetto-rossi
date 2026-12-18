import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { MENU, BUSINESS, money } from "@/lib/site";

export const metadata: Metadata = {
  title: "Catering",
  description:
    "Office lunches, campus gatherings and family celebrations. Call Il Localetto Rossi to plan trays, group pricing and availability.",
};

export default function CateringPage() {
  return (
    <>
      <PageHero
        title="Catering"
        lead="Office lunches, campus gatherings and family celebrations. One call to plan your larger order."
        image={{ src: "/images/meatball-sandwich.jpg", alt: "Meatball sandwich with fries at Il Localetto Rossi" }}
        priority
      />

      <section className="section">
        <div className="container-rossi">
          <h2 className="t-heading max-w-[18ch]">Catering starts with a quick call</h2>
          <div className="mt-8">
            <ButtonLink href={BUSINESS.phoneHref} look="primary">Call {BUSINESS.phone}</ButtonLink>
          </div>
          <div className="t-body mt-8 max-w-[60ch] space-y-4" style={{ color: "var(--color-soft)" }}>
            <p>Planning an office lunch, campus gathering or family celebration? Call us to discuss trays, group pricing and availability.</p>
            <p>Have your date, pickup time and guest count ready. Let us know your budget and any dietary needs—we’ll help you plan from there.</p>
          </div>
        </div>
      </section>

      {/* Catering menu (real data, trays) */}
      <section className="section pt-0">
        <div className="container-rossi">
          <p className="t-label">Catering menu · serves a group</p>
          <div className="mt-8 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {MENU.catering.categories.map((c) => (
              <section key={c.name}>
                <h3 className="t-subheading">{c.name}</h3>
                <ul className="mt-4 divide-y" style={{ borderColor: "var(--color-rule)" }}>
                  {c.items.map((item) => (
                    <li key={item.name} className="flex items-baseline justify-between gap-6 border-b py-3" style={{ borderColor: "var(--color-rule)" }}>
                      <span className="t-body">{item.name}</span>
                      <span className="t-body whitespace-nowrap tabular-nums" style={{ fontVariantNumeric: "tabular-nums" }}>{money(item.price)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <p className="t-small mt-10 max-w-[60ch]" style={{ color: "var(--color-soft)" }}>
            Tray prices and availability are confirmed by phone. Call {" "}
            <a href={BUSINESS.phoneHref} style={{ textDecoration: "underline" }}>{BUSINESS.phone}</a> to build your order.
          </p>
        </div>
      </section>
    </>
  );
}
