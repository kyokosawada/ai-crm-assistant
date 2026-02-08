import { ai, MODEL } from "@/lib/gemini";
import { leadScoreSchema } from "@/lib/schemas";
import { zodToJsonSchema } from "zod-to-json-schema";
import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { contact, activities } = await request.json();

    const prompt = `You are an AI sales assistant. Analyze this contact and their activity history to generate a lead score from 1-100.

Contact:
- Name: ${contact.name}
- Email: ${contact.email}
- Company: ${contact.company}
- Role: ${contact.role}
- Tags: ${contact.tags?.join(", ") || "none"}
- Notes: ${contact.notes || "none"}

Activity History:
${activities?.map((a: { type: string; content: string; createdAt: string }) => `- [${a.type}] ${a.createdAt}: ${a.content}`).join("\n") || "No activities recorded."}

Score the lead based on:
- Engagement level (number and recency of activities)
- Decision-making authority (role/title)
- Company fit (size, industry)
- Intent signals from activities
- Budget indicators

Provide the score, reasoning, and key factors.`;

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(leadScoreSchema),
      },
    });

    const parsed = leadScoreSchema.parse(JSON.parse(response.text!));
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Lead score error:", error);
    return NextResponse.json(
      { error: "AI processing failed" },
      { status: 500 }
    );
  }
}
