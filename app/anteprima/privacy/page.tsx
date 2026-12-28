import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy", robots: { index: false, follow: true } };

export default function PrivacyPage() {
  return (
    <>
      <section className="top top-short"><h1 className="h-xxl">Privacy</h1></section>
      <div className="plain wrap">
        <p className="fine">A short version for now. The full privacy page is still to come.</p>
        <p>Il Localetto Rossi respects your privacy. This website is primarily informational. Online ordering is handled by Toast, and their privacy practices apply to orders placed there.</p>
        <p>For questions about how your information is handled, call us at 505-355-5953.</p>
      </div>
    </>
  );
}
