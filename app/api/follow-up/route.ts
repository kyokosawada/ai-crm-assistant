import { ai, MODEL } from "@/lib/gemini";
import { followUpSchema } from "@/lib/schemas";
import { zodToJsonSchema } from "zod-to-json-schema";
import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { contact, activities } = await request.json();

    const prompt = `You are an AI sales assistant. Draft a professional follow-up email for this contact based on their recent activity history.

Contact:
- Name: ${contact.name}
- Email: ${contact.email}
- Company: ${contact.company}
- Role: ${contact.role}
- Notes: ${contact.notes || "none"}

Recent Activities (last 5):
${activities?.map((a: { type: string; content: string; createdAt: string }) => `- [${a.type}] ${a.createdAt}: ${a.content}`).join("\n") || "No recent activities."}

Write a personalized follow-up email that:
- References recent interactions naturally
- Provides value or addresses their needs
- Has a clear call-to-action
- Matches appropriate formality for their role

Return the email subject, body, and tone used.`;

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(followUpSchema),
      },
    });

    const parsed = followUpSchema.parse(JSON.parse(response.text!));
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Follow-up error:", error);
    return NextResponse.json(
      { error: "AI processing failed" },
      { status: 500 }
    );
  }
}
