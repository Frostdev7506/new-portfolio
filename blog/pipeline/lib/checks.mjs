import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const PASS_SCORE = 90;
export const CATEGORIES = ["Web engineering", "Practical AI", "Systems & scale", "Security"];
export const REQUIRED_FIELDS = [
  "title",
  "description",
  "date",
  "category",
  "tags",
  "cover",
  "coverAlt",
  "takeaway",
];

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const LEFTOVER_MARKERS = [
  /\[(IMAGE|CHART|INTERNAL-LINK|DIAGRAM)\]/i,
  /\b(TODO|TBD|FIXME)\b/,
];
const RECAP_START = /^(in conclusion|to sum up|in summary|to conclude|overall,)/i;
const FILLER_PHRASES = ["it is important to note", "in today's", "delve into", "game changer"];

function words(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function isValidDate(value) {
  if (!DATE_PATTERN.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function textValue(value) {
  return typeof value === "string" && value.trim() ? value.trim() : "";
}

function collectDiagrams(content) {
  const blocks = [];
  const pattern = /^([ \t>]*)```diagram[ \t]*\n([\s\S]*?)\n[ \t>]*```/gm;
  let match;
  while ((match = pattern.exec(content))) {
    const source = match[2]
      .split("\n")
      .map((line) => line.replace(/^[ \t>]*/, ""))
      .join("\n");
    blocks.push(source);
  }
  return blocks;
}

function parseDiagramStrict(source) {
  const data = JSON.parse(source);
  const node = (value) =>
    value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    typeof value.label === "string" &&
    value.label.trim() &&
    typeof value.detail === "string" &&
    value.detail.trim();
  if (
    !data ||
    typeof data.title !== "string" ||
    !data.title.trim() ||
    typeof data.caption !== "string" ||
    !data.caption.trim() ||
    !["flow", "comparison"].includes(data.layout) ||
    !Array.isArray(data.steps) ||
    data.steps.length < 2 ||
    data.steps.length > 5 ||
    data.steps.some((step) => !node(step))
  ) {
    throw new Error(
      "diagram needs a title, caption, flow/comparison layout, and 2-5 labeled steps",
    );
  }
  for (const key of ["input", "output"]) {
    if (data[key] !== undefined && !node(data[key])) {
      throw new Error(`diagram ${key} needs a nonempty label and detail`);
    }
  }
}

function hasH1(content) {
  return /^\s*(?:>\s*|[-*]\s+)*#\s/m.test(content);
}

function countInternalLinks(content, knownSlugs) {
  let count = 0;
  for (const match of content.matchAll(/\]\(\/blog\/([a-z0-9-]+)(?:#[^)]*)?\)/g)) {
    if (!knownSlugs || knownSlugs.has(match[1])) count += 1;
  }
  return count;
}

function externalDomains(content) {
  const domains = new Set();
  for (const match of content.matchAll(/https?:\/\/[^\s)>"']+/g)) {
    try {
      const url = new URL(match[0]);
      if (url.protocol !== "https:" || !url.hostname) continue;
      const host = url.hostname.toLowerCase().replace(/^www\./, "");
      if (host === "localhost" || host === "127.0.0.1") continue;
      domains.add(host);
    } catch {
      // Ignore placeholder or incomplete URLs in prose.
    }
  }
  return domains;
}

/**
 * Score one post against blog/writing-articles.md and the site parser rules.
 * Returns 100 points across five categories and a list of prioritized issues.
 */
export function scorePost(source, fileName, options = {}) {
  const { publicDir, threshold = PASS_SCORE, knownSlugs } = options;
  const slug = fileName.replace(/\.md$/, "");
  const issues = [];
  const add = (level, message) => issues.push({ level, message });

  let data = {};
  let content = source;
  try {
    const parsed = matter(source);
    data = parsed.data ?? {};
    content = parsed.content ?? "";
  } catch (error) {
    add("P0", `frontmatter could not be parsed: ${error.message}`);
  }

  // --- Format gate (blocking) --------------------------------------------
  const missing = REQUIRED_FIELDS.filter((key) =>
    key === "tags" ? false : !textValue(data[key]),
  );
  const tagValues = Array.isArray(data.tags) ? data.tags : [];
  const tagsValid = tagValues.length > 0 && tagValues.every((tag) => textValue(tag));
  if (missing.length) add("P0", `missing or empty frontmatter: ${missing.join(", ")}`);
  if (!Array.isArray(data.tags)) add("P0", "tags must be a nonempty list");
  else if (!tagsValid) add("P0", "tags must contain only nonempty strings");
  if (!SLUG_PATTERN.test(slug)) add("P0", "slug must use lowercase letters, digits and single hyphens");

  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : textValue(data.date);
  const updatedRaw = data.updated === undefined || data.updated === null
    ? undefined
    : data.updated instanceof Date
      ? data.updated.toISOString().slice(0, 10)
      : textValue(data.updated);
  if (date && !isValidDate(date)) add("P0", `invalid date: ${date}`);
  if (updatedRaw !== undefined) {
    if (!isValidDate(updatedRaw)) add("P0", `invalid updated date: ${updatedRaw}`);
    else if (isValidDate(date) && updatedRaw < date) add("P0", "updated date precedes date");
  }

  const cover = textValue(data.cover);
  const coverOk = cover.startsWith("/illustrations/") && !cover.includes("..");
  if (cover && !coverOk) add("P0", "cover must be a local /illustrations/ path");
  if (hasH1(content)) add("P0", "body has an h1 heading; start sections at h2");

  const diagrams = collectDiagrams(content);
  let diagramsValid = true;
  for (const diagram of diagrams) {
    try {
      parseDiagramStrict(diagram);
    } catch (error) {
      diagramsValid = false;
      add("P0", `invalid diagram fence: ${error.message}`);
    }
  }
  for (const marker of LEFTOVER_MARKERS) {
    if (marker.test(content)) add("P0", `leftover placeholder text matches ${marker}`);
  }

  let coverFileExists = false;
  if (coverOk && publicDir) {
    coverFileExists = fs.existsSync(path.join(publicDir, cover.replace(/^\//, "")));
    if (!coverFileExists) add("P1", `cover file not found: public${cover}`);
  } else if (coverOk) {
    coverFileExists = true;
  }

  // --- Metrics ------------------------------------------------------------
  const body = content.trim();
  const blocks = body.split(/\n\s*\n/);
  const firstBlock = blocks[0] ?? "";
  const firstBlockText = firstBlock
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`~\-]/g, " ")
    .trim();
  const firstBlockWords = words(firstBlockText);
  const headings = [...body.matchAll(/^(#{1,6})\s+(.+)$/gm)].map((match) => ({
    depth: match[1].length,
    text: match[2].trim(),
  }));
  const h2 = headings.filter((heading) => heading.depth === 2);
  const h3 = headings.filter((heading) => heading.depth === 3);
  const deepHeadings = headings.filter((heading) => heading.depth > 3);
  const wordCount = words(body.replace(/```[\s\S]*?```/g, " "));
  const diagramsCount = diagrams.length;
  const hasTable = /^\s*\|.*\|\s*$/m.test(body);
  const hasList = /^\s*(?:[-*+]|\d+\.)\s+/m.test(body);
  const hasCode = /^```[a-z0-9-]+\n/m.test(body);
  const domains = externalDomains(content);
  const internalLinks = countInternalLinks(content, knownSlugs);
  const lastBlock = (blocks.filter(Boolean).slice(-1)[0] ?? "").trim();
  const recapEnding = RECAP_START.test(lastBlock);
  const questionHeading = headings.some(
    (heading) =>
      heading.depth <= 3 &&
      (heading.text.endsWith("?") || /^(FAQ|Frequently asked)/i.test(heading.text)),
  );
  const filler = FILLER_PHRASES.filter((phrase) => body.toLowerCase().includes(phrase));
  const title = textValue(data.title);
  const description = textValue(data.description);
  const seoTitle = textValue(data.seoTitle);
  const seoDescription = textValue(data.seoDescription);
  const coverAlt = textValue(data.coverAlt);
  const takeaway = textValue(data.takeaway);

  // --- Categories ---------------------------------------------------------
  // 1. Metadata and format (20).
  let meta = 0;
  meta += REQUIRED_FIELDS.filter((key) =>
    key === "tags" ? tagsValid : Boolean(textValue(data[key])),
  ).length; // 8
  const datesOk = isValidDate(date) && (updatedRaw === undefined || (isValidDate(updatedRaw) && updatedRaw >= date));
  meta += datesOk ? 2 : 0;
  meta += SLUG_PATTERN.test(slug) ? 2 : 0;
  meta += tagsValid ? 2 : 0;
  meta += coverOk ? 2 : 0;
  meta += coverFileExists ? 2 : 0;
  meta += hasH1(content) ? 0 : 1;
  meta += diagramsValid ? 1 : 0;

  // 2. Structure and length (25).
  let structure = 0;
  structure += Math.min(14, (wordCount / 600) * 14);
  if (wordCount < 600) add("P1", `short post: ${wordCount} words (aim for 600+)`);
  structure += Math.min(4, (h2.length / 4) * 4);
  if (h2.length < 4) add("P1", `only ${h2.length} h2 sections; use at least 4`);
  const answerFirst = firstBlockWords >= 3 && firstBlockWords <= 80;
  structure += answerFirst ? 4 : 0;
  if (!answerFirst) add("P2", "first paragraph should answer the question in 80 words or less");
  const scannable = hasTable || hasList || hasCode || diagramsCount > 0;
  structure += scannable ? 2 : 0;
  if (!scannable) add("P2", "add a table, list, code block or diagram");
  structure += recapEnding ? 0 : 1;
  if (recapEnding) add("P2", "last section is a recap; end on the answer instead");

  // 3. Evidence and links (20).
  let evidence = 0;
  const domainCount = domains.size;
  evidence += domainCount === 0 ? 0 : domainCount === 1 ? 16 : domainCount === 2 ? 18 : 20;
  if (domainCount === 0) add("P1", "no external sources; link at least 3 primary sources");
  else if (domainCount < 3) add("P2", `only ${domainCount} external source domain(s); aim for 3+`);

  // 4. SEO (15).
  let seo = 0;
  if (title.length >= 25 && title.length <= 70) seo += 3;
  else if (title.length >= 15 && title.length <= 90) seo += 2;
  else add("P2", `title is ${title.length} characters; aim for 25-70`);
  if (description.length >= 70 && description.length <= 160) seo += 3;
  else if (description.length >= 40 && description.length <= 200) seo += 2;
  else add("P2", `description is ${description.length} characters; aim for 70-160`);
  if (seoTitle && seoTitle.length <= 60) seo += 2;
  else if (!seoTitle) add("P2", "optional seoTitle is missing (search-title override)");
  else add("P2", `seoTitle is ${seoTitle.length} characters; keep it under 60`);
  if (seoDescription && seoDescription.length >= 70 && seoDescription.length <= 160) seo += 2;
  else if (!seoDescription) add("P2", "optional seoDescription is missing (meta-description override)");
  else add("P2", `seoDescription is ${seoDescription.length} characters; aim for 70-160`);
  if (coverAlt.length >= 15 && coverAlt.length <= 160) seo += 2;
  else add("P2", "coverAlt should describe the idea in 15-160 characters");
  seo += internalLinks > 0 ? 2 : 0;
  if (internalLinks === 0) add("P2", "no internal link to another /blog/<slug> post");
  seo += tagValues.length >= 3 ? 1 : 0;
  if (tagValues.length < 3) add("P2", "use at least 3 tags for related articles and search");

  // 5. AI-answer readiness (20).
  let geo = 0;
  if (takeaway.length >= 10 && takeaway.length <= 220) geo += 5;
  else if (takeaway) geo += 3;
  else add("P1", "missing takeaway; one sentence a reader should remember");
  geo += questionHeading ? 4 : 0;
  if (!questionHeading) add("P2", "add an FAQ or question-style heading for direct answers");
  geo += hasList || hasTable ? 4 : 0;
  geo += deepHeadings.length === 0 ? 3 : 0;
  if (deepHeadings.length) add("P2", "avoid headings deeper than h3");
  geo += diagramsCount > 0 || hasCode ? 4 : 0;
  if (diagramsCount === 0 && !hasCode) add("P2", "add a diagram fence or a code example");
  if (filler.length) add("P2", `filler phrase: ${filler.join(", ")}`);

  const categories = [
    { name: "Metadata and format", score: Math.round(meta * 10) / 10, max: 20 },
    { name: "Structure and length", score: Math.round(structure * 10) / 10, max: 25 },
    { name: "Evidence and links", score: Math.round(evidence * 10) / 10, max: 20 },
    { name: "SEO", score: Math.round(seo * 10) / 10, max: 15 },
    { name: "AI-answer readiness", score: Math.round(geo * 10) / 10, max: 20 },
  ];
  const rawScore = categories.reduce((sum, item) => sum + item.score, 0);
  const score = Math.round(rawScore);
  const blocking = issues.some((issue) => issue.level === "P0");

  return {
    file: fileName,
    slug,
    score,
    maxScore: 100,
    threshold,
    passed: !blocking && score >= threshold,
    categories,
    issues: issues.sort((a, b) => a.level.localeCompare(b.level)),
    metrics: {
      wordCount,
      h2: h2.length,
      h3: h3.length,
      diagrams: diagramsCount,
      externalDomains: domainCount,
      internalLinks,
      firstBlockWords,
    },
    data,
  };
}

export function scorePostFile(filePath, options = {}) {
  const source = fs.readFileSync(filePath, "utf8");
  const postsDir = options.postsDir ?? path.dirname(filePath);
  let knownSlugs = options.knownSlugs;
  if (!knownSlugs && fs.existsSync(postsDir)) {
    knownSlugs = new Set(
      fs
        .readdirSync(postsDir)
        .filter((name) => name.endsWith(".md"))
        .map((name) => name.replace(/\.md$/, "")),
    );
  }
  return scorePost(source, path.basename(filePath), {
    ...options,
    postsDir,
    knownSlugs,
  });
}

export function scoreDirectory(postsDir, options = {}) {
  const files = fs
    .readdirSync(postsDir)
    .filter((name) => name.endsWith(".md"))
    .sort();
  return files.map((name) => scorePostFile(path.join(postsDir, name), options));
}

export function formatReport(result) {
  const lines = [];
  lines.push(`${result.passed ? "PASS" : "FAIL"}  ${result.file}  ${result.score}/${result.maxScore}  (threshold ${result.threshold})`);
  for (const category of result.categories) {
    lines.push(`  ${category.name.padEnd(22)} ${String(category.score).padStart(5)} / ${category.max}`);
  }
  lines.push(
    `  metrics: ${result.metrics.wordCount} words, ${result.metrics.h2} h2, ${result.metrics.externalDomains} source domains, ${result.metrics.internalLinks} internal links`,
  );
  if (result.issues.length) {
    lines.push("  issues:");
    for (const issue of result.issues) {
      lines.push(`    [${issue.level}] ${issue.message}`);
    }
  }
  return lines.join("\n");
}
