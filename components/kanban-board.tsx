"use client";

import { useCRM } from "@/lib/crm-store";
import { DealCard } from "@/components/deal-card";
import type { DealStage } from "@/lib/types";
import {
  DragDropContext,
  Droppable,
  Draggable,
  type DropResult,
} from "@hello-pangea/dnd";

const STAGES: DealStage[] = [
  "Lead",
  "Qualified",
  "Proposal",
  "Negotiation",
  "Closed Won",
  "Closed Lost",
];

export function KanbanBoard() {
  const { deals, contacts, moveDeal } = useCRM();

  function onDragEnd(result: DropResult) {
    if (!result.destination) return;
    const dealId = result.draggableId;
    const newStage = result.destination.droppableId as DealStage;
    moveDeal(dealId, newStage);
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {STAGES.map((stage) => {
          const stageDeals = deals.filter((d) => d.stage === stage);
          const totalValue = stageDeals.reduce((sum, d) => sum + d.value, 0);

          return (
            <div
              key={stage}
              className="flex w-64 shrink-0 flex-col rounded-lg bg-muted/50 p-3"
            >
              <div className="mb-3">
                <h3 className="text-sm font-semibold">{stage}</h3>
                <p className="text-xs text-muted-foreground">
                  {stageDeals.length} deals &middot; $
                  {(totalValue / 1000).toFixed(0)}k
                </p>
              </div>

              <Droppable droppableId={stage}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`min-h-[100px] flex-1 space-y-2 rounded-md p-1 transition-colors ${
                      snapshot.isDraggingOver ? "bg-accent" : ""
                    }`}
                  >
                    {stageDeals.map((deal, index) => (
                      <Draggable
                        key={deal.id}
                        draggableId={deal.id}
                        index={index}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                          >
                            <DealCard
                              deal={deal}
                              contact={contacts.find(
                                (c) => c.id === deal.contactId
                              )}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
}
