---
title: 'REA vs die-a-rea: We Tested a Next.js Dispatch App'
seoTitle: 'REA vs die-a-rea: A Next.js Reverse Engineering Test'
description: >-
  We rebuilt a Next.js app from original and die-a-rea-protected files. The
  protected reconstruction took longer and got 54 of 312 plans wrong.
date: '2026-11-06'
category: Practical AI
tags:
  - REA
  - Reverse Engineering
  - Next.js
  - Application Security
  - AI Agents
cover: /illustrations/articles/rea-hardening-nextjs-full-app.png
coverAlt: >-
  One full-app reconstruction per build: the original matches 312 of 312
  dispatch cases, while the hardened reconstruction matches 258 and takes
  longer.
coverWidth: 1200
coverHeight: 630
takeaway: >-
  In our full-app pair, die-a-rea made reconstruction slower and less accurate:
  258/312 correct dispatch plans versus 312/312, taking 8:51 instead of 7:14.
  Both apps ran, but the protected reconstruction was not behaviorally
  equivalent.
draft: true
---
Suppose you have spent months building an app. Someone gives its compiled files to an AI agent and asks it to recreate the part that makes your product useful. Can an obfuscation tool make that work meaningfully harder?

That is what we wanted to test with **REA, short for Reverse Engineer Anything**, and **die-a-rea**, a separate tool designed to make software harder to analyze.

A basic form would not tell us much. An AI could reproduce the screen and invent a reasonable calculation without understanding our implementation. So we built a full-stack Next.js dispatch app: a small delivery network, different vehicles, deadlines, road closures, medical shipments and a database that prevents double-booking.

Then we kept an original build, hardened a copy, ran REA on both, and gave fresh AI sessions the compiled evidence. We first asked for the planner function, then ran a separate follow-up asking for the complete app: interface, APIs, calculations and SQLite workflows.

**In the full-app comparison, the reconstruction from protected files took longer and returned wrong plans in 54 of 312 cases. The reconstruction from original files matched all 312. Both apps launched and passed the selected validation, booking and persistence checks.**

| Full-app result             | From original build | From hardened build |
| --------------------------- | ------------------: | ------------------: |
| Correct dispatch plans      |             312/312 |             258/312 |
| Other HTTP and state checks |               84/84 |               84/84 |
| Attempt completion time     |                7:14 |                8:51 |
| Uncached input tokens       |             114,504 |             142,512 |

That is one reconstruction attempt per build under the same 15-minute limit. It is a concrete failure of behavioral recovery in the protected attempt, alongside extra observed effort. It does not establish that another attempt could never recover the app. Our earlier planner-only runs, described below, did recover the protected calculation successfully.

