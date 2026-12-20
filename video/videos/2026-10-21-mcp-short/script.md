# Day 10 — APIs, sandboxes and MCP

25 October 2026. **Canonical revision 8 for preview revision 2.** User requested a conversational three-way comparison, less graphic text, and narration that explains the choice while illustrations demonstrate the work. The cost/token detour is removed. The opening gag stays. [Previous narration](history/script-r7.md).

## Opening visual

[Two browser tabs appear side by side. Use fictional pages for the gag.]

Tab 1 headline: “MCP is all you need.”

Tab 2 headline: “You don’t need MCP.”

[Both pages scroll down and reveal the same button.]

“BUY MY COURSE.”

[Brief pause. Cut to the comparison. Voiceover begins.]

## Voiceover script

Direct APIs, APIs through a sandbox, and MCP. Which one should an agent use?

If the job is something specific, like finding an invoice, a direct API tool is often enough. The model chooses the action. Your application checks it and makes the call.

Decagon describes this kind of support work with systems like Stripe.

Now, if the agent needs to work through a job in code, give it an isolated sandbox. It can run the code, check the result, and try again if something fails.

Lark uses E2B for this kind of testing.

MCP helps you connect the same tools to different AI apps. The server lists the tools it offers, and compatible clients can discover and call them through a standard interface.

Block uses Goose to connect to company systems through MCP.

These can work together. An MCP server can call an ordinary API underneath. A program running in a sandbox can call MCP tools too.

Start with a direct tool for known actions. Use a sandbox when the work needs code. Choose MCP when you want to reuse a tool interface across compatible apps.

Whichever combination you use, the application still enforces what’s allowed.

Follow for Day eleven.

## On-screen labels

- Opening: the exact two headlines and “BUY MY COURSE.”
- Comparison labels: API, Sandbox, MCP. Company names appear briefly during their examples.
- Inside the active illustration only: the invoice identifier, one tool/call, necessary error/result values. Clear the previous phase before revealing the next.
- Final decision: three short tool labels with their recognizable objects. Full narration captions remain in their separate lane.

## Source boundaries

- Decagon's public materials establish API integrations with systems including Stripe, billing-data access and subscription changes. They do not prove that a named deployed agent directly invokes Stripe's public API for both billing lookup and cancellation. The narration describes documented capabilities without asserting that exact implementation path.
- The Lark/E2B case study is published by E2B and quotes Lark's CEO. It directly supports isolated test sandboxes, generated/executed tests, API and browser interaction, and returned artifacts; it is a vendor/customer account, not an independent audit.
- Block's Investor Day transcript reports Goose integrations through MCP and internal employee use, including analysis/reporting work. The roughly 150-service count is omitted from narration because it is time-bound and unnecessary to the selection rule.
- Sandboxed execution is a runtime pattern, not a separate API protocol. Workflows can combine it with API tools or MCP.
- Context savings depend on tool definitions and response size. Code can reduce model-visible intermediate data, but this does not guarantee lower total cost; evaluate model tokens, runtime, API calls, latency and result quality.
- The security and approval statement applies to all three patterns. MCP and a sandbox do not automatically grant safe permissions.
