import { requireUser } from "@/lib/ops/require-user";
import { canAccess } from "@/lib/ops/rbac";
import { Forbidden } from "@/components/ops/Forbidden";
import { PageHeader } from "@/components/ops/Panel";
import { StatCard, StatGrid } from "@/components/ops/StatCard";
import { OrdersFilterable } from "@/components/ops/OrdersFilterable";
import { InfoIcon } from "@/components/ops/icons";
import { money } from "@/lib/ops/format";
import { ORDERS } from "@/lib/ops/data/orders";

export default async function OrdersPage() {
  const user = await requireUser();
  if (!canAccess("orders", user.role)) return <Forbidden role={user.role} moduleLabel="Orders" />;

  const open = ORDERS.filter((o) => o.status === "new" || o.status === "preparing" || o.status === "ready").length;
  const revenue = ORDERS.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
  const catering = ORDERS.filter((o) => o.channel === "catering").length;

  return (
    <>
      <PageHeader
        eyebrow="Operations"
        title="Orders"
        description="Every order across pickup, dine-in and catering."
      />

      <div className="ops-sample" role="note">
        <InfoIcon />
        <div>
          <strong>Read-only mirror of Toast online ordering.</strong> Orders flow from Toast; this
          console reflects them but does not place or modify orders. All figures shown are sample data.
        </div>
      </div>

      <StatGrid>
        <StatCard label="Orders today" value={ORDERS.length} />
        <StatCard label="Open / in service" value={open} meta="new, preparing or ready" />
        <StatCard label="Net sales" value={money(revenue)} meta="excludes cancellations" />
        <StatCard label="Catering orders" value={catering} />
      </StatGrid>

      <div className="ops-section-gap">
        <OrdersFilterable />
      </div>
    </>
  );
}
