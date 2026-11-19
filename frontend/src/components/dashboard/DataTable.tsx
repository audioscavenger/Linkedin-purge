import React from "react";
import {
  Table,
  TBody,
  TCell,
  THead,
  THeadCell,
  TRow,
} from "@/components/ui/table";

interface DataRow {
  key: string;
  cells: React.ReactNode[];
}

/**
 * DataTable placeholder. Renders rows with optional header; column contract is defined
 * once the /api endpoint payload shape is known (ticket 36+).
 */
export function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: DataRow[];
}) {
  return (
    <Table>
      <TBody>
        {columns.map((col) => (
          <THead key={col}>
            <THeadCell>{col}</THeadCell>
          </THead>
        ))}
        {rows.map((row) => (
          <TRow key={row.key}>
            {row.cells.map((cell, i) => (
              <TCell key={i}>{cell}</TCell>
            ))}
          </TRow>
        ))}
      </TBody>
    </Table>
  );
}
