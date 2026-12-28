import type { Metadata } from "next";
import { GiftCard } from "@/components/site/GiftCard";
import { Call, Go } from "@/components/site/parts";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gift cards",
  description: "Send an Il Localetto Rossi gift card by email or text, save it to Apple Wallet or Google Wallet, and check what’s left on it.",
};

const { buyUrl, balanceUrl } = BUSINESS.giftCards;

export default function GiftCardsPage() {
  return (
    <>
      <section className="top top-gift">
        <div className="top-side">
          <h1 className="h-xxl">Dinner’s on you.</h1>
          <p>Send a Rossi gift card by email or text, today or on the day it matters. They pick the night, the table and the pasta.</p>
          <div className="row-act"><Go href={buyUrl} look="white">Buy a gift card</Go><Go href={balanceUrl} look="line">Check a balance</Go></div>
        </div>
        <div className="gift-hero">
          <GiftCard design="rosso" />
          <p className="gift-cap">Our drawing. The card itself comes from Toast, with our logo on it.</p>
        </div>
      </section>

      <section className="gift-how wrap" aria-labelledby="how-h">
        <h2 id="how-h" className="h-xl"><span className="nb">Pick it,</span> <span className="nb">send it,</span> <span className="nb">save it.</span></h2>
        <ul>
          <li><strong>Pick</strong><span>$25, $50, $100 or $200, or any amount from $5 to $500.</span></li>
          <li><strong>Send</strong><span>By email or text, right away or on a date you choose, with your own note. Or send it to yourself first and hand it over in person.</span></li>
          <li><strong>Save</strong><span>Open the email or text and add the card to Apple Wallet or Google Wallet, so it’s there when the check comes.</span></li>
        </ul>
      </section>

      <section className="gift-slips cloth">
        <div className="wrap">
          <div className="gift-slip">
            <h2 className="h-lg">What’s left on yours?</h2>
            <p>Have the card number ready. Toast shows the balance, and you can add more to the card there too.</p>
            <Go href={balanceUrl}>Check a balance</Go>
          </div>
          <div className="gift-slip is-red">
            <h2 className="h-lg">Treat it like cash.</h2>
            <p>Whoever has the card number can spend it, so send it only to the person it’s for.</p>
            <p>Keep the email or text, even after you save the card. If it ever goes missing from your Wallet, the money is still on the card.</p>
          </div>
        </div>
      </section>

      <section className="gift-fine wrap">
        <p>Toast runs our gift cards and takes the payment on its own page. Toast says its gift cards don’t expire.</p>
        <p>Something not right with a card? Call us and we’ll look it up.</p>
        <div className="row-act" style={{ marginTop: 14 }}><Call look="line" /></div>
      </section>
    </>
  );
}
