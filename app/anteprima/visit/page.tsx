import type { Metadata } from "next";
import Image from "next/image";
import { HoursTable, OpenStatus } from "@/components/site/OpenStatus";
import { Call, Go, MAPS } from "@/components/site/parts";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit & hours",
  description: "Il Localetto Rossi is at 106 Buena Vista Dr SE, across from UNM in Albuquerque. Hours, directions and phone: 505-355-5953.",
};

export default function VisitPage() {
  return (
    <>
      <section className="top top-visit">
        <h1 className="h-xxl">106 Buena Vista Dr SE</h1>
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
        <a className="map" href={MAPS} target="_blank" rel="noopener noreferrer" aria-label="Open the address in Google Maps">
          <svg viewBox="0 0 600 460" role="img" aria-label="Simple map: the restaurant is on Buena Vista Drive, just south of Central Avenue, with UNM on the north side of Central">
            <path fill="#cfe3a8" d="M-900-900h2400v1076H-900z" />
            <path fill="#fff" d="M-900 176h2400v44H-900zM286 220h34v900h-34z" />
            <path stroke="#c4161c" strokeWidth="3" strokeDasharray="14 12" d="M-900 198h2400" fill="none" />
            <text x="40" y="104" className="map-unm">UNM</text>
            <text x="40" y="250" className="map-st">Central Ave</text>
            <text x="338" y="250" className="map-st">Buena Vista Dr</text>
            <g transform="translate(303 296)"><ellipse rx="64" ry="38" fill="#fff" stroke="#22090b" strokeWidth="5" /><clipPath id="mo"><ellipse rx="60" ry="34" /></clipPath><g clipPath="url(#mo)"><path fill="#12693a" d="M-60-34h42v68h-42z" /><path fill="#c4161c" d="M18-34h42v68H18z" /></g></g>
            <text x="386" y="312" className="map-here">You’re here</text>
          </svg>
          <span>Open in Google Maps</span>
        </a>
      </section>
      <section className="find wrap">
        <div className="find-photo"><Image src="/images/exterior-buena-vista.jpg" alt="The restaurant’s stucco front and oval tricolor sign in evening light" width={480} height={640} sizes="(max-width: 899px) 60vw, 26vw" /></div>
        <div className="find-copy">
          <h2 className="h-lg">Look for the oval sign.</h2>
          <p>Walk in, or call ahead for a table. For questions about access or accommodations, call before your visit and we’ll help.</p>
          <div className="row-act"><Call /><Go href="/reservations" look="line">Reservations</Go></div>
        </div>
        <p className="find-tel"><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></p>
      </section>
    </>
  );
}
