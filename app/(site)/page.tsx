import { ButtonLink } from "@/components/Button";
import { PhotoCaption, EditorialBlock } from "@/components/blocks";
import { BUSINESS } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="section">
        <div className="container-rossi text-center">
          <p className="t-label">Il Localetto Rossi · Albuquerque</p>
          <h1 className="t-heading mx-auto mt-5 max-w-[22ch]" style={{ fontSize: "clamp(40px, 7vw, 72px)" }}>Good food. Good company.</h1>
          <p className="t-lead mx-auto mt-6 max-w-[34ch]" style={{ color: "var(--color-soft)", fontSize: "clamp(19px, 2.4vw, 24px)" }}>
            Generous Italian plates, a warm welcome, and a table for you. Right across from UNM.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href={BUSINESS.ordering.url} look="primary" external>Order pickup</ButtonLink>
            <ButtonLink href="/menus" look="ghost">Explore the menu</ButtonLink>
          </div>
        </div>
      </section>

      {/* Signature photos */}
      <section className="section pt-0">
        <div className="container-rossi grid gap-6 md:grid-cols-2">
          <PhotoCaption src="/images/penne-pasta.jpg" alt="Penne pasta at Il Localetto Rossi" caption="Italian comfort, made for your appetite." priority ratio="5 / 4" />
          <PhotoCaption src="/images/pistachio-cheesecake.jpg" alt="Pistachio cheesecake" caption="Save a little room for something sweet." ratio="5 / 4" />
        </div>
      </section>

      {/* Editorial */}
      <section className="section" style={{ background: "var(--color-parchment)" }}>
        <div className="container-rossi grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <EditorialBlock eyebrow="At our table" heading="A little Italian. A lot of heart.">
            Pasta, family favorites and something for everyone. Warm, simple and unpretentious — the kind of place you come back to.
          </EditorialBlock>
          <PhotoCaption src="/images/ravioli-mushroom-cream.jpg" alt="Ravioli in mushroom cream sauce" ratio="4 / 5" />
        </div>
      </section>

      {/* Dish grid */}
      <section className="section">
        <div className="container-rossi">
          <p className="t-label">From the kitchen</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <PhotoCaption src="/images/chicken-marsala.jpg" alt="Chicken Marsala" caption="Chicken Marsala" ratio="1 / 1" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 340px" />
            <PhotoCaption src="/images/crispy-calamari.jpg" alt="Crispy calamari with lemon and dipping sauces" caption="Crispy Calamari" ratio="1 / 1" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 340px" />
            <PhotoCaption src="/images/meatball-sandwich.jpg" alt="Meatball sandwich with fries" caption="Meatball sandwich" ratio="1 / 1" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 340px" />
            <PhotoCaption src="/images/savory-cakes-toast.jpg" alt="Savory cakes with toasted bread" caption="Shared plates" ratio="1 / 1" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 340px" />
            <PhotoCaption src="/images/creamy-pasta-oval.jpg" alt="Creamy pasta served in an oval dish" caption="Creamy pastas" ratio="1 / 1" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 340px" />
            <PhotoCaption src="/images/layered-dessert.jpg" alt="Layered dessert with a raspberry" caption="Dolci" ratio="1 / 1" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 340px" />
          </div>
        </div>
      </section>

      {/* Visit teaser */}
      <section className="section" style={{ background: "var(--color-parchment)" }}>
        <div className="container-rossi grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="t-label">Find us</p>
            <h2 className="t-heading mt-4">Right across from UNM.</h2>
            <p className="t-body mt-6 max-w-[40ch]" style={{ color: "var(--color-soft)" }}>
              {BUSINESS.address.full}. Walk in, call ahead, or order pickup — we’ll have a plate ready.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/visit" look="ghost">Visit &amp; hours</ButtonLink>
              <ButtonLink href={BUSINESS.phoneHref} look="primary">Call {BUSINESS.phone}</ButtonLink>
            </div>
          </div>
          <dl className="t-body rounded border p-6" style={{ borderColor: "var(--color-rule)", background: "var(--color-ivory)" }}>
            <p className="t-label" style={{ color: "var(--color-brass)" }}>Hours</p>
            <div className="mt-4 space-y-2">
              {BUSINESS.hours.map((h) => (
                <div key={h.days} className="flex items-baseline justify-between gap-4 border-b pb-2" style={{ borderColor: "var(--color-rule)" }}>
                  <dt>{h.days}</dt>
                  <dd style={{ color: "var(--color-soft)" }}>{h.time}</dd>
                </div>
              ))}
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
