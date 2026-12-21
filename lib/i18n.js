export const LANGS = ["mn", "en"];
export const DEFAULT_LANG = "mn";
export const LANG_STORAGE_KEY = "bers-lang";

const COPY = {
  "lang.label": { mn: "Хэл", en: "Language" },
  "lang.mn": { mn: "Монгол", en: "Mongolian" },
  "lang.en": { mn: "Англи", en: "English" },

  "tagline": {
    mn: "АНУ дахь Монголчуудад зориулсан мэдээллийн эх сурвалж",
    en: "News for Mongolians in the United States",
  },
  "brand.home": { mn: "BERS.mn нүүр хуудас", en: "BERS.mn home" },

  "nav.menu": { mn: "Үндсэн цэс", en: "Main menu" },
  "nav.menuWord": { mn: "Цэс", en: "Menu" },
  "nav.open": { mn: "Цэс нээх", en: "Open menu" },
  "nav.close": { mn: "Цэс хаах", en: "Close menu" },
  "nav.home": { mn: "Нүүр", en: "Home" },
  "nav.states": { mn: "Муж", en: "States" },
  "nav.guide": { mn: "Заавар", en: "Guide" },
  "nav.advertiseShort": { mn: "Зар", en: "Ads" },
  "nav.advertise": {
    mn: "Зар сурталчилгаа байршуулах",
    en: "Advertise",
  },
  "nav.facebook": { mn: "Бидний Facebook", en: "Our Facebook" },

  "home.empty": {
    mn: "Мэдээ олдсонгүй. Backend ажиллаж байгаа эсэхийг шалгана уу.",
    en: "No stories yet. Check that the news service is running.",
  },
  "home.latest": { mn: "Сүүлийн мэдээ", en: "Latest" },
  "home.read": { mn: "Унших", en: "Read more" },
  "home.earlier": { mn: "Өмнөх мэдээ", en: "Earlier stories" },

  "category.kicker": { mn: "Ангилал", en: "Category" },
  "category.empty": {
    mn: "Энэ ангилалд одоогоор мэдээ байхгүй байна.",
    en: "No stories in this category yet.",
  },
  "category.missing": { mn: "Ангилал олдсонгүй", en: "Category not found" },

  "sidebar.categories": { mn: "Ангилал", en: "Categories" },
  "sidebar.popular": { mn: "Уншигдсан мэдээ", en: "Most read" },
  "sidebar.empty": { mn: "Мэдээ байхгүй", en: "No stories yet" },

  "article.missing": { mn: "Мэдээ олдсонгүй", en: "Story not found" },
  "article.related": { mn: "Холбоотой мэдээ", en: "Related stories" },
  "article.scheduled": {
    mn: "Товлогдсон · {when} хүртэл олон нийтэд харагдахгүй",
    en: "Scheduled · hidden from readers until {when}",
  },
  "article.pending": {
    mn: "English version coming soon — showing Mongolian original",
    en: "English version coming soon — showing Mongolian original",
  },
  "article.breadcrumb": { mn: "Breadcrumb", en: "Breadcrumb" },

  "keypoints.heading": { mn: "Гол санаа", en: "Key points" },
  "outlook.eyebrow": { mn: "Боломжит нөлөө", en: "Possible impact" },
  "outlook.heading": {
    mn: "Танд хэрхэн нөлөөлж болзошгүй вэ",
    en: "What this could mean",
  },

  "share.label": { mn: "Хуваалцах", en: "Share" },
  "share.copy": { mn: "Холбоос хуулах", en: "Copy link" },
  "share.copied": { mn: "Хуулагдлаа", en: "Copied" },

  "tags.label": { mn: "Сэдэв", en: "Topics" },

  "page.prev": { mn: "Өмнөх", en: "Previous" },
  "page.next": { mn: "Дараах", en: "Next" },
  "page.prevLabel": { mn: "Өмнөх хуудас", en: "Previous page" },
  "page.nextLabel": { mn: "Дараах хуудас", en: "Next page" },
  "page.nav": { mn: "Хуудаслалт", en: "Pagination" },
  "page.status": { mn: "Хуудас {page} / {pages}", en: "Page {page} of {pages}" },
  "page.number": { mn: "{page}-р хуудас", en: "Page {page}" },

  "states.kicker": { mn: "United States", en: "United States" },
  "states.title": { mn: "Муж", en: "States" },
  "states.intro": {
    mn: "Муж, том хотын нэр дурдагдсан мэдээ. Нэрс англиар.",
    en: "Stories that mention a state or major city. Names stay in English.",
  },
  "states.empty": {
    mn: "Одоогоор муж дурдсан мэдээ алга.",
    en: "No stories mention a state yet.",
  },
  "states.all": { mn: "Бүх муж", en: "All states" },
  "states.missing": { mn: "Муж олдсонгүй", en: "State not found" },
  "states.noneHere": {
    mn: "Энэ муж дээр одоогоор мэдээ алга.",
    en: "No stories mention this state yet.",
  },

  "guide.kicker": { mn: "Заавар", en: "Guide" },
  "guide.title": { mn: "Америкт амьдрах заавар", en: "Living in America" },
  "guide.intro": {
    mn: "Жолооны үнэмлэх, торгууль, хөдөлмөрийн хөлс, байр түрээслэх, виз, хууль, зуслангийн дүрэм.",
    en: "Driver’s licenses, tickets, wages, renting, visas, the law, and camping rules.",
  },
  "guide.topics": { mn: "Сэдэв", en: "Topics" },
  "guide.all": { mn: "Бүгд", en: "All" },
  "guide.empty": {
    mn: "Одоогоор тохирох мэдээ алга.",
    en: "No matching stories yet.",
  },
  "guide.topic.license": { mn: "Жолооны үнэмлэх", en: "Driver’s license" },
  "guide.topic.fines": { mn: "Торгууль", en: "Tickets and fines" },
  "guide.topic.wage": { mn: "Хөдөлмөрийн хөлс", en: "Wages" },
  "guide.topic.rent": { mn: "Байр түрээслэх", en: "Renting" },
  "guide.topic.visa": { mn: "Виз", en: "Visas" },
  "guide.topic.law": { mn: "Хууль", en: "Law" },
  "guide.topic.camping": { mn: "Зуслан", en: "Camping" },
  "guide.topic.other": { mn: "Бусад заавар", en: "Other guides" },

  "footer.blurb": {
    mn: "АНУ дахь Монголчуудад зориулсан мэдээллийн эх сурвалж.",
    en: "News for Mongolians in the United States.",
  },
  "footer.aboutTitle": { mn: "Бидний тухай", en: "About" },
  "footer.about": {
    mn: "Bers.mn нь АНУ-д амьдарч буй Монголчуудад зориулсан цорын ганц мэдээллийн цахим хэвлэл юм. Бид цагаачлал, виз, хууль, мужуудын шийдвэр, бизнес, даатгал болон монгол, дэлхийн мэдээг баталгаат эх сурвалжуудаас шуурхай, мэргэжлийн түвшинд хүргэхийг зорьж байна.",
    en: "Bers.mn is a newsroom for Mongolians living in the United States. We report on immigration, visas, the law, state decisions, business, insurance, and news from Mongolia and the world — quickly, and from sources we can stand behind.",
  },
  "footer.email": { mn: "Имэйл: ", en: "Email: " },
  "footer.phone": { mn: "Утас: ", en: "Phone: " },
  "footer.location": { mn: "Байршил: ", en: "Location: " },
  "footer.categories": { mn: "Ангилал", en: "Categories" },
  "footer.readers": { mn: "Уншигчид", en: "Readers" },
  "footer.guideLink": {
    mn: "Америкт амьдрах заавар",
    en: "Living in America",
  },
  "footer.advertiseTitle": { mn: "Зар байршуулах", en: "Advertising" },
  "footer.rights": {
    mn: "© {year} BERS.mn. Бүх эрх хуулиар хамгаалагдсан.",
    en: "© {year} BERS.mn. All rights reserved.",
  },

  "newsletter.label": { mn: "Өглөөний мэдээ", en: "Morning briefing" },
  "newsletter.honeypot": { mn: "Вэб сайт", en: "Website" },
  "newsletter.confirmed": {
    mn: "Бүртгэл амжилттай боллоо. Өглөө бүр Bers.mn-ийн шинэ мэдээний холбоосыг имэйлээр хүлээн авна.",
    en: "You’re signed up. Each morning we’ll email links to new Bers.mn stories.",
  },

  "comments.title": { mn: "Сэтгэгдэл", en: "Comments" },
  "comments.name": { mn: "Таны нэр *", en: "Your name *" },
  "comments.namePlaceholder": { mn: "Нэрээ бичнэ үү", en: "Your name" },
  "comments.body": { mn: "Сэтгэгдэл *", en: "Comment *" },
  "comments.replyBody": { mn: "Хариулт *", en: "Reply *" },
  "comments.placeholder": {
    mn: "Сэтгэгдлээ үлдээнэ үү...",
    en: "Leave a comment...",
  },
  "comments.replyPlaceholder": {
    mn: "Хариултаа бичнэ үү...",
    en: "Write a reply...",
  },
  "comments.cancel": { mn: "Цуцлах", en: "Cancel" },
  "comments.send": { mn: "Илгээх", en: "Send" },
  "comments.sending": { mn: "Илгээж байна...", en: "Sending..." },
  "comments.reply": { mn: "Хариулах", en: "Reply" },
  "comments.loading": { mn: "Ачаалж байна...", en: "Loading..." },
  "comments.empty": {
    mn: "Одоогоор сэтгэгдэл байхгүй байна. Эхнийхийг үлдээнэ үү.",
    en: "No comments yet. Be the first to leave one.",
  },
  "comments.loadError": {
    mn: "Сэтгэгдэл ачаалж чадсангүй",
    en: "Could not load comments",
  },
  "comments.sendError": {
    mn: "Илгээж чадсангүй",
    en: "Could not send that",
  },
  "comments.replyError": {
    mn: "Хариулт илгээж чадсангүй",
    en: "Could not send the reply",
  },

  "ad.slot": { mn: "Зар", en: "Ad" },
  "ad.place": { mn: "Зар сурталчилгаа байршуулах", en: "Advertise" },

  "notFound.kicker": { mn: "Алдаа", en: "Error" },
  "notFound.body": {
    mn: "Уучлаарай, таны хайсан хуудас олдсонгүй.",
    en: "Sorry, we couldn’t find that page.",
  },
  "notFound.back": { mn: "Нүүр хуудас руу буцах", en: "Back to the homepage" },

  "author.facebook": { mn: "Фейсбүүк", en: "Facebook" },
  "author.instagram": { mn: "Инстаграм", en: "Instagram" },
  "author.bio": {
    mn: "Э.Үүрийнцолмон нь Bers.mn сайтын үүсгэн байгуулагч. Сэтгүүлч мэргэжилтэй, салбартаа 5 дахь жилдээ ажиллаж байна. iToim.mn, Eguur.mn сайтуудад нийгэм, эдийн засгийн сэтгүүлчээр ажиллаж байсан. Мөн Evendow Consulting LLC-д цагаачлалын сэтгүүлчээр ажилладаг. АНУ-ын Денвер хотод амьдардаг.",
    en: "Э.Үүрийнцолмон (Rey) founded Bers.mn. She is a journalist in her fifth year in the field. She previously covered society and the economy for iToim.mn and Eguur.mn, and she covers immigration for Evendow Consulting LLC. She lives in Denver.",
  },

  "ads.title": {
    mn: "Зар сурталчилгаа байршуулах",
    en: "Advertise with Bers.mn",
  },
  "ads.intro": {
    mn: "Bers.mn нь АНУ-д амьдарч буй Монголчуудад зориулсан цорын ганц мэдээллийн цахим хэвлэл, албан ёсны эх сурвалжийн мэдээлэл түгээдэг.",
    en: "Bers.mn is a newsroom for Mongolians in the United States. We publish reporting drawn from official sources.",
  },
  "ads.ratesOpen": { mn: "Үнийн санал харах", en: "View rates" },
  "ads.ratesClose": { mn: "Үнийн санал хаах", en: "Hide rates" },
  "ads.bannerNote": { mn: "Үнэ нь 10 хоногийн үнэ.", en: "Prices are for 10 days." },
  "ads.col.place": { mn: "Байршил", en: "Placement" },
  "ads.col.size": { mn: "Хэмжээ", en: "Size" },
  "ads.col.period": { mn: "Хугацаа", en: "Duration" },
  "ads.col.price": { mn: "Үнэ", en: "Price" },
  "ads.quote": { mn: "Тооцоо", en: "Estimate" },
  "ads.total": { mn: "Нийт", en: "Total" },
  "ads.estimate": {
    mn: "Энэ нь урьдчилсан тооцоо бөгөөд эцсийн үнийг бид тантай холбогдон баталгаажуулна.",
    en: "This is an estimate. We’ll confirm the final price when we contact you.",
  },
  "ads.labelNote": {
    mn: "Зар нь «Зар» эсвэл «Ивээн тэтгэгч» гэсэн тэмдэглэгээтэй гарч, редакцын материалаас тусдаа байна.",
    en: "Ads are labeled “Ad” or “Sponsored” and sit apart from news stories.",
  },
  "ads.request": { mn: "Хүсэлт", en: "Request" },
  "ads.success": {
    mn: "Таны хүсэлтийг хүлээн авлаа. Бид 24 цагийн дотор тантай холбогдоно.",
    en: "We received your request and will be in touch within 24 hours.",
  },
  "ads.fallback": {
    mn: "Имэйл илгээх тохиргоо одоогоор идэвхгүй байна. Доорх холбоосоор хүсэлтээ илгээнэ үү.",
    en: "Email delivery is off right now. Send your request with the link below.",
  },
  "ads.mailto": { mn: "Имэйлээр илгээх", en: "Send by email" },
  "ads.fax": { mn: "Факс", en: "Fax" },
  "ads.name": { mn: "Нэр", en: "Name" },
  "ads.org": { mn: "Байгууллага", en: "Organization" },
  "ads.email": { mn: "Имэйл", en: "Email" },
  "ads.phone": { mn: "Утас", en: "Phone" },
  "ads.web": { mn: "Вэб / сошиал", en: "Web / social" },
  "ads.optional": { mn: "заавал биш", en: "optional" },
  "ads.start": { mn: "Эхлэх огноо", en: "Start date" },
  "ads.materials": { mn: "Бэлэн материал", en: "Creative ready" },
  "ads.materialsYes": { mn: "Байгаа", en: "Yes" },
  "ads.materialsNo": { mn: "Байхгүй", en: "No" },
  "ads.note": { mn: "Тэмдэглэл", en: "Note" },
  "ads.selected": { mn: "Сонгосон", en: "Selected" },
  "ads.noneSelected": { mn: "Сонгосон зүйл алга.", en: "Nothing selected yet." },
  "ads.submit": { mn: "Хүсэлт илгээх", en: "Send request" },
  "ads.sending": { mn: "Илгээж байна", en: "Sending" },
  "ads.days": { mn: "Хоног", en: "Days" },
  "ads.day": { mn: "Өдөр", en: "Days" },
  "ads.qty": { mn: "Тоо", en: "Quantity" },
  "ads.unit.days": { mn: "хоног", en: "days" },
  "ads.unit.day": { mn: "өдөр", en: "days" },
  "ads.unit.count": { mn: "тоо", en: "count" },
  "ads.unit.each": { mn: "ш", en: "each" },
  "ads.decrease": { mn: "{name} 10 хоногоор хасах", en: "Decrease {name} by 10 days" },
  "ads.increase": { mn: "{name} 10 хоногоор нэмэх", en: "Increase {name} by 10 days" },
  "ads.error.pick": {
    mn: "Дор хаяж нэг байршил сонгоно уу.",
    en: "Choose at least one placement.",
  },
  "ads.error.selection": { mn: "Сонголт буруу байна.", en: "That selection isn’t valid." },
  "ads.error.quantity": {
    mn: "Сонголтын тоо буруу байна.",
    en: "That quantity isn’t valid.",
  },
  "ads.error.check": { mn: "Хүсэлтээ шалгана уу.", en: "Please check the form." },
  "ads.group.web": { mn: "Вэб баннер", en: "Web banners" },
  "ads.group.news": { mn: "Мэдээ", en: "News" },
  "ads.group.facebook": { mn: "Facebook", en: "Facebook" },
  "ads.period.10days": { mn: "10 хоног", en: "10 days" },
  "ads.period.day": { mn: "өдөр", en: "per day" },
  "ads.period.once": { mn: "нэг удаа", en: "one time" },
  "ads.period.24h": { mn: "24 цаг", en: "24 hours" },
  "ads.product.banner-970": { mn: "Том баннер", en: "Large banner" },
  "ads.product.banner-728": { mn: "Дээд баннер", en: "Top banner" },
  "ads.product.sidebar-300-250": { mn: "Sidebar баннер", en: "Sidebar banner" },
  "ads.product.sidebar-300-600": { mn: "Sidebar баннер", en: "Sidebar banner" },
  "ads.product.featured": { mn: "Онцлох мэдээ", en: "Featured story" },
  "ads.product.stream": { mn: "Урсгал мэдээ", en: "News stream" },
  "ads.product.fb-story": { mn: "Стори", en: "Story" },
  "ads.product.fb-pin": { mn: "Пин", en: "Pin" },
  "ads.product.fb-post": { mn: "Бичлэг, зураг, рийл", en: "Post, photo, or Reel" },
  "ads.detail.banner-970": { mn: "Агуулгын дунд", en: "Mid-page" },
  "ads.detail.featured": { mn: "Нүүр, ганц байр", en: "Homepage, one slot" },
  "ads.detail.fb-pin": { mn: "Пэйж", en: "Page" },
  "ads.about": { mn: "{amount}, ойролцоогоор {usd}", en: "{amount}, about {usd}" },
};

