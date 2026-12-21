import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { articleCount, translate } from "./i18n.js";
import {
  articleCategoryName,
  localizeArticle,
  localizedKeyPoints,
} from "./localizeArticle.js";

const article = {
  slug: "sample",
  category: "Нийгэм & Хамт олон",
  categorySlug: "community",
  categoryEnglish: "Community/Society",
  title: "Монгол гарчиг",
  summary: "Монгол товч",
  content: "Монгол эх. Хоёр дахь өгүүлбэр нь гол санаанд орохоор урт бичигдсэн байна.",
  keyPoints: ["Монгол санаа"],
  titleEn: "English title",
  summaryEn: "English summary",
  contentEn: "English body. The second sentence is long enough to stand as its own point.",
  keyPointsEn: ["English point"],
};

describe("localizeArticle", () => {
  it("keeps Mongolian fields in mn mode", () => {
    const view = localizeArticle(article, "mn");
    assert.equal(view.title, "Монгол гарчиг");
    assert.equal(view.summary, "Монгол товч");
    assert.equal(view.content.startsWith("Монгол эх"), true);
    assert.deepEqual(view.keyPoints, ["Монгол санаа"]);
    assert.equal(view.category, "Нийгэм & Хамт олон");
    assert.equal(view.pendingEnglish, false);
  });

  it("prefers English fields when they are present", () => {
    const view = localizeArticle(article, "en");
    assert.equal(view.title, "English title");
    assert.equal(view.summary, "English summary");
    assert.equal(view.content.startsWith("English body"), true);
    assert.deepEqual(view.keyPoints, ["English point"]);
    assert.equal(view.category, "Community/Society");
    assert.equal(view.pendingEnglish, false);
  });

  it("falls back field by field and flags a missing English version", () => {
    const view = localizeArticle(
      {
        ...article,
        titleEn: null,
        summaryEn: "   ",
        contentEn: "",
        keyPointsEn: [],
        categoryEnglish: null,
      },
      "en"
    );
    assert.equal(view.title, "Монгол гарчиг");
    assert.equal(view.summary, "Монгол товч");
    assert.equal(view.content.startsWith("Монгол эх"), true);
    assert.deepEqual(view.keyPoints, ["Монгол санаа"]);
    assert.equal(view.category, "Community/Society");
    assert.equal(view.pendingEnglish, true);
  });

  it("does not flag pending English when a title or body exists", () => {
    assert.equal(
      localizeArticle({ ...article, titleEn: "Only title", contentEn: null }, "en")
        .pendingEnglish,
      false
    );
    assert.equal(
      localizeArticle({ ...article, titleEn: null, contentEn: "Only body" }, "en")
        .pendingEnglish,
      false
    );
  });

  it("maps categoryEnglish, then the catalog, then the Mongolian name", () => {
    assert.equal(articleCategoryName(article, "en"), "Community/Society");
    assert.equal(
      articleCategoryName(
        { category: "Эрүүл мэнд", categorySlug: "health", categoryEnglish: "" },
        "en"
      ),
      "Health"
    );
    assert.equal(
      articleCategoryName({ category: "Тусгай булан", categoryEnglish: null }, "en"),
      "Тусгай булан"
    );
  });

  it("uses English key points only when the list has text", () => {
    assert.deepEqual(localizedKeyPoints(article, "en"), ["English point"]);
    assert.deepEqual(
      localizedKeyPoints({ ...article, keyPointsEn: ["", "  "] }, "en"),
      ["Монгол санаа"]
    );
  });
});

describe("chrome copy", () => {
  it("defaults unknown languages to Mongolian and interpolates counts", () => {
    assert.equal(translate("mn", "nav.home"), "Нүүр");
    assert.equal(translate("en", "nav.home"), "Home");
    assert.equal(translate("mn", "outlook.heading"), "Танд хэрхэн нөлөөлж болох вэ?");
    assert.equal(translate("en", "outlook.heading"), "What this could mean");
    assert.equal(translate("mn", "outlook.eyebrow"), "Боломжит нөлөө");
    assert.equal(translate("mn", "outlook.heading").includes("Магадлал"), false);
    assert.equal(translate("fr", "nav.home"), "Нүүр");
    assert.equal(translate("en", "page.status", { page: 2, pages: 5 }), "Page 2 of 5");
    assert.equal(articleCount("en", 1), "1 article");
    assert.equal(articleCount("en", 3), "3 articles");
    assert.equal(articleCount("mn", 3), "3 мэдээ");
  });
});
