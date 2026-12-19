import { NextResponse } from "next/server";
import { askGemini } from "@/lib/gemini";

export async function POST(req) {
  try {
    const { subjects, hoursPerDay } = await req.json();
    if (!subjects?.length) return NextResponse.json({ error: "Add subjects first" }, { status: 400 });
    const today = new Date().toDateString();
    const prompt = `You are a study coach. Today is ${today}. The student can study ${hoursPerDay} hours per day.
Subjects (JSON): ${JSON.stringify(subjects.map(({ name, deadline, difficulty, notes }) => ({ name, deadline, difficulty, notes })))}
Create a 7-day plan starting today. Give more time to hard subjects and closer deadlines. Total hours per day must not exceed ${hoursPerDay}.
Return ONLY JSON in this shape:
{"advice":"short motivating tip","days":[{"day":"Mon","sessions":[{"subject":"","topic":"","hours":1,"tip":""}]}]}`;
    const text = await askGemini(prompt, true);
    return NextResponse.json(JSON.parse(text.replace(/```json|```/g, "").trim()));
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
