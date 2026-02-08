"use client";

import { use } from "react";
import { useCRM } from "@/lib/crm-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActivityTimeline } from "@/components/activity-timeline";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  DollarSign,
  Calendar,
  TrendingUp,
  User,
} from "lucide-react";

export default function DealDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { deals, contacts, activities, insights } = useCRM();

  const deal = deals.find((d) => d.id === id);
  if (!deal) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">Deal not found.</p>
        <Button asChild variant="link" className="mt-4">
          <Link href="/pipeline">Back to pipeline</Link>
        </Button>
      </div>
    );
  }

  const contact = contacts.find((c) => c.id === deal.contactId);
  const dealActivities = activities.filter((a) => a.dealId === deal.id);
  const dealInsights = insights.filter((i) => i.dealId === deal.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="sm">
          <Link href="/pipeline">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Back
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">{deal.title}</h1>
        <Badge>{deal.stage}</Badge>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Deal Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                Value: <strong>${deal.value.toLocaleString()}</strong>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                Probability: <strong>{deal.probability}%</strong>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                Expected Close:{" "}
                <strong>
                  {new Date(deal.expectedClose).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </strong>
              </div>
              {contact && (
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-muted-foreground" />
                  Contact:{" "}
                  <Link
                    href={`/contacts/${contact.id}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {contact.name}
                  </Link>{" "}
                  at {contact.company}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Activity History</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityTimeline activities={dealActivities} />
            </CardContent>
          </Card>
        </div>

        <div>
          {dealInsights.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>AI Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {dealInsights.map((insight, i) => (
                  <div
                    key={i}
                    className={`rounded-lg p-3 ${
                      insight.type === "risk"
                        ? "bg-red-50 dark:bg-red-950"
                        : insight.type === "opportunity"
                          ? "bg-green-50 dark:bg-green-950"
                          : "bg-blue-50 dark:bg-blue-950"
                    }`}
                  >
                    <p className="text-sm font-medium">{insight.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {insight.description}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
