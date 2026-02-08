"use client";

import Link from "next/link";
import type { Deal, Contact } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Calendar, User } from "lucide-react";

interface DealCardProps {
  deal: Deal;
  contact: Contact | undefined;
}

function probabilityColor(p: number) {
  if (p >= 70) return "bg-green-500";
  if (p >= 40) return "bg-yellow-500";
  return "bg-red-500";
}

export function DealCard({ deal, contact }: DealCardProps) {
  return (
    <Link href={`/pipeline/${deal.id}`}>
      <Card className="cursor-pointer transition-shadow hover:shadow-md">
        <CardContent className="p-3">
          <div className="mb-2 flex items-start justify-between">
            <h4 className="text-sm font-medium leading-tight">{deal.title}</h4>
            <div
              className={`ml-2 h-2 w-2 shrink-0 rounded-full ${probabilityColor(deal.probability)}`}
              title={`${deal.probability}% probability`}
            />
          </div>
          {contact && (
            <div className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
              <User className="h-3 w-3" />
              {contact.name}
            </div>
          )}
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <DollarSign className="h-3 w-3" />
            ${deal.value.toLocaleString()}
          </div>
          <div className="mt-1 flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {new Date(deal.expectedClose).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </div>
            <Badge variant="outline" className="text-xs">
              {deal.probability}%
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
