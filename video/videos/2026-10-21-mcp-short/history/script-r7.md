# Day 10 — APIs, sandboxes and MCP

24 October 2026. **Draft revision 7 for user review.** This version opens with the user's two-tab course gag, then compares direct API integrations for known actions, sandboxed code for executable workflows, and MCP for standardized tool discovery and calls. Script and visual directions only; no recording, preview, render or publication has been created.

## Opening visual

[Two browser tabs appear side by side. Use fictional pages for the gag.]

Tab 1 headline: “MCP is all you need.”

Tab 2 headline: “You don’t need MCP.”

[Both pages scroll down and reveal the same button.]

“BUY MY COURSE.”

[Brief pause. Cut to the comparison. Voiceover begins.]

## Voiceover script

Direct APIs, APIs through a sandbox, and MCP. Here’s what each does, when it fits.

Start with a direct integration when the task is a known action.

Decagon describes support agents using API integrations with systems like Stripe to read billing data and change subscriptions.

The model selects a supported action. The application validates it, runs the integration, and returns the result.

That works well for a narrow task like finding an invoice.

But what if the agent needs to write tests, run them, inspect a browser, and repair a failure?

Lark runs AI-generated tests in isolated E2B sandboxes. Its agents call APIs, use browsers, execute tests, and return logs and screenshots.

Choose sandboxed code when the work needs executable steps or data processing. It can combine calls and reduce intermediate results before sending them back to the model. Python is one option, not a requirement.

For reusable tools across AI clients, consider MCP: Model Context Protocol. Also consider it when a maintained server already supplies the tools you need.

Block says employees use Goose with MCP-connected company services for internal work, including data analysis and reporting.

MCP standardizes how compatible clients discover and call tools. The server can still use ordinary APIs underneath. A sandbox can call MCP tools too.

What about tokens? Don’t load a full API specification or huge tool catalog when only a few tools are relevant. Process bulky data outside the model and return concise results with evidence. MCP is not automatically cheaper; runtime and API calls still cost.

So: known action, direct tool. Executable workflow, sandbox. Reusable tool interface, MCP.

All three can check results and decide the next step. All three need enforced permissions, validation, and approval for sensitive actions.

Follow for Day eleven.

## On-screen labels

- Decagon → known business actions
- Lark → isolated execution and testing
- Block / Goose → MCP-connected company tools

## Source boundaries

- Decagon's public materials establish API integrations with systems including Stripe, billing-data access and subscription changes. They do not prove that a named deployed agent directly invokes Stripe's public API for both billing lookup and cancellation. The narration describes documented capabilities without asserting that exact implementation path.
- The Lark/E2B case study is published by E2B and quotes Lark's CEO. It directly supports isolated test sandboxes, generated/executed tests, API and browser interaction, and returned artifacts; it is a vendor/customer account, not an independent audit.
- Block's Investor Day transcript reports Goose integrations through MCP and internal employee use, including analysis/reporting work. The roughly 150-service count is omitted from narration because it is time-bound and unnecessary to the selection rule.
- Sandboxed execution is a runtime pattern, not a separate API protocol. Workflows can combine it with API tools or MCP.
- Context savings depend on tool definitions and response size. Code can reduce model-visible intermediate data, but this does not guarantee lower total cost; evaluate model tokens, runtime, API calls, latency and result quality.
- The security and approval statement applies to all three patterns. MCP and a sandbox do not automatically grant safe permissions.
