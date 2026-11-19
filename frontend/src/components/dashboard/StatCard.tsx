import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/**
 * StatCard placeholder. Renders a metric value with label; stat content is wired to
 * /api/dashboard stats once the backend contract is implemented (ticket 36+).
 */
export function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex items-baseline gap-1">
        <span className="text-2xl font-semibold">{value}</span>
      </CardContent>
    </Card>
  );
}
