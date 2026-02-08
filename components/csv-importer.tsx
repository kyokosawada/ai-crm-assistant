"use client";

import { useState, useCallback } from "react";
import Papa from "papaparse";
import { useCRM } from "@/lib/crm-store";
import type { Contact } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Upload, Check } from "lucide-react";

const CONTACT_FIELDS = [
  { key: "name", label: "Name", required: true },
  { key: "email", label: "Email", required: true },
  { key: "company", label: "Company", required: true },
  { key: "role", label: "Role", required: false },
  { key: "phone", label: "Phone", required: false },
  { key: "tags", label: "Tags (comma-separated)", required: false },
];

type ColumnMapping = Record<string, string>;

export function CSVImporter() {
  const { addContacts } = useCRM();
  const [csvData, setCsvData] = useState<string[][]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [mapping, setMapping] = useState<ColumnMapping>({});
  const [imported, setImported] = useState(false);

  const handleFileUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      Papa.parse<string[]>(file, {
        complete: (results) => {
          if (results.data.length > 0) {
            setHeaders(results.data[0]);
            setCsvData(results.data.slice(1).filter((row) => row.some((cell) => cell.trim())));
            setImported(false);

            const autoMapping: ColumnMapping = {};
            results.data[0].forEach((header) => {
              const lower = header.toLowerCase().trim();
              for (const field of CONTACT_FIELDS) {
                if (
                  lower === field.key ||
                  lower.includes(field.key) ||
                  field.key.includes(lower)
                ) {
                  autoMapping[field.key] = header;
                  break;
                }
              }
            });
            setMapping(autoMapping);
          }
        },
      });
    },
    []
  );

  function handleImport() {
    const contacts: Contact[] = csvData
      .map((row, i) => {
        const getValue = (field: string) => {
          const header = mapping[field];
          if (!header) return "";
          const idx = headers.indexOf(header);
          return idx >= 0 ? (row[idx] || "").trim() : "";
        };

        const name = getValue("name");
        const email = getValue("email");
        const company = getValue("company");
        if (!name || !email || !company) return null;

        return {
          id: `imp-${Date.now()}-${i}`,
          name,
          email,
          phone: getValue("phone") || null,
          company,
          role: getValue("role") || "Unknown",
          tags: getValue("tags")
            ? getValue("tags")
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)
            : ["imported"],
          leadScore: 50,
          notes: "Imported from CSV",
          createdAt: new Date().toISOString(),
        } satisfies Contact;
      })
      .filter((c): c is Contact => c !== null);

    addContacts(contacts);
    setImported(true);
  }

  const hasRequiredMappings =
    mapping.name && mapping.email && mapping.company;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload CSV</CardTitle>
        </CardHeader>
        <CardContent>
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors hover:bg-accent">
            <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Click to upload a CSV file
            </span>
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </CardContent>
      </Card>

      {headers.length > 0 && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Map Columns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {CONTACT_FIELDS.map((field) => (
                  <div key={field.key}>
                    <label className="mb-1 block text-sm font-medium">
                      {field.label}
                      {field.required && (
                        <span className="text-destructive"> *</span>
                      )}
                    </label>
                    <Select
                      value={mapping[field.key] || ""}
                      onValueChange={(v) =>
                        setMapping((prev) => ({ ...prev, [field.key]: v }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select column" />
                      </SelectTrigger>
                      <SelectContent>
                        {headers.map((h) => (
                          <SelectItem key={h} value={h}>
                            {h}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                Preview ({Math.min(csvData.length, 5)} of {csvData.length} rows)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      {headers.map((h) => (
                        <TableHead key={h}>{h}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {csvData.slice(0, 5).map((row, i) => (
                      <TableRow key={i}>
                        {row.map((cell, j) => (
                          <TableCell key={j}>{cell}</TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center gap-4">
            <Button
              onClick={handleImport}
              disabled={!hasRequiredMappings || imported}
            >
              {imported ? (
                <>
                  <Check className="mr-1 h-4 w-4" />
                  Imported {csvData.length} contacts
                </>
              ) : (
                `Import ${csvData.length} contacts`
              )}
            </Button>
            {!hasRequiredMappings && (
              <p className="text-sm text-muted-foreground">
                Map Name, Email, and Company to continue.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
