import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms", robots: { index: false, follow: true } };

export default function TermsPage() {
  return (
    <>
      <section className="top top-short"><h1 className="h-xxl">Terms</h1></section>
      <div className="plain wrap">
        <p className="fine">A short version for now. The full terms page is still to come.</p>
        <p>This website is provided for general information about Il Localetto Rossi. Menu items, prices and hours may change; the live menu and current prices are confirmed on Toast.</p>
        <p>Questions? Call us at 505-355-5953.</p>
      </div>
    </>
  );
}
