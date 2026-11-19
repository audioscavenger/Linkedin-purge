import * as React from "react";

/**
 * Column definition for DataTable.
 */
export interface ColumnDef {
  /** unique key for this column in the row data */
  key: string;
  /** display header text */
  header: string;
  /** whether this column has a filter input in the filter row */
  filterable?: boolean;
}

/**
 * DataTable renders a data grid with a select-all header checkbox,
 * per-column filters, row selection, and a custom cell renderer.
 * Callers should pass columns that match their row-schema keys.
 */
/**
 * Row data shape for DataTable - callers must provide a `key` property.
 * Other properties are column-specific and determined by `columns`.
 */
export interface TableRow {
  key: string;
  [columnKey: string]: string;
}

/** Filter values indexed by column key. */
export interface ColumnFilters {
  [columnKey: string]: string;
}

export interface DataTableProps {
  /** column definitions (order = column order in table) */
  columns: ColumnDef[];
  /** rows of data; each must have a `key` property */
  rows: TableRow[];
  /** currently selected row keys */
  selectedKeys: Set<string>;
  /** called when select-all checkbox changes */
  onSelectAll: (checked: boolean) => void;
  /** called when a row checkbox changes */
  onSelectRow: (key: string, selected: boolean) => void;
  /** called when a filter input changes */
  onFilter: (columnKey: string, value: string) => void;
  /** current filter values by column key; only keys present in `columns` are used */
  filters: ColumnFilters;
  /** optional custom renderer per column; falls back to text */
  renderCell?: (columnKey: string, row: TableRow) => React.ReactNode;
}

export function DataTable({
  columns,
  rows,
  selectedKeys,
  onSelectAll,
  onSelectRow,
  onFilter,
  filters,
  renderCell,
}: DataTableProps) {
  const allSelected =
    rows.length > 0 && rows.every((r) => selectedKeys.has(String(r.key)));

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden rounded-md border border-border">
      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="w-10 p-2 text-center border-b border-border bg-muted/50">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => onSelectAll(e.target.checked)}
                  className="h-4 w-4"
                  aria-label="Select all visible rows"
                />
              </th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="p-2 text-left font-medium text-xs border-b border-border bg-muted/50"
                >
                  {col.header}
                </th>
              ))}
            </tr>
            <tr>
              <th
                className="p-1 border-b border-border bg-muted/30"
                aria-label="Select all rows"
              ></th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="p-1 border-b border-border bg-muted/30"
                >
                  {col.filterable ? (
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={filters[col.key] || ""}
                      onChange={(e) => onFilter(col.key, e.target.value)}
                      className="w-full px-1 py-0.5 text-xs border border-border rounded-sm bg-background"
                      aria-label={`Filter ${col.header}`}
                    />
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const key = String(row.key ?? "unknown");

              return (
                <tr
                  key={key}
                  className="border-b border-border hover:bg-muted/50"
                >
                  <td className="p-2 text-center border-b border-border">
                    <input
                      type="checkbox"
                      checked={selectedKeys.has(key)}
                      onChange={(e) => onSelectRow(key, e.target.checked)}
                      className="h-4 w-4"
                      aria-label={`Select row ${key}`}
                    />
                  </td>
                  {columns.map((col) => (
                    <td key={col.key} className="p-2 border-b border-border">
                      {renderCell
                        ? renderCell(col.key, row)
                        : String(row[col.key] ?? "—")}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
