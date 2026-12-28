import { MENU } from "@/lib/site";

export type Item = { name: string; price: number; priceFrom?: boolean; desc?: string; outOfStock?: boolean };
export type Section = { id: string; title: string; note?: string; items: Item[]; compact?: boolean };

/** Spelling only. Dishes and prices stay exactly as the restaurant lists them. */
const SPELLING: Record<string, string> = {
  "Creme Brule": "Crème Brûlée",
  "Grounded Sausage": "Ground Sausage",
  "10 Oz. Rib Eye": "10 oz. Rib Eye",
};
const tidy = (items: Item[]) => items.map((i) => ({ ...i, name: SPELLING[i.name] ?? i.name }));
const cat = (name: string) => tidy((MENU.categories.find((c) => c.name === name)?.items ?? []) as Item[]);

const DESSERT_FEE = "Outside Dessert Fee";
export const dessertFee = cat("Desserts").find((i) => i.name === DESSERT_FEE)?.price;

export const SECTIONS: Section[] = [
  { id: "chef", title: "Chef specials", items: cat("Chef Specials") },
  { id: "appetizers", title: "Appetizers", items: cat("Appetizers") },
  { id: "zuppa", title: "Zuppa & insalate", items: cat("Zuppa & Insalate") },
  { id: "classics", title: "Classic dishes", items: cat("Classic Dishes") },
  { id: "mains", title: "Main courses", items: cat("Main Courses") },
  { id: "your-pasta", title: "Build your own pasta", note: "Choose your pasta.", items: cat("Build Your Own Pasta"), compact: true },
  { id: "add", title: "Add a protein", items: cat("Protein Add-ons"), compact: true },
  { id: "dolci", title: "Dolci", items: cat("Desserts").filter((i) => i.name !== DESSERT_FEE) },
  { id: "drinks", title: "Drinks", items: cat("Beverages"), compact: true },
  { id: "kids", title: "For the kids", items: cat("Kids Menu"), compact: true },
  { id: "lunch", title: "Lunch", note: "Not on every day. Call to ask what’s on for lunch today.", items: tidy(MENU.lunch.categories.flatMap((c) => c.items) as Item[]), compact: true },
];

export const TRAYS = MENU.catering.categories as { name: string; items: Item[] }[];

export function price(n: number) {
  return n % 1 === 0 ? String(n) : n.toFixed(2);
}
export function find(name: string): Item {
  for (const s of SECTIONS) {
    const hit = s.items.find((i) => i.name === name);
    if (hit) return hit;
  }
  throw new Error(`Not on the menu: ${name}`);
}
export const lowest = (s: { items: Item[] }) => Math.min(...s.items.map((i) => i.price));
