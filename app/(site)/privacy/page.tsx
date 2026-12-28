import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy", robots: { index: false, follow: true } };

export default function PrivacyPage() {
  return (
    <>
      <section className="top top-short"><h1 className="h-xxl">Privacy</h1></section>
      <div className="plain wrap">
        <p className="fine">A short version for now. The full privacy page is still to come.</p>
        <p>Il Localetto Rossi respects your privacy. This website is primarily informational. Online ordering and gift cards are handled by Toast, and their privacy practices apply to anything you buy or look up there.</p>
        <p>Our Visit page shows a map from Google Maps. When it loads, your browser connects to Google, which receives information such as your IP address and may use cookies, under the <a className="more" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</p>
        <p>For questions about how your information is handled, call us at 505-355-5953.</p>
      </div>
    </>
  );
}
