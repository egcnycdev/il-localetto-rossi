import { requireUser } from "@/lib/ops/require-user";
import { canAccess, isViewOnly } from "@/lib/ops/rbac";
import { Forbidden } from "@/components/ops/Forbidden";
import { PageHeader } from "@/components/ops/Panel";
import { StatCard, StatGrid } from "@/components/ops/StatCard";
import { SampleDataBanner } from "@/components/ops/SampleDataBanner";
import { StatusBadge } from "@/components/ops/StatusBadge";
import { money } from "@/lib/ops/format";
import {
  CATERING_INQUIRIES,
  CATERING_STAGE_META,
  CATERING_STAGE_ORDER,
  type CateringStage,
} from "@/lib/ops/data/catering";

export default async function CateringPage() {
  const user = await requireUser();
  if (!canAccess("catering", user.role)) return <Forbidden role={user.role} moduleLabel="Catering" />;
  const viewOnly = isViewOnly("catering", user.role);

  const pipelineValue = CATERING_INQUIRIES.filter((i) => i.stage !== "completed").reduce((s, i) => s + i.estValue, 0);
  const confirmed = CATERING_INQUIRIES.filter((i) => i.stage === "confirmed").length;
  const newCount = CATERING_INQUIRIES.filter((i) => i.stage === "new").length;

  return (
    <>
      <PageHeader
        eyebrow="Operations"
        title="Catering"
        description="Catering inquiry pipeline. Inquiries arrive by phone; menu and pricing from the real catering menu."
      />
      <SampleDataBanner>
        Sample pipeline. Catering is booked by phone (online form hidden pending a destination inbox).
        {viewOnly ? " Your role has view-only access." : ""}
      </SampleDataBanner>

      <StatGrid>
        <StatCard label="Open pipeline value" value={money(pipelineValue)} meta="not yet completed" />
        <StatCard label="New inquiries" value={newCount} />
        <StatCard label="Confirmed events" value={confirmed} />
        <StatCard label="Total inquiries" value={CATERING_INQUIRIES.length} />
      </StatGrid>

      <div className="ops-kanban ops-section-gap">
        {CATERING_STAGE_ORDER.map((stage: CateringStage) => {
          const items = CATERING_INQUIRIES.filter((i) => i.stage === stage);
          const meta = CATERING_STAGE_META[stage];
          return (
            <div className="ops-kanban__col" key={stage}>
              <div className="ops-kanban__head">
                <StatusBadge variant={meta.variant} label={meta.label} />
                <span className="ops-kanban__count">{items.length}</span>
              </div>
              {items.length === 0 ? (
                <p className="ops-kanban__card-meta" style={{ padding: "6px 4px" }}>No inquiries</p>
              ) : (
                items.map((i) => (
                  <article className="ops-kanban__card" key={i.id}>
                    <div className="ops-kanban__card-title">{i.client}</div>
                    <div className="ops-kanban__card-meta">
                      {i.eventDate} · {i.guests} guests · {money(i.estValue)}
                    </div>
                    <div className="ops-kanban__card-meta" style={{ marginTop: 6 }}>{i.menu}</div>
                    <div className="ops-kanban__card-meta" style={{ marginTop: 6, fontWeight: 600 }}>
                      {i.id} · via {i.contact}
                    </div>
                  </article>
                ))
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
