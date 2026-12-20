## Summary

Adds a sourced agent-browser explainer with one contact-form walkthrough, practical limits, Playwright comparison and a clear switching recommendation. The article remains `draft: true` for review.

```text
blog/posts/agent-browser-explained.md     Article and metadata
public/illustrations/articles/
  agent-browser.png                        1200 × 630 cover
  agent-browser.svg                        Editable artwork
```

## Evidence

- **Before:** no agent-browser article or topic-specific cover.
  **After:** 1,035-word draft with valid frontmatter, meaningful cover alt text and explicit image dimensions.
- Passed `npm run lint`, `node --test --test-reporter=dot src/lib/*.test.mjs`, and `npm run build` on the isolated branch based on current `main`.
- Production checks: home, blog, an existing article, both API routes and the new cover return 200. The new draft route returns 404 and stays out of blog lists, RSS and sitemap.
- The contact-form example is illustrative. Token estimates retain their full-DOM baseline; user reports are labelled individual experiences.

![Article cover](https://raw.githubusercontent.com/Frostdev7506/new-portfolio/c1b418716d2bda497f6596d911628458d295ddb4/public/illustrations/articles/agent-browser.png)

## Merge Danger

**Door:** two-way

**Blast Radius:** content

Three new content/asset files. No runtime, dependency or environment changes. The draft flag prevents public article publication on merge.
