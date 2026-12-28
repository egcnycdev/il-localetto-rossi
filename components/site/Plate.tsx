import Image from "next/image";

const PLATES = {
  arrabbiata: { w: 1255, h: 1300, alt: "Penne in red sauce with a grilled sausage link, basil and Parmesan" },
  calamari: { w: 573, h: 567, alt: "Crispy calamari with lemon, marinara and aioli" },
  gratin: { w: 973, h: 1300, alt: "Creamy baked pasta with toasted breadcrumbs in an oval dish" },
  limone: { w: 1300, h: 1082, alt: "Lemon dessert in a glass with a raspberry and pistachios" },
  marsala: { w: 1231, h: 1300, alt: "Chicken Marsala with mushrooms, mashed potatoes and broccolini" },
  ravioli: { w: 1300, h: 1130, alt: "Ravioli in mushroom cream with peas, crispy kale and shaved Parmesan" },
} as const;
export type PlateName = keyof typeof PLATES;

/** One of the restaurant's own plates, lifted off the table. Turns a little as you scroll. */
export function Plate({
  name,
  sizes,
  className = "",
  priority,
  decorative,
}: {
  name: PlateName;
  sizes: string;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  const p = PLATES[name];
  return (
    <span className={`plate ${className}`}>
      <Image
        src={`/images/plates/${name}.webp`}
        width={p.w}
        height={p.h}
        sizes={sizes}
        alt={decorative ? "" : p.alt}
        priority={priority}
        quality={82}
      />
    </span>
  );
}
