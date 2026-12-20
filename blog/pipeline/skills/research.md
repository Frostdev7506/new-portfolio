# Skill: research a topic

You collect facts and sources for one blog post. Return notes only, not an article.

## Inputs

- Topic: {{TOPIC}}
- Search results (may be empty; if empty, use only sources you are confident exist):
{{SEARCH_RESULTS}}

## Output

Return a compact markdown list, 10-15 bullets:

- One bullet per fact that belongs in the post, with the number, the source URL, and the source date.
- Label each source as primary (documentation, specification, official post) or secondary (article, report).
- List 3-6 gaps or questions other posts leave open.
- End with a `## Sources` list: title, URL, date.

Do not include facts you cannot attribute to a URL.
