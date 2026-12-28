import type { Metadata } from "next";
import Image from "next/image";
import { HoursTable, OpenStatus } from "@/components/site/OpenStatus";
import { Call, Go, MAP_EMBED, MAPS } from "@/components/site/parts";

export const metadata: Metadata = {
  title: "Visit & hours",
  description: "Il Localetto Rossi is at 106 Buena Vista Dr SE, across from UNM in Albuquerque. Hours, directions and phone: 505-355-5953.",
};

export default function VisitPage() {
  return (
    <>
      <section className="top top-visit">
        <h1 className="h-xxl"><span>106 Buena</span> <span>Vista Dr SE</span></h1>
        <div className="top-side">
          <p>Albuquerque, NM 87106. Right across from UNM.</p>
          <OpenStatus />
          <div className="row-act"><Go href={MAPS} look="white">Get directions</Go></div>
        </div>
      </section>
      <section className="visit wrap">
        <div className="visit-hours">
          <h2 className="h-lg">Hours</h2>
          <HoursTable />
          <p className="fine">Holiday hours can change. Call ahead to be sure.</p>
        </div>
        <div className="map">
          <div className="map-frame">
            <p className="map-back">If the map doesn’t load, the directions button below still works.</p>
            <iframe src={MAP_EMBED} title="Google map showing Il Localetto Rossi at 106 Buena Vista Dr SE" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          </div>
          <div className="row-act"><Go href={MAPS}>Get directions</Go></div>
        </div>
      </section>
      <section className="find wrap">
        <div className="find-photo"><Image src="/images/exterior-buena-vista.jpg" alt="The restaurant’s stucco front and oval tricolor sign in evening light" width={480} height={640} sizes="(max-width: 899px) 60vw, 26vw" /></div>
        <div className="find-copy">
          <h2 className="h-lg">Look for the oval sign.</h2>
          <p>Walk in, or call ahead for a table. For questions about access or accommodations, call before your visit and we’ll help.</p>
          <div className="row-act"><Call /><Go href="/reservations" look="line">Reservations</Go></div>
        </div>
      </section>
    </>
  );
}
