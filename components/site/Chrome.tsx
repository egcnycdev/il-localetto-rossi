"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { BUSINESS, NAV } from "@/lib/site";
import { OpenStatus } from "./OpenStatus";

/** The oval that hangs over the door on Buena Vista. */
export function Sign({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 36" aria-hidden>
      <defs>
        <clipPath id="sign-oval"><ellipse cx="30" cy="18" rx="28" ry="16" /></clipPath>
      </defs>
      <g clipPath="url(#sign-oval)">
        <path fill="#12693a" d="M0 0h21v36H0z" />
        <path fill="#fff" d="M21 0h18v36H21z" />
        <path fill="#c4161c" d="M39 0h21v36H39z" />
      </g>
      <ellipse cx="30" cy="18" rx="28" ry="16" fill="none" stroke="#fff" strokeWidth="2.5" />
    </svg>
  );
}

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="wordmark" aria-label="Il Localetto Rossi, home" onClick={onClick}>
      <Sign className="wordmark-sign" />
      <span>Il Localetto Rossi</span>
    </Link>
  );
}

const PAGES = [...NAV, { label: "Reservations", href: "/reservations" }];

export function Header() {
  const path = usePathname();
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  useEffect(() => { ref.current?.close(); }, [path]);

  return (
    <header className="hdr">
      <Wordmark />
      <nav className="hdr-nav" aria-label="Primary">
        {PAGES.map((n) => (
          <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>
        ))}
      </nav>
      <div className="hdr-act">
        <a className="hdr-tel" href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
        <a className="btn-r btn-white" href={BUSINESS.ordering.url} target="_blank" rel="noopener noreferrer">Order pickup</a>
        <button type="button" className="hdr-burger" aria-label="Open menu" aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>
          <span /><span />
        </button>
      </div>

      <dialog ref={ref} className="sheet" aria-label="Site menu">
        <div className="sheet-top">
          <Wordmark onClick={close} />
          <button type="button" className="sheet-x" onClick={close} aria-label="Close menu"><span /><span /></button>
        </div>
        <nav aria-label="Primary, phone">
          {[...PAGES, { label: "Gallery", href: "/gallery" }].map((n) => (
            <Link key={n.href} href={n.href} onClick={close} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>
          ))}
        </nav>
        <div className="sheet-foot">
          <OpenStatus />
          <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
          <span>{BUSINESS.address.street}, {BUSINESS.address.note.toLowerCase().replace("unm", "UNM")}</span>
        </div>
      </dialog>
    </header>
  );
}

/** Thumb-reach actions on a phone: read, call, order. */
export function PhoneBar() {
  const path = usePathname();
  return (
    <nav className="bar" aria-label="Quick actions">
      <Link href="/menus" aria-current={path === "/menus" ? "page" : undefined}>Menu</Link>
      <a href={BUSINESS.phoneHref}>Call</a>
      <a className="bar-order" href={BUSINESS.ordering.url} target="_blank" rel="noopener noreferrer">Order pickup</a>
    </nav>
  );
}
