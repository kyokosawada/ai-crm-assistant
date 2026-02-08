import { ai, MODEL } from "@/lib/gemini";
import { summarySchema } from "@/lib/schemas";
import { zodToJsonSchema } from "zod-to-json-schema";
import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { contact, activities } = await request.json();

    const prompt = `You are an AI sales assistant. Summarize the relationship with this contact based on their activity history.

Contact:
- Name: ${contact.name}
- Company: ${contact.company}
- Role: ${contact.role}
- Lead Score: ${contact.leadScore}
- Notes: ${contact.notes || "none"}

Activity History:
${activities?.map((a: { type: string; content: string; createdAt: string }) => `- [${a.type}] ${a.createdAt}: ${a.content}`).join("\n") || "No activities recorded."}

Provide:
1. A concise relationship summary (2-3 sentences)
2. Key points from the interaction history
3. Recommended next steps`;

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(summarySchema),
      },
    });

    const parsed = summarySchema.parse(JSON.parse(response.text!));
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Summarize error:", error);
    return NextResponse.json(
      { error: "AI processing failed" },
      { status: 500 }
    );
  }
}
