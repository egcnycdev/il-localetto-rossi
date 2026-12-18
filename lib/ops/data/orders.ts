import type { StatusVariant } from "@/components/ops/StatusBadge";

export type OrderChannel = "pickup" | "dine-in" | "catering";
export type OrderStatus = "new" | "preparing" | "ready" | "completed" | "cancelled";

export interface Order {
  id: string;
  time: string; // HH:MM today
  customer: string;
  channel: OrderChannel;
  items: number;
  total: number;
  status: OrderStatus;
}

export const ORDER_STATUS_META: Record<OrderStatus, { label: string; variant: StatusVariant }> = {
  new: { label: "New", variant: "neutral" },
  preparing: { label: "Preparing", variant: "warning" },
  ready: { label: "Ready", variant: "info" },
  completed: { label: "Completed", variant: "success" },
  cancelled: { label: "Cancelled", variant: "danger" },
};

export const CHANNEL_LABEL: Record<OrderChannel, string> = {
  pickup: "Pickup",
  "dine-in": "Dine-in",
  catering: "Catering",
};

// Sample orders — modeled on a mid-week dinner service.
export const ORDERS: Order[] = [
  { id: "T-4821", time: "7:42 PM", customer: "Maria G.", channel: "dine-in", items: 4, total: 96.0, status: "preparing" },
  { id: "T-4820", time: "7:38 PM", customer: "Online pickup", channel: "pickup", items: 2, total: 41.0, status: "ready" },
  { id: "T-4819", time: "7:31 PM", customer: "Bianchi party", channel: "dine-in", items: 7, total: 184.5, status: "preparing" },
  { id: "T-4818", time: "7:24 PM", customer: "D. Romano", channel: "pickup", items: 3, total: 58.0, status: "completed" },
  { id: "T-4817", time: "7:15 PM", customer: "Walk-in", channel: "dine-in", items: 2, total: 47.0, status: "completed" },
  { id: "T-4816", time: "7:02 PM", customer: "UNM Dept. (lunch acct)", channel: "catering", items: 12, total: 540.0, status: "new" },
  { id: "T-4815", time: "6:58 PM", customer: "Online pickup", channel: "pickup", items: 1, total: 24.0, status: "completed" },
  { id: "T-4814", time: "6:49 PM", customer: "Ferraro table", channel: "dine-in", items: 5, total: 132.0, status: "completed" },
  { id: "T-4813", time: "6:41 PM", customer: "J. Park", channel: "pickup", items: 2, total: 38.0, status: "cancelled" },
  { id: "T-4812", time: "6:30 PM", customer: "Conti family", channel: "dine-in", items: 6, total: 151.0, status: "completed" },
  { id: "T-4811", time: "6:18 PM", customer: "Online pickup", channel: "pickup", items: 3, total: 63.0, status: "completed" },
  { id: "T-4810", time: "6:05 PM", customer: "Esposito table", channel: "dine-in", items: 4, total: 109.0, status: "completed" },
  { id: "T-4809", time: "5:52 PM", customer: "Greenberg (office)", channel: "catering", items: 9, total: 410.0, status: "completed" },
  { id: "T-4808", time: "5:40 PM", customer: "Walk-in", channel: "dine-in", items: 2, total: 44.0, status: "completed" },
];

export const RECENT_ORDERS = ORDERS.slice(0, 6);
