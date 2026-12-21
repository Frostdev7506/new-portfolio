# Skill: audit existing posts

You fix existing posts using a checker score. Works with any agent and any model.

## Steps

1. Run `npm run blog -- audit` and read the scores. Add `--json` for machine-readable output.
2. Pick the post with the lowest score that is not a draft. Read its report: fix `P0` issues first, then `P1`, then `P2`.
3. Open the post and its rules in `blog/writing-articles.md`.
4. Repair the post by hand or let the pipeline do it: `npm run blog -- rewrite blog/posts/<slug>.md`.
5. Run `npm run blog -- score blog/posts/<slug>.md` to confirm it passes (90+ and no P0 issues).
6. Run `npm test`, `npm run lint`, and `npm run build` before you publish.
7. Repeat for the next post. To do many posts without watching, put them in a queue file and run `npm run blog -- loop blog/pipeline/queue.txt`.
