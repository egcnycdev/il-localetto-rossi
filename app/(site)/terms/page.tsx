import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms", robots: { index: false, follow: true } };

export default function TermsPage() {
  return (
    <>
      <section className="top top-short"><h1 className="h-xxl">Terms</h1></section>
      <div className="plain wrap">
        <p className="fine">A short version for now. The full terms page is still to come.</p>
        <p>This website is provided for general information about Il Localetto Rossi. Menu items, prices and hours may change; the live menu and current prices are confirmed on Toast.</p>
        <p>Gift cards are sold and paid for on Toast, under the terms shown there.</p>
        <p>The map on our Visit page is provided by Google Maps. Using it is subject to the <a className="more" href="https://www.google.com/help/terms_maps/" target="_blank" rel="noopener noreferrer">Google Maps Additional Terms of Service</a> and the <a className="more" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</p>
        <p>Questions? Call us at 505-355-5953.</p>
      </div>
    </>
  );
}
