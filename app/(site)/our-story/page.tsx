import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SplitFeature } from "@/components/blocks";
import { ButtonLink } from "@/components/Button";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "A small, family-style Italian spot across from UNM, serving Albuquerque since April 2024. Old-school Italian, warm and unpretentious.",
};

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        title="Our Story"
        lead="A small, family-style Italian spot across from UNM. Serving Albuquerque since April 2024."
        image={{ src: "/images/ravioli-mushroom-cream.jpg", alt: "Ravioli at Il Localetto Rossi" }}
        priority
      />

      <section className="section">
        <div className="container-rossi">
          <SplitFeature
            eyebrow="Since April 2024"
            heading="Italian comfort, without the fuss"
            body="A small, affordable Italian spot across from UNM, built around generous food and a family-style welcome."
            image={{ src: "/images/exterior-buena-vista.jpg", alt: "Il Localetto Rossi exterior on Buena Vista Drive" }}
          />
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-rossi">
          <SplitFeature
            reverse
            eyebrow="Our kitchen"
            heading="Brought together over a shared table"
            body="Il Localetto Rossi opened in April 2024, bringing together a team of chefs from other Italian kitchens."
            image={{ src: "/images/chicken-marsala.jpg", alt: "Chicken Marsala plated at Il Localetto Rossi" }}
          />
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-parchment)" }}>
        <div className="container-rossi">
          <SplitFeature
            eyebrow="The atmosphere"
            heading="Old-school Italian. Right here in Albuquerque."
            body="Tomato-red walls, checkered tablecloths, Italian scenes and the sounds of Sinatra, Dean Martin and Bobby Darin. Warm, easygoing and never fine-dining formal."
            image={{ src: "/images/savory-cakes-toast.jpg", alt: "Savory cakes on a checkered tablecloth" }}
          />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section text-center">
        <div className="container-rossi">
          <p className="t-label">At the table</p>
          <h2 className="t-display mx-auto mt-5 max-w-[12ch]">Come hungry.</h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href={BUSINESS.ordering.url} look="primary" external>Order pickup</ButtonLink>
            <ButtonLink href="/visit" look="ghost">Visit &amp; hours</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
