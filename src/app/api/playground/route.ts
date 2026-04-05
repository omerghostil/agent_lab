import { NextRequest, NextResponse } from "next/server";
import { runInference, type InferenceRequest } from "@/modules/providers/services/provider-router";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as InferenceRequest;

    if (!body.apiKey) {
      return NextResponse.json({ error: "חסר API key" }, { status: 400 });
    }

    if (!body.systemPrompt || !body.userMessage) {
      return NextResponse.json({ error: "חסר prompt או הודעה" }, { status: 400 });
    }

    const result = await runInference(body);

    if (result.error) {
      return NextResponse.json(result, { status: 502 });
    }

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "שגיאה לא צפויה";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
