"use client";

import ContentImage from "@/components/ContentImage";
import KeyPoints from "@/components/KeyPoints";
import { useLanguage } from "@/components/LanguageProvider";
import {
  articleCount,
  articleCountFound,
  translate,
} from "@/lib/i18n";
import {
  categoryDescription,
  categoryLabel,
  localizeArticle,
  localizedKeyPoints,
} from "@/lib/localizeArticle";
import { formatScheduleLabel } from "@/lib/schedule";
import { stateDescription } from "@/lib/usPlaces";

function isSourceHeading(text) {
  return /^(эх\s+сурвалж|source|sources)(?=$|[\s:;,.])/i.test(text);
}

function isImageCredit(text) {
  return /^(зураг|photo|image|credit)(?=$|[\s:;,.])/i.test(text);
}

function splitArticleContent(content) {
  const paragraphs = String(content || "")
    .split("\n")
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  let sourceIndex = -1;
  for (let i = paragraphs.length - 1; i >= 0; i -= 1) {
    if (isSourceHeading(paragraphs[i])) {
      sourceIndex = i;
      break;
    }
  }

  if (
    sourceIndex === -1 &&
    paragraphs.length > 0 &&
    isImageCredit(paragraphs[paragraphs.length - 1])
  ) {
    sourceIndex = paragraphs.length - 1;
  }

  if (sourceIndex === -1) {
    return { body: paragraphs, attribution: [] };
  }

  return {
    body: paragraphs.slice(0, sourceIndex),
    attribution: paragraphs.slice(sourceIndex),
  };
}

export function useArticleView(news) {
  const { lang } = useLanguage();
  return localizeArticle(news, lang);
}

export function ArticleTitle({ news, as: Tag = "span", className }) {
  const view = useArticleView(news);
  return <Tag className={className}>{view.title}</Tag>;
}

export function ArticleSummary({ news, as: Tag = "p", className }) {
  const view = useArticleView(news);
  if (!view.summary) return null;
  return <Tag className={className}>{view.summary}</Tag>;
}

export function ArticleCategory({ news, as: Tag = "span", className }) {
  const view = useArticleView(news);
  if (!view.category) return null;
  return <Tag className={className}>{view.category}</Tag>;
}

export function CoverImage({ news, className, width, height }) {
  const view = useArticleView(news);
  return (
    <ContentImage
      src={news?.image}
      alt={view.title}
      width={width}
      height={height}
      className={className}
    />
  );
}

export function PendingEnglishNote({ news, tone = "paper", className = "" }) {
  const view = useArticleView(news);
  if (!view.pendingEnglish) return null;
  const onDark = tone === "inverse";
  return (
    <p
      className={`text-xs leading-snug ${onDark ? "text-white/75" : "text-muted"} ${className}`}
    >
      <span
        className={`mr-1.5 inline-flex items-center rounded-full border px-1.5 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-[0.12em] ${
          onDark
            ? "border-white/30 text-white/80"
            : "border-line bg-paper/80 text-ink-soft"
        }`}
      >
        MN
      </span>
      {translate("en", "article.pending")}
    </p>
  );
}

export function LocalizedKeyPoints({ news }) {
  const { lang } = useLanguage();
  const points = localizedKeyPoints(news, lang);
  return <KeyPoints points={points} />;
}

export function LocalizedArticleBody({ news }) {
  const view = useArticleView(news);
  const { body, attribution } = splitArticleContent(view.content);

  return (
    <>
      {body.length > 0 && (
        <div className="prose-news mt-6 max-w-none text-base leading-8 text-ink-soft sm:text-[1.05rem] sm:leading-8">
          {body.map((paragraph, index) => (
            <p key={index} className="news-body">
              {paragraph}
            </p>
          ))}
        </div>
      )}
      {attribution.length > 0 && (
        <div className="source-note mt-8 space-y-1 border-t border-line/70 pt-4 text-left font-display text-[0.95rem] leading-7 italic break-words text-muted">
          {attribution.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      )}
    </>
  );
}

export function CategoryKicker({ category, className }) {
  const { lang, t } = useLanguage();
  const text =
    lang === "en" ? t("category.kicker") : category?.english || t("category.kicker");
  return <p className={className}>{text}</p>;
}

export function CategoryName({ category, as: Tag = "span", className }) {
  const { lang } = useLanguage();
  return <Tag className={className}>{categoryLabel(category, lang)}</Tag>;
}

export function CategoryBlurb({ category, className }) {
  const { lang } = useLanguage();
  const text = categoryDescription(category, lang);
  if (!text) return null;
  return <p className={className}>{text}</p>;
}

export function FoundCount({ count, className }) {
  const { lang } = useLanguage();
  return <p className={className}>{articleCountFound(lang, count)}</p>;
}

export function ItemCount({ count, className }) {
  const { lang } = useLanguage();
  return <span className={className}>{articleCount(lang, count)}</span>;
}

export function StateBlurb({ place, className }) {
  const { lang } = useLanguage();
  return <p className={className}>{stateDescription(place, lang)}</p>;
}

export function TopicName({ id, fallback = "" }) {
  const { lang, t } = useLanguage();
  const key = `guide.topic.${id || "other"}`;
  if (lang !== "en") return fallback || t(key);
  const text = t(key);
  return text === key ? fallback || t(key) : text;
}

export function AuthorSocial({ href, labelId, children }) {
  const { t } = useLanguage();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(labelId)}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}

export function LocalizedRegion({ id, as: Tag = "nav", className, children }) {
  const { t } = useLanguage();
  return (
    <Tag aria-label={t(id)} className={className}>
      {children}
    </Tag>
  );
}

export function ScheduledNotice({ publishAt }) {
  const { lang, t } = useLanguage();
  return (
    <p className="mb-6 break-words border border-accent/30 bg-accent-soft px-4 py-3 text-sm font-semibold text-accent-deep">
      {t("article.scheduled", { when: formatScheduleLabel(publishAt, lang) })}
    </p>
  );
}
