"use client";

import { useLanguage } from "@/components/LanguageProvider";

function OutlookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.25" />
      <path d="m14.8 9.2-1.5 4.1-4.1 1.5 1.5-4.1 4.1-1.5Z" />
    </svg>
  );
}

export default function OutlookNote({ paragraphs }) {
  const { lang, t } = useLanguage();
  if (!paragraphs?.length) return null;

  const heading = t("outlook.heading");
  const eyebrow = t("outlook.eyebrow");

  return (
    <section
      aria-labelledby="article-outlook-heading"
      className="outlook-note mt-8 border border-[color:var(--outlook-line)] border-l-4 border-l-[color:var(--outlook)] bg-[color:var(--outlook-soft)] px-4 py-4 sm:px-5 sm:py-5"
    >
      <div className="flex items-start gap-3">
        <span
          className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[color:var(--outlook)] text-white"
          aria-hidden="true"
        >
          <OutlookIcon />
        </span>
        <div className="min-w-0">
          <p
            className={`inline-flex items-center rounded-full border border-[color:var(--outlook-line)] bg-white/70 px-2 py-0.5 text-[10px] font-semibold text-[color:var(--outlook-deep)] ${
              lang === "en" ? "uppercase tracking-[0.14em]" : "tracking-[0.02em]"
            }`}
          >
            {eyebrow}
          </p>
          <h2
            id="article-outlook-heading"
            className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-ink sm:text-xl"
          >
            {heading}
          </h2>
        </div>
      </div>
      <div className="mt-3 space-y-3 text-sm leading-7 text-ink-soft sm:text-[15px] sm:leading-7">
        {paragraphs.map((paragraph, index) => (
          <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
