import type { Contact, Deal } from "./types";

function downloadCSV(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportContacts(contacts: Contact[]) {
  const headers = [
    "Name",
    "Email",
    "Phone",
    "Company",
    "Role",
    "Tags",
    "Lead Score",
    "Notes",
    "Created",
  ];
  const rows = contacts.map((c) => [
    c.name,
    c.email,
    c.phone || "",
    c.company,
    c.role,
    c.tags.join("; "),
    c.leadScore.toString(),
    c.notes,
    c.createdAt,
  ]);

  const csv = [headers, ...rows]
    .map((row) =>
      row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")
    )
    .join("\n");

  downloadCSV("contacts.csv", csv);
}

export function exportDeals(deals: Deal[]) {
  const headers = [
    "Title",
    "Contact ID",
    "Value",
    "Stage",
    "Probability",
    "Expected Close",
    "Created",
  ];
  const rows = deals.map((d) => [
    d.title,
    d.contactId,
    d.value.toString(),
    d.stage,
    d.probability.toString(),
    d.expectedClose,
    d.createdAt,
  ]);

  const csv = [headers, ...rows]
    .map((row) =>
      row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")
    )
    .join("\n");

  downloadCSV("deals.csv", csv);
}
