"use client";

import { ContactTable } from "@/components/contact-table";

export default function ContactsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Contacts</h1>
      <ContactTable />
    </div>
  );
}
