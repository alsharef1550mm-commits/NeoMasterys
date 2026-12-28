"use client";

import Link from "next/link";
import { ExternalLink, Sparkles, Mic, BookOpen, Headphones, Activity, BrainCircuit, FileSearch } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { AiArchitectureVisual } from "@/components/AiArchitectureVisual";

export default function PortfolioPage() {
  const { language } = useLanguage();
  const isAr = language === "ar";

  return (
    <section className="mx-auto max-w-6xl space-y-12 px-6 py-16 md:px-10">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          {isAr ? "من أعمالنا · Our Portfolio" : "Our Portfolio"}
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          {isAr
            ? "أنظمة Production AI حقيقية في التعليم والرعاية الصحية"
            : "Production AI Systems Across Education & Healthcare"}
        </h1>
        <p className="text-base text-muted-foreground">
          {isAr
            ? "نماذج فعلية لأنظمة Full-Stack AI وHybrid AI (تعلّم عميق + تعلّم آلة) قمنا بتخطيطها وبنائها وتشغيلها."
            : "Real-world Full-Stack AI and Hybrid AI (Deep Learning + Machine Learning) systems architected and delivered by NeoMasterys."}
        </p>
      </header>

      {/* Technical AI Planning Blueprint */}
      <AiArchitectureVisual isAr={isAr} />

      {/* 1. Flagship Case Study: EnglishFlo */}
      <article className="overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              {isAr ? "مشروع رائد · Full-Stack AI EdTech" : "Flagship Case Study · Full-Stack AI EdTech"}
            </span>
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
              EnglishFlo —{" "}
              {isAr
                ? "منصة تعلّم الإنجليزية بالذكاء الاصطناعي التفاعلي"
                : "Interactive AI-Powered English Learning Platform"}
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
            ? "منصة تعليمية متكاملة بُنيت بعمارة Full-Stack AI تجمع بين المحتوى القصصي والروائي العالمي، ومعلم ذكاء اصطناعي مباشر (صوتي وكتابي) يرافق المتعلم أثناء القراءة، مع تقييم فوري للنطق وخدمة عملاء مؤتمتة بالذكاء الاصطناعي."
            : "An end-to-end Full-Stack AI platform pairing world-class graded stories and novels with a live voice-and-text AI reading tutor, real-time AI pronunciation scoring, and an autonomous AI customer support agent."}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Sparkles,
              arTitle: "معلم AI مباشر أثناء القراءة (صوتي وكتابي)",
              enTitle: "Live AI Reading Tutor (Voice & Text)",
              arDesc: "معلّم ذكاء اصطناعي يرافق الطالب لحظة بلحظة أثناء القراءة بالصوت والكتابة، يشرح السياق ويجيب عن الأسئلة فوراً.",
              enDesc: "Real-time voice and text AI tutor guiding learners during reading with instant contextual explanations.",
            },
            {
              icon: BookOpen,
              arTitle: "محتوى قصصي وروائي عالمي (Graded Novels)",
              enTitle: "World-Class Graded Stories & Novels",
              arDesc: "مكتبة قصص وروايات عالمية متدرّجة المستويات (A1–C1) مع سرد صوتي متزامن كلمةً بكلمة وتدريبات فهم متسلسلة.",
              enDesc: "Curated global stories and novels across CEFR levels (A1–C1) with word-synced audio and structured comprehension.",
            },
            {
              icon: Mic,
              arTitle: "تقييم النطق بالذكاء الاصطناعي (AI Speech)",
              enTitle: "AI Pronunciation Assessment",
              arDesc: "تحليل فوري لمخارج الحروف والطلاقة والنبرة عبر نماذج Speech AI مع تغذية راجعة دقيقة لكل كلمة وجملة.",
              enDesc: "Instant phoneme, fluency, and accuracy scoring powered by Speech AI with word-level feedback.",
            },
            {
              icon: Headphones,
              arTitle: "خدمة عملاء بالذكاء الاصطناعي (AI Support)",
              enTitle: "24/7 AI Customer Support Agent",
              arDesc: "وكيل خدمة عملاء ذكي يعمل على مدار الساعة للإجابة عن استفسارات المستخدمين وتوجيههم وحل المشكلات تلقائياً.",
              enDesc: "Autonomous 24/7 AI support agent resolving user inquiries, onboarding questions, and guidance automatically.",
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.enTitle} className="rounded-2xl border border-border bg-background p-5">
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
            {["Next.js 16", "TypeScript", "PostgreSQL", "LLM AI Tutor", "Azure Speech AI", "LiveKit SFU", "Amazon S3"].map((tech) => (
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

      {/* 2. Healthcare AI Projects (ML & Deep Learning) */}
      <article className="overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-10">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
            <Activity className="h-3.5 w-3.5" />
            {isAr ? "الرعاية الصحية · Healthcare ML & Deep Learning" : "Healthcare AI · Machine Learning & Deep Learning"}
          </span>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {isAr
              ? "مشاريع الرعاية الصحية في تعلّم الآلة والتعلّم العميق"
              : "Healthcare Machine Learning & Deep Learning Solutions"}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {isAr
              ? "تطوير وتدريب نماذج ذكاء اصطناعي طبية عالية الدقة لدعم القرار السريري، تحليل الصور الطبية، وأتمتة مراجعة السجلات والمطالبات الصحية."
              : "High-precision clinical AI models engineered to support medical imaging diagnostics, predictive risk stratification, and automated healthcare claims auditing."}
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: BrainCircuit,
              arTitle: "تحليل الصور الطبية (Deep Learning Vision)",
              enTitle: "Medical Imaging Analysis (Deep Learning)",
              arDesc: "نماذج شبكات عصبية عميقة (CNN / Vision Transformers) مدرَّبة ومضبوطة بدقة لمساعدة الفرق الطبية في فرز وتحليل الأشعة والفحوصات.",
              enDesc: "Fine-tuned CNN and Vision Transformer architectures assisting clinical teams with medical scan triage and detection.",
            },
            {
              icon: Activity,
              arTitle: "التحليلات السريرية التنبؤية (Machine Learning)",
              enTitle: "Predictive Clinical Analytics (ML)",
              arDesc: "نماذج تعلّم آلة للتنبؤ بالمخاطر الصحية، احتمالية إعادة التنويم، وتخصيص موارد المستشفيات بناءً على البيانات التاريخية.",
              enDesc: "Machine Learning pipelines for patient risk stratification, readmission forecasting, and hospital resource optimization.",
            },
            {
              icon: FileSearch,
              arTitle: "أتمتة السجلات والمطالبات الطبية (Healthcare OCR)",
              enTitle: "Medical Records & Claims OCR Auditing",
              arDesc: "استخراج وتدقيق التقارير والوصفات والمطالبات التأمينية آلياً لتقليل الأخطاء وتسريع دورة المراجعة المؤسسية.",
              enDesc: "Automated Arabic/English extraction and compliance auditing for clinical reports, prescriptions, and insurance claims.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.enTitle} className="rounded-2xl border border-border bg-background p-5">
                <Icon className="h-5 w-5 text-primary" />
                <h3 className="mt-3 text-sm font-bold">{isAr ? item.arTitle : item.enTitle}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {isAr ? item.arDesc : item.enDesc}
                </p>
              </div>
            );
          })}
        </div>
      </article>
    </section>
  );
}
