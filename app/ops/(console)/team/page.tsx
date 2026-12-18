import { requireUser } from "@/lib/ops/require-user";
import { canAccess, isViewOnly } from "@/lib/ops/rbac";
import { Forbidden } from "@/components/ops/Forbidden";
import { PageHeader, Panel } from "@/components/ops/Panel";
import { StatCard, StatGrid } from "@/components/ops/StatCard";
import { SampleDataBanner } from "@/components/ops/SampleDataBanner";
import { DataTable, type Column } from "@/components/ops/DataTable";
import { StatusBadge } from "@/components/ops/StatusBadge";
import {
  STAFF,
  STAFF_STATUS_META,
  SCHEDULE,
  SCHEDULE_DAYS,
  SCHEDULE_SHIFTS,
  type StaffMember,
} from "@/lib/ops/data/team";

export default async function TeamPage() {
  const user = await requireUser();
  if (!canAccess("team", user.role)) return <Forbidden role={user.role} moduleLabel="Team & scheduling" />;
  const viewOnly = isViewOnly("team", user.role);

  const onShift = STAFF.filter((s) => s.status === "on-shift").length;
  const onLeave = STAFF.filter((s) => s.status === "on-leave").length;

  const cols: Column<StaffMember>[] = [
    { key: "name", header: "Name", rowHeader: true, render: (s) => <span className="ops-cell-strong" style={{ fontWeight: 500 }}>{s.name}</span> },
    { key: "role", header: "Role", render: (s) => s.role },
    { key: "phone", header: "Contact", render: (s) => <span className="ops-cell-muted">{s.phone}</span> },
    { key: "status", header: "Status", render: (s) => <StatusBadge variant={STAFF_STATUS_META[s.status].variant} label={STAFF_STATUS_META[s.status].label} /> },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Operations"
        title="Team & scheduling"
        description="Staff roster and the weekly shift schedule."
      />
      <SampleDataBanner>
        Illustrative roster and schedule.{" "}
        {viewOnly ? "Your role has view-only access — editing is disabled." : "Scheduling edits are not wired up in this demo."}
      </SampleDataBanner>

      <StatGrid>
        <StatCard label="Team members" value={STAFF.length} />
        <StatCard label="On shift now" value={onShift} />
        <StatCard label="On leave" value={onLeave} />
        <StatCard label="Shifts / week" value={SCHEDULE_SHIFTS.length * SCHEDULE_DAYS.length} meta="slots scheduled" />
      </StatGrid>

      <div className="ops-grid ops-grid--2 ops-section-gap">
        <Panel title="Roster" flush>
          <DataTable columns={cols} rows={STAFF} caption="Staff roster with role, contact and current status." getRowKey={(s) => s.name} />
        </Panel>

        <Panel title="Weekly schedule" sub="Days × shifts — assigned staff">
          <div className="ops-table-wrap">
            <table className="ops-sched">
              <caption className="sr-only">Weekly shift schedule by day and shift.</caption>
              <thead>
                <tr>
                  <th scope="col">Shift</th>
                  {SCHEDULE_DAYS.map((d) => (
                    <th scope="col" key={d}>{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SCHEDULE_SHIFTS.map((shift) => (
                  <tr key={shift}>
                    <th scope="row">{shift}</th>
                    {SCHEDULE_DAYS.map((day) => {
                      const names = SCHEDULE[shift][day];
                      return (
                        <td key={day}>
                          {names.length === 0 ? (
                            <span className="ops-sched__empty">—</span>
                          ) : (
                            names.map((n) => (
                              <span className="ops-sched__shift" key={n}>{n}</span>
                            ))
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </>
  );
}
