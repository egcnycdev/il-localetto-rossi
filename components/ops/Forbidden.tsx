import Link from "next/link";
import { ROLE_LABEL } from "@/lib/ops/rbac";
import type { Role } from "@/lib/ops/session";

export function Forbidden({ role, moduleLabel }: { role: Role; moduleLabel: string }) {
  return (
    <div className="ops-forbidden" role="alert">
      <div className="ops-forbidden__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="10" width="16" height="10" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          <path d="M12 14v3" />
        </svg>
      </div>
      <h1 className="ops-forbidden__title">Access restricted</h1>
      <p className="ops-forbidden__desc">
        The <strong>{moduleLabel}</strong> module isn&apos;t available to the{" "}
        <strong>{ROLE_LABEL[role]}</strong> role. If you need access, ask an owner to adjust your
        permissions.
      </p>
      <div style={{ marginTop: 18 }}>
        <Link href="/ops" className="ops-btn">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
