import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  scorePost,
  scoreDirectory,
  formatReport,
  PASS_SCORE,
} from "./checks.mjs";
import {
  ROOT,
  POSTS_DIR,
  PUBLIC_DIR,
  RULES_FILE,
  PIPELINE_DIR,
  listSlugs,
  extractPost,
} from "./pipeline.mjs";

export const DEFAULT_PROTOCOL = "2025-06-18";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SKILLS = ["write", "review", "rewrite", "research", "audit"];

const RUBRIC = `## Scorer (blog_score)

100 points. A post passes at 90 or more with zero P0 issues.

- Metadata and format (20): required frontmatter, valid dates, slug, 3+ tags, local /illustrations/ cover path, cover file exists, no h1, valid diagram JSON.
- Structure and length (25): 600+ words, 4+ h2 sections, first paragraph answers in 80 words or less, a table/list/code/diagram, ends on the answer.
- Evidence and links (20): 3+ different external source domains.
- SEO (15): title 25-70 chars, description 70-160, seoTitle 60 or less, seoDescription 70-160, coverAlt 15-160, internal /blog/<slug> link, 3+ tags.
- AI-answer readiness (20): takeaway, FAQ or question heading, list or table, no h4 or deeper, diagram or code, no filler phrases.

P0 blocking issues: missing or empty frontmatter, bad slug, invalid date or updated, external cover, h1 in body, invalid diagram fence JSON, leftover placeholders (TODO, TBD, FIXME, [IMAGE], [CHART], [INTERNAL-LINK], [DIAGRAM]).`;

