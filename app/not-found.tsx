import type { Metadata } from "next";
import { Go } from "@/components/site/parts";
import { Plate } from "@/components/site/Plate";
import { Shell } from "@/components/site/Shell";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Shell>
      <section className="top top-plates">
        <h1 className="h-xxl">That one’s off the menu.</h1>
        <div className="top-side">
          <p>We couldn’t find that page. Everything else is still on the table.</p>
          <div className="row-act"><Go href="/menus" look="white">See the menu</Go></div>
        </div>
        <Plate name="calamari" className="top-plate" sizes="(max-width: 899px) 70vw, 40vw" priority decorative />
      </section>
      <div className="cloth edge" aria-hidden />
    </Shell>
  );
}
