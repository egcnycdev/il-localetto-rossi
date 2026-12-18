import type { StatusVariant } from "@/components/ops/StatusBadge";

export type StaffStatus = "on-shift" | "scheduled" | "off" | "on-leave";

export const STAFF_STATUS_META: Record<StaffStatus, { label: string; variant: StatusVariant }> = {
  "on-shift": { label: "On shift", variant: "success" },
  scheduled: { label: "Scheduled", variant: "info" },
  off: { label: "Off", variant: "neutral" },
  "on-leave": { label: "On leave", variant: "warning" },
};

export interface StaffMember {
  name: string;
  role: string;
  status: StaffStatus;
  phone: string;
}

export const STAFF: StaffMember[] = [
  { name: "Rosa Marino", role: "Owner / GM", status: "on-shift", phone: "ext. 101" },
  { name: "Dario Greco", role: "Floor Manager", status: "on-shift", phone: "ext. 102" },
  { name: "Marco Russo", role: "Head Chef", status: "on-shift", phone: "ext. 110" },
  { name: "Elena Costa", role: "Sous Chef", status: "on-shift", phone: "ext. 111" },
  { name: "Lucia Ferri", role: "Server", status: "on-shift", phone: "ext. 120" },
  { name: "Tomas Vargas", role: "Server", status: "scheduled", phone: "ext. 121" },
  { name: "Aisha Khan", role: "Server", status: "scheduled", phone: "ext. 122" },
  { name: "Ben Ortiz", role: "Line Cook", status: "on-shift", phone: "ext. 112" },
  { name: "Priya Nair", role: "Line Cook", status: "off", phone: "ext. 113" },
  { name: "Sam Whitfield", role: "Host", status: "scheduled", phone: "ext. 130" },
  { name: "Gina Lombardi", role: "Pastry", status: "on-leave", phone: "ext. 114" },
  { name: "Carlos Mendez", role: "Dishwasher", status: "off", phone: "ext. 140" },
];

export const SCHEDULE_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export const SCHEDULE_SHIFTS = ["Open (10–4)", "Dinner (4–10)", "Close (8–11)"] as const;

export type ScheduleDay = (typeof SCHEDULE_DAYS)[number];
export type ScheduleShift = (typeof SCHEDULE_SHIFTS)[number];

// shift -> day -> assigned names
export const SCHEDULE: Record<ScheduleShift, Record<ScheduleDay, string[]>> = {
  "Open (10–4)": {
    Mon: ["Elena", "Ben"],
    Tue: ["Marco", "Ben"],
    Wed: ["Elena", "Priya"],
    Thu: ["Marco", "Ben"],
    Fri: ["Elena", "Ben", "Priya"],
    Sat: ["Marco", "Elena", "Ben"],
    Sun: ["Elena", "Priya"],
  },
  "Dinner (4–10)": {
    Mon: ["Lucia", "Tomas", "Marco"],
    Tue: ["Lucia", "Aisha", "Marco"],
    Wed: ["Lucia", "Tomas", "Aisha", "Marco"],
    Thu: ["Tomas", "Aisha", "Marco"],
    Fri: ["Lucia", "Tomas", "Aisha", "Sam", "Marco"],
    Sat: ["Lucia", "Tomas", "Aisha", "Sam", "Marco"],
    Sun: ["Lucia", "Aisha", "Marco"],
  },
  "Close (8–11)": {
    Mon: ["Carlos"],
    Tue: ["Carlos"],
    Wed: ["Carlos", "Sam"],
    Thu: ["Carlos"],
    Fri: ["Carlos", "Sam"],
    Sat: ["Carlos", "Sam"],
    Sun: ["Carlos"],
  },
};
