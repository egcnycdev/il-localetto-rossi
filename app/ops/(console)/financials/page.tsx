import { requireUser } from "@/lib/ops/require-user";
import { canAccess } from "@/lib/ops/rbac";
import { Forbidden } from "@/components/ops/Forbidden";
import { PageHeader, Panel } from "@/components/ops/Panel";
import { StatCard, StatGrid } from "@/components/ops/StatCard";
import { SampleDataBanner } from "@/components/ops/SampleDataBanner";
import { money, pct } from "@/lib/ops/format";
import {
  PNL_MONTH,
  PNL_REVENUE,
  PNL_LINES,
  PNL_COSTS,
  PNL_NET,
  PNL_NET_MARGIN,
  MONTHLY,
} from "@/lib/ops/data/financials";

export default async function FinancialsPage() {
  const user = await requireUser();
  if (!canAccess("financials", user.role)) return <Forbidden role={user.role} moduleLabel="Financials" />;

  const totalCost = PNL_COSTS.reduce((s, c) => s + c.amount, 0);
  const max = Math.max(...MONTHLY.map((m) => m.revenue));

  return (
    <>
      <PageHeader
        eyebrow="Back office · Owner only"
        title="Financials"
        description="Profit & loss snapshot and six-month revenue vs. cost trend."
      />
      <SampleDataBanner>
        <strong>Preview — financials module (sample).</strong> All figures are illustrative and not from live accounting.
      </SampleDataBanner>

      <StatGrid>
        <StatCard label="Revenue" value={money(PNL_REVENUE)} meta={PNL_MONTH} />
        <StatCard label="Total costs" value={money(totalCost)} meta={`${pct((totalCost / PNL_REVENUE) * 100, 0)} of revenue`} />
        <StatCard label="Net income" value={money(PNL_NET)} valueTone="pos" />
        <StatCard label="Net margin" value={pct(PNL_NET_MARGIN)} delta={{ value: "healthy", direction: "up" }} />
      </StatGrid>

      <div className="ops-grid ops-grid--2 ops-section-gap">
        <Panel title="P&L snapshot" sub={PNL_MONTH}>
          <table className="ops-pl">
            <caption className="sr-only">Profit and loss snapshot for {PNL_MONTH}.</caption>
            <tbody>
              <tr>
                <th scope="row" style={{ fontWeight: 600 }}>Revenue</th>
                <td className="ops-num ops-pos">{money(PNL_REVENUE)}</td>
                <td className="ops-num ops-cell-muted">100%</td>
              </tr>
              {PNL_LINES.map((l) => (
                <tr key={l.label}>
                  <th scope="row" style={{ paddingLeft: 24, fontWeight: 400 }}>
                    {l.label}
                    {l.note && <span className="ops-cell-muted"> · {l.note}</span>}
                  </th>
                  <td className="ops-num ops-cell-muted">{money(l.amount)}</td>
                  <td className="ops-num ops-cell-muted">{pct((l.amount / PNL_REVENUE) * 100, 0)}</td>
                </tr>
              ))}
              {PNL_COSTS.map((c) => (
                <tr key={c.label}>
                  <th scope="row" style={{ fontWeight: 400 }}>{c.label}</th>
                  <td className="ops-num ops-neg">({money(c.amount)})</td>
                  <td className="ops-num ops-cell-muted">{pct(c.pctOfRevenue, 0)}</td>
                </tr>
              ))}
              <tr className="ops-pl__total">
                <th scope="row">Net income</th>
                <td className="ops-num ops-pos">{money(PNL_NET)}</td>
                <td className="ops-num">{pct(PNL_NET_MARGIN, 0)}</td>
              </tr>
            </tbody>
          </table>
        </Panel>

        <Panel title="Revenue vs. cost" sub="Last 6 months">
          <div style={{ display: "flex", gap: 14, alignItems: "flex-end", height: 180 }}>
            {MONTHLY.map((m) => {
              const rPct = Math.round((m.revenue / max) * 100);
              const cPct = Math.round((m.cost / max) * 100);
              return (
                <div key={m.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, height: "100%", justifyContent: "flex-end" }}>
                  <div style={{ display: "flex", gap: 3, alignItems: "flex-end", width: "100%", height: "100%", justifyContent: "center" }}>
                    <div title={`Revenue ${money(m.revenue)}`} style={{ width: 14, height: `${rPct}%`, background: "var(--color-terracotta)", borderRadius: "3px 3px 0 0" }} />
                    <div title={`Cost ${money(m.cost)}`} style={{ width: 14, height: `${cPct}%`, background: "var(--ops-rule-strong)", borderRadius: "3px 3px 0 0" }} />
                  </div>
                  <span className="ops-bars__label">{m.month}</span>
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 12, fontSize: 12 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 11, height: 11, borderRadius: 2, background: "var(--color-terracotta)" }} /> Revenue</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 11, height: 11, borderRadius: 2, background: "var(--ops-rule-strong)" }} /> Cost</span>
          </div>
        </Panel>
      </div>
    </>
  );
}
