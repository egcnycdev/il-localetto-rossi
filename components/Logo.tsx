import Link from "next/link";

/**
 * Wordmark lockup recreated from the Framer header: serif name over a
 * tricolor rule with "A TASTE OF ITALY". Swap for the official logo asset
 * when available (design/ references the project's shared header treatment).
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Il Localetto Rossi — home"
      className={`inline-flex flex-col items-center leading-none ${className}`}
    >
      <span
        className="t-subheading"
        style={{ fontSize: "clamp(20px, 4.5vw, 28px)", color: "var(--color-espresso)", lineHeight: 1 }}
      >
        Il&nbsp;Localetto&nbsp;Rossi
      </span>
      <span className="mt-[6px] flex h-[6px] w-full min-w-[150px] overflow-hidden rounded-[1px]" aria-hidden>
        <span className="h-full flex-1" style={{ background: "#1a7a3a" }} />
        <span className="h-full flex-1" style={{ background: "#f2efe6" }} />
        <span className="h-full flex-1" style={{ background: "#c8372d" }} />
      </span>
      <span
        className="mt-[5px]"
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "9px",
          fontWeight: 600,
          letterSpacing: "0.22em",
          color: "var(--color-soft)",
        }}
      >
        A TASTE OF ITALY
      </span>
    </Link>
  );
}
