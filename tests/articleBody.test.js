import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  isOutlookHeading,
  splitArticleContent,
} from "../lib/articleBody.js";

const SAMPLE = [
  "Эхний догол мөр энд байна.",
  "Хоёр дахь догол мөр үргэлжилнэ.",
  "Магадлал",
  "АНУ-д амьдардаг монгол гэр бүлд энэ шийдвэр шууд нөлөөлж болзошгүй.",
  "Хоёр дахь тайлбар өгүүлбэр энд байна.",
  "Эх сурвалж",
  "IRS",
  "Зураг",
  "Public domain",
].join("\n");

describe("splitArticleContent", () => {
  it("lifts a standalone Магадлал section and leaves source credits intact", () => {
    const { body, outlook, attribution } = splitArticleContent(SAMPLE);
    assert.deepEqual(body, [
      "Эхний догол мөр энд байна.",
      "Хоёр дахь догол мөр үргэлжилнэ.",
    ]);
    assert.deepEqual(outlook, [
      "АНУ-д амьдардаг монгол гэр бүлд энэ шийдвэр шууд нөлөөлж болзошгүй.",
      "Хоёр дахь тайлбар өгүүлбэр энд байна.",
    ]);
    assert.deepEqual(attribution, [
      "Эх сурвалж",
      "IRS",
      "Зураг",
      "Public domain",
    ]);
    assert.equal(body.includes("Магадлал"), false);
    assert.equal(outlook.some((paragraph) => paragraph.includes("Эх сурвалж")), false);
    assert.equal(outlook.some((paragraph) => paragraph.includes("Зураг")), false);
  });

  it("accepts a heading with a colon and extra blank lines", () => {
    const { body, outlook, attribution } = splitArticleContent(
      "Үндсэн текст.\n\nМагадлал:\n\nНэг тайлбар.\n\nЭх сурвалж\nExample"
    );
    assert.deepEqual(body, ["Үндсэн текст."]);
    assert.deepEqual(outlook, ["Нэг тайлбар."]);
    assert.deepEqual(attribution, ["Эх сурвалж", "Example"]);
  });

  it("leaves articles without the section unchanged", () => {
    const content = "Үндсэн текст.\n\nЭх сурвалж\nExample\n\nЗураг\nCredit";
    const { body, outlook, attribution } = splitArticleContent(content);
    assert.deepEqual(body, ["Үндсэн текст."]);
    assert.deepEqual(outlook, []);
    assert.deepEqual(attribution, ["Эх сурвалж", "Example", "Зураг", "Credit"]);
  });

  it("does not treat a sentence that merely mentions магадлал as a heading", () => {
    const { body, outlook } = splitArticleContent(
      "Магадлал нь бага боловч эрсдэлтэй.\n\nЭх сурвалж\nExample"
    );
    assert.deepEqual(body, ["Магадлал нь бага боловч эрсдэлтэй."]);
    assert.deepEqual(outlook, []);
  });

  it("drops an empty outlook heading instead of showing a blank card", () => {
    const { body, outlook, attribution } = splitArticleContent(
      "Үндсэн текст.\nМагадлал\nЭх сурвалж\nExample"
    );
    assert.deepEqual(body, ["Үндсэн текст."]);
    assert.deepEqual(outlook, []);
    assert.deepEqual(attribution, ["Эх сурвалж", "Example"]);
  });

  it("reads English outlook headings used in translated copy", () => {
    assert.equal(isOutlookHeading("What this could mean"), true);
    const { body, outlook, attribution } = splitArticleContent(
      "The rule takes effect in March.\n\nOutlook\nGreen-card families may still open an account.\n\nSource\nIRS"
    );
    assert.deepEqual(body, ["The rule takes effect in March."]);
    assert.deepEqual(outlook, ["Green-card families may still open an account."]);
    assert.deepEqual(attribution, ["Source", "IRS"]);
  });

  it("stops the outlook block before a photo credit when no source heading exists", () => {
    const { body, outlook, attribution } = splitArticleContent(
      "Үндсэн текст.\nМагадлал\nТайлбар.\nЗураг\nCredit"
    );
    assert.deepEqual(body, ["Үндсэн текст."]);
    assert.deepEqual(outlook, ["Тайлбар."]);
    assert.deepEqual(attribution, ["Зураг", "Credit"]);
  });
});
