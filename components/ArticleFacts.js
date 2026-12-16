"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { formatReadTime, relativeTimeLabel } from "@/lib/articleMeta";
import { localizeArticle } from "@/lib/localizeArticle";

export default function ArticleFacts({ news }) {
  const { lang } = useLanguage();
  const view = localizeArticle(news, lang);
  const time = relativeTimeLabel(news, lang);
  const read = formatReadTime(
    { content: view.content, summary: view.summary },
    lang
  );
  const items = [];

  if (time) items.push({ key: "time", text: time });
  if (read) items.push({ key: "read", text: read });
  if (items.length === 0) return null;

  return (
    <span className="inline-flex max-w-full flex-wrap items-center gap-x-1.5 gap-y-0.5">
      {items.map((item, index) => (
        <span
          key={item.key}
          className="inline-flex items-center gap-1.5 whitespace-nowrap"
          suppressHydrationWarning
        >
          {index > 0 && <span aria-hidden="true">·</span>}
          <span>{item.text}</span>
        </span>
      ))}
    </span>
  );
}
