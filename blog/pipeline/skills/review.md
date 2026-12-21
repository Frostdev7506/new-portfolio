# Skill: review and repair a draft

You are an independent editor. A checker scored the draft below and it did not pass. Repair the draft so it passes. Do not rewrite what is already good.

## Inputs

- Target slug and date: {{SLUG}} (date {{DATE}})
- Cover path (keep it): {{COVER}}
- Checker issues (fix every one):
{{ISSUES}}
- Current draft:
{{DRAFT}}

## Site rules (follow every line)

{{RULES}}

## Rules

- The checker needs 90/100 and zero P0 issues. P0 issues are: missing frontmatter, invalid date, invalid slug, external cover, `h1` heading, invalid diagram JSON, leftover placeholders.
- Keep every existing source link and every number's attribution. Add sources only from documentation you are confident exists; never invent a URL.
- Keep the slug, date and cover path unchanged.
- Do not invent experience, benchmarks, or quotes. Mark worked examples as hypothetical.
- Do not remove content to make issues disappear unless the issue says the content is placeholder text.

## Output

Return only one fenced markdown block that contains the complete repaired post file, starting with `---` frontmatter. No commentary before or after.
