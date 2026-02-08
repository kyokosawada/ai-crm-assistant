import { z } from "zod";

export const leadScoreSchema = z.object({
  score: z.number().min(1).max(100),
  reasoning: z.string(),
  factors: z.array(
    z.object({
      factor: z.string(),
      impact: z.enum(["positive", "negative"]),
    })
  ),
});

export const followUpSchema = z.object({
  subject: z.string(),
  body: z.string(),
  tone: z.string(),
});

export const insightsSchema = z.object({
  insights: z.array(
    z.object({
      type: z.enum(["risk", "opportunity", "action"]),
      title: z.string(),
      description: z.string(),
      contactId: z.string().nullable(),
      dealId: z.string().nullable(),
    })
  ),
});

export const summarySchema = z.object({
  summary: z.string(),
  keyPoints: z.array(z.string()),
  nextSteps: z.array(z.string()),
});
