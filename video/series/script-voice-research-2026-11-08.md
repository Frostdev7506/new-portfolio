# Conversational technical Shorts: script voice research

Date: **8 November 2026**. Scope: research and writing experiments for scripts that currently feel stiff, repetitive and unfunny. The user subsequently selected **playful storytelling**; that writing preference is recorded in the [production workflow](../video-production.md#3-make-the-narration-fit-a-person). Approved narration voice, episode scripts and media are unchanged. Sources were checked on this date.

The existing [narration guidance](../video-production.md#3-make-the-narration-fit-a-person) already asks for conversational language, concrete actors, causal steps and humor that serves the lesson. The missing piece appears to be an editorial method for producing and judging those qualities; that is a local interpretation, not a research finding.

## Findings and their evidence

### 1. Give the opening an immediate, honest payoff

**Official platform guidance:** YouTube says the opening should quickly deliver the value promised by the packaging. It recommends framing niche subjects around an accessible problem, developing curiosity through storytelling, trying different structures and checking audience response. Its performance model includes appeal, engagement and satisfaction, rather than a single retention target. [YouTube Help: Understand your content performance for YouTube’s recommendation system](https://support.google.com/youtube/answer/16559650?hl=en).

**Our writing experiment:** Start from a recognizable failure, decision or surprising result, then explain its cause. A hook should create a question the actual explanation answers. Delete introductory lines that merely announce the topic. Do not make the promised result more dramatic than the technical evidence allows.

### 2. Build a small story rather than compress a lecture

**Creator experience, published by YouTube:** In YouTube’s January 2025 conversation with Jenny Hoyos and Todd Sherman, Hoyos describes short narrative “bits”; Sherman also discusses creators who make brief moments work. Hoyos’s one-second hook advice is her practitioner claim, not a controlled finding or a universal deadline. [YouTube Blog: Shorts deep dive](https://blog.youtube/creator-and-artist-stories/youtube-shorts-deep-dive/).

**Our writing experiment:** Pick one actor with one objective. Show the obstacle, the mechanism that changes the situation and the resulting decision. Give each sentence new work: question, cause, consequence, correction or payoff. Remove a second example when it only restates the first. Preserve essential qualifications even when shortening.

### 3. Use a recognizable point of view

**Creator experience, published by YouTube:** Jordan Howlett describes finding his voice through everyday work experiences and advises against adopting an artificial persona. These are his observations about his own creative practice, not evidence that a specific conversational style will improve this channel’s results. [YouTube Blog: Five tips to master Shorts](https://blog.youtube/creator-and-artist-stories/five-tips-to-master-shorts/), August 2025.

**Our writing experiment:** Explain the idea as Neeraj talking to a curious developer: concrete nouns, contractions where natural, direct reactions and a specific opinion about the tradeoff. Build an observation bank from real developer friction—confident wrong answers, brittle demos, permission errors, integration chores—without inventing personal experiences. Read the complete script aloud and replace phrases Neeraj would never say.

### 4. Let humor come from a harmless mismatch

**Primary research:** McGraw and Warren’s five experiments studied moral scenarios perceived as both a violation and benign. Their findings support that mechanism within those experiments; they do not establish a complete theory of comedy or test technical education, YouTube Shorts or retention. [McGraw & Warren, 2010: Benign Violations: Making Immoral Behavior Funny](https://leeds-faculty.colorado.edu/mcgrawp/pdf/mcgraw.warren.2010.pdf), *Psychological Science*, DOI: 10.1177/0956797610376073.

**Our writing experiment, an extrapolation:** Contrast what a developer expects with the mildly absurd thing the system actually does. Make the setup technically true, put the unexpected turn at the end and move straight back to the explanation. Aim the joke at the situation or the speaker’s expectations. Keep the humor optional: deleting the joke must leave a correct explanation; keeping it should make the consequence easier to recognize. No joke quota or claim that this guarantees laughter.

## Small experiments before changing any defaults

- Write two openings for the same explanation: a concrete failure and a surprising consequence. Judge whether each earns its promise and sounds natural aloud; do not choose by intensity alone.
- Make a plain conversational version first. Add one optional observational turn and compare both aloud. Ask a reader to mark the exact line that felt forced, confusing or amusing; “make it more engaging” is too vague to diagnose.
- Run a redundancy pass: summarize what each sentence newly contributes. Cut repeated definitions, paraphrased conclusions and filler transitions; keep repetitions needed to resolve a misconception.
- Check comprehension separately from humor: can a reader explain the mechanism and the selection rule? A funny analogy must not silently become the technical model.
- If a future publication experiment is authorized, compare available audience and satisfaction evidence across several relevant uploads. Topic, packaging, audience mix and delivery confound script comparisons. These notes supply hypotheses, no predicted percentage lift or universal timing rule.

## Candidate skill assessment

The user subsequently requested installation of **Viral Short-Form, Humanizer and Voice Builder** and their use for future scripts. All three were installed into `/Users/neeraj/.codex/skills/` on **8 November 2026**. The [production workflow](../video-production.md#script-writing-skills) records their use. Other candidates below remain research only. Skill prompts describe workflows; they do not establish improved audience retention or funnier output.

| Candidate | Useful part for this channel | Judgment and limits |
| --- | --- | --- |
| [vyralcontent/viral-short-form](https://github.com/vyralcontent/content-skills/blob/main/skills/viral-short-form/SKILL.md) | Drafts complete short-form scripts with different opening angles, escalation and payoff. | Installed as the main drafting skill. Apply the selected playful storytelling direction and approved episode decisions. |
| [blader/humanizer](https://github.com/blader/humanizer/blob/main/SKILL.md) | Edits inflated wording, filler transitions, repetitive structures and artificial emphasis; includes reading aloud and checking that facts survived. Accepts a writer's own samples. | Best first editing experiment. It targets prose generally, so review the result as speech. A sentence pattern can be natural in context; avoid mechanically banning every contrast, fragment or repetition. |
| [social-media-skills/voice-builder](https://github.com/social-media-skills/skills/blob/main/skills/voice-builder/SKILL.md) | Extracts vocabulary, rhythm, humor, stance and exclusions from real samples; explicitly values spoken transcripts and asks for a comparison against new writing. | Best candidate for a reusable writing voice. It references companion brand-profile instructions and supporting files. Use genuine unscripted samples, not existing AI scripts as evidence of Neeraj's natural speech. A synthesis voice reference establishes speaker identity, not a writing style. |
| [vyralcontent/viral-hooks](https://github.com/vyralcontent/content-skills/blob/main/skills/viral-hooks/SKILL.md) | Explores different opening angles and pairs the spoken line with a first-frame idea. Requires a payoff matching the opening promise. | Useful as an idea exercise. Its strict timing, distribution assertions and promotional sections are not accepted channel rules. Its [Shorts-specific sibling](https://github.com/vyralcontent/content-skills/blob/main/skills/viral-youtube-shorts/SKILL.md) adds strong numerical benchmarks and algorithm claims that this research has not verified. |
| [talsraviv/comedy-writers-room](https://github.com/talsraviv/comedy-writers-room/blob/main/SKILL.md) | A writer produces jokes, simulated audience personas critique them, and the writer revises. The repository presents this as an orchestration demonstration. | Optional idea generation only. It assumes Claude-specific Task tooling and would need adapting. Model personas cannot establish whether actual viewers laugh. Too elaborate to require on every script. |

Also inspected: [short-form-video-script](https://github.com/social-media-skills/skills/blob/main/skills/short-form-video-script/SKILL.md), which mixes useful promise/payoff checks with fixed editing intervals, third-party percentages and publishing integrations; and [tenfoldmarc/script-skill](https://github.com/tenfoldmarc/script-skill/blob/main/SKILL.md), which has useful sample analysis but requires an Instagram/Apify setup and a sales-funnel approach that does not fit this immediate task. Neither is the recommended starting point.

**Selected workflow:** capture the target writing voice, draft one coherent explanation, explore a few genuinely different openings, then run a humanizer edit and a separate humor check. The installed sources are `social-media-skills/skills` at `skills/voice-builder`, `vyralcontent/content-skills` at `skills/viral-short-form`, and the root skill in `blader/humanizer`. Installation used the Codex skill installer directly because this machine's Skillshare configuration excludes the Codex target. The three skills will be available in the next turn.

## Local script examples

### What the current text suggests

The latest [agent-browser narration](../videos/2026-11-07-agent-browser/voiceover.txt) begins:

> Most developers still treat browser automation like a massive headache.

It then introduces the vendor and tool before moving through accessibility references, commands, saved logins, separate sessions, installation and the CTA. My editorial assessment: the opening is broad, the claimed frustration is unnamed, and the many features compete with a single concrete story. Several features are genuinely distinct facts, not redundant wording; omitting one changes scope and should be a deliberate choice about the video's promise.

The [SSHhole narration](../videos/2026-11-06-sshhole-short/script.md) has a specific surprising mechanism already. Its qualifications protect technical accuracy. Edit scaffolding such as “One thing to note” before cutting conditions that determine whether the claim is true. A current security claim would need fresh technical verification before being reused in a new script.

### Three opening directions to audition

All are invented writing examples about a hypothetical form, not reports of a tool run or statements Neeraj has made.

- **Dry developer humor:** “Claude says the form works. Did anyone click Submit?” First frame: the claim beside an untouched form.
- **Mini-dialogue:** “The form works.” “Did you test it?” “It compiles.” First frame: the build succeeds while the browser form remains untested.
- **Playful framing:** “First job for an AI with browser access: check its own homework.” First frame: the form the agent has just edited, clearly staged as an example.

**User selection, 8 November 2026:** “Playful storytelling — turn a bug or concept into a tiny story.” This replaces the earlier proposed dry developer direction. Build the humor into the character's situation and the story's turn. Keep relaxed English, clear mechanisms and the existing approved audio profile. The selection establishes the desired writing direction; it does not establish how Neeraj naturally speaks.

### Playful storytelling opening

An invented scenario for a writing audition:

> Imagine you've asked Claude to fix your signup form. It says, “Done.” You click Submit. Nothing happens. Beautiful button, though.
>
> So you give Claude a browser and ask it to try signing up. Now it has to fill in the fields, press Submit, and check what actually happened.

Continue the same story through an invalid email, a valid submission and, if the form promises it, checking email delivery. Introduce agent-browser as the tool that enables the browser interaction. The completed test supplies the payoff. These are proposed actions in a fictional example, not a report of a real demonstration.

### Illustrative excerpt to read aloud

This is a writing audition, not a replacement episode script or a complete technical walkthrough. It deliberately focuses on testing one form.

> “The form works.”
>
> “Did you test it?”
>
> “It compiles.”
>
> Yeah, we're opening a browser.
>
> agent-browser lets Claude Code read the page's buttons and fields, fill in the form, and check the result.
>
> Start with a bad email. Does the form catch it? Then submit a valid one and see what happens.
>
> A green success message is useful. If the form sends email, check that the email actually arrived too.
>
> That's the job: test what the user experiences.

### Practical editorial passes

1. **Choose the human problem.** Name what someone wants, what goes wrong and what the viewer will understand by the end. Keep returning to that example instead of opening unrelated feature lists.
2. **Write the plain spoken version.** Explain it to one curious colleague. Use familiar verbs and natural contractions; vary sentence length. Avoid turning every thought into a clipped fragment or a polished slogan.
3. **Explore the funny observation separately.** Try an expectation reversal, brief dialogue, self-directed reaction or a visual mismatch. Keep only the strongest relevant turn. Do not invent a personal incident, testimonial or product result to get a laugh.
4. **Remove repeated meaning.** Mark each line's new contribution. Cut duplicate explanations, vague intensifiers and announcements such as “let's break this down.” Preserve repetition when it fixes a real misconception. Do not add “um,” “bro,” false starts or slang merely to simulate casual speech.
5. **Test the sound and the understanding separately.** Read the whole passage aloud without music, then ask what the listener learned and which exact line felt forced or amusing. Later, audition accepted copy using the existing approved voice and pace; text review cannot validate synthesized delivery. Let important ideas and jokes breathe rather than accelerating the recording to fit excess copy.

For any eventual publication comparison, log the opening style and intended payoff, then review retention near the relevant beats alongside topic and packaging differences. These are experiments, not evidence that humor will improve this channel's numbers.
