import { NextResponse } from "next/server";
import { createClientUser, createSession } from "@/lib/store";
import { SESSION_COOKIE } from "@/lib/session";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(`register:${ip}`, 6, 60_000)) {
    return NextResponse.json({ error: "محاولات كثيرة، يرجى المحاولة بعد دقيقة." }, { status: 429 });
  }
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      company?: string;
      password?: string;
    };
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim().toLowerCase();
    const phone = (body.phone ?? "").trim();
    const password = body.password ?? "";

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || phone.length < 7 || password.length < 6) {
      return NextResponse.json(
        { error: "يرجى إدخال الاسم، البريد الإلكتروني الصحيح، رقم الجوال، وكلمة مرور (6 أحرف على الأقل)." },
        { status: 400 },
      );
    }

    const user = createClientUser({ name, email, phone, company: body.company, password });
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
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "تعذّر التسجيل." }, { status: 400 });
  }
}
