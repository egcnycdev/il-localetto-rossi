import type { Metadata } from "next";
import Link from "next/link";
import { GiftCard } from "@/components/site/GiftCard";
import { GiftDemo } from "@/components/site/GiftDemo";
import { Shell } from "@/components/site/Shell";
import { find } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Gift card demo",
  description: "A demo for the owners. It takes no money and no card in it has any value.",
  robots: { index: false, follow: false },
};

const DISHES = ["Ravioli", "Crispy Calamari", "Pistachio Cheesecake"];

export default function GiftDemoPage() {
  return (
    <Shell>
      <div className="demo-bar">
        <span><b>Demo.</b> No money is taken, and no card here has any value.</span>
        <Link href="/gift-cards">Real gift cards</Link>
      </div>
      <GiftDemo dishes={DISHES.map((name) => ({ name, price: find(name).price }))} />
      <section className="gd-real" aria-labelledby="real-h">
        <div className="wrap">
          <h2 id="real-h" className="h-xl">What’s real, and what’s a demo</h2>
          <div className="cols">
            <article>
              <h3>Working today</h3>
              <p>Toast already sells your gift cards. Guests can email or text one, save it to Apple Wallet or Google Wallet, and look up what’s left. The money goes to you, and the register knows the balance.</p>
              <Link className="more" href="/gift-cards">The page guests see now</Link>
            </article>
            <article>
              <h3>Quick to fix</h3>
              <p>Toast shows your logo with the edges cut off. Upload this picture in Toast’s gift card image settings and every card looks like yours.</p>
              <GiftCard design="rosso" />
              <a className="more" href="/pitch/img/gift-card-for-toast.png" download>Download the picture</a>
            </article>
            <article>
              <h3>Only in this demo</h3>
              <p>Four designs to choose from, a present to open, and a card you can take back until it’s opened.</p>
              <p>Making that real means a gift card service that Toast approves, an Apple developer account at $99 a year, and moving off Toast’s own cards. Start with Toast. Come back to this if gift cards take off.</p>
            </article>
          </div>
          <a className="more" href="/pitch" style={{ justifySelf: "start" }}>Back to the plan</a>
        </div>
      </section>
    </Shell>
  );
}
