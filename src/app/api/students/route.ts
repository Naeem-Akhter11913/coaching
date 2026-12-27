import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { db, resolveGradeStream } from "@/lib/store";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export async function GET() {
  return NextResponse.json({ students: db.students });
}

export async function POST(req: Request) {
  const cookieStore = await cookies();
  const session = verifySession(cookieStore.get(SESSION_COOKIE)?.value);
  if (!session || session.role !== "teacher") {
    return NextResponse.json({ error: "Forbidden: teacher access required." }, { status: 403 });
  }

  const body = await req.json();
  const name = String(body.name || "").trim();
  if (!name) {
    return NextResponse.json({ error: "Student name is required." }, { status: 400 });
  }

  const { grade, stream } = resolveGradeStream(body.grade ?? 10);
  const record = {
    id: `s-${crypto.randomUUID()}`,
    name,
    grade,
    stream,
    batch: String(body.batch || (stream === "arts" ? `Class ${grade} Arts` : `Class ${grade} All Subjects`)),
    parentPhone: String(body.parentPhone || "9811100000").trim(),
  };

  db.students.unshift(record);
  return NextResponse.json({ student: record }, { status: 201 });
}
