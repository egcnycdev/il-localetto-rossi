import { requireUser } from "@/lib/ops/require-user";
import { PageHeader, Panel } from "@/components/ops/Panel";
import { StatCard, StatGrid } from "@/components/ops/StatCard";
import { SampleDataBanner } from "@/components/ops/SampleDataBanner";
import { BarChart } from "@/components/ops/Charts";
import { StatusBadge } from "@/components/ops/StatusBadge";
import { DataTable, type Column } from "@/components/ops/DataTable";
import { DollarIcon } from "@/components/ops/kpi-icons";
import { AlertIcon } from "@/components/ops/icons";
import { money } from "@/lib/ops/format";
import { DASHBOARD_KPIS, SALES_BY_DAY, TOP_ITEMS_TODAY } from "@/lib/ops/data/dashboard";
import { RECENT_ORDERS, ORDER_STATUS_META, CHANNEL_LABEL, type Order } from "@/lib/ops/data/orders";
import { LOW_STOCK, stockStatus, STOCK_STATUS_META } from "@/lib/ops/data/inventory";

export default async function DashboardPage() {
  const user = await requireUser();

  const orderCols: Column<Order>[] = [
    { key: "id", header: "Order", rowHeader: true, render: (o) => <span className="ops-cell-strong">{o.id}</span> },
    { key: "time", header: "Time", render: (o) => <span className="ops-cell-muted">{o.time}</span> },
    { key: "channel", header: "Channel", render: (o) => CHANNEL_LABEL[o.channel] },
    { key: "items", header: "Items", numeric: true, render: (o) => o.items },
    { key: "total", header: "Total", numeric: true, render: (o) => money(o.total) },
    {
      key: "status",
      header: "Status",
      render: (o) => <StatusBadge variant={ORDER_STATUS_META[o.status].variant} label={ORDER_STATUS_META[o.status].label} />,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow={`Welcome back, ${user.name.split(" ")[0]}`}
        title="Today at a glance"
        description="Live service snapshot for Il Localetto Rossi — orders, covers and kitchen stock in one view."
      />
      <SampleDataBanner />

      <StatGrid>
        <StatCard
          label="Today's sales"
          icon={<DollarIcon />}
          value={money(DASHBOARD_KPIS.todaySales)}
          delta={DASHBOARD_KPIS.todaySalesDelta}
          meta="vs. last Wed"
        />
        <StatCard label="Orders" value={DASHBOARD_KPIS.orders} delta={DASHBOARD_KPIS.ordersDelta} />
        <StatCard label="Covers" value={DASHBOARD_KPIS.covers} meta="guests seated" />
        <StatCard
          label="Avg. check"
          value={money(DASHBOARD_KPIS.avgCheck, { cents: true })}
          delta={DASHBOARD_KPIS.avgCheckDelta}
        />
        <StatCard label="Top item" value={<span style={{ fontSize: 16 }}>{DASHBOARD_KPIS.topItem}</span>} meta={`${DASHBOARD_KPIS.topItemCount} sold today`} />
      </StatGrid>

      <div className="ops-grid ops-grid--2 ops-section-gap">
        <Panel title="Sales — last 7 days" sub="Wednesday is in progress (muted)">
          <BarChart data={SALES_BY_DAY} caption="Daily sales for the last seven days in US dollars." />
        </Panel>

        <Panel title="Top items today" flush>
          <table className="ops-table">
            <caption>Best-selling menu items so far today.</caption>
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col" className="ops-num">Qty</th>
                <th scope="col" className="ops-num">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {TOP_ITEMS_TODAY.map((it) => (
                <tr key={it.name}>
                  <th scope="row" className="ops-cell-strong" style={{ fontWeight: 500 }}>{it.name}</th>
                  <td className="ops-num">{it.qty}</td>
                  <td className="ops-num">{money(it.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>

      <div className="ops-grid ops-grid--2 ops-section-gap">
        <Panel title="Recent orders" sub="Most recent 6 — read-only mirror of Toast" flush>
          <DataTable
            columns={orderCols}
            rows={RECENT_ORDERS}
            caption="The six most recent orders across all channels."
            getRowKey={(o) => o.id}
          />
        </Panel>

        <Panel title="Low-stock alerts" sub={`${LOW_STOCK.length} items at or below par`}>
          {LOW_STOCK.slice(0, 6).map((item) => {
            const s = stockStatus(item);
            return (
              <div className="ops-alertrow" key={item.name}>
                <AlertIcon style={{ width: 16, height: 16, color: "var(--ops-warning)" }} />
                <span className="ops-cell-strong" style={{ fontWeight: 500 }}>{item.name}</span>
                <span className="ops-cell-muted">
                  {item.onHand} / {item.par} {item.unit}
                </span>
                <span style={{ marginLeft: "auto" }}>
                  <StatusBadge variant={STOCK_STATUS_META[s].variant} label={STOCK_STATUS_META[s].label} />
                </span>
              </div>
            );
          })}
        </Panel>
      </div>
    </>
  );
}
