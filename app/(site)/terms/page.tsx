import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <section className="section">
      <div className="container-rossi max-w-[70ch]">
        <h1 className="t-heading">Terms</h1>
        <p className="t-small mt-4 rounded border p-3" style={{ borderColor: "var(--color-rule)", background: "var(--color-parchment)", color: "var(--color-soft)" }}>
          Placeholder — this page needs real terms copy before launch.
        </p>
        <div className="t-body mt-8 space-y-4" style={{ color: "var(--color-soft)" }}>
          <p>This website is provided for general information about Il Localetto Rossi. Menu items, prices and hours may change; the live menu and current prices are confirmed on Toast.</p>
          <p>Questions? Call us at 505-355-5953.</p>
        </div>
      </div>
    </section>
  );
}
