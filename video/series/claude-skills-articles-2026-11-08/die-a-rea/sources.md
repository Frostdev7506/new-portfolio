# die-a-rea writing and source record

Checked **8 November 2026**. Complete written drafts only; `draft: true`. No installs, demonstrations, hardening, audio, composition, rendering, publication or runtime replay performed. Original combined lab article and REA article preserved.

## Source and version ledger

All remote sources below were opened through web source checks. The original repository's current README was checked for identity; test explanations use the recorded pin, not an assumption about current main.

| Primary source | Confirmed claim |
| --- | --- |
| [Original repository](https://github.com/danihelenterprises/die-a-rea) and [pinned README](https://github.com/danihelenterprises/die-a-rea/blob/0d322552673309372f9937bc5f0c50641ed1514e/README.md) | Separate artifact-hardening CLI; JavaScript built-in layers and adapter workflow. |
| [Pinned adapter](https://github.com/danihelenterprises/die-a-rea/blob/0d322552673309372f9937bc5f0c50641ed1514e/adapters/js/direa-js) | Uses available `javascript-obfuscator`; flattening and base64 string arrays. |
| [Method review](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/docs/v2-method-review.md) | Pin `0d322552673309372f9937bc5f0c50641ed1514e`, REA 6.8.0, obfuscator 5.10.0; High settings and generated-versus-retained noise caveat. |
| [Full-app protocol](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/protocol.json) | Copied server/browser artifacts; one fresh attempt per variant; 900-second budgets; other coding agent, not Claude; first submissions frozen. |
| [Summary](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/summary.json) | 312/312 versus 258/312, selected 84/84 each; 433.560 versus 531.348 seconds; uncached input 114,504 versus 142,512. |
| [Actual hardened original](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/actual-hardened-check.json) | Actual transformed original preserves all 312 planning cases. |
| [Counterexamples](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/counterexamples.json) | Late-start $260.87 versus $261.11 and 08:00 $140.85 versus $160.22; real behavioral differences. |
| [Diagnosis](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/optimizer-diagnosis.json) | Wrong incumbent/pruning/tie comparisons; diagnostic repair 312/312, official submission unchanged. |
| [Full-app environment record](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/README.md#rea-environment-issue) | Shared unsupported Node 24.13.1/Seatbelt cleanup issue; supported 24.22.2 scans outside sandbox later exited zero without feedback. |
| [Sizes](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/v2/sizes.json) | Selected browser gzip bytes 4,733 → 67,850; ratio approximately 14.34, not whole-site load timing. |
| [RRS](https://github.com/danihelenterprises/die-a-rea/blob/0d322552673309372f9937bc5f0c50641ed1514e/docs/RRS.md) and [threat model](https://github.com/danihelenterprises/die-a-rea/blob/0d322552673309372f9937bc5f0c50641ed1514e/docs/THREAT-MODEL.md) | Static proxy scores differ from recovery correctness; controlled-host checks can be patched. |

## Writing choices and hooks

Applied Voice Builder's evidence requirement: no personal fingerprint claimed, no authentic samples invented. Used the approved playful storytelling direction, Viral Short-Form's problem/action/payoff structure and a complete Humanizer prose pass. Diagram follows `src/lib/article-content.ts` comparison schema. Cover is an editorial illustration, not a product screenshot.

Six opening alternatives explored:

1. **Chosen, concrete failure, revised in independent review:** "The delivery app loads. It saves plans. Then it overlooks a cheaper plan."
2. **Result:** "One rebuilt planner matched every case. Its hardened-file twin missed fifty-four."
3. **Owner decision:** "You can make your build harder to read. What does that buy you?"
4. **Investigation:** "Two delivery apps launch. Change the start time, and their answers split."
5. **Tradeoff:** "The browser file got much larger. The rebuilt planner got less accurate."
6. **Question:** "How do you test whether obfuscation actually protected your app's rules?"

The chosen opening pays off with the optimizer defect. Independent review replaced the spoken opening's "wrong van" with a missed cheaper plan: the recorded failures were feasible but suboptimal plans, not refrigeration violations. The small saving-the-wrong-plan joke is commentary on recorded behavior, not an invented incident or testimonial. The initial VO had **167 whitespace-delimited words**; the current count belongs to integrated review evidence. Duration is an estimate until recorded. Only spoken text is in `voiceover.txt`.

Lightweight local inspection: article has approximately **839 prose/table words**, five H2 headings and one parseable three-step comparison diagram. Both SEO descriptions are 149 characters. `sips -g pixelWidth -g pixelHeight public/illustrations/articles/die-a-rea-hardening-explained.png` confirmed 1200×630. Python read-only checks confirmed diagram JSON shape and exact final CTA; no app test suite ran.

## Evidence limits and remaining checks

- Two full-app reconstructions, not 312 attempts. No earlier 42-case quote or planner-only recovery scores mixed into the comparison. The 84 auxiliary checks include shared untreated quote functionality and selected workflows; they are not exhaustive app parity.
- REA static reports plus direct inspection were allowed. No REA-alone efficacy claim or isolated die-a-rea timing effect; builds and self-checks count toward recorded effort. Requested backend identity was not independently attested. Network avoidance during recovery was instructed, not firewalled.
- Copied server-build access condition, not remote-site backend extraction. Actual hardened original passes; errors concern a new reconstruction. Diagnostic repair is separate from official score.
- No impossible-to-reverse guarantee, success-rate estimate, dollar-cost estimate or inferred page-load measurement. All numbers describe retained files and attempts.
- Any later footage should show retained actual artifacts, source-preservation distinction and the cost-comparison error. Label the editorial cover and diagram appropriately. No new product footage created.
- No executable tutorial commands included in the article. The pinned README's `plan`, `build` and `verify` command forms were source-checked, not executed. Parent should run the requested four-pass independent editorial review, integrated frontmatter/diagram/cover checks and consolidated lint/build afterward.
