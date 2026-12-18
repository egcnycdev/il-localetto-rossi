import business from "@/content/business.json";
import menu from "@/content/menu.json";

export const BUSINESS = business;
export const MENU = menu;

export const NAV = [
  { label: "Menu", href: "/menus" },
  { label: "Catering", href: "/catering" },
  { label: "Our story", href: "/our-story" },
  { label: "Visit & hours", href: "/visit" },
] as const;

export const FOOTER_EXPLORE = [
  { label: "Menus", href: "/menus" },
  { label: "Reservations", href: "/reservations" },
  { label: "Our Story", href: "/our-story" },
  { label: "Catering", href: "/catering" },
] as const;

export const FOOTER_MORE = [
  { label: "Gallery", href: "/gallery" },
  { label: "Visit", href: "/visit" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

export const SITE_URL = "https://il-localetto-rossi.vercel.app";

export function money(n: number): string {
  return `$${n.toFixed(n % 1 === 0 ? 0 : 2)}`;
}
