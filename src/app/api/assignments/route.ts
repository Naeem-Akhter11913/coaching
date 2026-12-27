import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { db, resolveGradeStream } from "@/lib/store";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export async function GET() {
  return NextResponse.json({ assignments: db.assignments });
}

export async function POST(req: Request) {
  const cookieStore = await cookies();
  const session = verifySession(cookieStore.get(SESSION_COOKIE)?.value);
  if (!session || session.role !== "teacher") {
    return NextResponse.json({ error: "Forbidden: teacher access required." }, { status: 403 });
  }

  const body = await req.json();
  const title = String(body.title || "").trim();
  if (!title) {
    return NextResponse.json({ error: "Title is required." }, { status: 400 });
  }

  const { grade } = resolveGradeStream(body.grade ?? 10);
  const record = {
    id: `a-${crypto.randomUUID()}`,
    title,
    grade,
    subject: String(body.subject || "General"),
    dueDate: String(body.dueDate || "2026-12-31"),
    description: String(body.description || "Daily homework"),
    status: "pending" as const,
  };

  db.assignments.unshift(record);
  return NextResponse.json({ assignment: record }, { status: 201 });
}
