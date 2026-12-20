---
title: 'Claude Motion: Turn a Static Report Into an Explainer'
seoTitle: 'Claude Motion: Editable Animations and MP4 Export'
description: >-
  Turn a fictional onboarding report into a proposed animated explainer with
  Claude Motion. Learn how focused edits, MP4 export and beta access work.
seoDescription: >-
  Turn a fictional onboarding report into a proposed animated explainer with
  Claude Motion. Learn how focused edits, MP4 export and beta access work.
date: '2026-11-08'
category: Practical AI
tags:
  - Claude
  - Claude Motion
  - Animation
  - Data Storytelling
cover: /illustrations/articles/claude-motion-explained.png
coverAlt: 'Editorial illustration of a fictional quarterly report becoming an animated explainer.'
coverWidth: 1200
coverHeight: 630
takeaway: >-
  Claude Motion creates editable animations from your content. Start with a
  checked dataset, ask for one clear explanation, verify a focused revision,
  and review the animation before exporting an MP4. Access is currently in
  beta on Team and Enterprise plans.
draft: true
---

Imagine Maya has thirty seconds in the team meeting to explain whether onboarding is improving. Her report contains three rows and a chart. She wants the audience to follow the change without spending the meeting pointing between labels.

An animation could show where onboarding started, reveal the improvement, then leave the final comparison on screen long enough to read.

That's a useful problem for Claude Motion. This walkthrough uses a fictional dataset and illustrative prompts. It describes a proposed workflow; no animation or exported file was produced for this article.

## What Claude Motion makes

[Anthropic's announcement](https://claude.com/resources/articles/dashboards-and-motion) describes Claude Motion as a way to turn your content into animated explainers. It writes code to animate text, charts, shapes and images. You can edit the result or ask Claude for changes. It doesn't use a video generation model to create realistic footage or people.

For Maya's report, the useful feature is being able to revise a specific number or its timing after the first draft. That matters when the report changes five minutes before the meeting, as reports occasionally enjoy doing.

Although this article belongs to a Claude skills series, the subject here is Anthropic's official Motion feature. It isn't an installation guide for a community animation skill or plugin with a similar name.

## Check access before planning the demo

Checked on 8 November 2026, Motion is in beta on **Team and Enterprise plans**. The [official admin guide](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans) says it's enabled by default on Team and disabled by default on Enterprise. Owners manage it under Organization settings → Artifacts; Enterprise roles can further limit access.

An eligible subscription therefore doesn't settle every access question. If Motion is missing, check the organization's settings and your role before searching for an installation command.

## Start with the numbers and one question

Maya's fictional report tracks how many people completed onboarding out of 100 who started in each quarter:

| Quarter | People who started | People who completed | Completion rate |
| --- | ---: | ---: | ---: |
| Q1 | 100 | 40 | 40% |
| Q2 | 100 | 55 | 55% |
| Q3 | 100 | 70 | 70% |

The question is narrow: how did the completion rate change from Q1 to Q3? It rose by 30 percentage points. The table doesn't tell us what caused the change, so the animation shouldn't credit a redesign, new emails or an especially motivational button.

Before requesting motion, settle that sentence. Otherwise the animation can become an attractive way to present a conclusion the data never supported.

The [getting-started guide](https://support.claude.com/en/articles/17454997-get-started-with-claude-motion) documents asking for an animation in chat, choosing Output → Motion, or starting from a Motion template in Artifacts. It recommends supplying your content, audience, destination and approximate duration.

An illustrative first prompt for this report:

```text
Create a 30-second animated explainer for an internal team meeting.
Use this fictional onboarding dataset:
Q1: 100 started, 40 completed.
Q2: 100 started, 55 completed.
Q3: 100 started, 70 completed.

Show three quarterly bars on the same 0–100% scale. Reveal them in
quarter order, then show the Q1-to-Q3 increase in percentage points.
Keep the counts and percentages readable. Use restrained motion and
leave time to read the final comparison. Label the data fictional.
Do not infer a cause for the change.
```

A shared zero baseline lets the bar lengths represent the rates consistently. Keeping all three quarters visible lets the audience compare them without remembering a bar that disappeared two scenes ago. Those are design choices in this proposed prompt, not verified output behavior.

## Give the revision a small, checkable job

Now introduce a correction: Maya's fictional Q3 count should be 68, not 70. The denominator stays at 100. The final rate becomes 68%, and the Q1-to-Q3 increase becomes 28 percentage points.

Motion supports changes through chat and direct editing, according to the [official guide](https://support.claude.com/en/articles/17454997-get-started-with-claude-motion). For this example, the follow-up would be:

```text
Correct Q3 to 68 completions out of 100 starts. Update its count,
percentage label, bar height and final comparison. The increase from
Q1 should now be 28 percentage points. Preserve the existing layout,
colors and timing. Keep the fictional-data label.
```

One corrected input has several visible consequences. Check each one: a label reading 68% above a bar still drawn at 70% would leave the report internally inconsistent. Also check that the final sentence says percentage points. Moving from 40% to 68% is a 28-point rise; calling it a 28% increase means something different.

```diagram
{"title":"Check every consequence of the corrected number","layout":"comparison","input":{"label":"Corrected source","detail":"Fictional Q3: 68 completions out of 100 starts."},"steps":[{"label":"Count and label","detail":"Display 68 completions and a 68% completion rate."},{"label":"Bar height","detail":"Place Q3 at 68 on the shared 0–100% scale."},{"label":"Final comparison","detail":"Show a rise of 28 percentage points from Q1's 40%."}],"caption":"Illustrative revision checklist, not a Claude Motion screenshot or an observed product result."}
```

The documentation describes focused edits, but this proposed example hasn't tested how faithfully a particular generation preserves everything else. Compare the revision with the previous version before treating it as ready.

## Review the animation, then export

Watch the proposed explainer from beginning to end. Could someone read the quarter labels before the next reveal? Does the final comparison stay visible? Does the first frame identify the sample data as fictional? Check the displayed values against the corrected Q3 count of 68 out of 100 and the final increase of 28 percentage points, including intermediate frames where labels move.

When satisfied, the documented download path is **Export → MP4**. [Claude's Motion guide](https://support.claude.com/en/articles/17454997-get-started-with-claude-motion) describes that export; this article supplies no rendered result or measured export quality.

Keep the editable artifact for later corrections and check the downloaded video separately before presenting it. Sharing the artifact also has its own access controls: [Anthropic's sharing guide](https://support.claude.com/en/articles/9547008-share-artifacts) says artifacts start private and external sharing on organizational plans depends on owner settings.

For a report like Maya's, the practical test is whether motion helps people follow the comparison. If the three-row table already answers the question immediately, it can stay a table. Use the animation when the order of explanation earns its thirty seconds.
