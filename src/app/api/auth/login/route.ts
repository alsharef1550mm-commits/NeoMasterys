import { NextResponse } from "next/server";
import { authenticateUser, createSession } from "@/lib/store";
import { SESSION_COOKIE } from "@/lib/session";

export async function POST(req: Request) {
  const body = (await req.json()) as { email?: string; password?: string };
  const user = authenticateUser(body.email ?? "", body.password ?? "");
  if (!user) {
    return NextResponse.json({ error: "البريد الإلكتروني أو كلمة المرور غير صحيحة." }, { status: 401 });
  }
  const token = createSession(user.id);
  const res = NextResponse.json({ ok: true, role: user.role });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 14 * 86400,
  });
  return res;
}
