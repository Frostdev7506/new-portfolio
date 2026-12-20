# Context Engineering — Day 6

Tightened draft · 17 October 2026 · v5 · **172 spoken words**

Requested revision: remove redundant wording from the [user's natural draft v4](script-user-natural-v4.md), preserving its conversational direction. This is the latest proposed narration; no recording or production approval is inferred.

## Narration

When you type into ChatGPT or Claude, your message is only part of what the model receives.

The app can add instructions, earlier messages, relevant facts and tools. Together, that’s the context.

Choosing what goes into it at each step is context engineering.

Say a customer asks, “Can I return it?”

On its own, that question doesn’t tell the AI which order they mean.

Your app adds their earlier message about unopened headphones and the matching order, delivered ten days ago. The policy for that order allows unopened headphones back within thirty days.

Now the AI can answer: “Yes, those qualify for a return.”

Promotions and unrelated orders stay out.

As the conversation grows, you can summarize older messages while keeping important details.

If a fact is missing, the model can call a tool. The app adds the result to its context before it answers.

But a bigger context window doesn’t guarantee a better answer. Keep what the task needs, and test whether the model uses it correctly.

Follow for Day 7.

## Editorial notes — not spoken

- The earlier narration contains 287 spoken-word tokens; this version contains 172, a reduction of 115 (40%). Counts include only whitespace-delimited tokens containing a letter or digit, excluding standalone punctuation. Recording determines duration.
- Define context and context engineering once. Remove the repeated “real job,” “engineering part” and closing definitions, plus the extra before-answer transition.
- Let the example demonstrate missing information instead of repeating an abstract explanation. Replace five unidentified orders with one item, its stated condition, delivery age and applicable policy.
- Correct the opening to “only part” of the input and retain the distinction between an available tool and its returned result. These refinements follow the [existing research](RESEARCH.md) and v4 review notes.
- The headphones, delivery age, policy and response are fictional teaching details. The response illustrates eligibility, not a processed return or a measured model result.
- Independent editorial review agreed on the repeated definitions, redundant transition and final recap as cuts. Text was reviewed for logical continuity; no recorded read, muted visual comprehension, motion synchronization or audio-quality review exists yet.
