"use client";

import { MenuIcon } from "./icons";

export function Topbar({
  title,
  sub,
  date,
  onMenu,
}: {
  title: string;
  sub?: string;
  date: string;
  onMenu: () => void;
}) {
  return (
    <header className="ops-topbar">
      <button type="button" className="ops-menu-btn" onClick={onMenu} aria-label="Open navigation menu">
        <MenuIcon />
      </button>
      <div>
        <div className="ops-topbar__title">{title}</div>
        {sub && <div className="ops-topbar__sub">{sub}</div>}
      </div>
      <div className="ops-topbar__right">
        <span className="ops-topbar__date">{date}</span>
        <span className="ops-env-pill" title="All data shown is illustrative sample data">
          Sample data
        </span>
      </div>
    </header>
  );
}
