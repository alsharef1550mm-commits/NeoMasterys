"use client";

export function AiArchitectureVisual({ isAr }: { isAr: boolean }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">
          {isAr ? "معمارية الأنظمة · System Architecture Blueprint" : "System Architecture Blueprint"}
        </span>
        <span className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-semibold text-muted-foreground" dir="ltr">
          Full-Stack &amp; Hybrid AI (DL + ML)
        </span>
      </div>
      <svg
        viewBox="0 0 920 260"
        className="h-auto w-full"
        role="img"
        aria-label="AI System Architecture Diagram"
      >
        <defs>
          <linearGradient id="nm-blue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0071e3" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#2997ff" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* Subtle grid */}
        <g stroke="currentColor" strokeOpacity="0.07" strokeWidth="1">
          <line x1="0" y1="65" x2="920" y2="65" />
          <line x1="0" y1="130" x2="920" y2="130" />
          <line x1="0" y1="195" x2="920" y2="195" />
          <line x1="230" y1="0" x2="230" y2="260" />
          <line x1="460" y1="0" x2="460" y2="260" />
          <line x1="690" y1="0" x2="690" y2="260" />
        </g>

        {/* Connectors */}
        <g stroke="#0071e3" strokeWidth="2" strokeDasharray="5 4" fill="none" opacity="0.75">
          <path d="M 200 130 L 255 130" />
          <path d="M 455 100 L 510 85" />
          <path d="M 455 160 L 510 175" />
          <path d="M 700 85 L 745 115" />
          <path d="M 700 175 L 745 145" />
        </g>

        {/* Node 1: Data & Ingestion */}
        <rect x="20" y="75" width="180" height="110" rx="18" fill="url(#nm-blue)" stroke="#0071e3" strokeWidth="1.5" />
        <text x="110" y="112" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700">DATA &amp; SENSORS</text>
        <text x="110" y="135" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="11">PostgreSQL · OCR · Audio</text>
        <text x="110" y="155" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="11">Medical &amp; Enterprise Data</text>

        {/* Node 2: Orchestration */}
        <rect x="255" y="75" width="200" height="110" rx="18" fill="url(#nm-blue)" stroke="#0071e3" strokeWidth="1.5" />
        <text x="355" y="112" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700">AI ORCHESTRATOR</text>
        <text x="355" y="135" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="11">Feature Pipelines · RAG</text>
        <text x="355" y="155" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="11">Guardrails &amp; Evaluation</text>

        {/* Node 3A: Deep Learning */}
        <rect x="510" y="35" width="190" height="86" rx="16" fill="url(#nm-blue)" stroke="#0071e3" strokeWidth="1.5" />
        <text x="605" y="68" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">DEEP LEARNING (DL)</text>
        <text x="605" y="90" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="11">LLM Fine-Tuning · Vision · TTS</text>

        {/* Node 3B: Classical ML */}
        <rect x="510" y="139" width="190" height="86" rx="16" fill="url(#nm-blue)" stroke="#0071e3" strokeWidth="1.5" />
        <text x="605" y="172" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">MACHINE LEARNING (ML)</text>
        <text x="605" y="194" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="11">Predictive Models · Scoring</text>

        {/* Node 4: Production Delivery */}
        <rect x="745" y="75" width="155" height="110" rx="18" fill="#0071e3" />
        <text x="822" y="115" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">PRODUCTION</text>
        <text x="822" y="138" textAnchor="middle" fill="#ffffff" opacity="0.88" fontSize="11">APIs · Enterprise Systems</text>
        <text x="822" y="158" textAnchor="middle" fill="#ffffff" opacity="0.88" fontSize="11">Autonomous Agents</text>
      </svg>
    </div>
  );
}
