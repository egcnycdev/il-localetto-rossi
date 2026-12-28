import { BUSINESS } from "@/lib/site";

/** Opening hours as minutes from midnight, Sunday first. Mirrors content/business.json. */
export const WEEK: { day: string; open: number; close: number }[] = [
  { day: "Sunday", open: 11 * 60, close: 21 * 60 },
  { day: "Monday", open: 12 * 60, close: 21 * 60 },
  { day: "Tuesday", open: 11 * 60, close: 21 * 60 },
  { day: "Wednesday", open: 11 * 60, close: 21 * 60 },
  { day: "Thursday", open: 11 * 60, close: 21 * 60 },
  { day: "Friday", open: 11 * 60, close: 22 * 60 },
  { day: "Saturday", open: 11 * 60, close: 22 * 60 },
];

/** Which row of BUSINESS.hours a weekday (0 = Sunday) falls in. */
export const HOURS_ROW = [3, 0, 1, 1, 1, 2, 2];
export const HOURS = BUSINESS.hours;

export function clock(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`;
}

/** Weekday and minutes in Albuquerque, wherever the visitor is. */
export function nowInAlbuquerque(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver",
    weekday: "long",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return {
    day: WEEK.findIndex((d) => d.day === get("weekday")),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

export function status(date = new Date()): { open: boolean; text: string } {
  const { day, minutes } = nowInAlbuquerque(date);
  const today = WEEK[day];
  if (!today) return { open: false, text: "Open every day" };
  if (minutes >= today.open && minutes < today.close) {
    return { open: true, text: `Open now, until ${clock(today.close)}` };
  }
  if (minutes < today.open) return { open: false, text: `Opens today at ${clock(today.open)}` };
  return { open: false, text: `Opens tomorrow at ${clock(WEEK[(day + 1) % 7].open)}` };
}
