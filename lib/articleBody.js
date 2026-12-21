const SOURCE_HEADING = /^(эх\s+сурвалж|source|sources)(?=$|[\s:;,.])/i;
const IMAGE_CREDIT = /^(зураг|photo|image|credit)(?=$|[\s:;,.])/i;
const OUTLOOK_HEADING =
  /^(магадлал|outlook|what this could mean|possible impact)\s*[:：.]?\s*$/i;

export function isSourceHeading(text) {
  return SOURCE_HEADING.test(String(text || "").trim());
}

export function isImageCredit(text) {
  return IMAGE_CREDIT.test(String(text || "").trim());
}

export function isOutlookHeading(text) {
  return OUTLOOK_HEADING.test(String(text || "").trim());
}

function isTrailingSectionHeading(text) {
  return isSourceHeading(text) || isImageCredit(text);
}

export function splitArticleParagraphs(content) {
  return String(content || "")
    .split("\n")
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function attributionStart(paragraphs) {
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

  return sourceIndex;
}

/**
 * Split article text into the main body, the optional "Магадлал" outlook
 * block, and trailing source / photo credits. The outlook heading itself is
 * omitted so the frontend can show a reader-facing label instead.
 */
export function splitArticleContent(content) {
  const paragraphs = splitArticleParagraphs(content);
  const sourceIndex = attributionStart(paragraphs);
  const attribution =
    sourceIndex === -1 ? [] : paragraphs.slice(sourceIndex);
  const main = sourceIndex === -1 ? paragraphs : paragraphs.slice(0, sourceIndex);

  let outlookIndex = -1;
  for (let i = main.length - 1; i >= 0; i -= 1) {
    if (isOutlookHeading(main[i])) {
      outlookIndex = i;
      break;
    }
  }

  if (outlookIndex === -1) {
    return { body: main, outlook: [], attribution };
  }

  const outlook = [];
  let cursor = outlookIndex + 1;
  for (; cursor < main.length; cursor += 1) {
    if (isTrailingSectionHeading(main[cursor])) break;
    outlook.push(main[cursor]);
  }

  return {
    body: main.slice(0, outlookIndex),
    outlook,
    attribution: [...main.slice(cursor), ...attribution],
  };
}
