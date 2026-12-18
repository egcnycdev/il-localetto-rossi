import { requireUser } from "@/lib/ops/require-user";
import { canAccess } from "@/lib/ops/rbac";
import { Forbidden } from "@/components/ops/Forbidden";
import { PageHeader, Panel } from "@/components/ops/Panel";
import { StatCard, StatGrid } from "@/components/ops/StatCard";
import { DataTable, type Column } from "@/components/ops/DataTable";
import { StatusBadge } from "@/components/ops/StatusBadge";
import { InfoIcon } from "@/components/ops/icons";
import {
  RESERVATIONS,
  RES_STATUS_META,
  SOURCE_LABEL,
  type Reservation,
} from "@/lib/ops/data/reservations";
import { BUSINESS } from "@/lib/site";

export default async function ReservationsPage() {
  const user = await requireUser();
  if (!canAccess("reservations", user.role)) return <Forbidden role={user.role} moduleLabel="Reservations" />;

  const tonight = RESERVATIONS.filter((r) => r.date === "Tonight");
  const covers = RESERVATIONS.reduce((s, r) => s + r.party, 0);
  const pending = RESERVATIONS.filter((r) => r.status === "pending").length;

  const cols: Column<Reservation>[] = [
    { key: "name", header: "Name", rowHeader: true, render: (r) => <span className="ops-cell-strong">{r.name}</span> },
    { key: "party", header: "Party", numeric: true, render: (r) => r.party },
    { key: "date", header: "Date", render: (r) => r.date },
    { key: "time", header: "Time", render: (r) => r.time },
    { key: "source", header: "Source", render: (r) => SOURCE_LABEL[r.source] },
    { key: "status", header: "Status", render: (r) => <StatusBadge variant={RES_STATUS_META[r.status].variant} label={RES_STATUS_META[r.status].label} /> },
    { key: "note", header: "Note", render: (r) => <span className="ops-cell-muted">{r.note ?? "—"}</span> },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Operations"
        title="Reservations"
        description="A running log of phone and website reservation requests."
      />

      <div className="ops-sample" role="note">
        <InfoIcon />
        <div>
          <strong>Live online booking is not connected.</strong> Il Localetto Rossi takes
          reservations by phone at {BUSINESS.phone}; this log is kept by the host. An
          OpenTable / Toast Tables integration would populate this automatically. Sample data shown.
        </div>
      </div>

      <StatGrid>
        <StatCard label="Reservations (upcoming)" value={RESERVATIONS.length} />
        <StatCard label="Tonight" value={tonight.length} meta={`${tonight.reduce((s, r) => s + r.party, 0)} covers`} />
        <StatCard label="Total covers booked" value={covers} />
        <StatCard label="Pending confirmation" value={pending} />
      </StatGrid>

      <div className="ops-section-gap">
        <Panel title="Upcoming reservations" sub="Phone-first; website requests land as pending" flush>
          <DataTable
            columns={cols}
            rows={RESERVATIONS}
            caption="Upcoming reservations with party size, time, source and status."
            getRowKey={(r) => r.id}
            empty={{ title: "No reservations logged" }}
          />
        </Panel>
      </div>
    </>
  );
}
