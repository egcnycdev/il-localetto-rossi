import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Plates from the kitchen at Il Localetto Rossi in Albuquerque: pasta, chicken Marsala, calamari and dolci.",
};

const PHOTOS = [
  { src: "ravioli-mushroom-cream", w: 1814, h: 2048, alt: "Ravioli in mushroom cream with peas, crispy kale and shaved Parmesan", cap: "Ravioli" },
  { src: "pistachio-cheesecake", w: 1352, h: 1800, alt: "Pistachio cheesecake with whipped cream", cap: "Pistachio cheesecake" },
  { src: "meatball-sandwich", w: 2048, h: 1536, alt: "Meatball sandwich with fries and marinara", cap: "Meatball sandwich" },
  { src: "chicken-marsala", w: 1350, h: 1800, alt: "Chicken Marsala with mushrooms, mashed potatoes and broccolini", cap: "Chicken Marsala" },
  { src: "savory-cakes-toast", w: 1350, h: 1800, alt: "Golden savory cakes with toast on a checkered tablecloth", cap: "Shared plates" },
  { src: "layered-dessert", w: 2048, h: 1736, alt: "Lemon dessert in a glass with a raspberry", cap: "Dolci" },
  { src: "penne-pasta", w: 1350, h: 1800, alt: "Penne in red sauce with grilled sausage", cap: "Sausage Arrabbiata" },
  { src: "creamy-pasta-oval", w: 1350, h: 1800, alt: "Creamy baked pasta in an oval dish", cap: "Baked and creamy" },
  { src: "exterior-buena-vista", w: 480, h: 640, alt: "The restaurant’s stucco front and oval tricolor sign in evening light", cap: "Out front, on Buena Vista" },
];

export default function GalleryPage() {
  return (
    <div className="wall">
      <section className="top top-short"><h1 className="h-xxl">From our tables</h1></section>
      <ul className="gal wrap">
        {PHOTOS.map((p, i) => (
          <li key={p.src}>
            <figure>
              <Image src={`/images/${p.src}.jpg`} width={p.w} height={p.h} alt={p.alt} sizes="(max-width: 899px) 92vw, 44vw" priority={i < 2} />
              <figcaption>{p.cap}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
