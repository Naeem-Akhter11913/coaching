import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { db } from "@/lib/store";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export async function GET() {
  return NextResponse.json({ fees: db.fees });
}

export async function PATCH(req: Request) {
  const cookieStore = await cookies();
  const session = verifySession(cookieStore.get(SESSION_COOKIE)?.value);
  if (!session || session.role !== "teacher") {
    return NextResponse.json({ error: "Forbidden: teacher access required." }, { status: 403 });
  }

  const body = await req.json();
  const id = String(body.id || "");
  const status = body.status === "paid" ? "paid" : "pending";

  const target = db.fees.find((f) => f.id === id);
  if (!target) {
    return NextResponse.json({ error: "Fee record not found." }, { status: 404 });
  }

  target.status = status;
  return NextResponse.json({ fee: target });
}
