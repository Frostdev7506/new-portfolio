# Main video production prompt

Create a 9:16 vertical YouTube Short / Instagram Reel for **Claude Skill of the Week — Episode 01: agent-browser**.

## Goal

Explain, in plain language, how to give an AI agent browser access with a user session. The viewer should understand the difference between the browser tool and the companion skill, then see one concrete form-checking workflow.

## Source material

- Narration: `voiceover.txt`
- Beat sheet and motion direction: `visual-plan.md`
- Teaching notes and sources: `script.md`
- Existing cover: `public/illustrations/articles/agent-browser.png`
- Editable artwork: `public/illustrations/articles/agent-browser.svg`

## Required real terminal capture

Show a clean, tightly cropped terminal recording of these commands, in this order:

```bash
npm install -g agent-browser
agent-browser install
npx skills add vercel-labs/agent-browser
```

Skip package-download waiting time. Keep each command visible long enough to read. Do not show secrets, personal paths, tokens, cookies, or private URLs.

## Visual direction

- Use the project palette: warm paper `#f8f6f0`, ink `#222b28`, deep green, accent green, mint `#a5dfc6`, peach `#ffc4a1`, and yellow `#eada99`.
- Use the existing agent-browser cover and SVG as the visual source for browser and terminal cards.
- Use one consistent illustrative contact form throughout the video.
- Animate the workflow as: terminal install → browser opens → snapshot refs → fill → click → confirmation.
- Show `@e1`, `@e2`, and `@e3` as compact accessibility references.
- Use simple in-brand reaction cards only; no unrelated stock memes.
- Keep captions inside the title-safe area and leave the bottom band clear for platform captions.
- Use restrained motion: quick ease-out reveals, cursor movement, type-on commands, ref highlights, a confirmation pop, and a clean final lock-up.

## Accuracy constraints

- Do not claim agent-browser automatically creates subagents.
- Describe a subagent as a separate agent that has been given access to agent-browser.
- Named browser sessions prevent browser-state clashes; they do not isolate backend application data.
- Treat the form and confirmation as an illustrative demonstration until a real capture is recorded.

## Audio and delivery

- Use the approved Neeraj voice after the narration is approved.
- Add a subtle terminal key-tap bed and one soft confirmation click, ducked below narration.
- End on: `CLAUDE SKILL OF THE WEEK · 01` and `Follow for the next Claude skill.`

## Production gate

Build the editable composition and open the HyperFrames preview first. Do not render the final MP4 until the preview is reviewed and explicitly approved.
