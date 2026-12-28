"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          company: fd.get("company"),
          password: fd.get("password"),
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setError(json.error || "تعذّر إنشاء الحساب.");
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
        <h1 className="text-2xl font-bold">تسجيل عميل جديد</h1>
        <p className="mt-1 text-xs text-muted-foreground">
          سجّل بريدك الإلكتروني ورقم جوالك لاستلام العقود الإلكترونية والفواتير والمصادقة عليها.
        </p>
        {error && <p className="mt-4 rounded-xl bg-error/10 px-3 py-2 text-xs font-semibold text-error">{error}</p>}
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="block space-y-1 text-xs font-semibold">
            <span>الاسم الكامل *</span>
            <input name="name" required className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary" />
          </label>
          <label className="block space-y-1 text-xs font-semibold">
            <span>البريد الإلكتروني *</span>
            <input name="email" type="email" required dir="ltr" className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary" />
          </label>
          <label className="block space-y-1 text-xs font-semibold">
            <span>رقم الجوال (واتساب) *</span>
            <input name="phone" required dir="ltr" placeholder="+9665..." className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary" />
          </label>
          <label className="block space-y-1 text-xs font-semibold">
            <span>الشركة / الجهة (اختياري)</span>
            <input name="company" className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary" />
          </label>
          <label className="block space-y-1 text-xs font-semibold">
            <span>كلمة المرور *</span>
            <input name="password" type="password" required minLength={6} dir="ltr" className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary" />
          </label>
          <button type="submit" disabled={loading} className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 cursor-pointer">
            {loading ? "جارٍ التسجيل…" : "إنشاء حساب عميل"}
          </button>
        </form>
        <p className="mt-5 text-center text-xs text-muted-foreground">
          لديك حساب؟ <Link href="/login" className="font-bold text-primary hover:underline">تسجيل الدخول</Link>
        </p>
      </div>
    </section>
  );
}
