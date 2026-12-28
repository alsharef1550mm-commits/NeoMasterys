"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { NEOMASTERYS_SERVICES } from "@/data/services-catalog";

export default function ServicesPage() {
  const { language } = useLanguage();
  const isAr = language === "ar";

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:px-10">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          {isAr ? "خدمات نيوماستريز" : "NeoMasterys Services"}
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          {isAr ? "خدمات هندسة الذكاء الاصطناعي والتطبيقات" : "AI Engineering & Application Services"}
        </h1>
        <p className="text-base text-muted-foreground">
          {isAr
            ? "جميع الخدمات تُسعَّر بشفافية حسب حجم العمل ونطاق التسليم، وتُوثَّق بعقد إلكتروني في بوابة العملاء."
            : "Every service is transparently priced by workload and confirmed through a digital contract in the client portal."}
        </p>
      </header>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {NEOMASTERYS_SERVICES.map((svc) => (
          <article key={svc.id} className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6">
            <div>
              <span className="inline-block rounded-full bg-background px-3 py-1 text-[11px] font-semibold text-primary">
                {isAr ? svc.categoryAr : svc.categoryEn}
              </span>
              <h2 className="mt-3 text-lg font-bold">{isAr ? svc.titleAr : svc.titleEn}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {isAr ? svc.descAr : svc.descEn}
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-border pt-3 text-xs">
              <span className="font-semibold text-muted-foreground">
                {isAr ? svc.pricingAr : svc.pricingEn}
              </span>
              <Link href="/register" className="font-bold text-primary hover:underline">
                {isAr ? "اطلب عرض سعر ←" : "Request quote →"}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
