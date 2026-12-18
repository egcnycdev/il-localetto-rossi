import { requireUser } from "@/lib/ops/require-user";
import { canAccess } from "@/lib/ops/rbac";
import { Forbidden } from "@/components/ops/Forbidden";
import { PageHeader, Panel } from "@/components/ops/Panel";
import { StatCard, StatGrid } from "@/components/ops/StatCard";
import { SampleDataBanner } from "@/components/ops/SampleDataBanner";
import { DataTable, type Column } from "@/components/ops/DataTable";
import { StatusBadge } from "@/components/ops/StatusBadge";
import { Sparkline } from "@/components/ops/Charts";
import { money, num } from "@/lib/ops/format";
import {
  MARKETING_CHANNELS,
  CAMPAIGNS,
  CAMPAIGN_STATUS_META,
  TRAFFIC_TREND,
  type ChannelRow,
  type Campaign,
} from "@/lib/ops/data/marketing";

export default async function MarketingPage() {
  const user = await requireUser();
  if (!canAccess("marketing", user.role)) return <Forbidden role={user.role} moduleLabel="Marketing" />;

  const sessions = MARKETING_CHANNELS.reduce((s, c) => s + c.sessions, 0);
  const orders = MARKETING_CHANNELS.reduce((s, c) => s + c.orders, 0);
  const revenue = MARKETING_CHANNELS.reduce((s, c) => s + c.revenue, 0);
  const adSpend = CAMPAIGNS.reduce((s, c) => s + c.spend, 0);

  const channelCols: Column<ChannelRow>[] = [
    { key: "channel", header: "Channel", rowHeader: true, render: (c) => <span className="ops-cell-strong" style={{ fontWeight: 500 }}>{c.channel}</span> },
    { key: "sessions", header: "Sessions", numeric: true, render: (c) => num(c.sessions) },
    { key: "orders", header: "Orders", numeric: true, render: (c) => num(c.orders) },
    { key: "revenue", header: "Revenue", numeric: true, render: (c) => money(c.revenue) },
    { key: "roas", header: "ROAS", numeric: true, render: (c) => (c.roas === null ? <span className="ops-cell-muted">organic</span> : `${c.roas.toFixed(1)}×`) },
  ];

  const campaignCols: Column<Campaign>[] = [
    { key: "name", header: "Campaign", rowHeader: true, render: (c) => <span className="ops-cell-strong" style={{ fontWeight: 500 }}>{c.name}</span> },
    { key: "channel", header: "Channel", render: (c) => c.channel },
    { key: "period", header: "Period", render: (c) => <span className="ops-cell-muted">{c.period}</span> },
    { key: "spend", header: "Spend", numeric: true, render: (c) => money(c.spend) },
    { key: "revenue", header: "Revenue", numeric: true, render: (c) => money(c.revenue) },
    { key: "status", header: "Status", render: (c) => <StatusBadge variant={CAMPAIGN_STATUS_META[c.status].variant} label={CAMPAIGN_STATUS_META[c.status].label} /> },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Growth"
        title="Marketing performance"
        description="Channel attribution and campaign results across web, social and email."
      />
      <SampleDataBanner />

      <StatGrid>
        <StatCard label="Sessions (30d)" value={num(sessions)} />
        <StatCard label="Attributed orders" value={num(orders)} />
        <StatCard label="Attributed revenue" value={money(revenue)} />
        <StatCard label="Ad spend" value={money(adSpend)} meta={`blended ${(revenue / (adSpend || 1)).toFixed(1)}× return`} />
      </StatGrid>

      <div className="ops-grid ops-grid--2 ops-section-gap">
        <Panel title="Channel performance" sub="Last 30 days" flush>
          <DataTable columns={channelCols} rows={MARKETING_CHANNELS} caption="Traffic, orders, revenue and ROAS by acquisition channel." getRowKey={(c) => c.channel} />
        </Panel>
        <Panel title="Website traffic" sub="Daily sessions, last 14 days">
          <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em" }}>{num(TRAFFIC_TREND[TRAFFIC_TREND.length - 1])}</div>
          <div className="ops-cell-muted" style={{ marginBottom: 12, fontSize: 12.5 }}>sessions yesterday · peak {num(Math.max(...TRAFFIC_TREND))}</div>
          <Sparkline points={TRAFFIC_TREND} width={420} height={70} caption="Daily website sessions over the last 14 days." />
        </Panel>
      </div>

      <div className="ops-section-gap">
        <Panel title="Campaigns" flush>
          <DataTable columns={campaignCols} rows={CAMPAIGNS} caption="Active, scheduled and ended marketing campaigns." getRowKey={(c) => c.name} empty={{ title: "No campaigns" }} />
        </Panel>
      </div>
    </>
  );
}
