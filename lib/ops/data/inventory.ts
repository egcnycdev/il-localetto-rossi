import type { StatusVariant } from "@/components/ops/StatusBadge";

export type StockStatus = "ok" | "low" | "out";

export interface StockItem {
  name: string;
  category: string;
  unit: string;
  onHand: number;
  par: number;
  costPerUnit: number;
}

export const STOCK_STATUS_META: Record<StockStatus, { label: string; variant: StatusVariant }> = {
  ok: { label: "In stock", variant: "success" },
  low: { label: "Low", variant: "warning" },
  out: { label: "Out", variant: "danger" },
};

export function stockStatus(item: StockItem): StockStatus {
  if (item.onHand <= 0) return "out";
  if (item.onHand < item.par) return "low";
  return "ok";
}

export const STOCK: StockItem[] = [
  { name: "00 Flour", category: "Dry goods", unit: "lb", onHand: 120, par: 80, costPerUnit: 0.85 },
  { name: "San Marzano Tomatoes", category: "Pantry", unit: "#10 can", onHand: 6, par: 18, costPerUnit: 6.2 },
  { name: "Fresh Mozzarella", category: "Dairy", unit: "lb", onHand: 14, par: 20, costPerUnit: 5.5 },
  { name: "Parmigiano Reggiano", category: "Dairy", unit: "lb", onHand: 9, par: 8, costPerUnit: 16.0 },
  { name: "Atlantic Salmon (8oz)", category: "Seafood", unit: "fillet", onHand: 0, par: 24, costPerUnit: 6.9 },
  { name: "Shrimp (16/20)", category: "Seafood", unit: "lb", onHand: 11, par: 15, costPerUnit: 12.5 },
  { name: "Ribeye (10oz)", category: "Meat", unit: "steak", onHand: 18, par: 12, costPerUnit: 11.8 },
  { name: "Pork Belly", category: "Meat", unit: "lb", onHand: 7, par: 10, costPerUnit: 7.2 },
  { name: "Ground Italian Sausage", category: "Meat", unit: "lb", onHand: 22, par: 16, costPerUnit: 4.4 },
  { name: "Campanelle Pasta", category: "Dry goods", unit: "lb", onHand: 40, par: 30, costPerUnit: 1.6 },
  { name: "Gnocchi (hand-rolled)", category: "Prep", unit: "lb", onHand: 4, par: 12, costPerUnit: 2.9 },
  { name: "Burrata", category: "Dairy", unit: "ball", onHand: 10, par: 24, costPerUnit: 3.1 },
  { name: "NM Green Chile (roasted)", category: "Produce", unit: "lb", onHand: 15, par: 10, costPerUnit: 3.8 },
  { name: "Wild Mushroom Mix", category: "Produce", unit: "lb", onHand: 3, par: 8, costPerUnit: 9.5 },
  { name: "Heavy Cream", category: "Dairy", unit: "qt", onHand: 20, par: 14, costPerUnit: 3.4 },
  { name: "Lavazza Coffee", category: "Beverage", unit: "lb", onHand: 12, par: 8, costPerUnit: 8.5 },
];

export const LOW_STOCK = STOCK.filter((i) => stockStatus(i) !== "ok");

// Food cost against real menu dishes/prices (menu.json).
export interface DishCost {
  dish: string;
  menuPrice: number;
  plateCost: number;
}

export const DISH_COSTS: DishCost[] = [
  { dish: "Frutti Di Mare", menuPrice: 34.0, plateCost: 13.6 },
  { dish: "Mario's Steak Frites", menuPrice: 32.0, plateCost: 12.2 },
  { dish: "Lobster Ravioli", menuPrice: 29.0, plateCost: 11.9 },
  { dish: "Salmone Della Casa", menuPrice: 26.0, plateCost: 8.8 },
  { dish: "House Made Lasagna", menuPrice: 24.0, plateCost: 6.5 },
  { dish: "Shrimp & Crab Mac & Cheese", menuPrice: 24.0, plateCost: 8.2 },
  { dish: "Chicken Carbonara", menuPrice: 22.0, plateCost: 5.7 },
  { dish: "Chicken Parmesan Romano", menuPrice: 22.0, plateCost: 6.0 },
  { dish: "Spaghetti & Meatballs", menuPrice: 19.0, plateCost: 4.2 },
  { dish: "Pasta Alla Bolognese", menuPrice: 20.0, plateCost: 4.8 },
];

export function dishFoodCostPct(d: DishCost): number {
  return (d.plateCost / d.menuPrice) * 100;
}

export const FOOD_COST_SUMMARY = {
  targetCogsPct: 30,
  periodCogsPct: 31.4,
  periodPurchases: 42180,
  periodUsage: 40920,
  wastePct: 2.8,
};
