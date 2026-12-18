"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { OPS_MODULES, ROLE_LABEL, type OpsModule } from "@/lib/ops/rbac";
import type { Role } from "@/lib/ops/session";
import { MODULE_ICON, LogoutIcon } from "./icons";
import { OpsLogo } from "./OpsLogo";
import { logoutAction } from "@/app/ops/actions";

const GROUP_ORDER: OpsModule["group"][] = ["Operations", "Growth", "Back office"];

function initials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Sidebar({
  role,
  name,
  open,
  onClose,
}: {
  role: Role;
  name: string;
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const modules = OPS_MODULES.filter((m) => m.roles.includes(role));

  // Close the mobile drawer when the route changes.
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/ops" ? pathname === "/ops" : pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <div
        className="ops-sidebar-overlay"
        data-open={open ? "true" : "false"}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="ops-sidebar" data-open={open ? "true" : "false"} aria-label="Primary">
        <div className="ops-sidebar__brand">
          <OpsLogo tone="dark" />
          <div className="ops-sidebar__sub" style={{ marginTop: 10 }}>Operations Console</div>
        </div>

        <nav className="ops-nav" aria-label="Modules">
          {GROUP_ORDER.map((group) => {
            const items = modules.filter((m) => m.group === group);
            if (items.length === 0) return null;
            return (
              <div className="ops-nav__group" key={group}>
                <div className="ops-nav__grouptitle">{group}</div>
                {items.map((m) => {
                  const Icon = MODULE_ICON[m.icon];
                  const active = isActive(m.href);
                  const viewOnly = m.viewOnly?.includes(role);
                  return (
                    <Link
                      key={m.key}
                      href={m.href}
                      className="ops-nav__link"
                      aria-current={active ? "page" : undefined}
                    >
                      <Icon />
                      <span>{m.label}</span>
                      {viewOnly && <span className="ops-nav__viewonly">View</span>}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div className="ops-sidebar__foot">
          <div className="ops-user">
            <div className="ops-user__avatar" aria-hidden="true">
              {initials(name)}
            </div>
            <div>
              <div className="ops-user__name">{name}</div>
              <div className="ops-user__role">{ROLE_LABEL[role]}</div>
            </div>
          </div>
          <form action={logoutAction}>
            <button type="submit" className="ops-logout">
              <LogoutIcon />
              Sign out
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
