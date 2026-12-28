"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setError(json.error || "بيانات الدخول غير صحيحة.");
        return;
      }
      router.push("/portal");
      router.refresh();
    } catch {
      setError("خطأ في الاتصال.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md px-6 py-16" dir="rtl">
      <div className="rounded-3xl border border-border bg-card p-8">
        <h1 className="text-2xl font-bold">تسجيل الدخول — بوابة العملاء</h1>
        <p className="mt-1 text-xs text-muted-foreground">ادخل لاستعراض عقودك والمصادقة عليها ومتابعة الفواتير.</p>
        {error && <p className="mt-4 rounded-xl bg-error/10 px-3 py-2 text-xs font-semibold text-error">{error}</p>}
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="block space-y-1 text-xs font-semibold">
            <span>البريد الإلكتروني</span>
            <input name="email" type="email" required dir="ltr" className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary" />
          </label>
          <label className="block space-y-1 text-xs font-semibold">
            <span>كلمة المرور</span>
            <input name="password" type="password" required dir="ltr" className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary" />
          </label>
          <button type="submit" disabled={loading} className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 cursor-pointer">
            {loading ? "جارٍ الدخول…" : "دخول"}
          </button>
        </form>
        <p className="mt-5 text-center text-xs text-muted-foreground">
          عميل جديد؟ <Link href="/register" className="font-bold text-primary hover:underline">إنشاء حساب</Link>
        </p>
      </div>
    </section>
  );
}
