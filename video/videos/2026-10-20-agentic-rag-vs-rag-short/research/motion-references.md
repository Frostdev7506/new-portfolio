# Motion reference research: Day 9 RAG vs agentic RAG

Checked **20 October 2026** for planning a **1080 × 1920** vertical Short. This is a reference and visual-direction note only: no package was installed, no source was copied, and no render was produced.

## Recommendation

Build the Short as a **kinetic warranty case file**. Order 1042 is the persistent physical object. A question retrieves the order and Orbit guide from the shared seven-document folder. The guide exposes the unresolved `AUDIO-90` reference; a copy of that reference becomes the next query that retrieves the warranty. The final evidence stack supports an answer slip stating the replacement remedy. The demo does not issue or approve a replacement. This gives every movement a causal meaning and makes the difference between one fixed retrieval and a model-requested second retrieval visible.

These are research alternatives. The parent-selected [motion plan](../motion-plan.md) governs the final proposed palette, caption lane, exact source excerpts, copied-reference behavior and CTA. A copied token must leave the original guide text intact. The recorded loop stops at two searches because it has enough evidence, while its unused capacity remains visible; it does not hit the four-search cap.

Use the existing Remotion renderer and recreate the useful techniques with `useCurrentFrame()`, `interpolate()` and explicit geometry. Do not add Motion, GSAP, Anime.js or Motion Canvas just to obtain these effects. They are reference implementations. A third-party runtime is justified only if a later prototype proves that a specific effect is materially better and its playhead can be driven from the Remotion frame clock.

## Visual system for this episode

- **Material language:** one indigo archive folder, warm white paper, stamped ink and a thin cyan retrieval trace. The memorable element is the folder-to-policy choreography; the rest stays quiet.
- **Palette proposal:** `#0B1020` deep ink background, `#F4F0E8` document paper, `#5965D8` folder, `#55D7FF` retrieval/focus, `#FFB45C` unresolved evidence, `#79E6AE` supported replacement and `#FF706B` extra-work/cap. Color always pairs with shape or text.
- **Typography:** retain the series caption face. For document text, use a compact neutral grotesk with tabular figures; reserve monospaced type for literal IDs such as `1042` and `AUDIO-90`. Do not turn every label into monospace UI chrome.
- **Frame:** keep functional artwork inside roughly `x=72–1008`. Reserve the established caption lane around the lower quarter; the case-file action should complete above it. Opening day/topic text appears only in the opening.
- **Motion rule:** one dominant action per beat. Enter with ease-out, leave with ease-in, allow the completed evidence state to hold, and stop decorative motion once the viewer must read.
- **Continuity rule:** `1042` stays blue-cyan; `AUDIO-90` stays amber until its policy is found, then gains the green supported-state edge. Document identity must survive every move through silhouette, printed ID and position history, not color alone.

## Concrete references

### 1. React Bits `Folder`: corpus as a real object

- **Live demo:** https://reactbits.dev/components/folder
- **Source:** https://github.com/DavidHDev/react-bits/blob/main/src/ts-default/Components/Folder/Folder.tsx and https://github.com/DavidHDev/react-bits/blob/main/src/ts-default/Components/Folder/Folder.css
- **Repository/license:** https://github.com/DavidHDev/react-bits and https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
- **Inspection status:** **visually viewed live and source inspected.** The closed folder shows document edges; opening it lowers the front flap and fans readable sheets upward at distinct tilts.
- **Useful technique:** a recognizable container can establish “the corpus” before retrieval begins. The papers move as physical evidence rather than becoming a grid of database cards.
- **Episode mapping:** show seven narrow page edges to establish the same seven-document corpus, but fan only the two retrieved pages into the reading plane: `ORDER 1042` and `ORBIT GUIDE`. The remaining five stay compressed in the folder. On the second search, the same folder reopens and releases `AUDIO-90`; do not introduce a second database object.
- **Compatibility:** recreate the flap, page offsets and shadows as ordinary DOM/SVG layers driven by frame interpolation. The component's interaction state and CSS transitions are unsuitable as-is for deterministic video. Do not copy the 2,000-line current component wholesale.
- **License:** MIT plus Commons Clause. Use in an application or rendered video is allowed, including commercial output; the component itself cannot be sold, sublicensed or redistributed. Preserve the license notice if code is ever copied. For this plan, borrow the object choreography only.

### 2. Motion shared-layout example: preserve `AUDIO-90` identity

