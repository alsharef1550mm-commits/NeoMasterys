"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type UserInfo = { id: string; name: string; email: string; phone: string; role: "CLIENT" | "ADMIN" };
type Contract = {
  id: string;
  contractNumber: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  projectTitle: string;
  scopeSummary: string;
  terms: string[];
  totalAmountSar: number;
  status: string;
  createdAt: string;
  acceptedAt: string | null;
  paidAt: string | null;
  paymentReference: string | null;
};

const STATUS_AR: Record<string, string> = {
  SENT: "بانتظار موافقة العميل",
  ACCEPTED: "تمت المصادقة — بانتظار السداد",
  PAID: "تم السداد ✓",
  CANCELLED: "ملغى",
};

export default function PortalPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  // Admin new-contract form
  const [clientEmail, setClientEmail] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [scopeSummary, setScopeSummary] = useState("");
  const [termsText, setTermsText] = useState("التسليم وفق النطاق المتفق عليه\nالدفع حسب المعالم الموضحة\nيُسمح بالاسترجاع في حال عدم الاستفادة بخلاف ما ورد في هذا العقد");
  const [totalAmountSar, setTotalAmountSar] = useState("5000");
  const [payRefs, setPayRefs] = useState<Record<string, string>>({});

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/contracts");
      if (res.status === 401) {
        setUser(null);
        return;
      }
      const json = (await res.json()) as { user: UserInfo; contracts: Contract[] };
      setUser(json.user);
      setContracts(json.contracts ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function onCreateContract(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    setErr("");
    const res = await fetch("/api/contracts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create",
        clientEmail,
        clientName,
        clientPhone,
        projectTitle,
        scopeSummary,
        terms: termsText.split("\n").filter(Boolean),
        totalAmountSar: Number(totalAmountSar),
      }),
    });
    const json = (await res.json()) as { ok?: boolean; error?: string; contract?: Contract };
    if (!res.ok || !json.ok) {
      setErr(json.error || "تعذّر إنشاء العقد.");
      return;
    }
    setMsg(`تم إصدار العقد ${json.contract?.contractNumber} وإرساله لصفحة العميل ✓`);
    setClientEmail("");
    setClientName("");
    setClientPhone("");
    setProjectTitle("");
    setScopeSummary("");
    await load();
  }

  async function onAccept(contractId: string) {
    setMsg("");
    setErr("");
    const res = await fetch("/api/contracts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "accept", contractId }),
    });
    const json = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !json.ok) setErr(json.error || "تعذّرت المصادقة.");
    else {
      setMsg("تمت المصادقة على العقد بنجاح وحُفظ إثبات الاتفاق ✓");
      await load();
    }
  }

  async function onMarkPaid(contractId: string) {
    const paymentReference = (payRefs[contractId] ?? "").trim();
    if (!paymentReference) return setErr("أدخل مرجع السداد / التحويل.");
    setMsg("");
    setErr("");
    const res = await fetch("/api/contracts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "mark_paid", contractId, paymentReference }),
    });
    const json = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !json.ok) setErr(json.error || "تعذّر تحديث السداد.");
    else {
      setMsg("تم توثيق السداد بنجاح ✓");
      await load();
    }
  }

  async function onLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  if (loading) return <div className="mx-auto max-w-4xl px-6 py-16 text-center text-sm text-muted-foreground">جارٍ التحميل…</div>;

  if (!user) {
    return (
      <section className="mx-auto max-w-lg px-6 py-20 text-center" dir="rtl">
        <div className="rounded-3xl border border-border bg-card p-8 space-y-4">
          <h1 className="text-2xl font-bold">بوابة العملاء والعقود</h1>
          <p className="text-sm text-muted-foreground">سجّل الدخول أو أنشئ حساب عميل لاستعراض العقود والمصادقة عليها.</p>
          <div className="flex justify-center gap-3">
            <Link href="/login" className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground">تسجيل الدخول</Link>
            <Link href="/register" className="rounded-full border border-border px-6 py-2.5 text-sm font-semibold">حساب جديد</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl space-y-8 px-6 py-12 md:px-10" dir="rtl">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-card p-6">
        <div>
          <p className="text-xs font-semibold text-primary">{user.role === "ADMIN" ? "لوحة الإدارة — العقود والفوترة" : "بوابة العميل"}</p>
          <h1 className="mt-1 text-2xl font-bold">{user.name}</h1>
          <p className="text-xs text-muted-foreground" dir="ltr">{user.email} · {user.phone}</p>
        </div>
        <button type="button" onClick={onLogout} className="rounded-full border border-border px-4 py-2 text-xs font-semibold hover:bg-surface-hover cursor-pointer">
          تسجيل الخروج
        </button>
      </header>

      {msg && <p className="rounded-xl bg-primary/10 px-4 py-3 text-xs font-bold text-primary">{msg}</p>}
      {err && <p className="rounded-xl bg-error/10 px-4 py-3 text-xs font-bold text-error">{err}</p>}

      {user.role === "ADMIN" && (
        <form onSubmit={onCreateContract} className="space-y-4 rounded-3xl border border-border bg-card p-6">
          <h2 className="text-lg font-bold">إصدار عقد اتفاق جديد لعميل</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="space-y-1 text-xs font-semibold">
              <span>بريد العميل *</span>
              <input value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} required type="email" dir="ltr" className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm" />
            </label>
            <label className="space-y-1 text-xs font-semibold">
              <span>اسم العميل</span>
              <input value={clientName} onChange={(e) => setClientName(e.target.value)} className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm" />
            </label>
            <label className="space-y-1 text-xs font-semibold">
              <span>جوال العميل</span>
              <input value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} dir="ltr" className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm" />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="space-y-1 text-xs font-semibold sm:col-span-2">
              <span>عنوان المشروع *</span>
              <input value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} required className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm" />
            </label>
            <label className="space-y-1 text-xs font-semibold">
              <span>السعر الإجمالي (ر.س) *</span>
              <input value={totalAmountSar} onChange={(e) => setTotalAmountSar(e.target.value)} required type="number" min={1} dir="ltr" className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm" />
            </label>
          </div>
          <label className="block space-y-1 text-xs font-semibold">
            <span>ملخص نطاق العمل *</span>
            <textarea value={scopeSummary} onChange={(e) => setScopeSummary(e.target.value)} required rows={3} className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm" />
          </label>
          <label className="block space-y-1 text-xs font-semibold">
            <span>بنود الاتفاق (كل بند في سطر)</span>
            <textarea value={termsText} onChange={(e) => setTermsText(e.target.value)} rows={4} className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm" />
          </label>
          <button type="submit" className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground cursor-pointer">
            إصدار وإرسال العقد لصفحة العميل
          </button>
        </form>
      )}

      <div className="space-y-4">
        <h2 className="text-lg font-bold">العقود والفواتير ({contracts.length})</h2>
        {contracts.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">لا توجد عقود بعد.</p>
        ) : (
          contracts.map((c) => (
            <article key={c.id} className="space-y-4 rounded-3xl border border-border bg-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span dir="ltr" className="rounded-full bg-background px-3 py-1 text-xs font-bold text-primary">{c.contractNumber}</span>
                  <h3 className="mt-2 text-xl font-bold">{c.projectTitle}</h3>
                  <p className="text-xs text-muted-foreground">{c.clientName} · <span dir="ltr">{c.clientEmail}</span> · <span dir="ltr">{c.clientPhone}</span></p>
                </div>
                <div className="text-end">
                  <span className="inline-block rounded-full bg-background px-3 py-1 text-xs font-bold">{STATUS_AR[c.status] ?? c.status}</span>
                  <p className="mt-2 text-2xl font-bold text-primary" dir="ltr">{c.totalAmountSar.toLocaleString()} SAR</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">{c.scopeSummary}</p>

              {c.terms.length > 0 && (
                <ul className="space-y-1.5 rounded-2xl bg-background p-4 text-xs leading-6">
                  {c.terms.map((term, i) => <li key={i}>• {term}</li>)}
                </ul>
              )}

              {c.acceptedAt && (
                <p className="text-xs font-semibold text-primary">
                  ✓ تمت المصادقة الإلكترونية بتاريخ: <span dir="ltr">{new Date(c.acceptedAt).toLocaleString("en-GB")}</span>
                </p>
              )}
              {c.paidAt && (
                <p className="text-xs font-semibold text-primary">
                  💳 تم السداد بتاريخ <span dir="ltr">{new Date(c.paidAt).toLocaleDateString("en-GB")}</span> — مرجع: <strong dir="ltr">{c.paymentReference}</strong>
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                {user.role === "CLIENT" && c.status === "SENT" && (
                  <button type="button" onClick={() => onAccept(c.id)} className="rounded-full bg-primary px-6 py-2.5 text-xs font-semibold text-primary-foreground cursor-pointer">
                    ✓ أوافق وأُصادق على بنود العقد والسعر الإجمالي
                  </button>
                )}
                {user.role === "ADMIN" && c.status === "ACCEPTED" && (
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      placeholder="مرجع التحويل / الدفع…"
                      value={payRefs[c.id] ?? ""}
                      onChange={(e) => setPayRefs((p) => ({ ...p, [c.id]: e.target.value }))}
                      className="rounded-xl border border-border bg-background px-3 py-2 text-xs"
                    />
                    <button type="button" onClick={() => onMarkPaid(c.id)} className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground cursor-pointer">
                      تأكيد استلام السداد
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
