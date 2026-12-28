"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { NEOMASTERYS_SERVICES } from "@/data/services-catalog";
import { AiArchitectureVisual } from "@/components/AiArchitectureVisual";

export default function HomePage() {
  const { language, dir } = useLanguage();
  const isAr = language === "ar";
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-background text-foreground">
      {/* Apple-style Minimal Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 text-center md:px-10 md:pt-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          {isAr ? "هندسة الذكاء الاصطناعي والأنظمة المتكاملة" : "AI Engineering & Full-Stack Systems"}
        </span>
        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          {isAr
            ? "تقنيات الذكاء الاصطناعي المتكامل"
            : "Integrated Artificial Intelligence Technologies"}
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {isAr
            ? "تعلّم الآلة · التعلّم العميق · الوكلاء الذكيون · أتمتة المهام · أنظمة RAG وOCR · البحوث والاستشارات الإدارية والتقنية — حلول إنتاجية مصمّمة حسب حجم العمل وبعقود إلكترونية موثّقة."
            : "Machine Learning · Deep Learning · Autonomous Agents · Workflow Automation · RAG & OCR Systems · Research & Technical-Management Advisory — production solutions scoped to your workload with verified digital agreements."}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            {isAr ? "سجّل كعميل واطلب مشروعك" : "Register as a Client"}
            <Arrow className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition hover:bg-surface-hover"
          >
            {isAr ? "استعرض جميع الخدمات (11)" : "Explore All 11 Services"}
          </Link>
          <Link
            href="/portal"
            className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-primary hover:underline"
          >
            {isAr ? "بوابة العملاء والعقود" : "Client Portal & Contracts"}
          </Link>
        </div>

        <div className="mt-14 text-start">
          <AiArchitectureVisual isAr={isAr} />
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="border-t border-border bg-card/40 py-20">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                {isAr ? "الخدمات والتخصصات" : "Capabilities"}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                {isAr ? "حلول تقنية مصمّمة حسب حجم عملك" : "Technical solutions scoped to your workload"}
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              {isAr ? "التسعير مرن ويُحدَّد بدقة في عقد اتفاق إلكتروني قبل التنفيذ." : "Flexible scope-based pricing confirmed in a digital agreement before execution."}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {NEOMASTERYS_SERVICES.map((svc) => (
              <article
                key={svc.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6 transition hover:border-border-strong"
              >
                <div>
                  <span className="inline-block rounded-full bg-card px-3 py-1 text-[11px] font-semibold text-primary">
                    {isAr ? svc.categoryAr : svc.categoryEn}
                  </span>
                  <h3 className="mt-3 text-lg font-bold tracking-tight">
                    {isAr ? svc.titleAr : svc.titleEn}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {isAr ? svc.descAr : svc.descEn}
                  </p>
                </div>
                <p className="mt-5 border-t border-border pt-3 text-xs font-semibold text-muted-foreground">
                  {isAr ? svc.pricingAr : svc.pricingEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How Contracts & Delivery Work */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {isAr ? "آلية العمل التعاقدية الموثّقة" : "Verified Contract & Delivery Flow"}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
            {isAr
              ? "شفافية كاملة من أول تواصل حتى التسليم، مع حفظ حقوق الطرفين بعقد إلكتروني موثّق وسياسة استرجاع واضحة."
              : "Full transparency from intake to delivery, backed by a verified digital agreement and clear refund policy."}
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: FileText,
              arTitle: "1. تسجيل العميل وتحديد النطاق",
              enTitle: "1. Client Registration & Scoping",
              arDesc: "يسجّل العميل بياناته (الاسم، البريد الإلكتروني، رقم الجوال) ونحدّد نطاق المشروع والسعر الإجمالي حسب حجم العمل.",
              enDesc: "Client registers verified email & phone; we define deliverables and total scope-based price.",
            },
            {
              icon: CheckCircle2,
              arTitle: "2. إرسال العقد والمصادقة الإلكترونية",
              enTitle: "2. Digital Contract Approval",
              arDesc: "يصل العقد مباشرة إلى صفحة العميل متضمناً البنود والسعر الإجمالي، ويُصادق عليه العميل إلكترونياً كإثبات اتفاق.",
              enDesc: "The contract appears in the client portal with full terms and total price for one-click digital approval.",
            },
            {
              icon: ShieldCheck,
              arTitle: "3. الفوترة والتنفيذ وضمان الاسترجاع",
              enTitle: "3. Billing, Execution & Refund Guarantee",
              arDesc: "تُصدر الفاتورة ويبدأ التنفيذ وفق المعالم المتفق عليها، مع سياسة استرجاع عادلة في حال عدم الاستفادة من العمل.",
              enDesc: "Invoice is issued and delivery begins, backed by our fair refund policy if work delivers no value.",
            },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.arTitle} className="rounded-2xl border border-border bg-card p-6">
                <Icon className="h-6 w-6 text-primary" />
                <h3 className="mt-4 text-base font-bold">{isAr ? step.arTitle : step.enTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {isAr ? step.arDesc : step.enDesc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
