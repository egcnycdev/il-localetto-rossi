import type { ReactNode } from "react";
import { InboxIcon } from "./icons";

export function EmptyState({
  title,
  description,
  icon,
  action,
}: {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="ops-empty">
      <div className="ops-empty__icon">{icon ?? <InboxIcon />}</div>
      <div className="ops-empty__title">{title}</div>
      {description && <div className="ops-empty__desc">{description}</div>}
      {action && <div style={{ marginTop: 14 }}>{action}</div>}
    </div>
  );
}
