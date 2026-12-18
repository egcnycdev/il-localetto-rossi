import type { BarDatum } from "@/components/ops/Charts";

export interface PnlLine {
  label: string;
  amount: number;
  note?: string;
}

// Current month P&L snapshot (sample).
export const PNL_MONTH = "December 2026 (month-to-date)";

export const PNL_REVENUE = 184200;

export const PNL_LINES: PnlLine[] = [
  { label: "Food & beverage sales", amount: 171400 },
  { label: "Catering", amount: 12800, note: "8 events" },
];

export interface CostLine {
  label: string;
  amount: number;
  pctOfRevenue: number;
}

export const PNL_COSTS: CostLine[] = [
  { label: "Cost of goods sold (COGS)", amount: 57840, pctOfRevenue: 31.4 },
  { label: "Labor", amount: 55260, pctOfRevenue: 30.0 },
  { label: "Occupancy (rent, utilities)", amount: 18420, pctOfRevenue: 10.0 },
  { label: "Operating expenses", amount: 22100, pctOfRevenue: 12.0 },
];

export const PNL_NET = PNL_REVENUE - PNL_COSTS.reduce((s, c) => s + c.amount, 0);
export const PNL_NET_MARGIN = (PNL_NET / PNL_REVENUE) * 100;

export interface MonthSummary {
  month: string;
  revenue: number;
  cost: number;
}

export const MONTHLY: MonthSummary[] = [
  { month: "Jul", revenue: 162000, cost: 139000 },
  { month: "Aug", revenue: 168500, cost: 142800 },
  { month: "Sep", revenue: 159200, cost: 138100 },
  { month: "Oct", revenue: 176400, cost: 149600 },
  { month: "Nov", revenue: 181900, cost: 152300 },
  { month: "Dec", revenue: 184200, cost: 153620 },
];

export const REVENUE_BARS: BarDatum[] = MONTHLY.map((m) => ({
  label: m.month,
  value: m.revenue,
  display: `$${(m.revenue / 1000).toFixed(0)}k`,
}));

export const COST_BARS: BarDatum[] = MONTHLY.map((m) => ({
  label: m.month,
  value: m.cost,
  display: `$${(m.cost / 1000).toFixed(0)}k`,
  muted: true,
}));
