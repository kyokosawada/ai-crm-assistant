"use client";

import { use } from "react";
import { useCRM } from "@/lib/crm-store";
import { ContactDetail } from "@/components/contact-detail";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function ContactDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { contacts } = useCRM();
  const contact = contacts.find((c) => c.id === id);

  if (!contact) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">Contact not found.</p>
        <Button asChild variant="link" className="mt-4">
          <Link href="/contacts">Back to contacts</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="sm">
          <Link href="/contacts">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Back
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">{contact.name}</h1>
      </div>
      <ContactDetail contact={contact} />
    </div>
  );
}
