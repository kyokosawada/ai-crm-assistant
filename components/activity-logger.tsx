"use client";

import { useState } from "react";
import { useCRM } from "@/lib/crm-store";
import type { ActivityType } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";

export function ActivityLogger() {
  const { contacts, deals, addActivity } = useCRM();
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<ActivityType>("call");
  const [content, setContent] = useState("");
  const [contactId, setContactId] = useState("");
  const [dealId, setDealId] = useState("");

  function handleSubmit() {
    if (!content.trim() || !contactId) return;

    addActivity({
      id: `a-${Date.now()}`,
      contactId,
      dealId: dealId || null,
      type,
      content: content.trim(),
      createdAt: new Date().toISOString(),
    });

    setContent("");
    setContactId("");
    setDealId("");
    setType("call");
    setOpen(false);
  }

  const linkedDeals = contactId
    ? deals.filter((d) => d.contactId === contactId)
    : [];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="mr-1 h-4 w-4" />
          Log Activity
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Log Activity</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Type</label>
            <Select
              value={type}
              onValueChange={(v) => setType(v as ActivityType)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="call">Call</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="meeting">Meeting</SelectItem>
                <SelectItem value="note">Note</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Contact</label>
            <Select value={contactId} onValueChange={setContactId}>
              <SelectTrigger>
                <SelectValue placeholder="Select contact" />
              </SelectTrigger>
              <SelectContent>
                {contacts.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name} ({c.company})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {linkedDeals.length > 0 && (
            <div>
              <label className="mb-1 block text-sm font-medium">
                Deal (optional)
              </label>
              <Select value={dealId} onValueChange={setDealId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select deal" />
                </SelectTrigger>
                <SelectContent>
                  {linkedDeals.map((d) => (
                    <SelectItem key={d.id} value={d.id}>
                      {d.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium">Content</label>
            <Textarea
              placeholder="Describe the activity..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
            />
          </div>

          <Button onClick={handleSubmit} className="w-full" disabled={!content.trim() || !contactId}>
            Log Activity
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
