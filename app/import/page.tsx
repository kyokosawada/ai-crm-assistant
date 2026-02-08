"use client";

import { CSVImporter } from "@/components/csv-importer";

export default function ImportPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Import Contacts</h1>
      <p className="text-muted-foreground">
        Upload a CSV file to bulk import contacts. Map your columns to contact
        fields, preview the data, then import.
      </p>
      <CSVImporter />
    </div>
  );
}
