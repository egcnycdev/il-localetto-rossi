import type { ReactNode } from "react";
import { EmptyState } from "./EmptyState";

export interface Column<T> {
  /** Stable key, also used as default header scope association. */
  key: string;
  header: string;
  /** Renders the cell. */
  render: (row: T) => ReactNode;
  /** Right-align + tabular numerals for numeric columns. */
  numeric?: boolean;
  /** Mark this column's cell as the row header (th scope="row"). */
  rowHeader?: boolean;
}

/**
 * Generic, accessible table. Real <table> semantics with <th scope>,
 * a programmatic caption, and horizontal scroll containment.
 */
export function DataTable<T>({
  columns,
  rows,
  caption,
  getRowKey,
  empty,
}: {
  columns: Column<T>[];
  rows: T[];
  caption: string;
  getRowKey: (row: T, index: number) => string;
  empty?: { title: string; description?: string };
}) {
  if (rows.length === 0) {
    return <EmptyState title={empty?.title ?? "Nothing to show"} description={empty?.description} />;
  }
  return (
    <div className="ops-table-wrap">
      <table className="ops-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} scope="col" className={col.numeric ? "ops-num" : undefined}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={getRowKey(row, i)}>
              {columns.map((col) =>
                col.rowHeader ? (
                  <th key={col.key} scope="row" className={col.numeric ? "ops-num" : undefined}>
                    {col.render(row)}
                  </th>
                ) : (
                  <td key={col.key} className={col.numeric ? "ops-num" : undefined}>
                    {col.render(row)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
