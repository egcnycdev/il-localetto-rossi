"use client";

import { useId, useState } from "react";
import { money } from "@/lib/site";

type Item = { name: string; price?: number; priceFrom?: boolean; desc?: string; outOfStock?: boolean };
type Category = { name: string; note?: string; items: Item[] };
export type MenuGroup = { id: string; label: string; categories: Category[] };

function Price({ item }: { item: Item }) {
  if (item.outOfStock) return <span className="t-small" style={{ color: "var(--color-soft)" }}>Out of stock</span>;
  if (item.price == null) return null;
  return (
    <span className="t-body whitespace-nowrap tabular-nums" style={{ fontVariantNumeric: "tabular-nums" }}>
      {item.priceFrom ? "from " : ""}{money(item.price)}
    </span>
  );
}

function CategoryBlock({ category }: { category: Category }) {
  return (
    <section className="mt-10 first:mt-0">
      <h3 className="t-label" style={{ color: "var(--color-brass)" }}>{category.name}</h3>
      {category.note && <p className="t-small mt-2" style={{ color: "var(--color-soft)" }}>{category.note}</p>}
      <ul className="mt-5 divide-y" style={{ borderColor: "var(--color-rule)" }}>
        {category.items.map((item) => (
          <li key={item.name} className="flex items-start justify-between gap-6 border-b py-4" style={{ borderColor: "var(--color-rule)" }}>
            <div className="min-w-0">
              <p className="t-body" style={{ fontWeight: 500, opacity: item.outOfStock ? 0.55 : 1 }}>{item.name}</p>
              {item.desc && <p className="t-small mt-1 max-w-[52ch]" style={{ color: "var(--color-soft)" }}>{item.desc}</p>}
            </div>
            <Price item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function MenuTabs({ groups }: { groups: MenuGroup[] }) {
  const [active, setActive] = useState(groups[0]?.id);
  const base = useId();

  return (
    <div>
      <div
        role="tablist"
        aria-label="Menu sections"
        className="flex flex-wrap gap-x-6 gap-y-2 border-b pb-1"
        style={{ borderColor: "var(--color-rule)" }}
      >
        {groups.map((g) => {
          const selected = g.id === active;
          return (
            <button
              key={g.id}
              role="tab"
              id={`${base}-tab-${g.id}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${g.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(g.id)}
              className="t-label relative -mb-px py-3"
              style={{ color: selected ? "var(--color-espresso)" : "var(--color-soft)", letterSpacing: "0.08em" }}
            >
              {g.label}
              {selected && (
                <span aria-hidden className="absolute -bottom-[1px] left-0 h-[2px] w-full" style={{ background: "var(--color-terracotta)" }} />
              )}
            </button>
          );
        })}
      </div>

      {groups.map((g) => (
        <div
          key={g.id}
          role="tabpanel"
          id={`${base}-panel-${g.id}`}
          aria-labelledby={`${base}-tab-${g.id}`}
          hidden={g.id !== active}
          className="pt-10"
        >
          {g.categories.map((c) => (
            <CategoryBlock key={c.name} category={c} />
          ))}
        </div>
      ))}
    </div>
  );
}
