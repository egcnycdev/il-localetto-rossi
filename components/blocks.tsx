import Image from "next/image";
import type { ReactNode } from "react";

/** Eyebrow + heading + body editorial block (Rossi Editorial Block). */
export function EditorialBlock({
  eyebrow,
  heading,
  children,
  as: Tag = "h2",
  className = "",
}: {
  eyebrow?: string;
  heading: string;
  children?: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && <p className="t-label">{eyebrow}</p>}
      <Tag className="t-heading mt-4">{heading}</Tag>
      {children && <div className="t-body mt-6 max-w-[52ch]" style={{ color: "var(--color-soft)" }}>{children}</div>}
    </div>
  );
}

/** Photo with a caption below (Rossi Photo & Caption). */
export function PhotoCaption({
  src,
  alt,
  caption,
  priority,
  sizes = "(max-width: 810px) 100vw, 540px",
  ratio = "4 / 5",
}: {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
  ratio?: string;
}) {
  return (
    <figure>
      <div className="relative overflow-hidden" style={{ aspectRatio: ratio, borderRadius: "var(--radius-image)" }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
      </div>
      {caption && <figcaption className="t-small mt-3" style={{ color: "var(--color-soft)" }}>{caption}</figcaption>}
    </figure>
  );
}

/** Two-column feature: text + arched image, alternating sides. */
export function SplitFeature({
  eyebrow,
  heading,
  body,
  image,
  reverse,
  arched = true,
}: {
  eyebrow?: string;
  heading: string;
  body: ReactNode;
  image: { src: string; alt: string };
  reverse?: boolean;
  arched?: boolean;
}) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <div className={reverse ? "md:order-2" : ""}>
        {eyebrow && <p className="t-label">{eyebrow}</p>}
        <h2 className="t-heading mt-4">{heading}</h2>
        <div className="t-body mt-6 max-w-[48ch]" style={{ color: "var(--color-soft)" }}>{body}</div>
      </div>
      <div className={reverse ? "md:order-1" : ""}>
        <div
          className="relative overflow-hidden"
          style={{ aspectRatio: "4 / 5", borderRadius: arched ? "9999px 9999px 4px 4px" : "var(--radius-image)" }}
        >
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 810px) 100vw, 520px" style={{ objectFit: "cover" }} />
        </div>
      </div>
    </div>
  );
}
