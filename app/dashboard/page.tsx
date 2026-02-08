"use client";

import { useCRM } from "@/lib/crm-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InsightsPanel } from "@/components/dashboard/insights-panel";
import { PipelineSummary } from "@/components/dashboard/pipeline-summary";
import { ActivityLogger } from "@/components/activity-logger";
import { Users, Handshake, DollarSign, Target } from "lucide-react";

export default function DashboardPage() {
  const { contacts, deals } = useCRM();

  const activeDeals = deals.filter(
    (d) => d.stage !== "Closed Won" && d.stage !== "Closed Lost"
  );
  const pipelineValue = activeDeals.reduce((sum, d) => sum + d.value, 0);
  const avgScore =
    contacts.length > 0
      ? Math.round(
          contacts.reduce((sum, c) => sum + c.leadScore, 0) / contacts.length
        )
      : 0;

  const stats = [
    {
      label: "Total Contacts",
      value: contacts.length,
      icon: Users,
    },
    {
      label: "Active Deals",
      value: activeDeals.length,
      icon: Handshake,
    },
    {
      label: "Pipeline Value",
      value: `$${(pipelineValue / 1000).toFixed(0)}k`,
      icon: DollarSign,
    },
    {
      label: "Avg Lead Score",
      value: avgScore,
      icon: Target,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <ActivityLogger />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PipelineSummary />
        <InsightsPanel />
      </div>
    </div>
  );
}
