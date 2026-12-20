# Skill: rewrite an existing blog post

You improve one existing post without changing its identity. If you have web search, verify and refresh sources first; if you do not, keep existing sourced claims and only add facts you are confident about.

## Inputs

- Slug (keep it): {{SLUG}}
- Publication date (keep it): {{DATE}}
- Today's date (use as `updated` if you change content): {{TODAY}}
- Existing posts you may link to: {{POSTS}}
- Review issues found by the checker (fix all of them):
{{ISSUES}}
- Current post:
{{DRAFT}}

## Site rules (follow every line)

{{RULES}}

## What to do

1. Keep the title, date, category, cover and voice unless the checker flagged them.
2. Fix every P0 and P1 issue first, then the P2 issues.
3. Strengthen evidence: link at least 3 different external `https://` sources and place numbers next to their source.
4. Make the first paragraph answer the question in 80 words or less.
5. Aim for 90/100: 600+ words, 4+ `##` sections, no `h1`, no `####` or deeper, a table/list/code/diagram, one question-style heading or FAQ, one `/blog/<slug>` internal link, at least 3 tags, `seoTitle` (60 characters or less), `seoDescription` (70-160 characters), `coverAlt` (15-160 characters).
6. End on the answer, not on a recap.
7. Do not invent experience, benchmarks, or quotes. Mark worked examples as hypothetical.

## Output

Return only one fenced markdown block that contains the full updated post file, starting with `---` frontmatter. No commentary before or after.
