"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { OPS_MODULES } from "@/lib/ops/rbac";
import type { Role } from "@/lib/ops/session";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

const TITLE_FALLBACK: Record<string, string> = {
  "/ops": "Dashboard",
  "/ops/login": "Sign in",
};

function titleFor(pathname: string): string {
  // Longest matching module href wins.
  const match = OPS_MODULES.filter((m) =>
    m.href === "/ops" ? pathname === "/ops" : pathname === m.href || pathname.startsWith(m.href + "/"),
  ).sort((a, b) => b.href.length - a.href.length)[0];
  return match?.label ?? TITLE_FALLBACK[pathname] ?? "Operations";
}

export function Shell({
  role,
  name,
  children,
}: {
  role: Role;
  name: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const title = useMemo(() => titleFor(pathname), [pathname]);

  const today = useMemo(
    () =>
      new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    [],
  );

  return (
    <div className="ops-root">
      <div className="ops-shell">
        <Sidebar role={role} name={name} open={open} onClose={() => setOpen(false)} />
        <div className="ops-main">
          <Topbar title={title} date={today} onMenu={() => setOpen(true)} />
          <main className="ops-content" id="ops-main">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
