---
title: "Matt Pocock's Skills: Debug a Checkout Bug With Evidence"
seoTitle: "Matt Pocock's Claude Skills: Debug, Test and Review"
description: >-
  Follow one checkout bug through Matt Pocock's skills: reproduce the failure,
  test the written requirement, apply a small fix and review what changed.
seoDescription: >-
  Follow one checkout bug through Matt Pocock's skills: reproduce the failure,
  test the written requirement, apply a small fix and review what changed.
date: '2026-11-08'
category: Practical AI
tags:
  - Claude Code
  - Matt Pocock
  - Agent Skills
  - Debugging
  - Test-Driven Development
cover: /illustrations/articles/matt-pocock-claude-skills.png
coverAlt: >-
  Editorial illustration of diagnosis, a failing test, a fix with a passing
  rerun, and review against the specification.
coverWidth: 1200
coverHeight: 630
takeaway: >-
  Use the collection to connect a reproducible symptom to an independently
  justified test, a small fix and a review against the written requirement.
draft: true
---
Imagine a customer adds exactly $50 of merchandise to a cart. The banner promises free shipping from $50. Checkout adds a $5 shipping charge anyway. Apparently, the banner and checkout aren't on speaking terms.

You ask a coding agent to fix it. What should count as done?

[Matt Pocock's skills collection](https://github.com/mattpocock/skills) provides separate instructions for diagnosis, testing, review and other engineering work. You can combine the relevant skills around this bug without turning every task into a tour of the whole repository.

The checkout below is a hypothetical, unexecuted example. Its API and test names are illustrative; there are no measured tool results behind it.

## A collection of engineering instructions

Three skills carry this story: `diagnosing-bugs` establishes the failure and investigates its cause; `tdd` guides behavioral tests and small implementation steps; `code-review` checks the resulting change. These are instructions for an agent to follow. They don't supply a checkout implementation or establish that a particular model will follow them reliably.

For Claude Code, the [repository's installation instructions](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/README.md#installation-30-second-setup) currently give:

```bash
claude plugin install mattpocock-skills@claude-plugins-official
```

Then run `/setup-matt-pocock-skills` in the agent once per repository. Setup establishes project conventions such as where issues and domain documents live. Use one installation route per agent; the README warns that combining plugin installation with copied skills creates duplicates.

## Give the bug a requirement it can fail

Write down the checkout rule before asking the agent to judge correctness:

> Standard shipping costs 500 cents. It becomes free when the merchandise subtotal before discounts is at least 5,000 cents.

Agree to test the public `quoteCheckout` interface. It should exercise the real cart calculation and shipping decision. That public boundary is the test seam. It catches incorrect quotes, but it won't establish that the browser displays them correctly or that a payment provider charges the right amount.

The [TDD instructions](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/tdd/SKILL.md) explicitly require agreeing test seams with the user before writing tests. They also require expected values to come from an independent source. Here, the written rule gives us zero shipping at exactly $50.

This illustrative test expresses that requirement:

```typescript
test("shipping is free at the $50 merchandise threshold", async () => {
  const quote = await quoteCheckout({
    items: [{ unitPriceCents: 2500, quantity: 2 }],
  });

  expect(quote.shippingCents).toBe(0);
});
```

The assertion uses a known expected value. Repeating checkout's shipping formula inside the test would let both copies share the same mistake. The collection's [good and bad test examples](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/tdd/tests.md) explain this failure directly.

## Diagnose before changing the comparison

The [diagnosis skill](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/diagnosing-bugs/SKILL.md) starts by demanding a runnable feedback loop that can catch the reported symptom. It then minimizes the reproduction before ranking hypotheses and testing predictions.

In an actual checkout investigation, first run the test against the buggy implementation and capture why it fails. For this hypothetical symptom, a failure reporting 500 cents of shipping instead of zero would reproduce it. A missing import or broken test runner would fail for a different reason and would need fixing first.

Reduce the cart while preserving the failure. Then compare explanations: an exclusive threshold, a wrong subtotal entering shipping, or stale configuration. Inspect the values that distinguish those possibilities, changing one variable at a time.

Suppose that investigation confirms the subtotal is 5,000 and the condition is `subtotalCents > 5000`. Equality fails that comparison. The written requirement says equality qualifies, so the minimum fix is `subtotalCents >= 5000`.

```diagram
{
  "title": "One checkout bug, connected evidence",
  "caption": "An illustrative workflow. Each step supplies evidence needed by the next; no checkout run was performed for this article.",
  "layout": "flow",
  "input": {
    "label": "Reported symptom",
    "detail": "A $50 merchandise cart receives a $5 shipping fee."
  },
  "steps": [
    {
      "label": "Reproduce",
      "detail": "An agreed quote interface exposes the incorrect shipping amount."
    },
    {
      "label": "Investigate",
      "detail": "Minimize the cart, rank explanations and test their predictions."
    },
    {
      "label": "Fix and rerun",
      "detail": "Apply the smallest justified change and rerun the failing case."
    },
    {
      "label": "Review separately",
      "detail": "Check repository standards and the written requirement."
    }
  ],
  "output": {
    "label": "Bounded conclusion",
    "detail": "The verified shipping cases work; browser and payment behavior need their own checks."
  }
}
```

## Rerun the same case, then protect the boundary

After changing the comparison, rerun the unchanged failing test. Its passing result would support the fix for that case. Also rerun the customer's original cart scenario, including anything removed during minimization. The diagnosis instructions require both the regression test and original reproduction to be checked before completion.

Work through neighboring cases in separate cycles: 4,999 cents should still incur 500 cents shipping; 5,001 should incur zero. Their expected values come from the same requirement. A 5,000-cent cart discounted to 4,500 cents should also retain free shipping, because eligibility uses the merchandise subtotal before discounts.

Preserve the real shipping logic in these tests. The [mocking guidance](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/tdd/mocking.md) permits substitutes at system boundaries, such as an external payment API, while warning against mocking internal collaborators. Replacing the shipping decision itself would remove the behavior we're checking.

## Review standards and requirements separately

The [code-review skill](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/code-review/SKILL.md) compares a diff against a fixed Git reference and runs two independent review agents.

The Standards review checks repository conventions and a documented baseline of code smells. In this example, it might question a second shipping threshold scattered elsewhere. The Spec review checks the written requirement: did the change preserve the before-discounts subtotal, and does exactly $50 qualify?

A passing boundary test could still miss an incorrect subtotal rule. A tidy diff could still implement the wrong requirement. Keep the findings separate. If there's no spec, the skill reports that absence instead of inventing an intended behavior.

## Read the installed instructions when details differ

The [plugin manifest](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/.claude-plugin/plugin.json) checked on 8 November 2026 identifies version 1.3.2 at commit `4ae2317`. There's a terminology mismatch within that snapshot: the README describes red-green-refactor, while the actual TDD skill specifies a red-to-green implementation loop and puts refactoring in review. Follow the [individual skill's rules](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/tdd/SKILL.md#rules-of-the-loop) when applying that version.

For your next bug, keep the written requirement beside the reproduction. Ask for the failing evidence, the reason for the change and the passing rerun. Then review the diff against both the repository's standards and what the customer was promised.
