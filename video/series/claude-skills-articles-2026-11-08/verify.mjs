import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import sharp from "sharp";
import { parsePost } from "../../../src/lib/post-content.ts";
import { getBlogSeoChecks } from "../../../src/lib/blog-seo-checks.ts";
import { buildBlogMetadata, resolveBlogSeo } from "../../../src/lib/blog-seo.ts";
import { siteConfig } from "../../../src/data/site.ts";

const batch = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(batch, "../../..");
const assignments = [
  ["rea-reverse-engineer-anything", "rea"],
  ["ui-ux-pro-max-explained", "ui-ux-pro-max"],
  ["claude-motion-explained", "claude-motion"],
  ["matt-pocock-claude-skills", "matt-pocock"],
  ["die-a-rea-hardening-explained", "die-a-rea"],
];
const postFiles = (await readdir(path.join(root, "blog/posts"))).filter((file) => file.endsWith(".md"));
const posts = await Promise.all(postFiles.map(async (file) => parsePost(await readFile(path.join(root, "blog/posts", file), "utf8"), file)));
const records = [];
const covers = new Set(posts.filter((post) => !post.draft).map((post) => post.cover));

for (const [slug, folder] of assignments) {
  const post = posts.find((candidate) => candidate.slug === slug);
  assert.ok(post, `${slug}: article missing`);
  assert.equal(post.draft, true, `${slug}: must remain unpublished`);
  assert.ok(post.headings.length >= 4, `${slug}: missing section structure`);
  assert.ok(post.diagramCount >= 1, `${slug}: missing explanatory diagram`);
  assert.ok(post.coverAlt.length > 30, `${slug}: cover needs descriptive alt`);
  assert.ok(!covers.has(post.cover), `${slug}: cover reused by another article`);
  covers.add(post.cover);
  const dimensions = await sharp(path.join(root, "public", post.cover)).metadata();
  assert.equal(dimensions.width, post.coverWidth);
  assert.equal(dimensions.height, post.coverHeight);
  assert.equal(dimensions.width, 1200);
  assert.equal(dimensions.height, 630);
  await access(path.join(root, "public", post.cover.replace(/\.png$/, ".svg")));

  const html = renderToStaticMarkup(createElement(ReactMarkdown, { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] }, post.content));
  for (const heading of post.headings) assert.ok(html.includes(`id="${heading.id}"`), `${slug}: rendered heading mismatch`);
  assert.ok(!/<h1[ >]/.test(html), `${slug}: body must not duplicate page H1`);
  const { content } = post;
  const metadata = post;
  const seoChecks = getBlogSeoChecks({ slug, content, metadata }, siteConfig, posts).checks;
  assert.deepEqual(seoChecks.filter((check) => check.status === "error"), [], `${slug}: SEO check error`);
  const seo = resolveBlogSeo(post, siteConfig);
  const built = buildBlogMetadata(post, siteConfig);
  assert.equal(seo.robots.index, false, `${slug}: draft must be noindex`);
  assert.equal(resolveBlogSeo({ ...post, draft: false }, siteConfig).robots.index, true);
  assert.equal(built.description, post.seoDescription);
  assert.equal(seo.jsonLd[0]["@type"], "BlogPosting");
  assert.equal(seo.jsonLd[0].wordCount, post.wordCount);
  assert.equal(seo.social.image, new URL(post.cover, siteConfig.url).href);

  const voiceover = (await readFile(path.join(batch, folder, "voiceover.txt"), "utf8")).trim();
  const voiceoverWords = voiceover.split(/\s+/).length;
  assert.ok(voiceoverWords >= 130 && voiceoverWords <= 185, `${slug}: review script length ${voiceoverWords}`);
  assert.ok(voiceover.endsWith("Follow for the next Claude skill."), `${slug}: incorrect series CTA`);
  await access(path.join(batch, folder, "sources.md"));
  const source = await readFile(path.join(root, "blog/posts", `${slug}.md`));
  records.push({
    slug,
    sha256: createHash("sha256").update(source).digest("hex"),
    articleWords: post.wordCount,
    voiceoverWords,
    headings: post.headings.length,
    diagrams: post.diagramCount,
    titleCharacters: seo.title.length,
    descriptionCharacters: seo.description.length,
    cover: { path: post.cover, width: dimensions.width, height: dimensions.height },
    seoChecks,
    draft: post.draft,
  });
}

const baseline = JSON.parse(await readFile(path.join(batch, "pre-review-hashes.json"), "utf8"));
const combined = await readFile(path.join(root, "blog/posts/rea-die-a-rea-nextjs-experiment.md"));
assert.equal(createHash("sha256").update(combined).digest("hex"), baseline["preserved-combined-article"], "Existing combined lab article changed");
const review = await readFile(path.join(batch, "review.md"), "utf8");
const passes = review.split(/^## Pass /m).slice(1);
assert.equal(passes.length, 4, "Independent review must record four passes");
for (const { slug, sha256 } of records) {
  let precedingHash = baseline[slug];
  for (const [index, pass] of passes.entries()) {
    assert.ok(pass.startsWith(String(index + 1)), "Review passes must be ordered");
    const entry = pass.split(`### ${slug}\n`)[1]?.split(/\n### |\n## /)[0];
    assert.ok(entry, `Pass ${index + 1}: missing ${slug}`);
    const before = /Before SHA-256: `([a-f0-9]{64})`/.exec(entry)?.[1];
    const after = /After SHA-256: `([a-f0-9]{64})`/.exec(entry)?.[1];
    assert.equal(before, precedingHash, `${slug}: broken review hash chain at pass ${index + 1}`);
    assert.ok(after, `${slug}: missing after hash`);
    precedingHash = after;
  }
  assert.equal(precedingHash, sha256, `${slug}: final article differs from fourth review pass`);
}
const report = {
  checkedAt: new Date().toISOString(),
  scope: "Actual post parser, Markdown heading rendering, diagram syntax, local SEO checks, metadata/JSON-LD, unique cover assets and script structure; no product execution, browser layout or audio listening.",
  reviewPasses: passes.length,
  records,
};
await writeFile(path.join(batch, "verification.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ articles: records.length, seoErrors: records.flatMap((record) => record.seoChecks.filter((check) => check.status === "error")).length, seoWarnings: records.flatMap((record) => record.seoChecks.filter((check) => check.status === "warning")).length, preservedCombinedArticle: true, voiceoverWords: records.map(({ slug, voiceoverWords }) => ({ slug, voiceoverWords })) }, null, 2));
