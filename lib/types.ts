export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string;
  role: string;
  tags: string[];
  leadScore: number;
  notes: string;
  createdAt: string;
}

export type DealStage =
  | "Lead"
  | "Qualified"
  | "Proposal"
  | "Negotiation"
  | "Closed Won"
  | "Closed Lost";

export interface Deal {
  id: string;
  contactId: string;
  title: string;
  value: number;
  stage: DealStage;
  probability: number;
  expectedClose: string;
  createdAt: string;
}

export type ActivityType = "call" | "email" | "meeting" | "note";

export interface Activity {
  id: string;
  contactId: string;
  dealId: string | null;
  type: ActivityType;
  content: string;
  createdAt: string;
}

export interface Insight {
  type: "risk" | "opportunity" | "action";
  title: string;
  description: string;
  contactId: string | null;
  dealId: string | null;
}

export interface LeadScoreResult {
  score: number;
  reasoning: string;
  factors: { factor: string; impact: "positive" | "negative" }[];
}

export interface FollowUpResult {
  subject: string;
  body: string;
  tone: string;
}

export interface SummaryResult {
  summary: string;
  keyPoints: string[];
  nextSteps: string[];
}
