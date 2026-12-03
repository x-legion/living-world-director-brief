# Living World — Director Brief (completion-first edition)

The instruction set for generating a **90-second, single-file animated film**: one living world with its own physics, pulse and rules, where 15–20 scenes are places and states of that world rather than slides.

This repo does **not** contain a finished video. It contains the brief a video-generating agent must obey, the loader prompt that hands it an idea, the ledger that proves the brief still says what it must, and the test for the calibration page. The tested code lives **inside the brief's appendices** — the standalone `.js` copies from the previous revision were removed because they no longer matched those appendices.

> **Why completion-first:** an earlier run took over four hours and never produced a video. The hosted renderer is much slower than the machine these numbers were measured on. Finishing is worth more than ambition, so the brief now calibrates the machine *before* design and caps expensive calls.

## Files

| File | Role |
| --- | --- |
| `director_brief.md` | The brief (~58 KB). Authority, section 0a (completion comes first), mission, World Bible, scene rules, toolbox, GLSL (6a), design/type taste (6b), renderer facts (7), **7a calibrate-and-pick-a-tier**, short QA (8), delivery (9), Appendices A–F. Appendix A embeds the tested `kit.js` — including `isFrameTick(t, fps)`; D embeds the shader kit; E embeds 3D materials; F embeds the calibration page script. |
| `loader_prompt.txt` | Compact prompt with `{{IDEA}}` / `{{BRIEF_URL}}` placeholders. Fetch the brief first; if it fails, `CORE` applies at **tier C**. Adds `FINISH FIRST` and the hard call budget inline. |
| `ledger2.py` | Verifies the brief and loader still contain all **78 tracked requirements** plus **6 must-not checks**, that embedded Appendices A/D/E match tested files *if those files are present*, that no font recommendation is banned, that the brief stays under 59,000 chars, and that the calibration script matches `page_script.js` if present. |
| `calibration.test.js` | Executes Appendix F's page script in Node with a stub DOM and a **real WebGL context**; checks frame-0 drawing, node transforms, WebGL draws, non-blank shader frames and the `feTurbulence` update. |
| `README.md` | This file. |

## What changed in this revision

- **Section 0a — completion comes first.** Calibrate before designing; spend expensive calls like money (at most 1 calibration render, 1 `check_scene`, 1 fix pass, 1 final render); QA is advisory; a failed render drops a tier rather than retrying unchanged; no per-pixel loops above 480×270 and no more than ~2,000 particles.
- **Section 7a — calibrate, then pick a tier.** Render Appendix F for 3 s with a distinct `jobId` (your job id + `cal`), read `M = renderSeconds / frames`, then design to:
  - **Tier A** (M ≤ 0.33 s) — everything in the brief, film averaging ≤ ~0.25 s/frame, 30 fps.
  - **Tier B** (M ≤ 0.9 s) — WebGL ≤ 480×270 and ≤ 15 s on screen; light/medium shaders at `scale: 0.25`; Three.js only for a small hero object; ≤ 100 animated DOM nodes; 30 fps.
  - **Tier C** (M > 0.9 s or calibration failed) — no WebGL, SVG filters or shader layers; buffers ≤ 480×270; ≤ 80 animated nodes; 24 fps; HTML ≤ 80 KB.
- **Frame-tick gate.** `isFrameTick(t, fps)` in Appendix A: update state every 1/60 s tick, but draw WebGL and large canvases only on captured frames.
- **Clean `check_scene` runs.** Load classic scripts with `defer`, start code on `DOMContentLoaded`, create WebGL contexts with `preserveDrawingBuffer: false`, and draw frame 0 synchronously at load.
- **Shorter QA.** No probing already-verified libraries; watchdog only for true failures (`STATIC` after 1 s, off-frame text, HUD text); one `check_scene` call with ~15 timestamps up to 89; fix once, then render.
- **Removed:** `kit.js`, `shaderkit.js`, `materials.js` and their tests plus `shader.cost.js`. They were copies of the old appendices; the new brief revised them, and the new ledger deliberately skips identity checks when they are absent. They remain recoverable from git history (`6c24627`).

## Non-negotiables

- **No HUD of any kind** — no corner labels, beat/scene numbers, timecode, progress bar or border. Story UI is content, not HUD.
- **Never invent facts** — numbers come from the fetched source; uncertainty is a metaphor, never a factual diagram.
- **Never strobe** — at most 3 flashes/s, no large-area high-contrast flicker.
- **90 s exact**, one HTML document ≤ 120 KB (80 KB at tier C), 1920×1080, deterministic from one `t`-driven rAF loop (no `Math.random`, CSS transitions, `<video>`, `<audio>` or `<iframe>`).
- **15–20 scenes**, 2–8 s each, at least 8 diagrams/infographics; **CSS3D in every tier**, Three.js only where the tier allows; everything alive, including background and end card.
- **Finish:** ≤ 1 calibration render, ≤ 1 `check_scene`, ≤ 1 fix pass, **1 final render**. If it fails, drop a tier, render once more, then stop and report.

Pinned libraries: `gsap@3.13.0`, `three@0.170.0` (import map), `d3@7.9.0`, `matter-js@0.20.0`.

## Using the brief

1. Put an idea in `{{IDEA}}` and a URL in `{{BRIEF_URL}}` in `loader_prompt.txt`.
2. `web_fetch` the brief with `maxCharacters=60000` (plus up to 5 inner pages) and **read all of it before writing code**. Fallback: inline `CORE` at tier C.
3. Build Appendix F, render the 3 s calibration once, compute `M`, choose a tier from 7a, then write the film.
4. Keep a `WORLD` constant, drive scenes from one scene table, draw frame 0 at load, follow section 8 QA, and call `render_video` once with the tier's fps and the exact `jobId`.

## Verification

```bash
python3 ledger2.py
```

Result in this repo:

```
checked 78 requirements + 6 must-not checks: LEDGER2 PASS
structural checks: PASS
final structural verdict: PASS
```

`calibration.test.js` is CommonJS and needs a real WebGL context via [`gl`](https://www.npmjs.com/package/gl). It also reads `kit.js`, `shaderkit.js` and `page_script.js` from its own directory — extract those three from Appendices A, D and F of the brief to run it. Not run here: `gl` is not installed.
