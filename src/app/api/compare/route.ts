import { NextRequest, NextResponse } from "next/server";
import { runInference, type InferenceRequest } from "@/modules/providers/services/provider-router";

interface CompareRequest {
  runs: InferenceRequest[];
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CompareRequest;

    if (!body.runs || body.runs.length === 0) {
      return NextResponse.json({ error: "חסרות ריצות להשוואה" }, { status: 400 });
    }

    if (body.runs.length > 5) {
      return NextResponse.json({ error: "ניתן להשוות עד 5 ריצות" }, { status: 400 });
    }

    const results = await Promise.all(body.runs.map((run) => runInference(run)));

    return NextResponse.json({ results });
  } catch (error) {
    const message = error instanceof Error ? error.message : "שגיאה לא צפויה";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
