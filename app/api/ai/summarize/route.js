import { NextResponse } from "next/server";
import { askGemini } from "@/lib/gemini";

export async function POST(req) {
  try {
    const { text } = await req.json();
    if (!text || text.trim().length < 30)
      return NextResponse.json({ error: "Paste at least 30 characters of notes" }, { status: 400 });
    const summary = await askGemini(
      `Summarize these study notes into 5-7 concise bullet points, then add 3 quiz questions.\n\n${text}`
    );
    return NextResponse.json({ summary });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
