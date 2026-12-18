"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { ButtonLink } from "./Button";
import { NAV, BUSINESS } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{ background: "var(--color-ivory)", borderColor: "var(--color-rule)" }}
    >
      <div className="container-rossi flex items-center justify-between gap-6" style={{ paddingBlock: 18 }}>
        <Logo />

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="t-body relative py-1"
                style={{ color: "var(--color-espresso)", fontWeight: active ? 600 : 400 }}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden
                    className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                    style={{ background: "var(--color-terracotta)" }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href={BUSINESS.ordering.url} look="primary" external>
            {BUSINESS.ordering.label}
          </ButtonLink>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-4 w-6" aria-hidden>
            <span
              className="absolute left-0 h-0.5 w-6 transition-all"
              style={{ background: "var(--color-espresso)", top: open ? 7 : 0, transform: open ? "rotate(45deg)" : "none" }}
            />
            <span
              className="absolute left-0 top-[7px] h-0.5 w-6 transition-opacity"
              style={{ background: "var(--color-espresso)", opacity: open ? 0 : 1 }}
            />
            <span
              className="absolute left-0 h-0.5 w-6 transition-all"
              style={{ background: "var(--color-espresso)", bottom: open ? 7 : 0, transform: open ? "rotate(-45deg)" : "none" }}
            />
          </span>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Primary"
          className="lg:hidden border-t"
          style={{ background: "var(--color-ivory)", borderColor: "var(--color-rule)" }}
        >
          <ul className="container-rossi flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="t-subheading block py-3"
                  style={{ fontSize: 22 }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <ButtonLink href={BUSINESS.ordering.url} look="primary" external className="w-full">
                {BUSINESS.ordering.label}
              </ButtonLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
