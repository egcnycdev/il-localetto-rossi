import type { StatusVariant } from "@/components/ops/StatusBadge";

export type IntegrationStatus = "connected" | "not-connected" | "action-needed";

export interface Integration {
  key: string;
  name: string;
  category: string;
  status: IntegrationStatus;
  lastSync: string;
  description: string;
  logo: string; // short mark for the tile
}

export const INT_STATUS_META: Record<IntegrationStatus, { label: string; variant: StatusVariant }> = {
  connected: { label: "Connected", variant: "success" },
  "not-connected": { label: "Not connected", variant: "neutral" },
  "action-needed": { label: "Action needed", variant: "warning" },
};

export const INTEGRATIONS: Integration[] = [
  {
    key: "toast",
    name: "Toast POS & Online Ordering",
    category: "Point of sale",
    status: "connected",
    lastSync: "Synced 2 min ago",
    description: "Orders, menu and sales mirror in read-only. Live ordering is handled on Toast.",
    logo: "TO",
  },
  {
    key: "tables",
    name: "OpenTable / Toast Tables",
    category: "Reservations",
    status: "not-connected",
    lastSync: "Never",
    description: "Online booking is not connected. Reservations are taken by phone and logged manually.",
    logo: "OT",
  },
  {
    key: "gbp",
    name: "Google Business Profile",
    category: "Listings",
    status: "connected",
    lastSync: "Synced 1 hr ago",
    description: "Hours, reviews and map listing. Reflects business.json hours.",
    logo: "G",
  },
  {
    key: "meta",
    name: "Meta / Instagram",
    category: "Social",
    status: "action-needed",
    lastSync: "Token expires in 3 days",
    description: "Post insights and ad performance. Access token needs re-authorization.",
    logo: "IG",
  },
  {
    key: "mailchimp",
    name: "Mailchimp",
    category: "Email marketing",
    status: "connected",
    lastSync: "Synced 6 hr ago",
    description: "Newsletter list and campaign stats. ~2,400 subscribers.",
    logo: "MC",
  },
  {
    key: "quickbooks",
    name: "QuickBooks Online",
    category: "Accounting",
    status: "not-connected",
    lastSync: "Never",
    description: "Financial sync for P&L and payroll export. Not yet linked.",
    logo: "QB",
  },
];
