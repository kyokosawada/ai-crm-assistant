import { ai, MODEL } from "@/lib/gemini";
import { insightsSchema } from "@/lib/schemas";
import { zodToJsonSchema } from "zod-to-json-schema";
import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { deals, activities } = await request.json();

    const prompt = `You are an AI sales assistant analyzing a CRM pipeline. Review the deals and recent activities to generate actionable insights.

Active Deals:
${deals?.map((d: { title: string; stage: string; value: number; probability: number; expectedClose: string; contactId: string }) => `- ${d.title} | Stage: ${d.stage} | Value: $${d.value.toLocaleString()} | Probability: ${d.probability}% | Expected Close: ${d.expectedClose} | Contact: ${d.contactId}`).join("\n") || "No deals."}

Recent Activities:
${activities?.slice(-20).map((a: { type: string; content: string; createdAt: string; contactId: string }) => `- [${a.type}] ${a.createdAt} (${a.contactId}): ${a.content}`).join("\n") || "No activities."}

Generate insights in these categories:
- "risk": Deals that may be stalling, at-risk contacts, declining engagement
- "opportunity": Upsell potential, high-probability deals, engaged contacts
- "action": Specific next steps, follow-ups needed, overdue tasks

Provide 5-8 actionable insights. Include contactId and dealId where relevant (use null if not specific to one).`;

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(insightsSchema),
      },
    });

    const parsed = insightsSchema.parse(JSON.parse(response.text!));
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Insights error:", error);
    return NextResponse.json(
      { error: "AI processing failed" },
      { status: 500 }
    );
  }
}