- **Live demo:** https://examples.motion.dev/react/shared-layout-animation
- **Example/source page:** https://motion.dev/examples/react-shared-layout-animation
- **Documentation:** https://motion.dev/docs/react-layout-animations
- **Repository/license:** https://github.com/motiondivision/motion and https://github.com/motiondivision/motion/blob/main/LICENSE.md
- **Inspection status:** **visually viewed live and source inspected.** The selected item retains its visual identity while changing position and presentation, instead of disappearing and being replaced by an unrelated object.
- **Useful technique:** matched identity is more legible than a dissolve. The source uses `layoutId`; the transferable idea is one element moving between two semantic roles.
- **Episode mapping:** the printed `AUDIO-90` line on the Orbit guide lifts out, travels back toward the folder as the next search term, then settles into the header position on the retrieved policy. It should remain the same glyph group during the move. This is the visual proof that the second query follows the reference discovered in the first result.
- **Compatibility:** Motion's runtime layout measurement and spring clock should not be used directly inside Remotion. Define the start/end bounds and interpolate the shared glyph group from frames. Motion is MIT-licensed, but no installation is needed.

### 3. GSAP `Flip`: move evidence between layouts without losing it

- **Live docs/demo:** https://gsap.com/docs/v3/Plugins/Flip/
- **Source repository:** https://github.com/greensock/GSAP
- **Installation/source note:** https://gsap.com/docs/v3/Installation/
- **License:** https://gsap.com/standard-license
- **Inspection status:** **visually viewed live and source/docs inspected.** The official simple example swaps two colored objects while preserving their identity; the docs also demonstrate moving an element into a different parent, scale and rotation.
- **Useful technique:** the FLIP model—first state, last state, inverse offset, play—provides a clean way to think about document reparenting even if GSAP is not used.
- **Episode mapping:** `ORDER 1042` and `ORBIT GUIDE` start as page edges in the folder, move into a two-page reading arrangement, then stack behind the final `AUDIO-90` policy. They should never blink out at scene boundaries. A brief paper-corner peel can expose the guide's named warranty before the `AUDIO-90` glyph group departs.
- **Compatibility:** prefer direct Remotion interpolation of measured design coordinates. If GSAP were ever trialled, create a paused timeline and seek it from `frame / fps`; never let its ticker run during render. This adds complexity with little benefit for three known states.
- **License:** GSAP uses GreenSock's standard no-charge license, not MIT. The official repository states that the toolset, including Flip and SplitText, is free for commercial use, subject to those terms.

### 4. Anime.js `createDrawable` + `createMotionPath`: an evidence trail, not connector spaghetti

- **Live drawable demo/docs:** https://animejs.com/documentation/svg/createdrawable/
- **Live motion-path demo/docs:** https://animejs.com/documentation/svg/createmotionpath/
- **SVG overview/source API:** https://animejs.com/documentation/svg/ and https://github.com/juliangarnier/anime/tree/master/src/svg
- **Repository/license:** https://github.com/juliangarnier/anime and https://github.com/juliangarnier/anime/blob/master/LICENSE.md
- **Inspection status:** **visually viewed live and source/docs inspected.** The drawable demo reveals a cyan line progressively; the motion-path example couples an object's position and angle to an SVG path.
- **Useful technique:** a route can be drawn only as evidence travels, then retired. This communicates the actual next action without leaving a persistent workflow diagram behind.
- **Episode mapping:** after `AUDIO-90` lifts from the guide, draw one cyan arc back into the folder. The label rides its leading edge. Draw the return segment only when the policy exits, then let the route erase from the tail. The path is the second search, not generic decoration.
- **Compatibility:** implement the line using SVG `strokeDasharray`/`strokeDashoffset` and derive both path progress and label coordinates from the Remotion frame. Anime.js supports timeline seeking, but adding its engine is unnecessary. Anime.js is MIT-licensed.

### 5. Motion Canvas `Code` node: selective focus and in-place transformation

- **Current live docs/demo:** https://motioncanvas.io/docs/code/
- **Example source:** the live documentation page above exposes its full example code. Proposed GitHub docs path https://github.com/motion-canvas/motion-canvas/blob/main/packages/docs/docs/components/code.mdx could not be independently fetched in the parent verification pass; use the live official code example as the verified reference.
- **Repository/license:** https://github.com/motion-canvas/motion-canvas and https://github.com/motion-canvas/motion-canvas/blob/main/LICENSE
- **Inspection status:** **official live page and its example source inspected.** The page's embedded player was not consistently legible in the captured viewport, so the behavior assessment comes primarily from the current official code/docs: the `Code` node diffs text, moves surviving glyphs, inserts/removes characters and desaturates unselected ranges.
- **Useful technique:** focus can be expressed by dimming surrounding content while leaving the selected phrase spatially stable. Surviving characters should move into the next state instead of being retyped.
- **Episode mapping:** on the Orbit guide, quietly dim all lines except “Warranty plan: AUDIO-90.” Let `AUDIO-90` become the shared moving search token. This gives the story a precise focus moment without magnifying-glass clip art or a fake search UI.
- **Compatibility:** Motion Canvas is a separate generator/canvas renderer. It is a poor fit for a few document-text transformations in an established Remotion project. Recreate the selection with spans and frame-driven opacity/position. Motion Canvas is MIT-licensed. Use the current `Code` node reference; the live official sidebar marks the older `CodeBlock` page deprecated.

