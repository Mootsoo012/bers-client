"use client";

import { useLanguage } from "@/components/LanguageProvider";

const OPTIONS = [
  { code: "mn", label: "MN" },
  { code: "en", label: "EN" },
];

export default function LanguageToggle({ className = "" }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("lang.label")}
      className={`inline-flex h-11 items-stretch overflow-hidden rounded-full border border-line bg-surface text-[11px] font-bold tracking-[0.12em] ${className}`}
    >
      {OPTIONS.map((option, index) => {
        const active = lang === option.code;
        return (
          <button
            key={option.code}
            type="button"
            aria-pressed={active}
            aria-label={option.code === "mn" ? t("lang.mn") : t("lang.en")}
            onClick={() => setLang(option.code)}
            className={`inline-flex min-w-11 items-center justify-center px-2.5 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              index > 0 ? "border-l border-line" : ""
            } ${active ? "bg-accent text-white" : "text-muted hover:text-ink"}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
