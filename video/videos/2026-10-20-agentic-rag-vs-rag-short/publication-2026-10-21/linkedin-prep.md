# Day 9 LinkedIn publication preparation

Prepared 21 October 2026, Asia/Kolkata. This is a preparation record only. It does not authorize or record rendering, browser control, upload, or publication. The parent owns the final export and live-platform verification.

## Ready-to-use post copy

Standard RAG or agentic RAG? The practical difference is who decides the next retrieval step.

A product manager asks Slack AI why a launch is blocked. It searches the messages they are allowed to access and returns a cited answer: checkout is still failing, so the launch is on hold. The retrieval path is predictable, which makes this a standard RAG use case.

An employee asks Dropbox Dash for tomorrow's all-hands notes. Dash resolves the date, finds the meeting, then follows its attachment to the notes. Each lookup depends on the previous result, which makes this an agentic RAG use case.

The production rule:

• Use standard RAG when your application can define the retrieval path.
• Use agentic RAG when later lookups depend on earlier results.
• In both cases, let the application validate tools, inputs, and permissions before execution.

Day 9 of my AI Engineering Interview Series.

Which path does your current use case need?

Production note: AI-assisted voice and visuals; the script, direction, and review are mine.

#RAG #AgenticRAG #AIEngineering #LLM

### Copy boundaries

- The Slack and Dropbox descriptions classify the depicted use cases, not every feature or undisclosed internal path in either product.
- Do not add the companion-blog URL. The local article is not deployed, so there is no verified live destination.
- The compact production note is a textual disclosure, not a request for a LinkedIn AI label. It follows LinkedIn's recommendation to disclose substantial AI assistance when it is not otherwise obvious. If the user directs the parent to omit this line, the parent should still answer any platform question truthfully and retain the policy assessment below.

Company evidence: [Slack Engineering](https://slack.engineering/how-we-built-slack-ai-to-be-secure-and-private/), [Slack Help](https://slack.com/help/articles/25076892548883-Guide-to-AI-features-in-Slack), [Dropbox Engineering, April 2025](https://dropbox.tech/machine-learning/building-dash-rag-multi-step-ai-agents-business-users), and [Dropbox Engineering, November 2025](https://dropbox.tech/machine-learning/how-dash-uses-context-engineering-for-smarter-ai). The episode's full qualifications remain in [`script.md`](../script.md) and [`research/company-examples.md`](../research/company-examples.md).

## Native-video suitability

LinkedIn's current Sharebox requirements allow native videos from 3 seconds to 15 minutes on desktop, with a 75 KB to 5 GB file size, 256 × 144 to 4096 × 2304 resolution, 1:2.4 to 2.4:1 aspect ratio, 10–60 fps, and 192 Kbps–30 Mbps bitrate. MP4 is supported on desktop, iOS, and Android. LinkedIn also says to keep important elements away from every edge because its interface can overlap the video. Sources checked 21 October 2026: [Share videos on LinkedIn](https://www.linkedin.com/help/linkedin/answer/a7486279) and [Video sharing troubleshooting](https://www.linkedin.com/help/linkedin/answer/a548372/).

| Property | Current intended media | Assessment before export |
| --- | --- | --- |
| Duration | 121.350 seconds | Within the 3-second to 15-minute desktop range. |
| Canvas | 1080 × 1920 | Within the allowed resolution range. |
| Aspect ratio | 9:16, or 0.5625:1 | Within LinkedIn's 1:2.4 to 2.4:1 range. |
| Format | Intended MP4 native upload | Supported, subject to the actual encoded codec processing successfully. |
| Frame rate | Not established until export | Must be 10–60 fps. |
| Bitrate | Not established until export | Must be 192 Kbps–30 Mbps. |
| File size | Not established until export | Must be 75 KB–5 GB. |

The duration and canvas fit is based on the current preview record, not an encoded file. Recheck the final export rather than treating this table as proof of upload readiness.

## Composer settings and verification

- Destination: Neeraj Butola's personal profile, after confirming the signed-in account and checking recent activity for a duplicate Day 9 post.
- Upload the parent-verified MP4 as native video. Do not substitute a YouTube link.
- Visibility: Anyone. Comments: Anyone, matching the Day 8 precedent unless the user changes them.
- Preserve the burned-in English captions. Do not deliberately add a duplicate platform caption track in the composer. LinkedIn may still add auto captions after publication, as it did on Day 8; verify the resulting player rather than promising they will be absent.
- If a cover is supplied and LinkedIn exposes the thumbnail control, apply it and check the portrait crop. No cover is asserted ready by this note.
- Do not add a location, account tag, product tag, paid-partnership setting, schedule, or blog URL unless the user separately requests it.
- Keep the upload page open through processing. Confirm **Post successful** or **View post**, then reopen the permalink and verify the complete copy, all four hashtag links, native-video duration, portrait presentation, audio playback, burned-in captions, and absence of duplicates.

## AI provenance and disclosure

LinkedIn documents two separate provenance paths:

1. **Optional self-attestation.** In select countries, when uploaded media does not already contain valid authenticity information, LinkedIn may offer an option to self-attest that it was created using AI. If selected, LinkedIn creates and stores authenticity information for the original media. LinkedIn describes this as an option, and availability is gradual.
2. **Automatic display of existing Content Credentials.** If an image or video contains cryptographically signed C2PA Content Credentials, LinkedIn says it will show a C2PA icon to all viewers. The expanded metadata can include an assertion about AI use, the app or device, creator, issuer, and issue time.

Source checked 21 October 2026: [LinkedIn Help — Content credentials](https://www.linkedin.com/help/linkedin/answer/a6282984/).

Operational handling for the requested **no AI label** outcome:

- Do not proactively select the optional self-attestation solely to add a LinkedIn AI label.
- If the live composer presents a required question about AI creation or alteration, answer it truthfully. The requested label outcome does not authorize a false response.
- If the final MP4 already contains C2PA Content Credentials, LinkedIn may add its icon automatically. Do not claim that an automatic label can be suppressed, and do not strip provenance to evade the platform's mechanism.
- Inspect the actual composer and published post because rollout and account/region behavior can differ. LinkedIn explicitly says it cannot yet identify and label all AI-generated or modified content.

### Policy assessment for this video

The video is an educational motion-graphics explainer using the creator's self-cloned voice for the creator-approved script, illustrative Slack/Dropbox interfaces, five silent reaction clips, original stylized anime artwork, and background music. It does not purport to be footage of an actual Slack or Dropbox session, and it does not depict another person saying words they did not say. The episode records the company scenes as illustrations and labels sample data accordingly.

LinkedIn's removal rule targets synthetic or manipulated media that misrepresents or distorts real events without clear disclosure, including realistic media that falsely depicts someone saying or doing something. LinkedIn also says it generally requires disclosure of synthetic or manipulated media, while obvious parody or satire may not need an explicit disclosure. Separately, its AI-content guidance recommends telling viewers when substantial AI help is not obvious, and says AI-assisted content is welcome when it reflects a real person's expertise and perspective. Sources checked 21 October 2026: [False or misleading content](https://www.linkedin.com/help/linkedin/answer/a1340752/) and [Best practices for content created with the help of AI](https://www.linkedin.com/help/linkedin/answer/a1123063).

The proposed production note supplies concise transparency without requesting a platform-generated AI label. This assessment is limited to the episode facts recorded in the repository and LinkedIn's published guidance; only the live composer and processed post can establish which controls or automatic credentials appear for this account and file.
