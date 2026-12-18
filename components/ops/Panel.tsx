import type { ReactNode } from "react";

export function Panel({
  title,
  sub,
  action,
  flush = false,
  children,
}: {
  title?: string;
  sub?: string;
  action?: ReactNode;
  flush?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="ops-panel">
      {(title || action) && (
        <div className="ops-panel__head">
          <div>
            {title && <div className="ops-panel__title">{title}</div>}
            {sub && <div className="ops-panel__sub">{sub}</div>}
          </div>
          {action && <div style={{ marginLeft: "auto" }}>{action}</div>}
        </div>
      )}
      <div className={flush ? "ops-panel__body ops-panel__body--flush" : "ops-panel__body"}>
        {children}
      </div>
    </section>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="ops-pagehead">
      {eyebrow && <div className="ops-pagehead__eyebrow">{eyebrow}</div>}
      <h1 className="ops-pagehead__title">{title}</h1>
      {description && <p className="ops-pagehead__desc">{description}</p>}
    </div>
  );
}
