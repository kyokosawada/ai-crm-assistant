"use client";

import { useCRM } from "@/lib/crm-store";
import { ContactTable } from "@/components/contact-table";
import { Button } from "@/components/ui/button";
import { exportContacts } from "@/lib/export";
import { Download } from "lucide-react";

export default function ContactsPage() {
  const { contacts } = useCRM();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Contacts</h1>
        <Button
          variant="outline"
          size="sm"
          onClick={() => exportContacts(contacts)}
        >
          <Download className="mr-1 h-4 w-4" />
          Export CSV
        </Button>
      </div>
      <ContactTable />
    </div>
  );
}
