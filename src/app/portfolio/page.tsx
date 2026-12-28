"use client";

import Link from "next/link";
import { ExternalLink, Sparkles, Mic, BookOpen, Video, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PortfolioPage() {
  const { language } = useLanguage();
  const isAr = language === "ar";

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:px-10">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          {isAr ? "من أعمالنا" : "Our Portfolio"}
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          {isAr ? "مشاريع حقيقية تعمل في الإنتاج" : "Production Systems Engineered by NeoMasterys"}
        </h1>
        <p className="text-base text-muted-foreground">
          {isAr
            ? "نماذج حية لأنظمة ذكاء اصطناعي متكاملة (Full-Stack AI) قمنا بتصميمها وبنائها وتشغيلها بالكامل."
            : "Live examples of Full-Stack AI products we architected, built, and operate in production."}
        </p>
      </header>

      {/* Flagship Case Study: EnglishFlo */}
      <article className="mt-12 overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              {isAr ? "مشروع رائد · Full-Stack AI" : "Flagship Case Study · Full-Stack AI"}
            </span>
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
              EnglishFlo — {isAr ? "منصة تعلّم الإنجليزية بالذكاء الاصطناعي" : "AI-Powered English Learning Platform"}
            </h2>
          </div>
          <a
            href="https://englishflo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <span>englishflo.com</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isAr
            ? "منصة تعليمية متكاملة بُنيت من الصفر بعمارة Full-Stack AI تدمج القراءة التفاعلية، تقييم النطق بالذكاء الاصطناعي، الرفيق الذكي للمحادثة، الفصول الافتراضية المباشرة، ونظام فوترة وضمان مالي دقيق."
            : "An end-to-end Full-Stack AI learning platform combining synchronized interactive reading, AI pronunciation assessment, an AI conversation companion, live virtual classrooms, and an escrow-backed marketplace."}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Sparkles,
              arTitle: "الرفيق الذكي والمعجم السياقي",
              enTitle: "AI Companion & Contextual Lexicon",
              arDesc: "رفيق محادثة ذكي يناقش الطالب حول أحداث الفصل، ومعجم سياقي بالذكاء الاصطناعي يفسّر الكلمات حسب موقعها في الجملة.",
              enDesc: "AI chat companion discussing chapter events plus AI-generated contextual definitions.",
            },
            {
              icon: Mic,
              arTitle: "تقييم النطق وتوليد الصوت (TTS)",
              enTitle: "AI Pronunciation & Neural TTS",
              arDesc: "تقييم فوري لنطق الطالب ومخارج الحروف مع توليد صوتي عصبي متزامن كلمةً بكلمة مع النص.",
              enDesc: "Real-time pronunciation scoring paired with word-synced neural audio narration.",
            },
            {
              icon: Video,
              arTitle: "فصول افتراضية متزامنة (LiveKit)",
              enTitle: "Live Virtual Classrooms (LiveKit)",
              arDesc: "فصول فردية وجماعية مع مساحة تعلّم متزامنة (شرائح، سبورة، دفتر ملاحظات، مؤشر المعلم) وتسجيل آلي معزول.",
              enDesc: "1-on-1 and group classrooms with synced slides, whiteboard, notebook, cursor mirroring, and automated recording.",
            },
            {
              icon: ShieldCheck,
              arTitle: "ضمان مالي ومحاسبة دقيقة",
              enTitle: "Escrow & Double-Entry Ledger",
              arDesc: "نظام محافظ رقمية، ضمان مالي مؤتمت، فواتير سداد للمعلمين، وموازنة مالية متماسكة مع تشفير KYC.",
              enDesc: "Automated escrow, append-only financial ledger, teacher payout invoices, and AES-256-GCM KYC.",
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.arTitle} className="rounded-2xl border border-border bg-background p-5">
                <Icon className="h-5 w-5 text-primary" />
                <h3 className="mt-3 text-sm font-bold">{isAr ? feat.arTitle : feat.enTitle}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {isAr ? feat.arDesc : feat.enDesc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <div className="flex flex-wrap gap-2">
            {["Next.js 16", "TypeScript", "PostgreSQL", "DeepSeek AI", "Azure Speech", "LiveKit SFU", "Amazon S3"].map((tech) => (
              <span key={tech} className="rounded-full border border-border bg-background px-3 py-1 font-semibold">
                {tech}
              </span>
            ))}
          </div>
          <Link href="/register" className="font-bold text-primary hover:underline">
            {isAr ? "ابنِ منصتك الخاصة معنا ←" : "Build your platform with us →"}
          </Link>
        </div>
      </article>
    </section>
  );
}
