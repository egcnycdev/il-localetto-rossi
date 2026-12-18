import type { StatusVariant } from "@/components/ops/StatusBadge";

export type ReservationSource = "phone" | "online";
export type ReservationStatus = "confirmed" | "seated" | "pending" | "cancelled" | "no-show";

export interface Reservation {
  id: string;
  name: string;
  party: number;
  date: string;
  time: string;
  source: ReservationSource;
  status: ReservationStatus;
  note?: string;
}

export const RES_STATUS_META: Record<ReservationStatus, { label: string; variant: StatusVariant }> = {
  confirmed: { label: "Confirmed", variant: "success" },
  seated: { label: "Seated", variant: "info" },
  pending: { label: "Pending", variant: "warning" },
  cancelled: { label: "Cancelled", variant: "danger" },
  "no-show": { label: "No-show", variant: "danger" },
};

export const SOURCE_LABEL: Record<ReservationSource, string> = {
  phone: "Phone",
  online: "Online",
};

export const RESERVATIONS: Reservation[] = [
  { id: "R-2201", name: "Alvarez", party: 2, date: "Tonight", time: "6:30 PM", source: "phone", status: "seated" },
  { id: "R-2202", name: "Bianchi", party: 7, date: "Tonight", time: "7:00 PM", source: "phone", status: "seated", note: "Birthday — cannoli on the house" },
  { id: "R-2203", name: "UNM Faculty", party: 10, date: "Tonight", time: "7:30 PM", source: "phone", status: "confirmed", note: "Prefers the back room" },
  { id: "R-2204", name: "Nguyen", party: 4, date: "Tonight", time: "8:00 PM", source: "phone", status: "confirmed" },
  { id: "R-2205", name: "Romano", party: 2, date: "Tonight", time: "8:15 PM", source: "phone", status: "pending", note: "Call-back to confirm" },
  { id: "R-2206", name: "Castellano", party: 6, date: "Tomorrow", time: "6:00 PM", source: "phone", status: "confirmed", note: "Anniversary" },
  { id: "R-2207", name: "Park", party: 3, date: "Tomorrow", time: "7:15 PM", source: "online", status: "pending", note: "Waitlist request via website form" },
  { id: "R-2208", name: "Greenberg", party: 2, date: "Tomorrow", time: "7:45 PM", source: "phone", status: "confirmed" },
  { id: "R-2209", name: "Ferraro", party: 5, date: "Fri", time: "6:30 PM", source: "phone", status: "confirmed", note: "High chair needed" },
  { id: "R-2210", name: "Walsh", party: 2, date: "Fri", time: "8:30 PM", source: "phone", status: "cancelled" },
  { id: "R-2211", name: "Delgado", party: 8, date: "Sat", time: "7:00 PM", source: "phone", status: "confirmed", note: "Set menu discussed by phone" },
  { id: "R-2212", name: "O'Brien", party: 2, date: "Sat", time: "8:00 PM", source: "phone", status: "pending" },
];
