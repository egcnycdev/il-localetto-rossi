import type { ReactElement } from "react";
import { CheckIcon, ClockIcon, AlertIcon, XIcon, InfoIcon } from "./icons";

export type StatusVariant = "success" | "warning" | "danger" | "info" | "neutral";

const ICONS: Record<StatusVariant, (p: { className?: string }) => ReactElement> = {
  success: CheckIcon,
  warning: ClockIcon,
  danger: AlertIcon,
  info: InfoIcon,
  neutral: XIcon,
};

/**
 * Status is NEVER color-only: every badge pairs its color with a text label
 * and a shape (dot) + optional icon so it reads without color perception.
 */
export function StatusBadge({
  variant,
  label,
  withIcon = false,
}: {
  variant: StatusVariant;
  label: string;
  withIcon?: boolean;
}) {
  const Icon = ICONS[variant];
  return (
    <span className={`ops-badge ops-badge--${variant}`}>
      {withIcon ? <Icon /> : <span className="ops-badge__dot" aria-hidden="true" />}
      {label}
    </span>
  );
}
