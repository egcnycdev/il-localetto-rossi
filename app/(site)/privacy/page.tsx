import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container-rossi max-w-[70ch]">
        <h1 className="t-heading">Privacy</h1>
        <p className="t-small mt-4 rounded border p-3" style={{ borderColor: "var(--color-rule)", background: "var(--color-parchment)", color: "var(--color-soft)" }}>
          Placeholder — this page needs real policy copy before launch.
        </p>
        <div className="t-body mt-8 space-y-4" style={{ color: "var(--color-soft)" }}>
          <p>Il Localetto Rossi respects your privacy. This website is primarily informational. Online ordering is handled by Toast, and their privacy practices apply to orders placed there.</p>
          <p>For questions about how your information is handled, call us at 505-355-5953.</p>
        </div>
      </div>
    </section>
  );
}
