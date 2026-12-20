"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

const linkClass =
  "inline-flex border border-line bg-surface px-3 py-1.5 text-sm font-semibold text-ink-soft transition hover:border-accent hover:text-accent";
const textClass =
  "inline-flex border border-line bg-surface px-3 py-1.5 text-sm font-semibold text-ink-soft";

export default function ArticleTags({ tags }) {
  const { t } = useLanguage();
  if (!tags?.length) return null;

  return (
    <ul aria-label={t("tags.label")} className="mt-8 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag.label}>
          {tag.href ? (
            <Link href={tag.href} className={linkClass}>
              {tag.label}
            </Link>
          ) : (
            <span className={textClass}>{tag.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
