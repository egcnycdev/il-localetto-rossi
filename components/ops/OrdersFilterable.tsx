"use client";

import { useId, useMemo, useState } from "react";
import { DataTable, type Column } from "./DataTable";
import { StatusBadge } from "./StatusBadge";
import { money } from "@/lib/ops/format";
import {
  ORDERS,
  ORDER_STATUS_META,
  CHANNEL_LABEL,
  type Order,
  type OrderChannel,
  type OrderStatus,
} from "@/lib/ops/data/orders";

const STATUSES: (OrderStatus | "all")[] = ["all", "new", "preparing", "ready", "completed", "cancelled"];
const CHANNELS: (OrderChannel | "all")[] = ["all", "pickup", "dine-in", "catering"];

export function OrdersFilterable() {
  const [status, setStatus] = useState<OrderStatus | "all">("all");
  const [channel, setChannel] = useState<OrderChannel | "all">("all");
  const statusId = useId();
  const channelId = useId();

  const rows = useMemo(
    () =>
      ORDERS.filter(
        (o) => (status === "all" || o.status === status) && (channel === "all" || o.channel === channel),
      ),
    [status, channel],
  );

  const cols: Column<Order>[] = [
    { key: "id", header: "Order", rowHeader: true, render: (o) => <span className="ops-cell-strong">{o.id}</span> },
    { key: "time", header: "Time", render: (o) => <span className="ops-cell-muted">{o.time}</span> },
    { key: "customer", header: "Customer", render: (o) => o.customer },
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
      <div className="ops-toolbar" role="group" aria-label="Order filters">
        <div className="ops-field">
          <label className="ops-field__label" htmlFor={statusId}>Status</label>
          <select id={statusId} className="ops-select" value={status} onChange={(e) => setStatus(e.target.value as OrderStatus | "all")}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "All statuses" : ORDER_STATUS_META[s].label}
              </option>
            ))}
          </select>
        </div>
        <div className="ops-field">
          <label className="ops-field__label" htmlFor={channelId}>Channel</label>
          <select id={channelId} className="ops-select" value={channel} onChange={(e) => setChannel(e.target.value as OrderChannel | "all")}>
            {CHANNELS.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All channels" : CHANNEL_LABEL[c]}
              </option>
            ))}
          </select>
        </div>
        <div className="ops-field" style={{ marginLeft: "auto", alignSelf: "flex-end" }}>
          <span className="ops-cell-muted" aria-live="polite">{rows.length} of {ORDERS.length} orders</span>
        </div>
      </div>

      <div className="ops-panel">
        <DataTable
          columns={cols}
          rows={rows}
          caption="Orders across pickup, dine-in and catering channels."
          getRowKey={(o) => o.id}
          empty={{ title: "No matching orders", description: "Try a different status or channel filter." }}
        />
      </div>
    </>
  );
}