export const TOOLS = [
  {
    name: "blog_rules",
    description:
      "Read the blog writing rules and, optionally, one workflow skill (write, review, rewrite, research, audit). Read this before writing or fixing a post.",
    inputSchema: {
      type: "object",
      properties: {
        skill: {
          type: "string",
          enum: SKILLS,
          description: "Optional skill to include with the rules.",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "blog_list",
    description: "List blog post slugs in blog/posts with draft status.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "blog_read",
    description: "Read one existing blog post by slug.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Post slug, for example choosing-an-llm.",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "blog_score",
    description:
      "Score a post from 0 to 100 and list issues. Passes at 90+ with no P0 issues. Pass markdown to check a draft, or only slug to check an existing post. Call it after every edit.",
    inputSchema: {
      type: "object",
      properties: {
        markdown: {
          type: "string",
          description:
            "Full post markdown, starting with --- frontmatter. Bare or inside one fenced block.",
        },
        slug: {
          type: "string",
          description:
            "Slug for the markdown (default: draft). When markdown is absent, the slug of the existing post to read.",
        },
        threshold: {
          type: "number",
          description: "Pass score from 0 to 100. Default 90.",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "blog_audit",
    description:
      "Score every post in blog/posts and list the posts below the pass score.",
    inputSchema: {
      type: "object",
      properties: {
        threshold: {
          type: "number",
          description: "Pass score from 0 to 100. Default 90.",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "blog_save",
    description:
      "Save a post to blog/posts/<slug>.md. Writes only when the post passes at 90+ with no P0 issues. Set force to overwrite an existing post.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Post slug. Must match the file name.",
        },
        markdown: {
          type: "string",
          description:
            "Full post markdown, starting with --- frontmatter. Bare or inside one fenced block.",
        },
        force: {
          type: "boolean",
          description: "Overwrite an existing post. Default false.",
        },
        threshold: {
          type: "number",
          description: "Pass score from 0 to 100. Default 90.",
        },
      },
      required: ["slug", "markdown"],
      additionalProperties: false,
    },
  },
];

function requireSlug(value, label = "slug") {
  if (typeof value !== "string" || !SLUG_PATTERN.test(value))
    throw new Error(
      `${label} must use lowercase letters, digits and single hyphens`,
    );
  return value;
}

function parseThreshold(value) {
  if (value === undefined || value === null) return PASS_SCORE;
  const threshold = Number(value);
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 100)
    throw new Error("threshold must be 0-100");
  return threshold;
}

function normalizeSource(markdown) {
  if (typeof markdown !== "string" || !markdown.trim())
    throw new Error("markdown is required");
  return extractPost(markdown) ?? markdown.trim();
}

function postPath(slug) {
  return path.join(POSTS_DIR, `${slug}.md`);
}

function scoreDraft(source, slug, threshold) {
  return scorePost(source, `${slug}.md`, {
    postsDir: POSTS_DIR,
    publicDir: PUBLIC_DIR,
    knownSlugs: new Set([...listSlugs(), slug]),
    threshold,
  });
}

function readPost(slug) {
  const file = postPath(requireSlug(slug));
  if (!fs.existsSync(file)) throw new Error(`Post not found: blog/posts/${slug}.md`);
  return fs.readFileSync(file, "utf8");
}

function rulesText(skill) {
  const rules = fs.readFileSync(RULES_FILE, "utf8").trim();
  let text = `${RUBRIC}\n\n---\n\n${rules}`;
  if (skill !== undefined && skill !== null) {
    if (!SKILLS.includes(skill))
      throw new Error(`skill must be one of: ${SKILLS.join(", ")}`);
    const file = path.join(PIPELINE_DIR, "skills", `${skill}.md`);
    text = `${fs.readFileSync(file, "utf8").trim()}\n\n---\n\n${text}`;
  }
  return text;
}

function listText() {
  const slugs = listSlugs();
  if (!slugs.length) return "No posts in blog/posts yet.";
  const lines = slugs.map((slug) => {
    let draft = false;
    try {
      draft = matter(fs.readFileSync(postPath(slug), "utf8")).data?.draft === true;
    } catch {
      // Leave draft false when frontmatter is unreadable.
    }
    return `- ${slug}${draft ? " (draft: true)" : ""}`;
  });
  return `${slugs.length} post(s) in blog/posts:\n${lines.join("\n")}`;
}

function auditText(threshold) {
  const results = scoreDirectory(POSTS_DIR, {
    publicDir: PUBLIC_DIR,
    threshold,
  });
  const failing = results.filter((result) => !result.passed);
  const lines = results.map(
    (result) =>
      `${result.passed ? "PASS" : "FAIL"}  ${String(result.score).padStart(3)}  ${result.slug}`,
  );
  lines.push(
    `\n${results.length - failing.length}/${results.length} posts pass at ${threshold}+ with no P0 issues.`,
  );
  if (failing.length)
    lines.push(
      `Below the gate: ${failing.map((result) => `${result.slug} (${result.score})`).join(", ")}`,
    );
  return lines.join("\n");
}

function savePost(args = {}) {
  const slug = requireSlug(args.slug);
  const threshold = parseThreshold(args.threshold);
  const source = normalizeSource(args.markdown);
  const file = postPath(slug);
  if (fs.existsSync(file) && args.force !== true)
    throw new Error(
      `Post already exists: blog/posts/${slug}.md (set force: true to overwrite)`,
    );
  const result = scoreDraft(source, slug, threshold);
  const report = formatReport(result);
  if (!result.passed) {
    return {
      isError: true,
      text: `NOT SAVED. Fix the issues, call blog_score until it passes, then call blog_save again.\n\n${report}`,
    };
  }
  fs.mkdirSync(POSTS_DIR, { recursive: true });
  fs.writeFileSync(file, `${source.trim()}\n`);
  return {
    text: `SAVED ${path.relative(ROOT, file)}\n\n${report}`,
  };
}

export function callTool(name, args = {}) {
  switch (name) {
    case "blog_rules":
      return { text: rulesText(args.skill) };
    case "blog_list":
      return { text: listText() };
    case "blog_read":
      return { text: readPost(args.slug) };
    case "blog_score": {
      const threshold = parseThreshold(args.threshold);
      if (typeof args.markdown === "string" && args.markdown.trim()) {
        const slug = args.slug === undefined ? "draft" : requireSlug(args.slug);
        const result = scoreDraft(normalizeSource(args.markdown), slug, threshold);
        return { text: formatReport(result) };
      }
      const slug = requireSlug(args.slug, "slug");
      const result = scoreDraft(readPost(slug), slug, threshold);
      return { text: formatReport(result) };
    }
    case "blog_audit":
      return { text: auditText(parseThreshold(args.threshold)) };
    case "blog_save":
      return savePost(args);
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

function rpcResult(id, result) {
  return { jsonrpc: "2.0", id, result };
}

function rpcError(id, code, message) {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

/**
 * Handle one JSON-RPC message from an MCP client. Returns a response object,
 * or null when the message is a notification.
 */
export function handleMessage(message) {
  if (!message || typeof message !== "object" || message.jsonrpc !== "2.0")
    return rpcError(message?.id ?? null, -32600, "Invalid Request");
  const { id, method, params } = message;
  const isNotification = id === undefined;

  if (method === "notifications/initialized" || method === "notifications/cancelled")
    return null;

  if (method === "initialize") {
    const protocolVersion =
      typeof params?.protocolVersion === "string"
        ? params.protocolVersion
        : DEFAULT_PROTOCOL;
    return rpcResult(id, {
      protocolVersion,
      capabilities: { tools: {} },
      serverInfo: { name: "blog-pipeline", version: "1.0.0" },
      instructions:
        "Blog tools for this repository. Call blog_rules first. Write or edit the post yourself, call blog_score until it passes at 90+ with no P0 issues, then call blog_save. No model API key is needed.",
    });
  }

  if (method === "ping") return rpcResult(id, {});

  if (method === "tools/list") return rpcResult(id, { tools: TOOLS });

  if (method === "resources/list") return rpcResult(id, { resources: [] });

  if (method === "tools/call") {
    const name = params?.name;
    if (!TOOLS.some((tool) => tool.name === name))
      return isNotification ? null : rpcError(id, -32602, `Unknown tool: ${name}`);
    try {
      const outcome = callTool(name, params?.arguments ?? {});
      const result = { content: [{ type: "text", text: outcome.text }] };
      if (outcome.isError) result.isError = true;
      return rpcResult(id, result);
    } catch (error) {
      return rpcResult(id, {
        content: [{ type: "text", text: `Error: ${error.message}` }],
        isError: true,
      });
    }
  }

  if (isNotification) return null;
  return rpcError(id, -32601, `Method not found: ${method}`);
}
