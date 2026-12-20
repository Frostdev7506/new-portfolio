import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { scorePost, formatReport, PASS_SCORE } from "./checks.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
export const PIPELINE_DIR = path.resolve(here, "..");
export const ROOT = path.resolve(PIPELINE_DIR, "..", "..");
export const POSTS_DIR = path.join(ROOT, "blog", "posts");
export const PUBLIC_DIR = path.join(ROOT, "public");
export const RULES_FILE = path.join(ROOT, "blog", "writing-articles.md");
export const RUNS_DIR = path.join(PIPELINE_DIR, "runs");
const SKILLS_DIR = path.join(PIPELINE_DIR, "skills");

export function slugify(topic) {
  return topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
}

export function todayISO(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function readSkill(name) {
  return fs.readFileSync(path.join(SKILLS_DIR, `${name}.md`), "utf8");
}

function readRules() {
  return fs.readFileSync(RULES_FILE, "utf8");
}

function fill(template, values) {
  return template.replace(/\{\{([A-Z_]+)\}\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match,
  );
}

export function listSlugs() {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((name) => name.endsWith(".md"))
    .map((name) => name.replace(/\.md$/, ""))
    .sort();
}

/**
 * Pull the post file out of model output. Models may return the file bare or
 * inside a fenced markdown block; this accepts both.
 */
export function extractPost(text) {
  if (typeof text !== "string") return null;
  const trimmed = text.trim();
  if (trimmed.startsWith("---")) return trimmed;
  // A whole post inside one outer fence may contain inner code fences.
  const whole = trimmed.match(/^```[a-zA-Z-]*\s*\n([\s\S]*)\n```\s*$/);
  if (whole && whole[1].trim().startsWith("---")) return whole[1].trim();
  const fenced = [...trimmed.matchAll(/```[a-zA-Z-]*\s*\n([\s\S]*?)\n```/g)].map((match) =>
    match[1].trim(),
  );
  const fromFence = fenced.find((block) => block.startsWith("---"));
  if (fromFence) return fromFence;
  const start = trimmed.indexOf("\n---\n");
  if (start !== -1) return trimmed.slice(start + 1).trim();
  return null;
}

function formatIssues(issues) {
  if (!issues.length) return "No issues reported.";
  return issues.map((issue) => `- [${issue.level}] ${issue.message}`).join("\n");
}

function makeRunDir(slug) {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const dir = path.join(RUNS_DIR, `${stamp}-${slug}`);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function saveRun(dir, name, content) {
  if (dir) fs.writeFileSync(path.join(dir, name), content);
}

function pinDate(source, originalDate) {
  if (!originalDate) return source;
  return source.replace(/^date:\s*.*$/m, `date: "${originalDate}"`);
}

function scoreDraft(draft, slug, threshold) {
  return scorePost(draft, `${slug}.md`, {
    postsDir: POSTS_DIR,
    publicDir: PUBLIC_DIR,
    knownSlugs: new Set(listSlugs()),
    threshold,
  });
}

async function ask(model, skillName, values) {
  const template = readSkill(skillName);
  return model.complete({
    system: "Follow the skill exactly. Output only the requested result.",
    user: fill(template, values),
  });
}

async function researchTopic({ model, search, topic }) {
  let searchResults = "";
  if (search) {
    try {
      searchResults = await search.search(
        `${topic} official documentation statistics 2026`,
      );
    } catch (error) {
      searchResults = `Search command failed: ${error.message}`;
    }
  }
  const notes = await ask(model, "research", {
    TOPIC: topic,
    SEARCH_RESULTS: searchResults || "No search results available.",
  });
  return notes;
}

function writeReport(runDir, stage, text) {
  fs.appendFileSync(path.join(runDir, "report.txt"), `\n== ${stage} ==\n${text}\n`);
}

/**
 * Write a new post from a topic. Runs: research -> write -> score -> repair
 * (up to `maxRuns` drafts). Writes the post only when it passes the gate.
 */
export async function writePost({
  topic,
  slug: requestedSlug,
  category = "choose the best fit from the allowed list",
  model,
  search = null,
  force = false,
  maxRuns = 3,
  threshold = PASS_SCORE,
  log = console.log,
}) {
  const slug = requestedSlug || slugify(topic);
  if (!slug) throw new Error("Topic produced an empty slug. Pass --slug.");
  const filePath = path.join(POSTS_DIR, `${slug}.md`);
  if (fs.existsSync(filePath) && !force)
    throw new Error(`Post already exists: blog/posts/${slug}.md (use rewrite or --force).`);

  const runDir = makeRunDir(slug);
  const today = todayISO();
  const cover = `/illustrations/articles/${slug}.png`;
  const rules = readRules();
  const posts = listSlugs().filter((name) => name !== slug);

  log(`[write] ${slug}  model: ${model.name}`);
  const research = await researchTopic({ model, search, topic });
  saveRun(runDir, "01-research.md", research);
  writeReport(runDir, "research", research);

  const values = {
    TOPIC: topic,
    SLUG: slug,
    DATE: today,
    COVER: cover,
    CATEGORY: category,
    POSTS: posts.join(", ") || "(none yet)",
    RESEARCH: research,
    RULES: rules,
  };

  let draft = extractPost(await ask(model, "write", values));
  if (!draft) throw new Error("model output did not contain a markdown post file");
  saveRun(runDir, "02-write.md", draft);

  let result = scoreDraft(draft, slug, threshold);
  let runs = 1;
  while (!result.passed && runs < maxRuns) {
    writeReport(runDir, `score run ${runs}`, formatReport(result));
    log(`[write] ${slug} run ${runs}/${maxRuns}: ${result.score}/${result.maxScore}, repairing`);
    draft = extractPost(
      await ask(model, "review", {
        SLUG: slug,
        DATE: today,
        COVER: cover,
        ISSUES: formatIssues(result.issues),
        DRAFT: draft,
        RULES: rules,
      }),
    );
    if (!draft) throw new Error("review output did not contain a markdown post file");
    saveRun(runDir, `03-review-${runs}.md`, draft);
    result = scoreDraft(draft, slug, threshold);
    runs += 1;
  }

  saveRun(runDir, `score-${runs}.json`, JSON.stringify(result, null, 2));
  writeReport(runDir, `final score run ${runs}`, formatReport(result));
  saveRun(runDir, result.passed ? "final.md" : "draft-rejected.md", draft);

  if (!result.passed) {
    log(
      `[write] ${slug} FAILED after ${runs} run(s): ${result.score}/100. See ${path.relative(ROOT, runDir)}/report.txt`,
    );
    return { slug, file: null, result, runs, runDir, written: false };
  }

  saveRun(runDir, "final.md", draft);
  fs.writeFileSync(filePath, draft.endsWith("\n") ? draft : `${draft}\n`);
  log(`[write] ${slug} PASSED ${result.score}/100 in ${runs} run(s) -> blog/posts/${slug}.md`);
  return { slug, file: filePath, result, runs, runDir, written: true };
}

/**
 * Rewrite an existing post. Keeps slug, publication date and cover. Writes the
 * repaired post only when it passes the gate.
 */
export async function rewritePost({
  file,
  model,
  maxRuns = 3,
  threshold = PASS_SCORE,
  log = console.log,
}) {
  const filePath = path.isAbsolute(file) ? file : path.join(ROOT, file);
  if (!fs.existsSync(filePath)) throw new Error(`Post not found: ${file}`);
  const slug = path.basename(filePath).replace(/\.md$/, "");
  const original = fs.readFileSync(filePath, "utf8");
  const parsed = matter(original);
  const originalDate =
    parsed.data?.date instanceof Date
      ? parsed.data.date.toISOString().slice(0, 10)
      : String(parsed.data?.date ?? "").trim() || undefined;
  const cover =
    typeof parsed.data?.cover === "string" && parsed.data.cover.startsWith("/illustrations/")
      ? parsed.data.cover
      : `/illustrations/articles/${slug}.png`;
  const rules = readRules();
  const posts = listSlugs().filter((name) => name !== slug);
  const today = todayISO();

  const runDir = makeRunDir(`${slug}-rewrite`);
  saveRun(runDir, "00-original.md", original);
  log(`[rewrite] ${slug}  model: ${model.name}`);

  let draft = original;
  let result = scoreDraft(pinDate(draft, originalDate), slug, threshold);
  let runs = 0;

  while (!result.passed && runs < maxRuns) {
    runs += 1;
    writeReport(runDir, `score before run ${runs}`, formatReport(result));
    log(`[rewrite] ${slug} run ${runs}/${maxRuns}: ${result.score}/${result.maxScore}, repairing`);
    const skillName = runs === 1 ? "rewrite" : "review";
    const values = {
      SLUG: slug,
      DATE: originalDate ?? today,
      TODAY: today,
      COVER: cover,
      POSTS: posts.join(", ") || "(none yet)",
      ISSUES: formatIssues(result.issues),
      DRAFT: draft,
      RULES: rules,
    };
    const output = extractPost(await ask(model, skillName, values));
    if (!output) throw new Error("model output did not contain a markdown post file");
    draft = pinDate(output, originalDate);
    saveRun(runDir, `${String(runs).padStart(2, "0")}-${skillName}.md`, draft);
    result = scoreDraft(draft, slug, threshold);
  }

  saveRun(runDir, `score-${runs}.json`, JSON.stringify(result, null, 2));
  writeReport(runDir, "final score", formatReport(result));

  if (!result.passed) {
    saveRun(runDir, "draft-rejected.md", draft);
    log(
      `[rewrite] ${slug} FAILED after ${runs} run(s): ${result.score}/100. See ${path.relative(ROOT, runDir)}/report.txt`,
    );
    return { slug, file: filePath, result, runs, runDir, written: false };
  }

  saveRun(runDir, "final.md", draft);
  fs.writeFileSync(filePath, draft.endsWith("\n") ? draft : `${draft}\n`);
  log(`[rewrite] ${slug} PASSED ${result.score}/100 in ${runs} run(s) -> ${path.relative(ROOT, filePath)}`);
  return { slug, file: filePath, result, runs, runDir, written: true };
}

/**
 * Parse one queue line:
 *   write <topic>
 *   write <slug> | <topic>
 *   rewrite <slug or blog/posts/file.md>
 */
export function parseQueueLine(line, lineNumber = 0) {
  const text = line.trim();
  if (!text || text.startsWith("#")) return null;
  if (text.startsWith("rewrite ")) {
    const target = text.slice("rewrite ".length).trim();
    const slug = path.basename(target).replace(/\.md$/, "");
    return { type: "rewrite", file: `blog/posts/${slug}.md`, line: lineNumber };
  }
  if (text.startsWith("write ")) {
    const rest = text.slice("write ".length).trim();
    if (rest.includes(" | ")) {
      const [slug, ...topicParts] = rest.split(" | ");
      return {
        type: "write",
        slug: slug.trim(),
        topic: topicParts.join(" | ").trim(),
        line: lineNumber,
      };
    }
    return { type: "write", slug: slugify(rest), topic: rest, line: lineNumber };
  }
  return { type: "write", slug: slugify(text), topic: text, line: lineNumber };
}

export function readQueue(queueFile) {
  const filePath = path.isAbsolute(queueFile) ? queueFile : path.join(ROOT, queueFile);
  if (!fs.existsSync(filePath)) throw new Error(`Queue file not found: ${queueFile}`);
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  const items = [];
  lines.forEach((line, index) => {
    const item = parseQueueLine(line, index + 1);
    if (item) items.push(item);
  });
  return items;
}

/**
 * Work through a queue file one post at a time. A failed post is logged and
 * skipped; the loop keeps going. Intended for long unattended runs.
 */
export async function runQueue({
  queueFile,
  model,
  search = null,
  maxRuns = 3,
  threshold = PASS_SCORE,
  force = false,
  log = console.log,
}) {
  const items = readQueue(queueFile);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const queueDir = path.join(RUNS_DIR, `${stamp}-queue`);
  fs.mkdirSync(queueDir, { recursive: true });
  const results = [];
  log(`[queue] ${items.length} item(s) from ${queueFile}`);

  for (const [index, item] of items.entries()) {
    const label = `[queue ${index + 1}/${items.length}]`;
    const startedAt = Date.now();
    try {
      const outcome =
        item.type === "rewrite"
          ? await rewritePost({
              file: item.file,
              model,
              search,
              maxRuns,
              threshold,
              log,
            })
          : await writePost({
              topic: item.topic,
              slug: item.slug,
              model,
              search,
              force,
              maxRuns,
              threshold,
              log,
            });
      const entry = {
        line: item.line,
        type: item.type,
        slug: outcome.slug,
        written: outcome.written,
        score: outcome.result.score,
        passed: outcome.result.passed,
        runs: outcome.runs,
        runDir: path.relative(ROOT, outcome.runDir),
        seconds: Math.round((Date.now() - startedAt) / 1000),
      };
      results.push(entry);
      fs.appendFileSync(
        path.join(queueDir, "results.jsonl"),
        `${JSON.stringify(entry)}\n`,
      );
      log(`${label} ${outcome.result.passed ? "ok" : "failed"}: ${outcome.slug} (${outcome.result.score}/100)`);
    } catch (error) {
      const entry = {
        line: item.line,
        type: item.type,
        slug: item.slug ?? item.file,
        error: error.message,
        seconds: Math.round((Date.now() - startedAt) / 1000),
      };
      results.push(entry);
      fs.appendFileSync(
        path.join(queueDir, "results.jsonl"),
        `${JSON.stringify(entry)}\n`,
      );
      log(`${label} error: ${entry.slug}: ${error.message}`);
    }
  }

  const passed = results.filter((entry) => entry.passed).length;
  log(`[queue] done: ${passed}/${results.length} passed. Log: ${path.relative(ROOT, queueDir)}/results.jsonl`);
  return { results, queueDir };
}
