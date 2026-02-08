"use client";

import { useState } from "react";
import { useCRM } from "@/lib/crm-store";
import type { Contact } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ActivityTimeline } from "@/components/activity-timeline";
import { Mail, Phone, Building, Briefcase, Brain, Send } from "lucide-react";

interface ContactDetailProps {
  contact: Contact;
}

export function ContactDetail({ contact }: ContactDetailProps) {
  const { activities } = useCRM();
  const [followUp, setFollowUp] = useState<{
    subject: string;
    body: string;
    tone: string;
  } | null>(null);
  const [summary, setSummary] = useState<{
    summary: string;
    keyPoints: string[];
    nextSteps: string[];
  } | null>(null);
  const [loadingFollowUp, setLoadingFollowUp] = useState(false);
  const [loadingSummary, setLoadingSummary] = useState(false);

  const contactActivities = activities.filter(
    (a) => a.contactId === contact.id
  );

  async function generateFollowUp() {
    setLoadingFollowUp(true);
    try {
      const res = await fetch("/api/follow-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact,
          activities: contactActivities.slice(-5),
        }),
      });
      if (res.ok) {
        setFollowUp(await res.json());
      }
    } finally {
      setLoadingFollowUp(false);
    }
  }

  async function generateSummary() {
    setLoadingSummary(true);
    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact,
          activities: contactActivities,
        }),
      });
      if (res.ok) {
        setSummary(await res.json());
      }
    } finally {
      setLoadingSummary(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{contact.name}</span>
              <span className="text-lg font-bold text-primary">
                Score: {contact.leadScore}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />
              {contact.email}
            </div>
            {contact.phone && (
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                {contact.phone}
              </div>
            )}
            <div className="flex items-center gap-2 text-sm">
              <Building className="h-4 w-4 text-muted-foreground" />
              {contact.company}
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Briefcase className="h-4 w-4 text-muted-foreground" />
              {contact.role}
            </div>
            <div className="flex flex-wrap gap-1 pt-2">
              {contact.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
            {contact.notes && (
              <p className="mt-2 text-sm text-muted-foreground">
                {contact.notes}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activity Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityTimeline activities={contactActivities} />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              AI Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Button
                onClick={generateSummary}
                disabled={loadingSummary}
                variant="outline"
                className="w-full"
                size="sm"
              >
                <Brain className="mr-2 h-4 w-4" />
                {loadingSummary ? "Generating..." : "Relationship Summary"}
              </Button>
              {loadingSummary && (
                <div className="mt-3 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              )}
              {summary && (
                <div className="mt-3 space-y-2 rounded-lg bg-muted p-3 text-sm">
                  <p>{summary.summary}</p>
                  {summary.keyPoints.length > 0 && (
                    <div>
                      <p className="font-medium">Key Points:</p>
                      <ul className="ml-4 list-disc">
                        {summary.keyPoints.map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {summary.nextSteps.length > 0 && (
                    <div>
                      <p className="font-medium">Next Steps:</p>
                      <ul className="ml-4 list-disc">
                        {summary.nextSteps.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div>
              <Button
                onClick={generateFollowUp}
                disabled={loadingFollowUp}
                variant="outline"
                className="w-full"
                size="sm"
              >
                <Send className="mr-2 h-4 w-4" />
                {loadingFollowUp ? "Drafting..." : "Draft Follow-up Email"}
              </Button>
              {loadingFollowUp && (
                <div className="mt-3 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              )}
              {followUp && (
                <div className="mt-3 space-y-2 rounded-lg bg-muted p-3 text-sm">
                  <p className="font-medium">Subject: {followUp.subject}</p>
                  <p className="whitespace-pre-wrap">{followUp.body}</p>
                  <Badge variant="outline">{followUp.tone}</Badge>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