### 6. GSAP `SplitText`: restrained glyph choreography for the concept label

- **Live docs:** https://gsap.com/docs/v3/Plugins/SplitText/
- **Mask example/docs:** https://gsap.com/docs/v3/Plugins/SplitText/masks/
- **Source repository/license:** https://github.com/greensock/GSAP and https://gsap.com/standard-license
- **Inspection status:** **official page visually viewed and docs/source inspected; no standalone showcase was used as visual evidence.** The current docs describe line/word/character splitting, clipped masks, stagger and automatic accessibility markup.
- **Useful technique:** individual word or glyph motion can express a meaningful transformation when it is used once, not as a blanket kinetic-typography treatment.
- **Episode mapping:** in the comparison beat, keep the three `RAG` letters fixed while `2-STEP` exits upward and `AGENTIC` folds in around them. This communicates shared retrieval foundations plus changed control. Keep it to one 1–1.5 second concept beat; all narration still uses the normal caption lane.
- **Compatibility:** manually wrap the small concept label into spans and animate with Remotion frames. Do not split the burned-in narration captions or add GSAP for a single heading. GSAP's standard no-charge license applies.

### 7. Remotion `ThreeCanvas` + React Three Fiber GLTF: technically viable, editorially unnecessary

- **Remotion integration/demo:** https://www.remotion.dev/docs/three-canvas
- **Remotion source repository:** https://github.com/remotion-dev/remotion
- **R3F loading-model source/docs:** https://github.com/pmndrs/react-three-fiber/blob/master/docs/tutorials/loading-models.mdx
- **R3F package/license:** https://github.com/pmndrs/react-three-fiber/blob/master/packages/fiber/package.json and https://github.com/pmndrs/react-three-fiber/blob/master/LICENSE
- **Inspection status:** **source/docs inspected; no candidate headphone model was visually approved.** The official Remotion example shows a rotating/scaling cube synchronized with `useCurrentFrame()`; R3F documents GLTF loading.
- **Useful technique:** a shallow 3D product turn can make the headphone case feel tactile.
- **Episode mapping:** only consider a 12–18 frame three-quarter turn of a properly licensed headphone model in the first frame, then flatten it into the printed order illustration. Do not add particles, chrome AI objects or a shader background.
- **Compatibility and decision:** `ThreeCanvas` is the correct Remotion bridge and explicitly forbids relying on R3F's ordinary `useFrame()` loop, but WebGL, model provenance, lighting and render checks add risk without explaining retrieval. **Recommendation: skip 3D for this Short.** Use a deliberately drawn headphone silhouette on the order. R3F is MIT; Remotion uses its own license, whose current free tier covers individuals, non-profits and for-profit organizations of up to three employees, while larger for-profit organizations need a company license.

## Storyboard application

Exact timing must follow the final voice recording. These beats describe visual causality, not a forced runtime.

| Narration idea | Dominant visual action | Reference technique |
| --- | --- | --- |
| “Finds the order, spots the warranty name, then clocks out” | Headphone order sheet slides out. A corner peel exposes the guide behind it; `AUDIO-90` glows amber, while the remedy area remains a clean cut-out/blank. | React Bits folder + GSAP FLIP thinking |
| “2-step RAG searches once” | Folder opens once; exactly two pages lift out and settle. A small mechanical counter clicks to **1 search**. No second route appears. | Folder fan + direct frame counter |
| “Agentic RAG gives the model a search tool” | Keep `RAG` fixed while `2-STEP` becomes `AGENTIC`; this is the only prominent typography transformation. | SplitText idea, recreated in Remotion |
| “Choose a query, inspect, ask again” | Guide surroundings dim; `AUDIO-90` lifts from its printed line and follows one newly drawn cyan path back to the same folder. | Motion Canvas focus + Motion shared identity + Anime.js path idea |
| “The agent searches AUDIO-90 next” | Folder flap reopens; the policy page rises along the return path with `AUDIO-90` landing in its header position. | Folder + shared element/FLIP |
| “90 days, free replacement, not refund” | Order, guide and policy align as a three-layer evidence stack; a replacement ticket tears free and receives a green **REPLACEMENT** stamp. A refund perforation remains crossed out. | Matched identity + paper-object payoff |
| “We cap the loop… extra time and tokens” | A bounded four-notch dial advances from 1 to 2 and stops. Three small call ticks appear; a coral time/token strip grows once, labelled **recorded run**, then settles. | Remotion frame clock; no continuous spinner |
| “Documents lack the answer” | Folder opens to an empty indexed tab; route stops at the folder edge and resolves to a plain “not in these documents” state. | Evidence trail with explicit failure state |

