import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, Kanban, Brain, Mail } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Contact Management",
    description:
      "Track 50+ contacts with companies, roles, tags, and lead scores. Search and filter instantly.",
  },
  {
    icon: Kanban,
    title: "Deal Pipeline",
    description:
      "Visual Kanban board with drag-and-drop. Move deals through 6 stages from Lead to Closed Won.",
  },
  {
    icon: Brain,
    title: "AI Lead Scoring",
    description:
      "Gemini AI analyzes contact data and activities to score leads 1-100 with detailed reasoning.",
  },
  {
    icon: Mail,
    title: "Smart Follow-ups",
    description:
      "AI drafts personalized follow-up emails based on relationship history and recent activity.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col items-center py-12">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Manage contacts, track deals,{" "}
          <span className="text-primary">let AI handle the rest.</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          An AI-powered CRM assistant that scores leads, drafts follow-ups, and
          surfaces insights so you can focus on closing deals.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/dashboard">Try Demo</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contacts">View Contacts</Link>
          </Button>
        </div>
      </div>

      <div className="mt-16 grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
        {features.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <feature.icon className="mb-2 h-8 w-8 text-primary" />
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <p className="mt-12 text-sm text-muted-foreground">
        Built with Next.js 16, Tailwind CSS, shadcn/ui, and Google Gemini 2.5
        Flash
      </p>
    </div>
  );
}
