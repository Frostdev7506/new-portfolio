# Day 5 opening B-roll refinement — 15 October 2026

Status: live Remotion preview only. No composition video export, upload or publication.

## Choice and scope

The user requested a better initial B-roll. We replaced the indistinct server close-up with [Mixkit 18303, Tower of 100 dollars being burned with a flame](https://mixkit.co/free-stock-video/tower-of-100-dollars-being-burned-with-a-flame-18303/). The specific item is covered by [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree); item, download response and license snapshots are saved in the project assets/broll directory.

One continuous shot supports the recorded possible-waste hook. Source3.0–10.166667s plays at natural speed in frames0–214. Fixed object position26.67% corresponds to an approximately608×1080 crop startingx350. The recognizable banknote and flame remain above the caption lane. No extra graphic, price claim, invented savings statistic, camera motion or stock audio. This is a cost metaphor, not footage or proof of an AI bill.

The main agent and illustration reviewer compared real money-counter footage, the existing code close-up, and actual early/middle/late frames of burning cash. Counter shots suggested earnings and had weaker composition. Code→burn would add an unnecessary cut. The selected source sustains the full hook and the original Day5 banner still starts at7.166667s.

Only three source values changed in OpeningScenes.tsx: media path, source start and crop position. Everything after Hook in that file is byte-for-byte preserved. All other source files, audio master and SRT match protected hashes. Existing exports and media remain.

## Review and verification

- Source decodes completely with ffmpeg without errors. Actual file1920×1080,24fps,11.708333s. Used interval fits without freeze or loop.
- ESLint, TypeScript and Remotion preview bundle passed. Studio returned HTTP200.
- Main agent and independent illustration reviewer inspected all13 phone-size composition stills covering0,0.2,1,2,3.7,4.766667,4.8,5.4,6.2,7.133333,7.166667,7.5,8.5seconds.
- Muted sampled visual check: burning cash is recognizable; one focal action; no inactive diagram or overlay competes with it.
- Caption/cue check: original words remain readable over the lower gradient; “you could be wasting money” appears at4.8s while burning continues. At adjacent frames214→215, B-roll clears fully and the existing title fade begins. No ghosted overlap.
- Audio review: master hash unchanged and stock video remains muted; no new mix or continuous subjective listening review performed. Source/cue and still checks do not establish continuous audiovisual quality.
- No revision4 MP4 exists. No retention result or user approval is inferred.

Evidence: editable project review/revision4/hook-refinement contains13 frames,3 contact sheets, capture manifest, verification JSON, original OpeningScenes.tsx.snapshot and protected hashes. Source provenance is assets/broll/provenance.json.
