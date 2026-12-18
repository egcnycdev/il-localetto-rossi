import { requireUser } from "@/lib/ops/require-user";
import { canAccess } from "@/lib/ops/rbac";
import { Forbidden } from "@/components/ops/Forbidden";
import { PageHeader } from "@/components/ops/Panel";
import { SampleDataBanner } from "@/components/ops/SampleDataBanner";
import { StatusBadge } from "@/components/ops/StatusBadge";
import { INTEGRATIONS, INT_STATUS_META } from "@/lib/ops/data/integrations";

export default async function IntegrationsPage() {
  const user = await requireUser();
  if (!canAccess("integrations", user.role)) return <Forbidden role={user.role} moduleLabel="Integrations" />;

  return (
    <>
      <PageHeader
        eyebrow="Growth"
        title="Integrations"
        description="Connected tools and services. Connection controls are demonstration-only in this sample console."
      />
      <SampleDataBanner>
        Connection states are illustrative. The Connect / Manage buttons are non-functional in this demo.
      </SampleDataBanner>

      <div className="ops-grid ops-grid--cards">
        {INTEGRATIONS.map((int) => {
          const meta = INT_STATUS_META[int.status];
          return (
            <article className="ops-intcard" key={int.key}>
              <div className="ops-intcard__top">
                <div className="ops-intcard__logo" aria-hidden="true">{int.logo}</div>
                <div>
                  <div className="ops-intcard__name">{int.name}</div>
                  <div className="ops-intcard__cat">{int.category}</div>
                </div>
              </div>
              <div>
                <StatusBadge variant={meta.variant} label={meta.label} withIcon />
              </div>
              <p className="ops-intcard__meta">{int.description}</p>
              <div className="ops-intcard__meta" style={{ fontWeight: 600 }}>{int.lastSync}</div>
              <div className="ops-intcard__btn">
                <button
                  type="button"
                  className={int.status === "connected" ? "ops-btn" : "ops-btn ops-btn--primary"}
                  disabled
                  title="Demo only — not functional"
                >
                  {int.status === "connected" ? "Manage" : int.status === "action-needed" ? "Reconnect" : "Connect"}
                  <span className="ops-cell-muted" style={{ fontSize: 10, fontWeight: 600 }}>(demo)</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