const AD_ERROR_KEYS = {
  "Дор хаяж нэг байршил сонгоно уу.": "ads.error.pick",
  "Сонголт буруу байна.": "ads.error.selection",
  "Сонголтын тоо буруу байна.": "ads.error.quantity",
  "Хүсэлтээ шалгана уу.": "ads.error.check",
};

export function normalizeLang(value) {
  return value === "en" ? "en" : DEFAULT_LANG;
}

export function translate(lang, id, vars) {
  const entry = COPY[id];
  const code = normalizeLang(lang);
  let text = entry ? entry[code] || entry.mn || id : id;
  if (vars) {
    for (const [key, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${key}}`, String(value ?? ""));
    }
  }
  return text;
}

export function articleCount(lang, count) {
  const n = Number(count) || 0;
  if (normalizeLang(lang) === "en") {
    return n === 1 ? "1 article" : `${n} articles`;
  }
  return `${n} мэдээ`;
}

export function articleCountFound(lang, count) {
  const n = Number(count) || 0;
  if (normalizeLang(lang) === "en") {
    return n === 1 ? "1 article" : `${n} articles`;
  }
  return `${n} мэдээ олдлоо`;
}

export function commentCount(lang, count) {
  const n = Number(count) || 0;
  if (normalizeLang(lang) === "en") {
    return n === 1 ? "1 comment" : `${n} comments`;
  }
  return `${n} сэтгэгдэл`;
}

export function translateAdError(lang, message) {
  const key = AD_ERROR_KEYS[message];
  if (!key) return message || "";
  return translate(lang, key);
}

export function adField(lang, id, fallback = "") {
  const text = translate(lang, id);
  return text === id ? fallback : text;
}

const AD_PERIOD_KEYS = {
  "10 хоног": "ads.period.10days",
  "өдөр": "ads.period.day",
  "нэг удаа": "ads.period.once",
  "24 цаг": "ads.period.24h",
};

export function adPeriod(lang, period) {
  const key = AD_PERIOD_KEYS[period];
  return key ? translate(lang, key) : period || "";
}

export function adProductName(lang, item) {
  return adField(lang, `ads.product.${item?.id}`, item?.name || "");
}

export function adProductDetail(lang, item) {
  if (!item?.detail) return "";
  return adField(lang, `ads.detail.${item.id}`, item.detail);
}

export function adGroupTitle(lang, group) {
  return adField(lang, `ads.group.${group?.id}`, group?.title || "");
}
