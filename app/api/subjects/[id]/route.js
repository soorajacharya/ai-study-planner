import { NextResponse } from "next/server";
import { store, validate } from "@/lib/store";

export async function PUT(req, { params }) {
  const { id } = await params;
  const body = await req.json();
  const errors = validate(body);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 400 });
  const { name, deadline, difficulty, notes = "" } = body;
  const updated = store.update(id, { name: name.trim(), deadline, difficulty, notes });
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  return store.remove(id)
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "Not found" }, { status: 404 });
}
