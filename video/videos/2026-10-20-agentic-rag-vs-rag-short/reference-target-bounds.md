# Recorded RAG replacement target bounds

Measured 21 October 2026 for the revision 7 recorded-pronunciation repair. Times are local to each take. These are acoustic replacement guards, not Whisper/DTW word timestamps. The review used short-window waveform energy, spectrogram/formant transitions, stop closures and neighboring-word preservation. Apply an 8–12 ms equal-power crossfade inside each guard and choose the nearest zero crossing.

| Target | Local range | Confidence | Neighbor guard |
| --- | ---: | --- | --- |
| p01 first RAG | 1.420–1.742 s | High | Quiet after `where`; stop before `and` begins near 1.746 s. |
| p01 second RAG | 2.382–2.554 s | High | Includes the low-energy /r/ lead; `fit` begins near 2.566 s. |
| p03 RAG | 2.944–3.506 s | Medium-high | Keep the 2.956–3.002 s onset and internal closure; `pipeline` begins near 3.514 s. |
| p09 RAG | 0.492–0.826 s | Medium | Coarticulated after `That's`; the cut keeps its /s/ left of the voicing transition. Long quiet gap before `find`. |
| p19 RAG | 1.142–1.410 s | Medium-high | Actual voiced target despite `FixedRug` ASR positions landing later in silence; follows fixed's stop tail. |
| revision 7 p22 RAG | 1.652–1.910 s | Medium | Continuous `agentic RAG everywhere`; cuts follow formant changes. Unhinted ASR gives the narrower 1.67–1.89 s locator. |

The correct recorded donor is `audio/reference-rag-20261021/recording-0843-cleaned-2.wav`. Parent analysis identifies its active RAG as approximately 2.355–2.930 s. Preserve its complete /r/ onset and /g/ closure/release rather than trimming to the ASR token.

Evidence images and fresh p22 ASR are under `audio/reference-rag-20261021/target-analysis/`. The superseded two RAG occurrences in revision 6 p22 were intentionally excluded.
