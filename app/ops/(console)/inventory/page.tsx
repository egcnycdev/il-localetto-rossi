import { requireUser } from "@/lib/ops/require-user";
import { canAccess } from "@/lib/ops/rbac";
import { Forbidden } from "@/components/ops/Forbidden";
import { PageHeader, Panel } from "@/components/ops/Panel";
import { StatCard, StatGrid } from "@/components/ops/StatCard";
import { SampleDataBanner } from "@/components/ops/SampleDataBanner";
import { DataTable, type Column } from "@/components/ops/DataTable";
import { StatusBadge } from "@/components/ops/StatusBadge";
import { money, pct } from "@/lib/ops/format";
import {
  STOCK,
  stockStatus,
  STOCK_STATUS_META,
  LOW_STOCK,
  DISH_COSTS,
  dishFoodCostPct,
  FOOD_COST_SUMMARY,
  type StockItem,
  type DishCost,
} from "@/lib/ops/data/inventory";

export default async function InventoryPage() {
  const user = await requireUser();
  if (!canAccess("inventory", user.role)) return <Forbidden role={user.role} moduleLabel="Inventory & food cost" />;

  const inventoryValue = STOCK.reduce((s, i) => s + i.onHand * i.costPerUnit, 0);

  const stockCols: Column<StockItem>[] = [
    { key: "name", header: "Item", rowHeader: true, render: (i) => <span className="ops-cell-strong" style={{ fontWeight: 500 }}>{i.name}</span> },
    { key: "category", header: "Category", render: (i) => <span className="ops-cell-muted">{i.category}</span> },
    { key: "onHand", header: "On hand", numeric: true, render: (i) => `${i.onHand} ${i.unit}` },
    { key: "par", header: "Par", numeric: true, render: (i) => `${i.par} ${i.unit}` },
    { key: "cost", header: "Cost/unit", numeric: true, render: (i) => money(i.costPerUnit, { cents: true }) },
    { key: "status", header: "Status", render: (i) => { const s = stockStatus(i); return <StatusBadge variant={STOCK_STATUS_META[s].variant} label={STOCK_STATUS_META[s].label} />; } },
  ];

  const dishCols: Column<DishCost>[] = [
    { key: "dish", header: "Dish", rowHeader: true, render: (d) => <span className="ops-cell-strong" style={{ fontWeight: 500 }}>{d.dish}</span> },
    { key: "price", header: "Menu price", numeric: true, render: (d) => money(d.menuPrice) },
    { key: "cost", header: "Plate cost", numeric: true, render: (d) => money(d.plateCost, { cents: true }) },
    {
      key: "fcpct",
      header: "Food cost %",
      numeric: true,
      render: (d) => {
        const p = dishFoodCostPct(d);
        const over = p > FOOD_COST_SUMMARY.targetCogsPct + 5;
        return (
          <span className={over ? "" : ""} style={{ fontWeight: 600, color: over ? "var(--ops-danger-fg)" : undefined }}>
            {pct(p)}{over ? " ⚠ high" : ""}
          </span>
        );
      },
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Back office"
        title="Inventory & food cost"
        description="Stock levels against par and plate-cost performance against the 30% COGS target."
      />
      <SampleDataBanner />

      <StatGrid>
        <StatCard label="Inventory value" value={money(inventoryValue)} meta="on-hand at cost" />
        <StatCard label="Period COGS" value={pct(FOOD_COST_SUMMARY.periodCogsPct)} meta={`target ${pct(FOOD_COST_SUMMARY.targetCogsPct, 0)}`} delta={{ value: "1.4 pts over", direction: "up" }} />
        <StatCard label="Items below par" value={LOW_STOCK.length} meta="needs reorder" />
        <StatCard label="Waste" value={pct(FOOD_COST_SUMMARY.wastePct)} meta="of purchases" />
      </StatGrid>

      <div className="ops-grid ops-grid--2 ops-section-gap">
        <Panel title="Stock on hand" sub="Low / out items flagged with a status label" flush>
          <DataTable columns={stockCols} rows={STOCK} caption="Ingredient stock with on-hand quantity, par level, unit cost and status." getRowKey={(i) => i.name} />
        </Panel>

        <Panel title="Food cost by dish" sub="Plate cost vs. menu price — real menu items">
          <DataTable columns={dishCols} rows={DISH_COSTS} caption="Food cost percentage for top menu dishes; dishes over target are flagged." getRowKey={(d) => d.dish} />
          <p className="ops-note">High-cost dishes (food cost noticeably above the {pct(FOOD_COST_SUMMARY.targetCogsPct, 0)} target) are flagged with a text label, not color alone.</p>
        </Panel>
      </div>
    </>
  );
}
