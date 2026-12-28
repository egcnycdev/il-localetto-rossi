import type { Metadata } from "next";
import { Call } from "@/components/site/parts";
import { Plate } from "@/components/site/Plate";
import { TrayBuilder } from "@/components/site/TrayBuilder";
import { TRAYS } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Catering",
  description: "Office lunches, campus gatherings and family celebrations. Build a catering order from Il Localetto Rossi’s trays, then call 505-355-5953 to book it.",
};

export default function CateringPage() {
  return (
    <>
      <section className="top top-plates">
        <h1 className="h-xxl">Bring the whole table.</h1>
        <div className="top-side">
          <p>Office lunches, campus gatherings and family celebrations. Pick your trays below, then give us a call to set the date.</p>
          <div className="row-act"><Call look="white" /></div>
        </div>
        <Plate name="gratin" className="top-plate" sizes="(max-width: 899px) 70vw, 40vw" priority />
      </section>
      <section className="wrap trays-wrap" aria-labelledby="trays-h">
        <h2 id="trays-h" className="h-xl">Build your order</h2>
        <TrayBuilder groups={TRAYS} />
        <div className="ready">
          <h2 className="h-lg">When you call, have these ready.</h2>
          <ul>
            <li><strong>The day</strong> and your pickup time</li>
            <li><strong>How many</strong> people you’re feeding</li>
            <li><strong>Your budget</strong> and any dietary needs</li>
          </ul>
        </div>
      </section>
    </>
  );
}
