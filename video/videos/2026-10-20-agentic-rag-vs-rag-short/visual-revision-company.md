# Company-scene sparse UI revision

Updated 21 October 2026. Scope: `output/day9-agentic-rag-video/src/CompanyScenes.tsx` only; narration, global captions, palette and cue names remain unchanged. No MP4 was rendered.

## Change

- Slack now replaces the query with two sequential source messages, then a short cited answer. The answer no longer sits above duplicated source cards. Citation `[2]` opens Devon's exact original message and holds before the access boundary. The final access beat uses avatars, a response pictogram and an opaque locked card without repeating message text.
- Dropbox now replaces each full-size operation with the next: date, matching meeting, attachment movement, existing `All-hands notes`, then the result. The meeting remains only as a dim origin during the attachment handoff. The recap replaces the model's compact plan with the application's validation/execution shield instead of accumulating operation cards.
- At the formerly dense answer/operation beats, visible graphic copy is reduced by roughly half from source inspection while preserving the exact query, messages, citations, dates, meeting, notes title and notes preview. All authored content stays above the global caption lane.

## Review evidence

- Applied repository `ui-ux-pro-max` design-system and cognitive-load/progressive-disclosure searches, `frontend-design`, Remotion markup guidance, and the current Web Interface Guidelines review. The generic dark landing-page recommendations were rejected in favor of the approved episode palette and evidence-led app shells.
- Live Remotion Studio review at `SlackFeature` and `DropboxFeature`: checked Slack answer, opened source and access frames; checked Dropbox attachment, model-plan and application-validation frames. Source identity, citation support, notes terminology and model/application ownership remain distinct.
- `npm run lint` passed (`eslint src && tsc`). Continuous playback with final retimed audio remains a parent-level review because the RAG pronunciation retake is being integrated separately.