## Cost and loop motion

The tradeoff should look controlled rather than frantic. Use a four-notch physical dial because the application cap is four searches. In this recorded linked case, advance from notch one to notch two, then settle; the agent has sufficient evidence with two searches of capacity left. Optional model-call ticks would show three calls. If exact token/time totals are used, label them **this recorded run** and use the saved values only: baseline 482 generation tokens / 2.222 s; agentic 1,482 generation tokens / 4.013 s. The parent plan instead selects a qualitative extra-work receipt, since the narration is not presenting a benchmark.

Do not use an infinite orbit, perpetual loader or pulsing ring. Those imply an uncontrolled agent and compete with captions. The recorded loop starts, takes one additional step and stops with enough evidence. Show the explicit cap as available capacity, not a boundary reached in this successful run.

## Library comparison for this exact Short

| Option | Concrete strength here | Cost/risk here | Decision |
| --- | --- | --- | --- |
| Native Remotion DOM/SVG | Exact frame determinism, existing renderer, easy captions and identity continuity | Requires hand-authored geometry | **Use for the whole production** |
| Motion | Best reference for shared-element identity and cross-layout continuity | Runtime layout measurement/springs do not naturally follow the render frame | Reference only |
| GSAP Flip/SplitText | Excellent mental model for reparenting and one-off glyph choreography | Separate ticker and non-MIT standard license; must seek manually | Reference only |
| Anime.js SVG | Clear drawable line and motion-path examples | Another timeline engine for effects that SVG already provides | Reference only |
| Motion Canvas | Purpose-built explanatory animation, strong in-place code/text diffing | Separate renderer/project and current version churn around old `CodeBlock` | Reference only |
| React Three Fiber | Real depth for a product hero | Model/texture provenance, WebGL render setup and no explanatory gain | Skip |

## Interaction and accessibility review for the plan

- At phone size, `1042`, `AUDIO-90`, `45 days`, `90 days` and `REPLACEMENT` are the only persistent functional labels. All other prose belongs in captions.
- Do not encode retrieved/unresolved/supported state by cyan/amber/green alone: use page position, border treatment and explicit words or icons.
- Keep one active movement and at most one supporting line draw per beat. UI/UX guidance flags simultaneous and continuous animation as a high-distraction pattern.
- Use an alternate low-motion plan if this visual system is reused in an interactive preview: replace travel arcs and paper tilt with short opacity/crop reveals while retaining the same settled states. The exported Short itself still needs calm holds for motion-sensitive viewers.
- Maintain contrast against both the dark field and warm paper. Thin cyan paths can be brighter than body text, but critical words must meet normal text contrast rather than relying on glow.
- The canonical captions remain full, plain and punctuation-free with the spoken word highlighted cyan. Graphic labels must not duplicate narration sentences.

## What to avoid

- Two columns of anonymous `RAG` and `AGENTIC RAG` cards connected by arrows.
- A glowing AI chip, robot head, neural network, vector-database cylinder or neon particle tunnel.
- Seven documents fanned at full size; the corpus count matters, but only retrieved evidence should command attention.
- A faux chatbot screen containing the narration as message bubbles.
- A second-search line that appears before `AUDIO-90` is discovered.
- A red “wrong answer” for the baseline. The recorded baseline abstained and said the remedy still required checking.
- Treating the 30-day return policy as the reason for replacement. The separate `AUDIO-90` warranty establishes the 90-day replacement remedy.
- Continuous bobbing, decorative parallax, spinning agent rings or a cost meter that never stops.
- Installing a full animation library for one effect that can be expressed from the Remotion frame.

## Planning limits

This pass does not select or license a headphone model, font or sound effect. It does not confirm an exact timeline, caption cue map, soundtrack mix, episode CTA or renderer package versions. The folder and Motion shared-layout demos were visually inspected; the GSAP Flip and Anime.js drawable examples were also visually inspected; other assessments are explicitly source/docs based. Before production, reconcile the Day 9 episode number and ending, record the narration, derive exact cues, confirm the active Remotion version/license context, and prototype the folder-to-policy transition at actual phone size.
