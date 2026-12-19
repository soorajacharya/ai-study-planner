import { NextResponse } from "next/server";
import { store, validate } from "@/lib/store";

export async function GET() {
  return NextResponse.json(store.list());
}

export async function POST(req) {
  const body = await req.json();
  const errors = validate(body);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 400 });
  const { name, deadline, difficulty, notes = "" } = body;
  return NextResponse.json(store.add({ name: name.trim(), deadline, difficulty, notes }), { status: 201 });
}
