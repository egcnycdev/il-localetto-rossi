import Image from "next/image";
import Link from "next/link";
import { GiftCard } from "@/components/site/GiftCard";
import { HoursTable, OpenStatus } from "@/components/site/OpenStatus";
import { Call, Go, MAPS, Order, Price } from "@/components/site/parts";
import { Plate, type PlateName } from "@/components/site/Plate";
import { Reviews } from "@/components/site/Reviews";
import { find, lowest, price, SECTIONS, TRAYS } from "@/lib/menu";
import { BUSINESS } from "@/lib/site";

const COURSES: { dish: string; plate: PlateName; course: string; look: string; id: string }[] = [
  { dish: "Crispy Calamari", plate: "calamari", course: "To start", look: "c-red", id: "appetizers" },
  { dish: "Sausage Arrabbiata", plate: "arrabbiata", course: "Then pasta", look: "c-white", id: "classics" },
  { dish: "Ravioli", plate: "ravioli", course: "And more pasta", look: "c-ink", id: "classics" },
  { dish: "Chicken Marsala", plate: "marsala", course: "The main event", look: "c-cloth cloth", id: "mains" },
];

/** What lands on the round table when you point at a part of the menu. */
const ON_TABLE: Record<string, PlateName> = { appetizers: "calamari", classics: "ravioli", mains: "marsala", dolci: "limone" };

export default function HomePage() {
  const cake = find("Pistachio Cheesecake");
  const pastaTrays = TRAYS.find((t) => t.name.includes("Pasta"));
  return (
    <>
      <section className="hero" aria-labelledby="name">
        <h1 id="name" className="hero-name"><span>Il Localetto</span> <span>Rossi</span></h1>
        <div className="hero-table cloth" aria-hidden />
        <Plate name="ravioli" className="hero-p1" sizes="(max-width: 899px) 62vw, 36vw" priority decorative />
        <Plate name="arrabbiata" className="hero-p2" sizes="(max-width: 899px) 82vw, 46vw" priority decorative />
        <Plate name="marsala" className="hero-p3" sizes="(max-width: 899px) 60vw, 34vw" priority decorative />
        <div className="card hero-card">
          <p className="card-line">The little red place across from UNM.</p>
          <OpenStatus />
          <div className="card-act"><Order /><Go href="/menus" look="line">See the menu</Go></div>
        </div>
      </section>

      <section className="say wrap">
        <p className="say-big">Red walls. Checkered cloths. <em>Sinatra on the speakers.</em></p>
        <div className="say-side">
          <p>Generous Italian plates, a warm welcome and a table for you. Come in, call ahead, or pick up dinner on the way home.</p>
          <Link className="more" href="/our-story">Our story</Link>
        </div>
      </section>

      <div className="courses">
        <h2 className="sr">Dinner, plate by plate</h2>
        {COURSES.map((c) => {
          const d = find(c.dish);
          return (
            <section key={c.dish} className={`course ${c.look}`}>
              <Plate name={c.plate} className="course-plate" sizes="(max-width: 899px) 96vw, 60vw" />
              <div className="course-copy">
                <p className="course-when">{c.course}</p>
                <h3 className="course-name">{c.dish}</h3>
                {d.desc && <p className="course-desc">{d.desc}</p>}
                <p className="course-foot"><Price value={d.price} /><Link className="more" href={`/menus#${c.id}`}>On the menu</Link></p>
              </div>
            </section>
          );
        })}
        <section className="course c-photo">
          <div className="course-shot">
            <Image src="/images/pistachio-cheesecake.jpg" alt="A slice of pistachio cheesecake with whipped cream and crushed pistachios" fill sizes="(max-width: 899px) 100vw, 60vw" />
          </div>
          <div className="course-copy">
            <p className="course-when">Save room</p>
            <h3 className="course-name">Pistachio Cheesecake</h3>
            <p className="course-foot"><Price value={cake.price} /><Link className="more" href="/menus#dolci">All the dolci</Link></p>
          </div>
        </section>
      </div>

      <section className="index wrap" aria-labelledby="index-h">
        <div className="index-side">
          <h2 id="index-h" className="h-xl">The menu</h2>
          <div className="round cloth" aria-hidden>
            {Object.entries(ON_TABLE).map(([id, plate]) => (
              <Plate key={id} name={plate} className={`round-${id}`} sizes="26vw" decorative />
            ))}
          </div>
        </div>
        <ul>
          {SECTIONS.filter((s) => !["add", "lunch"].includes(s.id)).map((s) => (
            <li key={s.id} data-s={s.id}>
              <Link href={`/menus#${s.id}`}>
                <span className="index-name">{s.title}</span>
                <span className="index-meta">from ${price(lowest(s))}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="row-act"><Go href="/menus">Read the whole menu</Go><Order look="line" /></div>
      </section>

      <Reviews />

      <section className="crowd">
        <div className="wrap">
          <h2 className="h-xl">Feeding a crowd?</h2>
          <div className="crowd-copy">
            <p>Office lunches, campus gatherings, family celebrations. Trays of pasta start at ${pastaTrays ? lowest(pastaTrays) : 85}, and one call plans the rest.</p>
            <Go href="/catering" look="white">Build your order</Go>
          </div>
          <Plate name="gratin" className="crowd-plate" sizes="(max-width: 899px) 60vw, 34vw" />
        </div>
      </section>

      <section className="give" aria-labelledby="give-h">
        <div className="give-card" aria-hidden><GiftCard design="rosso" /></div>
        <div className="give-copy">
          <h2 id="give-h" className="h-xl">Give someone dinner.</h2>
          <p>A Rossi gift card goes out by email or text, today or on the day it matters.</p>
          <Go href="/gift-cards">Gift cards</Go>
        </div>
      </section>

      <section className="find wrap" aria-labelledby="find-h">
        <div className="find-photo">
          <Image src="/images/exterior-buena-vista.jpg" alt="The restaurant’s stucco front and oval tricolor sign in evening light" width={480} height={640} sizes="(max-width: 899px) 60vw, 26vw" />
        </div>
        <div className="find-copy">
          <h2 id="find-h" className="h-lg">Look for the oval sign on Buena Vista.</h2>
          <p className="find-addr">{BUSINESS.address.full}</p>
          <div className="row-act"><Go href={MAPS}>Get directions</Go><Call look="line" /></div>
        </div>
        <HoursTable />
      </section>
    </>
  );
}
