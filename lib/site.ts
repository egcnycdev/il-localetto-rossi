import business from "@/content/business.json";
import menu from "@/content/menu.json";

export const BUSINESS = business;
export const MENU = menu;

export const NAV = [
  { label: "Menu", href: "/menus" },
  { label: "Catering", href: "/catering" },
  { label: "Gift cards", href: "/gift-cards" },
  { label: "Our story", href: "/our-story" },
  { label: "Visit & hours", href: "/visit" },
] as const;

export const SITE_URL = "https://il-localetto-rossi.vercel.app";

export function money(n: number): string {
  return `$${n.toFixed(n % 1 === 0 ? 0 : 2)}`;
}
