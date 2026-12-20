# Day 5 — review council, 15 October 2026

User feedback: too much moving animation; voice and graphics not synchronized. User explicitly requested four reviews before changes and an agent council. Four independent passes completed before production edits: timing (technical_review), temporal motion (motion_plan), novice comprehension (illustrations), phone captions (root). These are distinct review perspectives, not a claim of four different model families or four full listening sessions.

## What was reviewed before editing

- Timing reviewer: all scene functions and recorded word/phrase anchors; identified repeated-word override defects and exact early/late visual events.
- Motion reviewer: 320 encoded frames across all 106.366s (3fps), plus functions and inverse design-clock maps. Evidence manifest: /tmp/day5-motion-council-pass2/manifest.json.
- Comprehension reviewer: 106 one-second encoded frames across all scenes, plus existing32 pose captures and source.
- Phone reviewer: all 55 caption-page midpoints from actual export at270×480, plus32 narrative poses. See council-before/pass4-phone-caption.md.
- None of these methods establishes subjective continuous audiovisual listening quality or human audience comprehension.

## Consensus and implementation

1. Remove piecewise design-time stretching. Some old motions were compressed over 3×, leaving results effectively no hold. Scene time is now the recording's elapsed seconds; named cues come from actual phrase/word positions.
2. Remove travelling dots, processor border draws, duplicated generation/results and spinning clock/bar sequences. Use one short state change per relevant cue, then hold.
3. Preserve the input, router and check while narration explains them. Keep a failed check visible through the conditional escalation.
4. Show A/B testing only when its sentence starts. Keep complete metrics in a stable three-row comparison, highlighting the named metric.
5. Keep the false-pass example in one card. A missed duplicate and a passed check coexist clearly; no crossfading code/receipt text or false red caught-error icon.
6. Preserve the completed combined-routing state across goal and CTA. Leave voice/music/captions and totalduration unchanged.
7. Retain licensed opening server B-roll. Deliberately remove the mid-explanation coding-stock interruption after the comprehension pass; preserve its source/license. A later reviewer flagged its absence as a preservation question; council resolved it as an intentional simplification under the user's latest request.
8. Scope timing corrections by exact source occurrence, not bare repeated words. Guard monotonic word centers and caption ranges.

## Post-change cross review

Post-change cross review is complete: motion checked Opening/Closing, comprehension checked Routing, technical checked cue boundaries and composition/Closing, and root checked all 55 phone-caption poses. Each specialist checked a different owner's source plus new encoded frames. Technical source/SSR checks preserve Caution→Misses object identity and the final hold. All55 caption pages and the SRT remain unchanged.

The post-change pass found the typo word replacement on “like”; the final cue was refined to the “fixing” word itself. Failure cues were likewise refined to “fails” rather than the start of a conditional phrase. Timing remains based on approximate ASR centers with inspected acoustic corrections; this is not a forced-alignment accuracy claim.

The final 1080×1920 export passed full decode and media probe checks. Encoded audio measured −17.36 LUFS and −1.32 dBTP. Four final frames at 13.767–14.167s confirm the refined typo cue. Artifact hashes and recovery are recorded in the episode and project README.
