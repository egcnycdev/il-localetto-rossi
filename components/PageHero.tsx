import Image from "next/image";

/**
 * Editorial page hero: an oversized display word overlapping a domed
 * (arched-top) photo, with a lead paragraph beneath. Matches the Framer
 * Our Story / Catering / Menus / Visit hero treatment.
 */
export function PageHero({
  title,
  lead,
  image,
  priority,
}: {
  title: string;
  lead: string;
  image: { src: string; alt: string };
  priority?: boolean;
}) {
  return (
    <section className="section pb-0">
      <div className="container-rossi">
        <div className="relative mx-auto flex items-center justify-center">
          <div
            className="relative overflow-hidden"
            style={{
              width: "min(620px, 62%)",
              aspectRatio: "1 / 1",
              borderRadius: "9999px 9999px 0 0",
            }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={priority}
              sizes="(max-width: 810px) 62vw, 620px"
              style={{ objectFit: "cover" }}
            />
          </div>
          <h1
            className="t-display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center"
            style={{ fontSize: "clamp(56px, 16vw, 200px)" }}
          >
            {title}
          </h1>
        </div>
        <p className="t-lead mt-10 max-w-[30ch]">{lead}</p>
      </div>
    </section>
  );
}
