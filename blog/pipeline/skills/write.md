# Skill: write a blog post

You write one complete article for this blog. You need no special tools: if you have web search, verify facts and sources first; if you do not, use only facts you are confident about and cite primary documentation you know exists.

## Inputs

- Topic: {{TOPIC}}
- Slug: {{SLUG}}
- Category: {{CATEGORY}}
- Today's date: {{DATE}}
- Cover path (keep it exactly): {{COVER}}
- Existing posts you may link to: {{POSTS}}
- Research notes (may be empty):
{{RESEARCH}}

## Site rules (follow every line)

{{RULES}}

## What a passing post looks like

The checker gives 100 points and needs 90 to pass:

- Frontmatter: all required fields from the rules, plus `seoTitle` (60 characters or less), `seoDescription` (70-160 characters), `draft: true`, `coverAlt` (15-160 characters), `date` set to today's date. Use `category` from: Web engineering, Practical AI, Systems & scale, Security. Use at least 3 tags.
- Length: 600-1800 words. At least 4 `##` sections and at least one `###` or none at all; never `####` or deeper.
- First paragraph: a direct answer to the topic question in 80 words or less. No warm-up.
- Evidence: link at least 3 different external sources with `https://` in the body. Put every number next to its source.
- Scannable: include a table, a list, a code example, or a `diagram` fence. If you use a `diagram` fence, its JSON needs `title`, `caption`, `layout` (`flow` or `comparison`) and 2-5 steps with `label` and `detail`.
- AI answers: include one question-style heading or an FAQ section, and one internal link to another post from the list above (`/blog/<slug>`).
- End on the answer. Do not end with "In conclusion" or a recap.
- No placeholders: never write `TODO`, `TBD`, `[IMAGE]`, `[CHART]`, `[INTERNAL-LINK]`.
- Do not invent experience, benchmarks, or quotes. Mark worked examples as hypothetical.

## Output

Return only one fenced markdown block that contains the full post file, starting with `---` frontmatter. No commentary before or after.
