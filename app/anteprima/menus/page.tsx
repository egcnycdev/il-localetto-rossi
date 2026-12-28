import type { Metadata } from "next";
import Image from "next/image";
import { MenuNav } from "@/components/site/MenuNav";
import { Call, Order, Price } from "@/components/site/parts";
import { Plate, type PlateName } from "@/components/site/Plate";
import { dessertFee, SECTIONS } from "@/lib/menu";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu",
  description: "Pasta, chicken, steak and dolci at Il Localetto Rossi, across from UNM in Albuquerque. Read the menu, then order pickup on Toast.",
};

const BESIDE: Record<string, PlateName> = { appetizers: "calamari", classics: "arrabbiata", mains: "marsala" };

export default function MenusPage() {
  return (
    <>
      <section className="top top-menu">
        <h1 className="h-xxl">The menu</h1>
        <div className="top-side">
          <p>Pickup prices, as listed on Toast. Specials change, so ask us what’s on.</p>
          <div className="row-act"><Order look="white" /></div>
        </div>
      </section>
      <div className="menu wrap">
        <MenuNav items={SECTIONS.map(({ id, title }) => ({ id, title }))} />
        <div className="menu-body">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className={`msec ${s.compact ? "msec-compact" : ""}`} aria-labelledby={`${s.id}-h`}>
              {BESIDE[s.id] && (
                <div className="msec-strip cloth"><Plate name={BESIDE[s.id]} className="msec-plate" sizes="(max-width: 899px) 90vw, 24vw" /></div>
              )}
              <header>
                <h2 id={`${s.id}-h`}>{s.title}</h2>
                {s.note && <p>{s.note}</p>}
              </header>
              {s.id === "dolci" && (
                <div className="msec-photo"><Image src="/images/pistachio-cheesecake.jpg" alt="Pistachio cheesecake" fill sizes="(max-width: 899px) 90vw, 50vw" /></div>
              )}
              <ul>
                {s.items.map((i) => (
                  <li key={i.name}>
                    <div className="dish">
                      <h3>{i.name}</h3>
                      <span className="dots" aria-hidden />
                      <Price value={i.price} from={i.priceFrom} />
                    </div>
                    {i.desc && <p>{i.desc}</p>}
                    {i.outOfStock && s.id !== "lunch" && <p className="dish-off">Not on every day. Call to check.</p>}
                  </li>
                ))}
              </ul>
              {s.id === "dolci" && dessertFee != null && <p className="msec-foot">Bringing your own cake? There’s a ${dessertFee} outside dessert fee.</p>}
            </section>
          ))}
          <div className="menu-end">
            <p>Allergy or dietary need? Tell us when you order, or call <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> and we’ll help you find something.</p>
            <div className="row-act"><Order /><Call look="line" /></div>
          </div>
        </div>
      </div>
    </>
  );
}
