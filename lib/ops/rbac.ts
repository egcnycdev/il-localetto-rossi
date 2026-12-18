import type { Role } from "./session";

export type ModuleKey =
  | "dashboard"
  | "orders"
  | "reservations"
  | "team"
  | "catering"
  | "inventory"
  | "integrations"
  | "marketing"
  | "financials";

export type IconKey = ModuleKey;

export interface OpsModule {
  key: ModuleKey;
  label: string;
  href: string;
  icon: IconKey;
  group: "Operations" | "Growth" | "Back office";
  roles: Role[];
  /** For roles that can see but not act — surfaced as a "View only" tag. */
  viewOnly?: Role[];
}

// Single source of truth for navigation + access control.
export const OPS_MODULES: OpsModule[] = [
  { key: "dashboard", label: "Dashboard", href: "/ops", icon: "dashboard", group: "Operations", roles: ["owner", "manager", "staff"] },
  { key: "orders", label: "Orders", href: "/ops/orders", icon: "orders", group: "Operations", roles: ["owner", "manager", "staff"] },
  { key: "reservations", label: "Reservations", href: "/ops/reservations", icon: "reservations", group: "Operations", roles: ["owner", "manager", "staff"] },
  { key: "team", label: "Team & scheduling", href: "/ops/team", icon: "team", group: "Operations", roles: ["owner", "manager", "staff"], viewOnly: ["staff"] },
  { key: "catering", label: "Catering", href: "/ops/catering", icon: "catering", group: "Operations", roles: ["owner", "manager", "staff"], viewOnly: ["staff"] },
  { key: "integrations", label: "Integrations", href: "/ops/integrations", icon: "integrations", group: "Growth", roles: ["owner", "manager"] },
  { key: "marketing", label: "Marketing", href: "/ops/marketing", icon: "marketing", group: "Growth", roles: ["owner", "manager"] },
  { key: "inventory", label: "Inventory & food cost", href: "/ops/inventory", icon: "inventory", group: "Back office", roles: ["owner", "manager"] },
  { key: "financials", label: "Financials", href: "/ops/financials", icon: "financials", group: "Back office", roles: ["owner"] },
];

export function canAccess(key: ModuleKey, role: Role): boolean {
  const mod = OPS_MODULES.find((m) => m.key === key);
  return mod ? mod.roles.includes(role) : false;
}

export function isViewOnly(key: ModuleKey, role: Role): boolean {
  const mod = OPS_MODULES.find((m) => m.key === key);
  return mod?.viewOnly?.includes(role) ?? false;
}

export function modulesForRole(role: Role): OpsModule[] {
  return OPS_MODULES.filter((m) => m.roles.includes(role));
}

export const ROLE_LABEL: Record<Role, string> = {
  owner: "Owner",
  manager: "Manager",
  staff: "Staff",
};
