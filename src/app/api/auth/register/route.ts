import crypto from "crypto";
import { NextResponse } from "next/server";
import { db, hashPassword, resolveGradeStream } from "@/lib/sto8re";
import { SESSION_COOKIE, signSession } from "@/lib/session";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const parentPhone = String(body.parentPhone || "").trim();

    if (!name || !email || password.length < 6) {
      return NextResponse.json(
        { error: "Name, valid email, and password (min 6 chars) are required." },
        { status: 400 }
      );
    }

    if (db.users.some((u) => u.email === email)) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const { grade, stream } = resolveGradeStream(body.grade ?? 10);

    const newUser = {
      id: `u-${crypto.randomUUID()}`,
      name,
      email,
      passwordHash: hashPassword(password),
      role: "student" as const,
      grade,
      stream,
      parentPhone,
    };

    db.users.push(newUser);
    db.students.push({
      id: `s-${crypto.randomUUID()}`,
      name,
      grade,
      stream,
      batch: stream === "arts" ? `Class ${grade} Arts` : `Class ${grade} All Subjects`,
      parentPhone: parentPhone || "9811100000",
    });

    const token = signSession({ userId: newUser.id, role: "student" });
    const res = NextResponse.json(
      {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        grade: newUser.grade,
        stream: newUser.stream,
      },
      { status: 201 }
    );

    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
