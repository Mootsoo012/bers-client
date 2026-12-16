import { categories } from "./newsData.js";
import { extractKeyPoints } from "./keyPoints.js";

function clean(value) {
  if (value == null) return "";
  return String(value).trim();
}

function hasPoints(value) {
  if (Array.isArray(value)) return value.some((item) => clean(item));
  return clean(value).length > 0;
}

function knownCategory(article) {
  if (!article || typeof article !== "object") return null;
  const slug = clean(article.categorySlug);
  if (slug) {
    const bySlug = categories.find((item) => item.slug === slug);
    if (bySlug) return bySlug;
  }
  const name = clean(article.category);
  if (!name) return null;
  return (
    categories.find((item) => item.name === name) ||
    categories.find((item) => item.english.toLowerCase() === name.toLowerCase()) ||
    null
  );
}

export function categoryLabel(category, lang = "mn") {
  if (!category) return "";
  if (lang === "en") return clean(category.english) || clean(category.name);
  return clean(category.name);
}

export function categoryDescription(category, lang = "mn") {
  if (!category) return "";
  if (lang === "en") return clean(category.descriptionEn) || clean(category.description);
  return clean(category.description);
}

/** English category name, then the catalog's English label, then Mongolian. */
export function articleCategoryName(article, lang = "mn") {
  const known = knownCategory(article);
  const mongolian = clean(article?.category) || known?.name || "";
  if (lang !== "en") return mongolian;
  const direct = clean(article?.categoryEnglish);
  if (direct) return direct;
  if (known?.english) return known.english;
  return mongolian;
}

/**
 * English fields fall back one by one.
 * titleEn || title, summaryEn || summary, contentEn || content,
 * and keyPointsEn only when it has at least one point.
 * pendingEnglish is true in EN mode when both title and body are still Mongolian.
 */
export function localizeArticle(article, lang = "mn") {
  const title = clean(article?.title);
  const summary = clean(article?.summary);
  const content = clean(article?.content);
  const category = articleCategoryName(article, "mn");
  if (lang !== "en") {
    return {
      title,
      summary,
      content,
      keyPoints: article?.keyPoints,
      category,
      pendingEnglish: false,
    };
  }

  const titleEn = clean(article?.titleEn);
  const summaryEn = clean(article?.summaryEn);
  const contentEn = clean(article?.contentEn);
  const keyPointsEn = hasPoints(article?.keyPointsEn) ? article.keyPointsEn : null;

  return {
    title: titleEn || title,
    summary: summaryEn || summary,
    content: contentEn || content,
    keyPoints: keyPointsEn ?? article?.keyPoints,
    category: articleCategoryName(article, "en"),
    pendingEnglish: !titleEn && !contentEn,
  };
}

export function localizedKeyPoints(article, lang = "mn", options) {
  const view = localizeArticle(article, lang);
  return extractKeyPoints(
    {
      summary: view.summary,
      content: view.content,
      keyPoints: view.keyPoints,
    },
    options
  );
}
