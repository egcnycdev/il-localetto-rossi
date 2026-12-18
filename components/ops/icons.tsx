import type { SVGProps, ReactElement } from "react";
import type { IconKey } from "@/lib/ops/rbac";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  viewBox: "0 0 24 24",
  width: 18,
  height: 18,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});

export function DashboardIcon(p: IconProps) {
  return (<svg {...base(p)}><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg>);
}
export function OrdersIcon(p: IconProps) {
  return (<svg {...base(p)}><path d="M4 6h16M4 6l1.5 12.5A1.5 1.5 0 0 0 7 20h10a1.5 1.5 0 0 0 1.5-1.5L20 6" /><path d="M9 10v4M15 10v4" /></svg>);
}
export function ReservationsIcon(p: IconProps) {
  return (<svg {...base(p)}><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4M16 2v4" /><path d="M8 14h4" /></svg>);
}
export function TeamIcon(p: IconProps) {
  return (<svg {...base(p)}><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M16 5.5a3 3 0 0 1 0 5.8M21 20a6 6 0 0 0-5-5.9" /></svg>);
}
export function CateringIcon(p: IconProps) {
  return (<svg {...base(p)}><path d="M4 18h16" /><path d="M12 6a6 6 0 0 1 6 6H6a6 6 0 0 1 6-6Z" /><path d="M12 6V4" /><path d="M3 21h18" /></svg>);
}
export function InventoryIcon(p: IconProps) {
  return (<svg {...base(p)}><path d="M3 7l9-4 9 4-9 4-9-4Z" /><path d="M3 7v10l9 4 9-4V7" /><path d="M12 11v10" /></svg>);
}
export function IntegrationsIcon(p: IconProps) {
  return (<svg {...base(p)}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><path d="M17.5 14v-1M14 17.5h-1" /><circle cx="17.5" cy="17.5" r="3" /></svg>);
}
export function MarketingIcon(p: IconProps) {
  return (<svg {...base(p)}><path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1Z" /><path d="M16 9a4 4 0 0 1 0 6" /><path d="M19 6.5a7 7 0 0 1 0 11" /></svg>);
}
export function FinancialsIcon(p: IconProps) {
  return (<svg {...base(p)}><path d="M4 19V5" /><path d="M4 19h16" /><path d="M8 16l4-5 3 3 4-6" /></svg>);
}

export const MODULE_ICON: Record<IconKey, (p: IconProps) => ReactElement> = {
  dashboard: DashboardIcon,
  orders: OrdersIcon,
  reservations: ReservationsIcon,
  team: TeamIcon,
  catering: CateringIcon,
  inventory: InventoryIcon,
  integrations: IntegrationsIcon,
  marketing: MarketingIcon,
  financials: FinancialsIcon,
};

// --- Utility icons ---
export function InfoIcon(p: IconProps) {
  return (<svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>);
}
export function AlertIcon(p: IconProps) {
  return (<svg {...base(p)}><path d="M12 3 2 20h20L12 3Z" /><path d="M12 10v4M12 17h.01" /></svg>);
}
export function CheckIcon(p: IconProps) {
  return (<svg {...base(p)}><path d="M20 6 9 17l-5-5" /></svg>);
}
export function XIcon(p: IconProps) {
  return (<svg {...base(p)}><path d="M18 6 6 18M6 6l12 12" /></svg>);
}
export function ClockIcon(p: IconProps) {
  return (<svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
}
export function LogoutIcon(p: IconProps) {
  return (<svg {...base(p)}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5M21 12H9" /></svg>);
}
export function MenuIcon(p: IconProps) {
  return (<svg {...base(p)}><path d="M3 6h18M3 12h18M3 18h18" /></svg>);
}
export function InboxIcon(p: IconProps) {
  return (<svg {...base(p)}><path d="M4 13h4l2 3h4l2-3h4" /><path d="M4 13 6 5h12l2 8v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5Z" /></svg>);
}
