import type { Metadata } from "next";
import Image from "next/image";
import { Go, Order } from "@/components/site/parts";
import { Plate } from "@/components/site/Plate";

export const metadata: Metadata = {
  title: "Our story",
  description: "Il Localetto Rossi opened across from UNM in April 2024, with a team of chefs from other Italian kitchens. Red walls, checkered tablecloths, Sinatra on the speakers.",
};

export default function OurStoryPage() {
  return (
    <>
      <section className="top top-story">
        <h1 className="h-xxl">A little place with a lot on the plate.</h1>
      </section>
      <section className="story wrap">
        <div className="story-photo"><Image src="/images/savory-cakes-toast.jpg" alt="Golden savory cakes with toast on a checkered tablecloth, beside a tall iced drink" fill sizes="(max-width: 899px) 100vw, 46vw" priority /></div>
        <div className="story-copy">
          <p className="story-lead">Il Localetto Rossi opened across from UNM in April 2024.</p>
          <p>A team of chefs came together from other Italian kitchens to cook the food people come back for: pasta, chicken, something for everyone, on plates that don’t hold back.</p>
          <p>It’s a small room, it’s affordable, and it’s never fine-dining formal.</p>
        </div>
      </section>
      <section className="songs" aria-labelledby="songs-h">
        <h2 id="songs-h">On the speakers</h2>
        <p><span>Sinatra</span> <span>Dean Martin</span> <span>Bobby Darin</span></p>
      </section>
      <section className="room">
        <div className="room-cloth cloth" aria-hidden />
        <Plate name="limone" className="room-plate" sizes="(max-width: 899px) 90vw, 46vw" />
        <div className="card room-card">
          <h2 className="card-line">Red walls. Italian scenes. Checkered cloths on the tables.</h2>
          <p>Old-school Italian, right here in Albuquerque.</p>
          <div className="card-act"><Go href="/reservations">Get a table</Go><Order look="line" /></div>
        </div>
      </section>
    </>
  );
}
