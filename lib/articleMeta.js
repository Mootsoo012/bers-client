/**
 * Public article meta from real fields only.
 *
 * The news API stores `date` as a calendar day (YYYY-MM-DD), not a clock time.
 * Same-day stories therefore say "өнөөдөр" until the API also sends `createdAt`
 * or `publishedAt`. Minute and hour phrases are used only when that timestamp
 * falls on the same editorial day.
 *
 * View counts are never rendered here. The admin news list reads `views` (or
 * `viewCount`) through formatAdminViewCount. A missing field stays blank; it
 * is not shown as 0.
 */

export const EDITORIAL_TIME_ZONE = "America/Denver";

const EN_WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const EN_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const MN_WEEKDAYS = ["ням", "даваа", "мягмар", "лхагва", "пүрэв", "баасан", "бямба"];
const MN_MONTHS = [
  "нэгдүгээр",
  "хоёрдугаар",
  "гуравдугаар",
  "дөрөвдүгээр",
  "тавдугаар",
  "зургаадугаар",
  "долоодугаар",
  "наймдугаар",
  "есдүгээр",
  "аравдугаар",
  "арван нэгдүгээр",
  "арван хоёрдугаар",
];
const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function editorialParts(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: EDITORIAL_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).formatToParts(now);
  const read = (type) => parts.find((part) => part.type === type)?.value || "";
  const weekday = WEEKDAY_SHORT.indexOf(read("weekday"));
  return {
    year: read("year"),
    month: Number(read("month")),
    day: Number(read("day")),
    weekday,
  };
}

/** Same string in Node and the browser. mn-MN is missing in Chrome. */
export function formatEditorialDate(lang = "mn", now = new Date()) {
  const { year, month, day, weekday } = editorialParts(now);
  if (!year || !month || !day || weekday < 0) return "";
  if (lang === "en") return `${EN_WEEKDAYS[weekday]}, ${EN_MONTHS[month - 1]} ${day}, ${year}`;
  return `${year} оны ${MN_MONTHS[month - 1]} сарын ${day}, ${MN_WEEKDAYS[weekday]} гараг`;
}
export const WORDS_PER_MINUTE = 200;
export const VIEW_VISITOR_KEY = "bers-visitor";

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const BOT_UA =
  /bot|crawler|spider|slurp|facebookexternalhit|embedly|quora link preview|vkshare|telegrambot|headless|phantomjs|lighthouse|wget\/|curl\/|python-requests|go-http-client|bytespider|petalbot|semrush|ahrefs|bingpreview|applebot|duckduckbot|baiduspider|yandexbot|gptbot|claudebot|amazonbot|perplexitybot/i;

const VISITOR_ID_PATTERN = /^[A-Za-z0-9_-]{8,64}$/;

function asTime(now) {
  if (now instanceof Date) return now.getTime();
  if (typeof now === "number") return now;
  const parsed = Date.parse(now);
  return Number.isFinite(parsed) ? parsed : Date.now();
}

function pad(value) {
  return String(value).padStart(2, "0");
}

export function zonedDay(time, timeZone = EDITORIAL_TIME_ZONE) {
  const date = new Date(time);
  if (Number.isNaN(date.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const value = (type) => parts.find((part) => part.type === type)?.value || "";
  const year = value("year");
  const month = value("month");
  const day = value("day");
  if (!year || !month || !day) return "";
  return `${year}-${month}-${day}`;
}

function shiftDay(day, delta) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!match) return "";
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  utc.setUTCDate(utc.getUTCDate() + delta);
  return `${utc.getUTCFullYear()}-${pad(utc.getUTCMonth() + 1)}-${pad(utc.getUTCDate())}`;
}

function parseInstant(value) {
  if (value instanceof Date) {
    const time = value.getTime();
    return Number.isFinite(time) ? time : null;
  }
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (!text || /^\d{4}-\d{2}-\d{2}$/.test(text)) return null;
  const time = Date.parse(text);
  return Number.isFinite(time) ? time : null;
}

function calendarDate(news) {
  const raw = typeof news?.date === "string" ? news.date.trim() : "";
  return /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : "";
}