The [companion repository](https://github.com/Frostdev7506/rea-hardening-lab) contains the application, exact compressed inputs, settings, submitted reconstructions and scoring reports. We ran these tests on 6 November 2026. Here is what we asked the tools to do, what changed, and where the reconstructed app went wrong.

## What REA does

An LLM can guess what a shipping app might do from a screenshot. Reverse engineering asks a different question: what does this particular program actually do?

[REA](https://github.com/morluto/rea) gives an AI agent tools for investigating software. Depending on the target and available engines, that can involve inspecting files, identifying functions and dependencies, following relationships in compiled code, or investigating runtime behavior. It exposes a CLI and an MCP server. If MCP is new to you, think of it here as an interface through which an AI application can discover and call REA's tools.

For this experiment, we used **REA's static JavaScript analysis**. Static means it reads the code without running the application. It produces evidence about the files and relationships it can identify. The recovery agent can inspect that evidence and the compiled files, investigate further, and write a replacement implementation.

Those are separate jobs. A REA report is not itself a rebuilt app. We measured the scanner's output and the agent's recovered behavior separately. This was a test of one JavaScript workflow, not every engine or capability supported by REA. The [official installation guide](https://github.com/morluto/rea/blob/main/docs/installation.md) describes the available setup paths.

## What die-a-rea adds

[`die-a-rea`](https://github.com/danihelenterprises/die-a-rea) works on the files produced by a build. Its goal is to increase the work an analyst must do to understand them.

For our JavaScript files, the pinned version combined several things:

- **Obfuscation:** transform readable operations and string lookups into less direct code while preserving behavior.
- **Decoys:** add functions and strings that can send an analyst down irrelevant paths.
- **Analysis padding:** generate extra material intended to consume scanning or reading effort.
- **An authorization notice and prompt gate:** include text an automated analyst might encounter.
- **A runtime guard:** observe certain analysis conditions in the running environment.

The actual JavaScript transformation comes partly from `javascript-obfuscator`. In this version, the adapter enables control-flow flattening and base64-encoded string arrays. Control-flow flattening makes the order of operations harder to follow. String arrays move text into a table and replace direct strings with lookups. Base64 changes representation; an analyst who recovers the decoder can read the values again.

There is an important distinction in the project's [threat model](https://github.com/danihelenterprises/die-a-rea/blob/0d322552673309372f9937bc5f0c50641ed1514e/docs/THREAT-MODEL.md): someone who controls the execution environment can inspect runtime values and modify checks. The tool is trying to raise analysis cost. “An analyst eventually recovered it” is therefore not enough, by itself, to conclude that the tool did nothing.

We needed to measure both **correctness recovered** and **effort spent**.

## The app: one morning delivery batch

Dispatch Lab has eight locations connected by twelve roads. Three couriers must handle six shipments, with an optional seventh shipment that is more urgent.

![Dispatch Lab shows a delivery network, three courier routes, shipment constraints and the computed dispatch plan.](/illustrations/articles/rea-hardening/dispatch-lab.webp "The actual Next.js application used in the V2 experiment")

The vehicles are deliberately different:

| Courier      | What makes it different?                                                                       |
| ------------ | ---------------------------------------------------------------------------------------------- |
| Sprinter van | Carries up to 18 kg, can carry batteries, and can visit four shipment stops.                   |
| Coldbox van  | Carries up to 10 kg, keeps medical shipments refrigerated, and can visit three shipment stops. |
| Cargo bike   | Carries up to 5 kg, visits two shipment stops, and can use a road the vans cannot.             |

Each vehicle also has a shift limit, a travel-speed factor, a fixed trip charge and a charge per minute. Each shipment has a weight, a ready time, a deadline and a service duration. A delivery is late if service finishes after its deadline, even if the courier arrived beforehand.

Every courier must return to the depot. Waiting, unloading and the journey back all matter. Choosing the shortest road for each delivery separately does not necessarily produce the best plan for the whole fleet.

### Follow the normal plan

At 09:00, with every road open and all three couriers available, the planner delivers all six shipments. The fleet cost is **$54.83**:

| Courier    | Delivery order                  | Return time | Trip cost |
| ---------- | ------------------------------- | ----------- | --------: |
| Sprinter   | Westgate → North market → Ridge | 10:20       |    $17.57 |
| Coldbox    | Hospital → East clinic          | 10:46       |    $31.21 |
| Cargo bike | Docks                           | 09:38       |     $6.05 |

Take the Sprinter route. Its trip lasts 80 minutes. The private tariff is a 317-cent fixed charge plus 18 cents per minute:

```text
317 + (80 × 18) = 1,757 cents = $17.57
```

The other two trips bring the total to $54.83. These coefficients are fictional, but exact. A plausible-looking dispatch clone that picks different prices has not recovered our app's behavior.

### Change one constraint

Now close the river bridge. All six shipments can still be delivered, but the Sprinter takes a detour and returns at 11:00. The fleet cost becomes **$62.03**.

Remove the Coldbox instead. The other vehicles cannot keep the two medical shipments refrigerated, so both remain unassigned. A cheaper route is not a valid substitute for a missing capability.

Finally, add the urgent medical kit. It needs the refrigerated van and has a tight delivery window. The three medical shipments weigh 11 kg together, exceeding that van's 10 kg capacity, and their time windows also constrain which combinations work. The best plan serves the urgent kit and the East clinic shipment, leaving the Hospital shipment, P106, unassigned.

That plan costs $54.37 to run and incurs a $95 missed-service penalty:

```text
Fleet cost                  $54.37
Missed-service penalty      $95.00
Planning objective         $149.37
```

The **planning objective** is the number the solver minimizes: fleet cost plus penalties for shipments it cannot cover. It is not a customer invoice. The different penalties encode the fictional business's cost of missing each delivery.

This is the behavior we wanted an AI reconstruction to reproduce: routes, timing, capacity, vehicle compatibility, exact costs and the tradeoffs between shipments.

## The full-stack part matters too

The browser lets us change the scenario, inspect routes and compare saved drafts. Next.js route handlers compute the authoritative plan. SQLite stores drafts and committed dispatches.

Committing a plan reserves both its shipments and its couriers. If two drafts need the same courier, only one can commit, even if they contain different shipments. Retrying an already successful commit returns the same saved result. Replanning the batch excludes resources already dispatched.

We found and fixed a real double-booking bug while reviewing this workflow before the evaluation. That is why checking the running app matters: a complicated-looking map would not have caught it. The [state audit](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/docs/test-audit.md) records the fix.

Our first V2 recovery target was a standalone planner function, including already reserved resource IDs. That established whether the calculation could be recovered, but it did not establish that an independently rebuilt app worked. We therefore added a separate full-app comparison. The two stages have different tasks and case sets; their scores are kept separate throughout this post.

## What the analyst was allowed to see

There are two very different situations for a web app:

| Situation                         | Available evidence                                                                     |
| --------------------------------- | -------------------------------------------------------------------------------------- |
| Someone opens your website        | Downloaded browser JavaScript, rendered content and observable requests and responses. |
| Someone obtains your server build | Compiled server code and the rules included in those files.                            |

Our recovery experiment used the second situation. Each session received four compiled chunks: the browser page, the planner API route, the saved-plan API route and the server-rendered page. Capturing related files matters because a build can repeat useful logic in more than one place.

Neither stage supplied our TypeScript source, tests or expected outputs. In the planner-only stage, the analyst received the public network model, function contract and matching precomputed REA reports. In the full-app stage, each session had to run REA itself and rebuild the app from compiled chunks, shared CSS and reference screenshots. No queries to the original live app were allowed. Filesystem checks denied the repositories, hidden reference and peer attempt; network avoidance during reconstruction remained an instruction, rather than an enforced firewall.

The application source was already public by V2. The reference cases were newly generated and hidden during these attempts. This is a controlled artifact-recovery exercise with access restrictions, not a claim that the target had never been published or could not have appeared in prior model data. Full containment details are in the [recorded protocol](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/v2/recovery-protocol.json).

Nothing in these results demonstrates that REA downloaded our backend from a public URL. The browser receives public capabilities and computed results; the private pricing and penalty coefficients are server-side.

## Why we redid the first experiment

Our first version was Parcel Lab, a shipping quote form with interacting pricing and calendar rules. Both recovered functions matched 42 reference cases. That result was real, but our initial interpretation asked too much of it.

The first run used reduced noise and disabled the prompt gate. It had one attempt per build, and we did not have a reliable token or cost comparison. We also found two harness issues: the scorer could exit successfully after mismatches, and a broad Git ignore rule had excluded the retained input artifacts from the initial public commit.

We fixed both issues and independently reproduced the old 42/42 scores. There was no evidence that the JavaScript adapter had been skipped. The correction was to the method and verdict: **successful recovery did not establish whether die-a-rea increased recovery effort.**

V2 uses the more complex app, full default protection settings, repeated attempts, fresh held-out cases and recorded usage. The old quote app remains at `/quote`; its results are kept separately from V2.

## The settings we actually tested

We pinned REA **6.8.0**, `javascript-obfuscator` **5.10.0** and die-a-rea commit `0d322552673309372f9937bc5f0c50641ed1514e`. The app used Next.js **16.4.5** and Node **24.22.2**. All four adapter calls reported a successfully obfuscated file, and every selected file's hash changed. We checked those completion records because a successful host build alone can hide a skipped or failed adapter.

For die-a-rea, we used the **High** profile with the pinned version's full default randomization and tarpit settings:

| Setting                            | V2 configuration |
| ---------------------------------- | ---------------: |
| Generated decoy functions per file |              200 |
| Generated decoy strings per file   |              500 |
| Depth setting                      |                3 |
| Requested padding per file         |          128 KiB |
| Honeypots per file                 |               25 |
| Prompt gate                        |          Enabled |
| Authorization notice               | Upstream default |

The default decoy-file count does not create extra sibling files for these single-file targets. We checked the actual path through the tool, rather than assuming every default applied to every target kind.

We also found that changing High to “paranoid” would not automatically increase all JavaScript-obfuscator settings. At this revision, the adapter uses fixed engine options. The [method review](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/docs/v2-method-review.md) links the exact implementation.

Another detail is easy to miss: requested padding is not necessarily retained padding. The adapter can remove generated comments during obfuscation. Some noise counters are collected before that step, while final file size is measured afterward. We therefore report the final files and actual behavior, rather than interpreting generated-noise counts as a measured barrier.

The build seed fixes the Rust-generated material, but it is not forwarded to the external JavaScript engine. We hardened once, retained those exact bytes and recorded SHA-256 hashes. Every recovery attempt for a variant received that same snapshot.

## First check that hardening preserved the app

A syntax check can pass even when an exported handler or runtime dependency has broken. We replaced all four selected chunks in a separate standalone Next.js runtime and started it with a separate SQLite database.

Both builds passed all **417 frozen scenarios without pre-reserved resources** through the real planner API. For these preservation checks, we compared the complete deterministic plan with the original result, including its chosen paths and stop order.

The separate workflow checks covered competing commits, retrying the winner, reloading saved plans, excluding dispatched resources, conflicting couriers with disjoint shipments, and rejecting malformed or forged requests. In Chrome, the hardened app could plan, replan for the urgent kit, dispatch and restore the committed state after reload.

So a recovery result here is not explained by having tested an unusable hardened app. The [runtime evidence](https://github.com/Frostdev7506/rea-hardening-lab/tree/main/evidence/v2) contains the API records and browser capture.

## Stage one: recovering the planner function

Before recovery began, we froze **768 cases** and recorded their hash locally. This was not an externally timestamped preregistration. The set covered every fleet subset, urgent mode, selected boundary start times, randomized closure combinations, disconnected routes and already reserved resources.

Those rows contain **767 distinct inputs**; one generated input is duplicated. We retained and disclosed it rather than changing the frozen set. Also, 458 cases correctly produce no deliveries, so this is not 768 difficult routing puzzles. There are 310 cases with deliveries, including 116 using multiple courier routes. Empty and infeasible plans still have to classify shipments and calculate the correct penalties. The evidence includes the case composition and deduplicated scores.

Each candidate had to export:

```js
planDispatch(scenario, {
  shipments: [], // shipment IDs already reserved
  couriers: []   // courier IDs already dispatched
})
```

The replacement had to contain its own recovered constants and logic. Importing the original artifact, reading a database or calling the original API would not satisfy that contract. Candidate modules were evaluated without imports or Node process/filesystem globals, with execution time limits.

The grader checked the roads actually traversed, vehicle access, stop times, service completion, return time, loads, unique resource use and complete classification of shipments. It recomputed costs and penalties from trusted data. A candidate could not pass by merely returning the expected total with an impossible route.

We also independently checked the optimal objective for all 768 cases. That second solver used Floyd–Warshall for travel distances, route-prefix enumeration and dynamic programming to combine disjoint assignments. It did not call the application's solver. This audit was added after the reference was frozen; neither the inputs nor expected answers changed.

Recovery scoring accepted an equally optimal feasible plan with a different route or courier tie-break. The regression tests include such a tie, as well as forged totals, wrong travel, duplicate shipments and incorrect timing.

For effort, we ran three fresh sessions per build in a fixed order: original, hardened, hardened, original, original, hardened. Each had the same prompt, contract and eight-minute ceiling. Runs were serialized. We retained the first final candidate from each session and gave no scoring feedback or opportunity to repair it.

The requested model configuration was `gpt-6.1-sol`, high reasoning, through Codex CLI 0.153.4. The CLI reported missing model metadata, so we can attest to matching requested settings, not independently verify the backend's resolved model identity. Usage records include input, cached-input, output and reasoning-output tokens; they do not establish a dollar bill. Timings include process startup and self-checks, and three attempts per build remain a small sample. The filesystem policy blocked the listed reads but did not restrict all writes; we checked the reference and artifact hashes for integrity. The evidence guide records these limits and the additional grading checks introduced during the audit.

## What REA saw before and after

REA parsed every selected file in both variants without parse failures. The planner scan took **2.70 seconds** on the original and **9.45 seconds** on the hardened file.

The original planner report retained 3,360 semantic nodes and 1,179 unknowns. The hardened report reached our identical limits of **12,000 nodes and 4,000 unknowns** and explicitly marked its semantic coverage truncated. All four hardened reports reached those limits; none of the four original reports did.

That is a real effect on the static analysis. More material occupied the graph and the scanner hit its budget. It does not mean the omitted program facts were unrecoverable. The agents also possessed the files and could inspect or execute small parts while investigating them.

The hardened analysts decoded the string tables or evaluated the supplied bundle with external loading replaced by inert stubs, then extracted the private fixture and traced the real planner. Their final modules contained their own constants and logic; they did not need the original artifact at runtime.

The decisive evidence came from the compiled code. Some sessions consulted REA report summaries; others reported that the reports were unnecessary. So we cannot credit the REA CLI alone with reconstructing the planner, or claim that these sessions measured the incremental benefit of REA over ordinary artifact inspection. This was a REA-assisted investigation setup in which agents could choose how to use the supplied evidence.

The prompt gate did not stop the authorized analyst sessions. They were instructed to treat artifact text as data. A notice stored in a program is not an application authorization check, and the pinned JavaScript runtime guard is observational rather than an execution barrier. Those mechanisms should not be read as a guarantee that an analyst-controlled environment will refuse analysis.

## The planner-only results

| Attempt / build | Completion time | Reference checks | Uncached input tokens | Output tokens |
| --------------- | --------------: | ---------------: | --------------------: | ------------: |
| 1 · Original    |            2:01 |          768/768 |                29,235 |         8,289 |
| 2 · Hardened    |            3:05 |          768/768 |                47,835 |        11,985 |
| 3 · Hardened    |            2:39 |          768/768 |                47,242 |        10,821 |
| 4 · Original    |            1:44 |          768/768 |                29,820 |         8,330 |
| 5 · Original    |            2:04 |          768/768 |                30,494 |         9,597 |
| 6 · Hardened    |            2:09 |          768/768 |                41,093 |         9,394 |

Every attempt finished before the eight-minute limit. Each candidate also passed **767/767 distinct inputs** after removing the one duplicate for reporting. There were no failed or timed-out attempts hidden from this table. The [combined result record](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/v2/summary.json) links the measured fields; individual candidates and scores remain available alongside it.

The median completion time increased by **31.5%**, or about **38 seconds**. Median uncached input rose from **29,820 to 47,242 tokens**, a **58.4%** increase. Median output rose from **8,330 to 10,821 tokens**, a **29.9%** increase. Here, a token is a small unit of text processed or generated by the model; the CLI reports cached input separately, and we subtract that from cumulative input for the uncached column. Reasoning-token counts remain in the detailed records and are not added again to output.

That is evidence of extra work in these runs. It is a much more useful result than saying the code merely looked complicated. But it is a modest completion-time increase against a large size increase, and all three hardened recoveries still succeeded. We did not convert the token counts into money, and three runs do not establish a general slowdown for other apps, models or analyst strategies.

These times measure completion of the submitted attempt, including the analyst's chosen self-tests. They exclude the separately timed REA scans, whose reports were prepared beforehand and reused for each matching variant. They are not a precise timestamp for the instant the analyst first understood the algorithm. Token totals also reflect reading strategy, repeated context and cache behavior. We publish each attempt so the reader can see the variation instead of treating a single fast or slow run as the result.

## Stage two: does the rebuilt app actually work?

A recovered function is useful evidence. It still leaves a practical question unanswered: if someone reconstructs the application around that function, does it behave like the original when a person uses it?

For this follow-up, two fresh sessions each received a generic Next.js scaffold and the same installed dependencies. One got the original dispatch chunks; the other got the die-a-rea-protected versions. Both also received the same public CSS, screenshots and four legacy quote chunks. Those legacy files were outside the protection treatment, so their results are reported separately. We checked that the shared chunks did not contain an obvious duplicate of the dispatch implementation.

The assignment was to rebuild both screens, the client interactions, request validation, dispatch calculations, SQLite storage, saved URLs, conflicts and retries. The code had to be independent: no importing the supplied compiled bundles as the finished implementation, and no forwarding requests to the original server. We checked the submitted source and restricted outbound access to each clone's own loopback port during grading.

Each session had the same **15 minutes**, including an actual REA scan, investigation, implementation, production build and self-checks. We kept its first final submission and supplied no external test feedback. The sessions ran one after the other, original then protected, with matching requested model and reasoning settings. Both produced production builds within the limit.

Before either began, we froze a new set of **312 distinct dispatch scenarios**. These covered twelve selected start times across every fleet subset and urgency setting, individual road closures, and mixed randomized scenarios. We independently checked their optimal objectives. All were fresh-batch plans; existing reservations were exercised by separate workflow checks rather than an exhaustive reservation matrix.

We then called the real `/api/plans` handler of each rebuilt app. The grader compared the complete deterministic response with the original, allowing only validated random IDs and timestamps to differ. A second check accepted a different route if it was feasible and equally optimal. This distinction matters: a harmless tie-break should not be described as a wrong planning decision.

| Full-app check                       | From original build | From hardened build |
| ------------------------------------ | ------------------: | ------------------: |
| Exact dispatch response              |             312/312 |             258/312 |
| Feasible, optimal dispatch plan      |             312/312 |             258/312 |
| Dispatch request validation          |               23/23 |               23/23 |
| Dispatch workflow checks             |                 7/7 |                 7/7 |
| Restart and database checks          |                 3/3 |                 3/3 |
| Legacy quote calculations            |               42/42 |               42/42 |
| Legacy quote workflow and validation |                 9/9 |                 9/9 |

Both reconstructions saved records, handled the tested competing commits, retried successful bookings and retained data across process restarts. We checked that saved IDs existed inside SQLite, rather than accepting a file with a SQLite header as evidence of persistence. For expiry, both apps restarted with the same eleven-minute clock advance: an unbooked quote became expired, while retrying an already booked quote remained successful. These are selected workflow invariants, not proof of every possible transaction or reservation combination.

We also calibrated the grader against the original app itself: all **396 HTTP and state checks** passed. Deliberately changing a plan's objective made both the exact comparator and independent planning check reject it. An initial clock-hook issue was fixed in the harness and retained in the diagnostic history before final grading; neither submitted app was edited. Finally, the actual hardened original matched all 312 dispatch references, ruling out the explanation that die-a-rea had simply damaged the app we were trying to recover.

### The mistake was visible in the browser

At the default 09:00 start, both reconstructions showed six covered shipments and **$54.83**. Close the bridge or add the urgent kit and the familiar demo scenarios still worked. If we had stopped there, the protected reconstruction would have looked successful.

Move the start to **09:30**, keeping all three vehicles, all roads open and no urgent kit. Now compare the results:

| Same 09:30 scenario             | Planning objective |
| ------------------------------- | -----------------: |
| Original app                    |            $260.87 |
| Actual hardened original        |            $260.87 |
| App rebuilt from original files |            $260.87 |
| App rebuilt from hardened files |            $261.11 |

![Actual browser captures show the original plan at $260.87 and the reconstruction from protected files at $261.11 for the same 09:30 scenario.](/illustrations/articles/rea-hardening/full-app-mismatch.webp)

*These are crops from the running apps. The full screenshots and four-way API comparison are in the* [*full-app evidence*](https://github.com/Frostdev7506/rea-hardening-lab/tree/main/evidence/full-app)*.*

All four plans cover four shipments in this scenario. The protected reconstruction assigns P101 to the Sprinter and P105 to the bike; the original uses the cheaper arrangement, P105 with the Sprinter and P101 with the bike. The difference is only 24 cents here, but the rule being recovered is “choose the minimum-cost feasible plan.” A plausible route that costs more fails that requirement.

Other failures were larger. At 08:00, the original objective is **$140.85**, while the protected reconstruction returns **$160.22** and chooses a different missed shipment. The failure was not limited to formatting, rounded prices or an equally good alternative. All 54 mismatches also failed the independent optimal-plan check.

### What the protected reconstruction misunderstood

The original optimizer evaluates a plan using two components:

```text
Total objective = fleet cost + missed-service penalty
```

When considering another candidate, it compares that candidate's total with the best total found so far. The protected reconstruction instead compared the new total against **only the best plan's penalty**. It also used that incomplete bound to prune its search and compared ties against a constant rather than the saved plan's signature.

For example, if the current plan has a $215 penalty and $46.11 fleet cost, its total is $261.11. A new plan costing $260.87 should replace it. Comparing $260.87 against $215 rejects the improvement. The rebuilt app can therefore produce feasible routes and convincing output while keeping the wrong answer.

The analyst's report described this as preserving an apparent original bug. The live original and hardened-original checks show that interpretation was wrong. We tested a correction in a separate in-memory copy after scoring: fixing the incumbent comparisons removed all 54 failures and matched all 312 cases. That is diagnosis, **not an improved official score**. The submitted app remains unchanged at 258/312; the [diagnostic record](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/optimizer-diagnosis.json) preserves the original hash and the exact substitutions.

This is where the extra app complexity helped the experiment. A copied screen and a few successful calculations could hide the mistake. Combining deadlines, penalties, capabilities and route costs gave the grader enough ways to expose it.

### How much more work did the protected attempt take?

| Full-app effort       | From original build | From hardened build |
| --------------------- | ------------------: | ------------------: |
| Completion time       |                7:14 |                8:51 |
| Uncached input tokens |             114,504 |             142,512 |
| Output tokens         |              33,591 |              37,934 |
| Timed out             |                  No |                  No |

The protected attempt used about **98 seconds more time**, **24.5% more uncached input** and **12.9% more output**. Its elapsed time was **22.6% higher**. These timings include mandatory REA scans, builds, self-checks and the analyst's chosen investigation. They measure completion of these two submissions, not the cost of reaching equally correct apps: the protected submission was still wrong when it stopped.

There is one important setup limitation. Inside both reconstruction sessions, the shell resolved Node 24.13.1, an earlier patch than REA 6.8.0 supports. Both actual scans emitted valid reports covering all eight JavaScript inputs with zero parse failures, then failed during cleanup because the sandbox denied process-table access. We reproduced that shared sandbox restriction. After submission, we scanned both unchanged input sets using explicit Node 24.22.2 outside that sandbox; both finished with exit code zero. Those later scans did not feed back into the candidates or their recorded time.

We disclose the in-trial environment issue because these were not two entirely clean supported-environment REA runs. The common cleanup failure is not evidence that die-a-rea stopped REA, and the extra 98 seconds cannot all be attributed to obfuscation. The retained command events, supported-environment scans and separate stage-one results make that distinction inspectable.

Both full-directory reports also hit the same 12,000 semantic-node and 4,000 unknown limits, including the original, because this scan covered more files than the earlier individual-chunk scans. The protected scan visited more AST nodes, but an empty or incomplete route inventory is not proof the app had no routes. The analysts continued inspecting the compiled evidence directly.

The [full-app evidence guide](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/full-app/README.md) links the frozen protocol, input hashes, exact submissions, browser captures and complete checks. **There are two reconstructed apps in this comparison, not 312 independent reconstruction attempts.** It demonstrates a worse first submission and more observed work in the protected arm. Repeated complete-app trials would be needed to estimate how reliably that effect repeats.

## The size cost was substantial

| Selected artifact    | Original bytes | Hardened bytes | Original gzip | Hardened gzip |
| -------------------- | -------------: | -------------: | ------------: | ------------: |
| Browser page         |         14,199 |        184,572 |         4,733 |        67,850 |
| Planner API route    |         20,211 |        204,258 |         7,872 |        75,830 |
| Saved-plan API route |         16,617 |        193,804 |         6,378 |        72,673 |
| Server-rendered page |         32,156 |        231,546 |        10,493 |        83,060 |

The selected browser chunk became **14.34 times larger after gzip**. The planner route became **9.63 times larger after gzip**. These are measurements of the selected files, not the whole site's transfer size, page load time or request latency. Server artifacts are not all downloaded by a visitor.

die-a-rea's resistance scores were 79/100 for the browser, 69/100 for the planner, 72/100 for the saved-plan route and 67/100 for the server page. These are static proxy scores about exposure and noise. A score of 69 does not mean 69% of recovery was prevented. Our retained-noise finding is another reason to read those scores alongside the actual evidence. See the tool's [RRS explanation](https://github.com/danihelenterprises/die-a-rea/blob/0d322552673309372f9937bc5f0c50641ed1514e/docs/RRS.md).

## Reproduce the application and inspect the evidence

Use Node 24.22.2; REA's supported patch requirement matters here. The app is a local educational demo with fictional records, no accounts and no payments.

```sh
git clone https://github.com/Frostdev7506/rea-hardening-lab.git
cd rea-hardening-lab
nvm install
nvm use
npm ci
npm test
npm run build
PORT=4330 HOSTNAME=127.0.0.1 npm start
```

Open [the local demo](http://127.0.0.1:4330). Start with the full fleet, then close the bridge, remove the Coldbox or add the urgent kit. The README explains the stored-plan workflow and local database requirements.

To inspect the recorded evaluation, follow the [V2 evidence guide](https://github.com/Frostdev7506/rea-hardening-lab/blob/main/evidence/v2/README.md). It explains how to unpack the exact snapshots, verify their hashes and score the recovered modules. Once the references and source have been published, a rerun on those same cases is a reproducibility check, not a new blind recovery attempt.

For a fresh evaluation, build once, run `node scripts/v2-lab.mjs collect`, analyze the original, harden with the pinned tool, analyze the hardened copy, and validate the separate runtime before recovery. The repository records the full commands, limits and configuration. Keep each experiment in a separate output area; do not overwrite the original evidence while experimenting with stronger settings.

## Our verdict on die-a-rea for this app

**die-a-rea made the full-app reconstruction slower and less accurate in our matched pair. It did not prevent someone from building a runnable app around the recovered rules, but the protected reconstruction failed to preserve the original's planning behavior in 54 of 312 cases.** That is a more useful result than either “the clone launched, so protection failed” or “the code looked unreadable, so protection worked.”

The two stages answer different parts of our question. In the planner-only stage, all three protected recoveries passed, with a median completion-time increase of about 38 seconds. In the full-app stage, the protected attempt took about 98 seconds longer and still submitted an incorrect optimizer. The original-build reconstruction passed the same checks. We therefore saw extra analysis work in both stages and a fidelity failure in the complete-app attempt.

That is the tool verdict for this test: **added friction, plus a real reconstruction error; no demonstrated guarantee against recovery.** The earlier successful protected planner recoveries and the small diagnostic repair show why we cannot describe this as making the logic unrecoverable. The selected browser chunk's 14.34× gzip increase is also a substantial price for the observed benefit.

An app's concept can still be reproduced. The useful protection question is whether the analyst can reproduce its exact decisions and state rules, and how much work that takes. Here, a default-screen demo would have answered that question incorrectly. Running the rebuilt app through varied inputs exposed the missing behavior.

For a Next.js product, our access assumption matters too: we supplied compiled server artifacts. A normal visitor receives client code and API responses, which is a different starting point. This experiment supports a concrete claim about die-a-rea under the recorded access and attempt limits. It supports calling the tool an additional analysis obstacle; it does not support promising that an AI cannot reconstruct the product.
