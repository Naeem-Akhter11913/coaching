import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { db, resolveGradeStream } from "@/lib/store";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export async function GET() {
  return NextResponse.json({ tests: db.tests });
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
    return NextResponse.json({ error: "Test title is required." }, { status: 400 });
  }

  const { grade } = resolveGradeStream(body.grade ?? 10);
  const record = {
    id: `t-${crypto.randomUUID()}`,
    title,
    type: body.type === "Monthly" ? ("Monthly" as const) : ("Weekly" as const),
    grade,
    subject: String(body.subject || "General"),
    date: String(body.date || "2026-12-27"),
    totalMarks: Number(body.totalMarks) || 50,
  };

  db.tests.unshift(record);
  return NextResponse.json({ test: record }, { status: 201 });
}
