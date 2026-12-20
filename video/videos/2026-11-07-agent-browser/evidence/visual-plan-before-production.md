# Agent-browser — vertical visual plan

## Format and visual language

- **Format:** 9:16 vertical, 1080 × 1920, designed for Shorts and Reels.
- **Palette:** warm paper `#f8f6f0`, ink `#222b28`, deep brand green `var(--brand-900)`, accent green `var(--brand-700)`, mint `#a5dfc6`, peach `#ffc4a1`, yellow `#eada99`.
- **Typography:** bold editorial headline type paired with a compact mono terminal label.
- **Motion rule:** every scene has one clear action: reveal, type, click, confirm, split, or lock up. Use quick 200–350 ms ease-out moves, 2–4 px accent strokes, and brief holds for reading.
- **Meme policy:** use only existing project assets or simple in-brand reaction cards. No random stock memes; the joke should clarify the point.

## Beat sheet

| Time | Voice-over beat | Visual and motion direction | On-screen copy |
|---|---|---|---|
| 0:00–0:05 | “Claude says your contact form is fixed…” | Start on the existing `agent-browser.png` cover cropped into a phone frame. Stamp **CLAIMED FIXED** in peach, then hard-cut to a browser form with a red invalid-email state. Tiny “did it actually test?” cursor punch-in. | `CLAUDE SAYS: FIXED?` |
| 0:05–0:10 | “This week’s Claude skill is agent-browser.” | Cover artwork folds into a terminal card. Animate the title letter-by-letter; a mint browser tab slides behind it. | `CLAUDE SKILL OF THE WEEK` / `agent-browser` |
| 0:10–0:20 | “First, install…” | Use a real, tightly cropped terminal capture. Type the three commands one at a time; use a mint highlight for the CLI install and peach for the skill install. Skip download progress. | `npm install -g agent-browser` / `agent-browser install` / `npx skills add vercel-labs/agent-browser` |
| 0:20–0:26 | “The tool controls Chrome…” | Draw a simple two-node bridge: Claude terminal on the left, browser window on the right. A green command packet travels across the bridge. | `Claude Code → terminal → browser` |
| 0:26–0:34 | “Check invalid… then valid…” | Show one form. First type `person@` with a red caret and shake the field. Then wipe and type `person@example.com` with a green check. Keep the cursor visible. | `INVALID EMAIL` → `VALID SUBMISSION` |
| 0:34–0:43 | “Claude opens the page and takes a text snapshot…” | Browser shrinks left; a dark terminal panel expands right. Reveal three compact lines with refs `@e1`, `@e2`, `@e3`; highlight each ref as the narration names fields/buttons. | `@e1 email` / `@e2 message` / `@e3 Send` |
| 0:43–0:51 | “fills… clicks… checks…” | Animate the same refs into a three-step rail: **READ → ACT → CHECK**. A filled form travels across; confirmation toast lands with a mint pop and one-frame accent burst. | `READ` `ACT` `CHECK` |
| 0:42–0:51 | “give agent-browser to a separate subagent…” | Split screen: small Claude “main” card stays calm while a browser helper card performs the clicks. Browser details collapse into a single report card. | `SUBAGENT: BROWSER WORK` / `RESULT: FORM PASSED` |
| 0:51–0:59 | “several subagents… named browser session…” | Duplicate two browser windows. Label them `session-a` and `session-b`; each gets its own colored cursor. A collision warning appears briefly, then disappears when the sessions separate. | `session-a ≠ session-b` |
| 0:59–1:09 | “Playwright can do these things too…” | Two parallel lanes—agent-browser and Playwright—run the same tiny form check and end on the same green confirmation. Do not imply one wins. | `SAME JOB. DIFFERENT WORKFLOW.` |
| 1:09–1:15 | “if your setup already works, keep it…” | Collapse both lanes into a practical decision card. Highlight “keep what works” first, then “try agent-browser for a real benefit.” | `KEEP WHAT WORKS` / `TRY IT FOR A REASON` |
| 1:15–1:18 | “Follow for the next Claude skill.” | Brand lock-up using the existing paper/illustration language: mint underline draws under the series name, then a small peach arrow points to Follow. | `CLAUDE SKILL OF THE WEEK · 01` |

## Reusable visual assets

- `public/illustrations/articles/agent-browser.png` — opening cover and closing thumbnail.
- `public/illustrations/articles/agent-browser.svg` — editable browser/terminal artwork for the bridge and snapshot scenes.
- Existing paper, postcard, envelope, and notebook illustrations may appear as small transition cards, but should not compete with the browser demonstration.

## Capture and edit notes

- The form, refs, and success message are illustrative until a real browser capture is recorded.
- Use the same form geometry in every scene so the viewer follows the workflow instead of learning a new layout each cut.
- Keep captions inside the 80% title-safe area; reserve the bottom band for platform captions.
- Add a quiet terminal key-tap bed and one soft confirmation click; duck both under narration.
- Use the “same job” comparison as the opinion beat. It is the clearest explanation that agent-browser is a workflow choice, not magic browser access.
