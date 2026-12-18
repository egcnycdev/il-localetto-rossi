import type { BarDatum } from "@/components/ops/Charts";

export const DASHBOARD_KPIS = {
  todaySales: 7840,
  todaySalesDelta: { value: "8.2%", direction: "up" as const },
  orders: 142,
  ordersDelta: { value: "5 vs last Wed", direction: "up" as const },
  covers: 318,
  avgCheck: 55.2,
  avgCheckDelta: { value: "1.4%", direction: "down" as const },
  topItem: "House Made Lasagna",
  topItemCount: 23,
};

// Sales by day, last 7 days (today in progress → muted bar).
export const SALES_BY_DAY: BarDatum[] = [
  { label: "Thu", value: 6120, display: "$6.1k" },
  { label: "Fri", value: 9240, display: "$9.2k" },
  { label: "Sat", value: 10880, display: "$10.9k" },
  { label: "Sun", value: 7960, display: "$8.0k" },
  { label: "Mon", value: 5210, display: "$5.2k" },
  { label: "Tue", value: 6740, display: "$6.7k" },
  { label: "Wed", value: 7840, display: "$7.8k", muted: true },
];

export const TOP_ITEMS_TODAY = [
  { name: "House Made Lasagna", qty: 23, revenue: 552 },
  { name: "Chicken Carbonara", qty: 19, revenue: 418 },
  { name: "Spaghetti & Meatballs", qty: 17, revenue: 323 },
  { name: "Chicken Parmesan Romano", qty: 14, revenue: 308 },
  { name: "Creme Brule", qty: 21, revenue: 189 },
];
