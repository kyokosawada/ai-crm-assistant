"use client";

import { KanbanBoard } from "@/components/kanban-board";

export default function PipelinePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Deal Pipeline</h1>
      <KanbanBoard />
    </div>
  );
}
