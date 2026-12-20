# Matt Pocock skills: editorial sources and limits

Checked **8 November 2026**. Scope: written blog and companion spoken script for week four. No skills installed, checkout demonstration run, audio generated, video rendered or content published.

## Primary sources

Source snapshot: GitHub API resolved upstream `main` to **`4ae2317ddb22b046e26455e4f9c9b3aaaf62212d`** during research. The article uses commit-pinned links so a future update does not silently change the referenced instructions.

- [Original repository](https://github.com/mattpocock/skills) and [snapshot README](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/README.md): collection of composable skills; current Claude Code install command; one installation route per agent; setup once per repository. The install command is quoted from source and was **not executed**.
- [Plugin manifest](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/.claude-plugin/plugin.json): version **1.3.2**. This is the manifest version at the checked commit, not a claim that every cached or copied skill equals this snapshot.
- [Setup instructions](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/setup-matt-pocock-skills/SKILL.md): prompt-driven repository configuration for issue tracking, triage vocabulary where applicable, glossary and ADR location; requires exploring actual repository state. Not run for this article.
- [Diagnosing bugs](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/diagnosing-bugs/SKILL.md): exact-symptom runnable feedback loop before theories; reproduce and minimize; ranked falsifiable hypotheses; targeted instrumentation; regression test at a correct seam before fix; rerun original scenario and cleanup. The article condenses this process; it does not claim the fictional investigation completed these stages.
- [TDD instructions](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/tdd/SKILL.md): public behavioral interface; user-agreed seams; independently grounded expected values; one red-to-green vertical slice per cycle; minimal implementation; refactoring at review. The local installed 1.3.2 TDD file was read and matches the inspected upstream TDD text.
- [Good and bad tests](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/tdd/tests.md): public checkout example, implementation-coupled tests, tautological expected values and independent known literals.
- [Mocking guidance](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/tdd/mocking.md): mock at system boundaries, preserve internal collaborators; external payment API is a listed boundary example.
- [Code review](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/code-review/SKILL.md): fixed-reference diff, separate parallel Standards and Spec agents, repository conventions plus smell baseline, missing-spec reporting. These are review axes, not two test suites or a guarantee of independent correctness.

## Version and claim boundaries

- The snapshot README uses “red-green-refactor” and says the agent “fixes the test”; actual TDD instructions require a failing test followed by minimum implementation and explicitly place refactoring outside the red-to-green loop. The article follows the individual instructions. Do not use the README wording to suggest changing a justified assertion merely to make it pass.
- No claim of model-quality guarantees, bug elimination rates, speedup, popularity or measured engineering improvement. The skills specify a discipline; source inspection alone does not show compliance or effectiveness.
- Installation behavior is current README guidance for Claude Code. Copied skills, older plugin versions and future updates may differ; inspect the installed file before relying on exact process details.
- The quote API, merchandise rule, test code, failure amount, root-cause branch, fix and expected reruns are **invented, unexecuted teaching examples**. The article and script explicitly say so. No test command or terminal transcript is fabricated.
- The hypothetical rule is integer cents: merchandise subtotal **before discounts** at least 5,000 yields zero shipping; lower values yield 500 cents. The literal expected result comes from that written rule. The test checks the quote boundary, not UI rendering or actual payment charging.
- Cover is an editorial illustration at `/illustrations/articles/matt-pocock-claude-skills.png`, supplied as 1200×630. It is not a screenshot or tool-run evidence.

## Hook exploration

Chosen: **situational story / expectation mismatch**. “Imagine your cart hits fifty dollars. The banner promises free shipping. Checkout adds five dollars anyway.” Immediate concrete failure; closes with a test and review process for the same shipping rule. The joke targets disagreeing software components.

Five alternatives explored (editorial options, not reported incidents):

1. **Consequence:** “A five-dollar shipping bug can hide inside a perfectly tidy patch.” Payoff: separate code standards and requirement review.
2. **Direct developer call-out:** “If your checkout fix has no failing test, what did it fix?” Payoff: exact-symptom evidence; avoid implying every task needs this full process.
3. **Question:** “Does free shipping start at fifty dollars, or fifty dollars and one cent?” Payoff: inclusive threshold grounded in the requirement.
4. **In the middle of the action:** “The test expects zero shipping. Checkout returns five dollars.” Payoff: diagnose before editing; must be explicitly hypothetical.
5. **Method reveal:** “Give the coding agent the shipping rule before you let it rewrite checkout.” Payoff: independent expected values and review against the rule.

## Writing and production notes

- Applied Voice Builder's source requirement: no genuine personal writing samples or verified voice fingerprint supplied; used the approved conversational, playful storytelling target. Existing generated scripts were not treated as authentic voice samples. Read Voice Builder plus samples and analysis references; no new personal `voice.md` fabricated.
- Applied Viral Short-Form with hooks, retention, formats, platform, metrics/honesty and script/checklist references. Six total opening angles; kept one causal story and the exact required ending. No algorithm or retention claims imported into the article.
- Applied Humanizer to complete article and script: removed repeated slogans, forced contrasts and inflated skill outcomes; retained causal details, citations and explicit example scope. Text-only cadence review cannot establish recorded delivery or audience understanding.
- Script is **157 whitespace-delimited words after independent review**, within the 140–170-word target for a planned 60–75-second slot. Review made the before-discounts rule explicit. No recording exists, so duration remains an estimate. Canonical script contains spoken text only and ends “Follow for the next Claude skill.”
- Future footage, if separately authorized: visibly label the staged checkout; show the actual initial failing behavior, unchanged assertion, targeted comparison fix, same passing test and original cart rerun; review Standards and Spec as separate results. Do not manufacture green terminal output. Current task authorizes no demonstration or footage production.
- Parent checks: parse frontmatter and diagram, confirm cover dimensions/path and alt, count spoken words, run independent four-pass editorial review across all five topics, then consolidated repository verification. No lint/build/tests run by this writing agent.
- Lightweight writing checks: six H2 headings; one JSON diagram with four steps; both descriptions are 149 characters; cover PNG exists; required spoken ending matches. Article is approximately 1,006 words with link targets excluded, before integrated editorial review.