function dateLabel(news, calendar) {
  const raw = typeof news?.date === "string" ? news.date.trim() : "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  return calendar || raw;
}

function readInstant(news) {
  for (const key of ["publishedAt", "createdAt"]) {
    const time = parseInstant(news?.[key]);
    if (time != null) return time;
  }
  return parseInstant(news?.date);
}

function phrase(lang, kind, count) {
  if (lang === "en") {
    if (kind === "just") return "just now";
    if (kind === "minute") return count === 1 ? "1 minute ago" : `${count} minutes ago`;
    if (kind === "hour") return count === 1 ? "1 hour ago" : `${count} hours ago`;
    if (kind === "today") return "today";
    if (kind === "yesterday") return "yesterday";
  }
  if (kind === "just") return "саяхан";
  if (kind === "minute") return `${count} минутын өмнө`;
  if (kind === "hour") return `${count} цагийн өмнө`;
  if (kind === "today") return "өнөөдөр";
  if (kind === "yesterday") return "өчигдөр";
  return "";
}

export function formatRelativeTime(
  news,
  now = Date.now(),
  timeZone = EDITORIAL_TIME_ZONE,
  lang = "mn"
) {
  const current = asTime(now);
  if (!Number.isFinite(current)) return dateLabel(news, "");

  const editorial = calendarDate(news);
  const instant = readInstant(news);
  const instantDay = instant == null ? "" : zonedDay(instant, timeZone);
  const calendar = editorial || instantDay;
  const label = dateLabel(news, calendar);
  if (!calendar) return label;

  const today = zonedDay(current, timeZone);
  const yesterday = shiftDay(today, -1);
  const clockMatchesDay = instant != null && (!editorial || instantDay === editorial);

  if (clockMatchesDay) {
    const diff = current - instant;
    if (diff >= 0 && diff < DAY) {
      if (diff < MINUTE) return phrase(lang, "just");
      if (diff < HOUR) return phrase(lang, "minute", Math.floor(diff / MINUTE));
      return phrase(lang, "hour", Math.floor(diff / HOUR));
    }
  }

  if (calendar === today) return phrase(lang, "today");
  if (calendar === yesterday) return phrase(lang, "yesterday");
  return label;
}

export function countWords(text) {
  const matches = String(text || "").match(/[\p{L}\p{N}]+/gu);
  return matches ? matches.length : 0;
}

export function readTimeMinutes(news) {
  const content = String(news?.content || "").trim();
  const source = content || String(news?.summary || "").trim();
  const words = countWords(source);
  if (words < 1) return null;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function relativeTimeLabel(news, lang = "mn") {
  return formatRelativeTime(news, Date.now(), EDITORIAL_TIME_ZONE, lang);
}

export function formatReadTime(news, lang = "mn") {
  const minutes = readTimeMinutes(news);
  if (minutes == null) return "";
  if (lang === "en") return `~${minutes} min read`;
  return `~${minutes} мин уншина`;
}

export function readViewCount(news) {
  const raw = news?.views ?? news?.viewCount;
  if (typeof raw === "number" && Number.isInteger(raw) && raw >= 0) return raw;
  if (typeof raw === "string" && /^\d+$/.test(raw.trim())) {
    const value = Number(raw.trim());
    if (Number.isSafeInteger(value)) return value;
  }
  return null;
}

export function formatAdminViewCount(news) {
  const count = readViewCount(news);
  if (count == null) return null;
  return String(count);
}

export function isVisitorId(value) {
  return VISITOR_ID_PATTERN.test(String(value || ""));
}

export function isObviousBot(userAgent) {
  return BOT_UA.test(String(userAgent || ""));
}

export function shouldCountView({ userAgent = "", webdriver = false } = {}) {
  if (webdriver) return false;
  if (!String(userAgent || "").trim()) return false;
  return !isObviousBot(userAgent);
}

export function viewDay(now = Date.now(), timeZone = EDITORIAL_TIME_ZONE) {
  return zonedDay(asTime(now), timeZone);
}

export function viewStorageKey(slug, day) {
  return `bers-view:${slug}:${day}`;
}
