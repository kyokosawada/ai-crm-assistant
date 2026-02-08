"use client";

import type { Activity } from "@/lib/types";
import { Phone, Mail, Calendar, StickyNote } from "lucide-react";

const typeIcons = {
  call: Phone,
  email: Mail,
  meeting: Calendar,
  note: StickyNote,
};

const typeLabels = {
  call: "Call",
  email: "Email",
  meeting: "Meeting",
  note: "Note",
};

interface ActivityTimelineProps {
  activities: Activity[];
}

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  const sorted = [...activities].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  if (sorted.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No activities yet.</p>
    );
  }

  return (
    <div className="space-y-4">
      {sorted.map((activity) => {
        const Icon = typeIcons[activity.type];
        return (
          <div key={activity.id} className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
              <Icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">
                  {typeLabels[activity.type]}
                </span>
                <span className="text-xs text-muted-foreground">
                  {new Date(activity.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {activity.content}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
