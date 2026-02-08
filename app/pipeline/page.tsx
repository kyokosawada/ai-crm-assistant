"use client";

import { useCRM } from "@/lib/crm-store";
import { KanbanBoard } from "@/components/kanban-board";
import { Button } from "@/components/ui/button";
import { exportDeals } from "@/lib/export";
import { Download } from "lucide-react";

export default function PipelinePage() {
  const { deals } = useCRM();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Deal Pipeline</h1>
        <Button
          variant="outline"
          size="sm"
          onClick={() => exportDeals(deals)}
        >
          <Download className="mr-1 h-4 w-4" />
          Export Deals
        </Button>
      </div>
      <KanbanBoard />
    </div>
  );
}
