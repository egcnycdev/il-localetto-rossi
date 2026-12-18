import type { StatusVariant } from "@/components/ops/StatusBadge";

export interface ChannelRow {
  channel: string;
  sessions: number;
  orders: number;
  revenue: number;
  roas: number | null; // null = organic / non-paid
}

export const MARKETING_CHANNELS: ChannelRow[] = [
  { channel: "Google (organic)", sessions: 8420, orders: 214, revenue: 11360, roas: null },
  { channel: "Google Ads", sessions: 3110, orders: 98, revenue: 5240, roas: 4.2 },
  { channel: "Instagram (organic)", sessions: 2980, orders: 61, revenue: 3180, roas: null },
  { channel: "Meta Ads", sessions: 2240, orders: 72, revenue: 3920, roas: 3.1 },
  { channel: "Direct", sessions: 1870, orders: 140, revenue: 7610, roas: null },
  { channel: "Yelp", sessions: 1240, orders: 44, revenue: 2290, roas: null },
  { channel: "Email (Mailchimp)", sessions: 910, orders: 58, revenue: 3010, roas: 11.4 },
];

export type CampaignStatus = "active" | "scheduled" | "ended";

export const CAMPAIGN_STATUS_META: Record<CampaignStatus, { label: string; variant: StatusVariant }> = {
  active: { label: "Active", variant: "success" },
  scheduled: { label: "Scheduled", variant: "info" },
  ended: { label: "Ended", variant: "neutral" },
};

export interface Campaign {
  name: string;
  channel: string;
  status: CampaignStatus;
  spend: number;
  revenue: number;
  period: string;
}

export const CAMPAIGNS: Campaign[] = [
  { name: "UNM Student Lunch Special", channel: "Meta Ads", status: "active", spend: 640, revenue: 2180, period: "Dec 1–31" },
  { name: "Holiday Panettone Pre-order", channel: "Email", status: "active", spend: 0, revenue: 1890, period: "Dec 5–24" },
  { name: "Catering for the Holidays", channel: "Google Ads", status: "active", spend: 820, revenue: 3460, period: "Nov 15–Dec 31" },
  { name: "Date Night at Rossi", channel: "Meta Ads", status: "scheduled", spend: 0, revenue: 0, period: "Starts Jan 2" },
  { name: "Grand Reopening", channel: "Google Ads", status: "ended", spend: 1200, revenue: 6050, period: "Oct 1–31" },
];

// Daily sessions, last 14 days.
export const TRAFFIC_TREND: number[] = [
  720, 760, 810, 940, 1020, 1180, 1340, 980, 1010, 1120, 1260, 1410, 1380, 1520,
];
