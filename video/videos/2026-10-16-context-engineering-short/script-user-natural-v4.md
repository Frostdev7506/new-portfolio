# Context Engineering — Day 6

User-supplied natural draft · 16 October 2026 · v4

The user supplied the narration below as the more natural direction. Wording is preserved verbatim. This is the latest voice/structure preference; recording and production approval are not inferred. The earlier [v3](script.md) remains as history and supporting notes. Technical suggestions are separate from this narration.

## Narration

When you open ChatGPT or Claude, what you prompt is not what the model receives.

It goes into an input the app builds around it: instructions, background facts, earlier messages, and the tools it's allowed to call.

All of that together is the context.

The model can only work with what's in that input. Leave out a fact it needs, and it can't use it reliably — even if that fact exists somewhere in your system.

So the real job isn't writing a clever prompt. It's deciding what information the model gets, at every step.

That's context engineering.

Say a customer asks: can I return it?

If your app only forwards that query, the AI has nothing to work with — so it should ask which order.

So your system fills in the gaps: it adds their earlier message, their recent orders — let's say five — and the return policy that applies to them.

And it leaves out the promotions and other customers' orders — irrelevant, and they only add noise.

Same model, same query. Now the AI can answer: those qualify for a return.

That's the engineering part: deciding what goes in and what stays out.

When a conversation gets long, you summarize the older parts and keep what still matters.

When the model needs a fact it doesn't have, you can give it a tool to fetch it.

Either way, the decision happens before the model answers.

More context isn't automatically better. A bigger window gives you room, but it doesn't guarantee the model uses all of it well.

So keep what the task needs, and test it.

Context is everything you give the model to work with. Context engineering is deciding what it gets.

Follow for Day 7.

## Review status — not spoken

Natural voice and structure are user-provided. Suggested factual refinements remain separate and are not silently applied: distinguish missing application data from the model's learned knowledge; identify the relevant order and eligibility facts before the return conclusion. The example remains illustrative, with no model experiment or processed refund. Any eventual production should use this latest draft as the voice reference rather than restoring the earlier H2 opening automatically.

Independent review proposed these three local edits, not yet applied to the narration:

1. “But facts about your customer or your system need to reach the model. Leave one out, and it can't reliably use it.” This scopes the claim to application facts rather than denying learned knowledge.
2. “It adds their earlier message identifying the unopened headphones, the matching order delivered ten days ago, and a policy allowing unopened headphones back within thirty days.” This supplies the identity and conditions needed for the example's conclusion; five recent orders alone do not.
3. “When the model needs a fact it doesn't have, it can call a tool. Your app adds the result to its next input before it answers.” Tool availability and the returned fact are distinct.

Grounding: [episode research](RESEARCH.md). The larger-window qualification is accurate as written. No narration rewrite or production was performed during this review.
