# SSHhole: The Password That Was Too Wrong

Date / revision: 6 November 2026, Asia/Kolkata / plan r2 / HyperFrames build authorized.
User request and stopping point: plan the complete YouTube Short, full narration, graphics, current meme references and GPT Image 2.6 assets. User subsequently instructed: “start the work after updated plan make sure its on hyperframes”. Build the editable HyperFrames preview.
Episode record: this directory. Renderer: HyperFrames 0.9.19. Editable project: `output/sshhole-short/`. Build in progress.
Audience: developers and operators who understand SSH but do not need crypt implementation details.
One learning decision: affected Alpine SSH hosts need the branch's fixed package and a restarted daemon; users intending key-only access should explicitly disable password authentication.
Canonical spoken narration (r1, unchanged): [script.md](script.md). Technical evidence: [research.md](research.md). Assets/prompts: [visual-plan.md](visual-plan.md). Current animation inventory: [12-beat cue sheet](gif-cues.md).

## Creative direction

Recommended story: **the password that was so wrong it got accepted**. Open with the user's magic setup; make the star collision understandable; finish with the stale-daemon joke and a practical fix.

Other possible films, not mixed into the main cut:

- **The key-only trap:** a developer thinks that adding an SSH key disables password logins; the server configuration still permits them. Start at the developer's assumption and reveal the configuration.
- **Patched on disk, vulnerable in memory:** an operator celebrates an upgrade; the old daemon is still working. Lead with the restart lesson and explain SSHhole as the concrete case.

Title proposal: **A Random Password Could Bypass SSH on Alpine 💀**.
Cover proposal: **SSH LOGIN BYPASS**, with a giant `* = *` and a small Alpine name/logo. Keep root out of the headline because privilege is conditional.
Runtime: roughly 95 seconds with deliberate explanation holds and reaction gaps. The approximately 180-word narration takes around 68–75 seconds at 145–160 words per minute before those pauses; the accepted take owns the final length. Timing below is an editorial estimate, not an audio cue sheet.

## Proposed scene plan

| Time | Spoken passage | Dominant animation / GIF | Cue |
| --- | --- | --- | --- |
| 0–10s | Magic-password hook | G01 magician and G02 absurd password printer; exact byte meter. | `257–1,024 BYTES`; vulnerable configuration qualifier. |
| 10–11s | Reaction gap | G03 November polar bear deadpan. | `NOVEMBER ARRIVED`. |
| 11–17s | SSHhole identification | Real advisory crop and the same server cutaway. | OpenSSH / musl. |
| 17–31s | Star-marker mechanism | G04 stored star, error star, comparator, door opens. | Hold MATCH before the joke. |
| 31–32.5s | Reaction gap | G05 code-rot reaction. | Original penguin or sourced clip. |
| 32.5–46s | All required conditions | G06 four condition latches arrive on the access path. | Exact settings and hash markers remain editable. |
| 46–54s | Root caveat | G07 second-door bouncer checks privileges. | Login does not automatically grant root. |
| 54–55.5s | Reaction gap | G08 overwhelmed admin salutes and cries. | `Permission to cry, soldier.` |
| 55.5–63.5s | Patched package | G09 package changes on disk; process remains old. | Branch fix primary; 10.6p2 upstream reference. |
| 63.5–75.5s | Key check and config | G10 test key door, close password hatch, validate. | `PasswordAuthentication no`; `sshd -t`. |
| 75.5–85.5s | Restart explanation | G11 separate disk/process states, then process replacement. | `rc-service sshd restart`. |
| 85.5–87s | Reaction gap | G11 old ghost waves as it leaves. | `I was still running.` The old daemon is gone after restart. |
| 87–96s | Final takeaway | G12 repaired opening server and final three actions. | `PATCH → RESTART → VERIFY`. |

Estimated timing may move with narration; the script owns the words. Do not crop words or accelerate the voice to preserve these timestamps.

## Defaults check

| Rule | Application / exception | Evidence / current state |
| --- | --- | --- |
| [Format, captions, soundtrack](../../video-production.md#short-form-defaults) | Applied to plan: 1080×1920, 60fps; white/cyan word highlights; charcoal/cyan palette; existing Sleepy Cat source below narration. | No composition/audio generated. Labels and captions occupy separate regions. |
| [Voice](../../video-production.md#approved-voice-for-future-videos) | Proposed approved shared profile at `output/shared/voices/neeraj-2026-10-25/profile.json`; continuous passages and natural pace. | Not synthesized or listened to in this turn. Resolve/check references before generation. |
| [Causal motion and reactions](../../video-production.md#asset-led-motion-graphics) | Applied: one door/server example; moving stars reach the comparator; disk and process remain distinct; four proposed reaction gaps. | Storyboard only. Source clip action, phone readability and animation remain unverified. |
| [Series ending](../../video-production.md#ai-engineering-series-ending) | Not applicable: standalone security topic, no requested day number. | Ending is the topic-specific takeaway. |
| [Preview before rendering](../../video-production.md#preview-before-rendering) | Applies to later production. | User authorized production through an editable preview. Future composition must be shown interactively before any render instruction is requested. |
| [Cover/publication](../../video-production.md#12-shorts-thumbnails) | Proposed cover described above. | No cover generated or upload authorized. |
| [Retention](../../video-production.md#10-clean-up-after-every-verified-upload) | Not applicable to this planning-only pass. | Keep this plan and research. No unrelated files changed or cleaned. |

## Editorial precision

- Use **bytes**, not an unconditional character count. UTF-8 characters can consume multiple bytes.
- Say **vulnerable configurations** and **login bypass**. Root depends on root-login policy or the compromised account's elevation privileges.
- The `*` marker is not a blank password and is not interchangeable with `!`.
- A key-only account is not proof that the server has `PasswordAuthentication no`.
- A vanilla Alpine container without sshd is not exposed to this SSH flaw. Do not animate every container becoming vulnerable.
- Branch backports count. Do not imply every host must run a numerically newer upstream version to be fixed.
- Do not describe the illustration as captured exploit evidence. No reproduction was attempted.
- CVE assignment is supported by the current primary CVE record; Alpine's older “no CVE at time of writing” sentence is historical. See research.md.

## Supporting description / pinned-note draft

SSHhole affects specific OpenSSH + musl + no-PAM configurations with password authentication enabled and particular account/password-hash conditions. See the official Alpine advisory for the full check and fixed package for your branch. Install the fix and restart sshd. If switching to keys only, verify a new key login and keep the existing session open; validate the effective configuration before restarting.

Primary links: [Alpine advisory](https://alpinelinux.org/posts/2026-11-05-openssh-password-authentication-bypass/), [OpenSSH release](https://www.openssh.org/txt/release-10.6p2), [researcher disclosure](https://sshhole.com/), [CVE record](https://www.cve.org/CVERecord?id=CVE-2026-123158).

## Verification / next production work

- Completed: source research, full proposed narration, scene map, meme shortlist and image/GIF prompts. All timestamps remain estimates.
- Pending: user script/design feedback; actual asset generation, source clip inspection, provenance/license checks for selected footage, voice generation/listening, measured cue map, editable composition, phone-size review and interactive preview.
- Planning r2 is complete; production has started. No delivery render or publication has been authorized.
- No website source change is required; website lint/build are not relevant verification for these Markdown production notes.
