import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/StatCard";
import { DataTable } from "@/components/dashboard/DataTable";
import { useApi } from "@/hooks/useApi";

/**
 * Dashboard shell placeholder.
 *
 * Shows placeholder metrics and a stub data table until ticket 36 wires /api/dashboard
 * into the state. All remote calls go through useApi -> lib/api.ts (Vite /api proxy to
 * Express :3333); no hardcoded localhost URLs in this file.
 */
export function Dashboard() {
  const [mode, setMode] = useState<"scan" | "purge" | "status">("scan");

  const { data: stats, loading } = useApi<{
    scans: number;
    pending: number;
    purged: number;
  }>("/api/dashboard/stats");

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Dashboard</CardTitle>
          <div className="flex gap-2 mt-2">
            <Button
              onClick={() => setMode("scan")}
              className={
                mode === "scan" ? "bg-primary text-primary-foreground" : ""
              }
            >
              Scan
            </Button>
            <Button
              onClick={() => setMode("purge")}
              className={
                mode === "purge" ? "bg-primary text-primary-foreground" : ""
              }
            >
              Purge
            </Button>
            <Button
              onClick={() => setMode("status")}
              className={
                mode === "status" ? "bg-primary text-primary-foreground" : ""
              }
            >
              Status
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            <StatCard
              title="Scans"
              value={loading ? "–" : (stats?.scans ?? 0).toString()}
            />
            <StatCard
              title="Pending"
              value={loading ? "–" : (stats?.pending ?? 0).toString()}
            />
            <StatCard
              title="Purged"
              value={loading ? "–" : (stats?.purged ?? 0).toString()}
            />
          </div>
          <div className="mt-4">
            <DataTable
              columns={["Item", "Status", "Author", "Date"]}
              rows={[
                {
                  key: "row-1",
                  cells: ["comment-1", "pending", "author-a", "2024-01-01"],
                },
                {
                  key: "row-2",
                  cells: ["reaction-1", "purged", "author-b", "2024-01-02"],
                },
                {
                  key: "row-3",
                  cells: ["comment-2", "no-op", "author-c", "2024-01-03"],
                },
              ]}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
