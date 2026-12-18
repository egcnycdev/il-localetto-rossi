import type { StatusVariant } from "@/components/ops/StatusBadge";

export type CateringStage = "new" | "quoted" | "confirmed" | "completed";

export const CATERING_STAGE_META: Record<CateringStage, { label: string; variant: StatusVariant }> = {
  new: { label: "New", variant: "info" },
  quoted: { label: "Quoted", variant: "warning" },
  confirmed: { label: "Confirmed", variant: "success" },
  completed: { label: "Completed", variant: "neutral" },
};

export const CATERING_STAGE_ORDER: CateringStage[] = ["new", "quoted", "confirmed", "completed"];

export interface CateringInquiry {
  id: string;
  client: string;
  eventDate: string;
  guests: number;
  menu: string; // real catering items from menu.json
  estValue: number;
  stage: CateringStage;
  contact: string;
}

export const CATERING_INQUIRIES: CateringInquiry[] = [
  { id: "C-118", client: "UNM Anderson School", eventDate: "Dec 22", guests: 40, menu: "House-Made Lasagna, Caesar, Tiramisu", estValue: 1180, stage: "new", contact: "Phone" },
  { id: "C-117", client: "Sandia Labs team lunch", eventDate: "Dec 20", guests: 25, menu: "Chicken Marsala, Caprese, Cannoli", estValue: 860, stage: "new", contact: "Phone" },
  { id: "C-116", client: "Private — Castellano", eventDate: "Jan 4", guests: 30, menu: "Pork Belly Risotto, Strawberry Burrata, Chocolate Cake", estValue: 1340, stage: "quoted", contact: "Phone" },
  { id: "C-115", client: "Downtown Law Office", eventDate: "Dec 19", guests: 18, menu: "Pasta alla Bolognese, Caesar", estValue: 640, stage: "quoted", contact: "Phone" },
  { id: "C-114", client: "Holiday Office Party — Greco Realty", eventDate: "Dec 21", guests: 50, menu: "Spaghetti & Meatballs, NM Green Chile Mac, Cheesecake", estValue: 1620, stage: "confirmed", contact: "Phone" },
  { id: "C-113", client: "Marino Family Reunion", eventDate: "Dec 28", guests: 35, menu: "Scampi, Caprese, Cannoli", estValue: 1150, stage: "confirmed", contact: "Phone" },
  { id: "C-112", client: "St. Pius Fundraiser", eventDate: "Dec 12", guests: 60, menu: "Chicken Parmesan Romano, Caesar, Tiramisu", estValue: 1890, stage: "completed", contact: "Phone" },
  { id: "C-111", client: "Rotary Club Luncheon", eventDate: "Dec 8", guests: 28, menu: "Salmone della Casa, Strawberry Burrata", estValue: 980, stage: "completed", contact: "Phone" },
];
