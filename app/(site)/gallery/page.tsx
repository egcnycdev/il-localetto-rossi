import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Il Localetto Rossi — pasta, shared plates, dolci and our Buena Vista Drive dining room.",
};

const PHOTOS: { src: string; alt: string }[] = [
  { src: "/images/penne-pasta.jpg", alt: "Penne pasta at Il Localetto Rossi" },
  { src: "/images/ravioli-mushroom-cream.jpg", alt: "Ravioli in mushroom cream sauce" },
  { src: "/images/chicken-marsala.jpg", alt: "Chicken marsala" },
  { src: "/images/crispy-calamari.jpg", alt: "Crispy calamari with lemon and dipping sauces" },
  { src: "/images/meatball-sandwich.jpg", alt: "Meatball sandwich with fries" },
  { src: "/images/creamy-pasta-oval.jpg", alt: "Creamy pasta served in an oval dish" },
  { src: "/images/savory-cakes-toast.jpg", alt: "Savory cakes with toasted bread at a checkered table" },
  { src: "/images/pistachio-cheesecake.jpg", alt: "Pistachio cheesecake" },
  { src: "/images/layered-dessert.jpg", alt: "Layered dessert with a raspberry" },
  { src: "/images/exterior-buena-vista.jpg", alt: "Il Localetto Rossi exterior on Buena Vista Drive" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        lead="Pasta, shared plates, something sweet and our corner across from UNM."
        image={{ src: "/images/pistachio-cheesecake.jpg", alt: "Pistachio cheesecake" }}
        priority
      />

      <section className="section">
        <div className="container-rossi">
          <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {PHOTOS.map((p, i) => (
              <li key={p.src}>
                <div className="relative overflow-hidden" style={{ aspectRatio: "1 / 1", borderRadius: "var(--radius-image)" }}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 352px"
                    loading={i < 4 ? "eager" : "lazy"}
                    style={{ objectFit: "cover" }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
