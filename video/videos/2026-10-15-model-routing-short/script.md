# Day 5 — Model Routing Explained

Recording script v5 · 15 October 2026 · 193 spoken words · Parts 2 and 3 use the user's exact wording

Estimated 97–122 seconds at 95–120 words per minute, before longer pauses; final timing needs a recorded read. `//` marks a short pause; part labels and the interview notes below are not spoken.

**PART 1**

If your AI agent uses its most expensive model for every request, you could be wasting money. //

The fix? Model routing. //

A cheaper model may be enough for simple tasks like fixing a typo. //

Choose based on the task and tested model capability. //

README typos could go to lightweight models; complex debugging to models evaluated for that work. //

**PART 2**

There are two main approaches. //

First, **Pre-call Routing**: deciding *before* generation using rules or a trained classifier. //

Second, **Cascading**: trying a cheap model first, validating the output, and escalating only if it fails. //

How do you validate it? //

Run an A/B test on held-out production traffic. //

Compare your router against a baseline of *always* using the most capable model. //

Track three critical metrics: answer quality, cost per successful task, and end-to-end latency—including routing, validation, and any retries. //

**PART 3**

But be careful with cascading. //

Validators can miss edge cases, resulting in extra model calls that add both cost and latency. //

Top systems combine both: use pre-call routing for obvious cases, and cascade for ambiguous ones. //

The goal of model routing is to meet your quality and latency targets at the lowest total cost. //

Follow for Day 6. //

---

Production note: show the brief “AI Engineering · Day 5” identity over the continuing example after the opening action begins. Full English captions stay; graphic copy is limited to the current request and necessary short labels. No spoken welcome or separate intro scene is planned.

## Interview follow-up notes — not narration

These are practice questions and engineering recommendations, not a claim about a universal interview rubric.

1. **How do you choose the routing signals?** Start with required capabilities, such as context size, tool support and input modality. For eligible models, use evaluated task type or a learned prediction of relative quality. Prompt length can estimate token cost or context fit; it is not a reliable difficulty label by itself. A task classifier needs a tested task-to-model mapping; identifying the category does not establish which model answers it best.
2. **How do you evaluate the router?** Keep representative test requests separate from both training and threshold tuning. Compare against always using each candidate, especially the stronger baseline, and against a simple rule policy. Check success within each task category so an overall average does not hide failures. Define success in advance—for coding, relevant tests plus review. Cost per successful task means total measured spend, including failed attempts, divided by successful tasks over the same workload; report success rate alongside it. Measure complete-request latency, including routing, validation and retries; p95 shows the slower end of user experience. These metrics are proposed for this design, not benchmark results.
3. **What happens on uncertainty or failure?** Before generation, a policy can select a more capable eligible model when the route is uncertain. After generation, a failed check can trigger escalation. These occur at different stages; neither guarantees correctness. Bound retries and handle final failure explicitly. A service timeout needs a separate availability policy and may not be solved by choosing a more expensive model.
4. **How would you set a routing threshold?** Tune it on validation data to meet the application's quality and latency targets, then evaluate on the held-out test set. A score predicting that model B will outperform model A is not the probability that B is correct. There is no universal threshold; monitor errors and retest after model or traffic changes.
5. **Is routing the same as a cascade?** For this explanation, pre-call routing selects one answer-generating model before its output exists. A cascade generates with one model, assesses the output, and may call another. Cascades can sit within a broader routing system; the distinction is the decision stage and number of possible generation calls, not two mutually exclusive product categories.

Technical basis: [Anthropic's routing workflow](https://www.anthropic.com/engineering/building-effective-agents#workflow-routing), [RouteLLM paper](https://arxiv.org/html/2406.18665v4), [FrugalGPT's cascade design](https://arxiv.org/abs/2305.05176), [AutoMix on noisy verification](https://arxiv.org/abs/2310.12963), and [Amazon Bedrock routing documentation](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html), checked on 15 October 2026. The coding requests remain illustrative, not benchmark results. “Stronger” means better evaluated performance for the relevant tasks; price or size alone does not establish it. Specific evaluation and operational recommendations above are design choices, not guarantees attributed to a source.

Review note — not narration: “Top systems” is supplied wording without supporting deployment evidence. A validator missing an error need not trigger extra model calls. Flag both for technical review; retain the exact supplied speech.
