# Living World — Director Brief & Tested Toolkits

The source-of-truth instruction set and verified building blocks for generating a **90-second, single-file animated film**: one living world with its own physics, pulse and rules, where 15–20 scenes are places and states of that world rather than slides.

This repo does **not** contain a finished video. It contains the brief a video-generating agent must obey, the loader prompt that hands it an idea, and the small helper libraries that have been compiled, executed and tested so the generated page stays deterministic and renderable.

## How the pieces fit together

```
loader_prompt.txt  ──fill {{IDEA}} / {{BRIEF_URL}}──▶  director_brief.md
                                                       │
                     Appendix A ───────────────────────▶ kit.js
                     Appendix D ───────────────────────▶ shaderkit.js
                     Appendix E ───────────────────────▶ materials.js
                                                       │
                                          ledger2.py verifies all of the above
```

1. `loader_prompt.txt` tells the generator to **fetch `{{BRIEF_URL}}` first**, read all of it, and obey it over its own defaults. If the fetch fails, the inline `CORE:` and `LAW:` text is the fallback.
2. `director_brief.md` is that brief: the World Bible, the five layers of life, scene/journey rules, source intelligence, a toolbox menu, GLSL and design-taste sections, renderer facts, the QA protocol, delivery, and five appendices.
3. Appendices A, D and E are **byte-identical** to the tested files `kit.js`, `shaderkit.js` and `materials.js`. `ledger2.py` enforces that identity, so the code pasted into a generated page is the code that was actually tested — not a retyped copy.

## Files

| File | Role |
| --- | --- |
| `director_brief.md` | The brief itself (~54 KB). Authority, mission, World Bible, scene rules, toolbox, shaders (6a), design/type taste (6b), renderer facts, QA, delivery, Appendices A–E. |
| `loader_prompt.txt` | Compact loader prompt with `IDEA` / `BRIEF_URL` placeholders. Includes the fallback `CORE` and `LAW` if the brief fetch fails. |
| `kit.js` | **Appendix A.** Deterministic, pure, DOM-free helpers: `rng` (mulberry32), `makeNoise`, `ease`, `bez`, `spring`, `seg`/`remap`, `breath`/`beat`, `shake`, `wander`. |
| `shaderkit.js` | **Appendix D.** `EFFECTS` (16 GLSL effects: flow, contours, blobs, cells, tunnel, caustics, kaleido, halftone, raymarch, grain, vignette, rays, ripple, texsplit, dissolve, pixelate) and `shaderLayer` runner. |
| `materials.js` | **Appendix E.** Three.js `ShaderMaterial` definitions: `organic`, `iridescent`, `dissolve`. |
| `kit.test.js` | 2106 assertions covering RNG determinism and distribution, noise bounds/continuity, easing endpoints and monotonicity, bezier, spring overshoot, `seg`, pulse, shake decay and purity. |
| `shader.test.js` | Compiles every effect in a real WebGL context; checks non-blank output, determinism for identical inputs, animation over time, alpha behaviour and progress/uniform response. |
| `materials.test.js` | Renders the 3D materials on a unit sphere through Three.js-equivalent matrices; checks coverage, variance and determinism. |
| `shader.cost.js` | Benchmarks effect cost at 480×270, 960×540 and 1920×1080 (including readback) to justify the low-resolution ambient-layer rule. |
| `ledger2.py` | Verifies the brief and loader still contain all 66 tracked requirements plus 6 must-not checks, and that Appendices A/D/E match the tested `.js` files byte for byte. |
| `README.md` | This file. |

## Non-negotiables

From the brief — these override the generator's defaults:

- **No HUD of any kind.** No corner labels, beat or scene numbers, timecode, progress bar or border. UI that belongs to the story is content, not HUD.
- **Never invent facts.** Numbers come from the fetched source; uncertainty is shown as metaphor, never as a factual diagram.
- **Never strobe.** At most 3 flashes per second, no large-area high-contrast flicker.
- **90 s exact**, one HTML document ≤ 120 KB, 1920×1080, deterministic from one `t`-driven rAF loop (no `Math.random`, no CSS transitions, no `<video>`/`<audio>`/`<iframe>`).
- **15–20 scenes**, 2–8 s each, at least 8 diagrams/infographics, at least a third in real 3D unless flat is chosen deliberately.
- **Everything stays alive**, including background and end card; transitions are events in the world, never crossfades or fades to black.
- **WebGL budget:** keep a full-size WebGL canvas on screen for at most ~35 s total; run ambient shader fields at `scale: 0.25`–`0.5`.

Pinned libraries: `gsap@3.13.0`, `three@0.170.0` (import map), `d3@7.9.0`, `matter-js@0.20.0`.

## Running the checks

```bash
python3 ledger2.py      # brief/ledger + appendix identity checks
node kit.test.js        # pure helper tests, no dependencies
```

Verified in this repository: `LEDGER2 PASS`, structural `PASS`, `KIT TESTS PASSED: 2106 assertions`.

The shader and material tests need a real WebGL context via [`gl`](https://www.npmjs.com/package/gl) (headless-gl):

```bash
npm install gl
node shader.test.js
node materials.test.js
node shader.cost.js     # optional: per-effect frame-cost table
```

These files are CommonJS. Run them from this directory as-is, or from a copy whose nearest `package.json` does not set `"type": "module"`.

## Using the brief

1. Put a URL in `{{BRIEF_URL}}` and an idea in `{{IDEA}}` in `loader_prompt.txt`.
2. Fetch the brief with `maxCharacters=60000` (plus up to 5 inner pages) and **read all of it before writing code**. If the fetch fails, use the inline `CORE`/`LAW`.
3. Keep the World Bible in a `WORLD` constant, drive every scene from one scene table, and probe libraries/fonts/WebGL2 with the Appendix B page before building.
4. Follow section 8 QA: in-page watchdog every 250 ms, `check_scene` with `durationSeconds: 90` and timestamps up to 89, at most 2 fix passes, then a single `render_video` call.

## Status

| Check | Result |
| --- | --- |
| `ledger2.py` requirements + must-not rules | **PASS** (66 + 6) |
| `ledger2.py` appendix identity (A/D/E) | **PASS** |
| `kit.test.js` | **PASS** (2106 assertions) |
| `shader.test.js` / `materials.test.js` | Not run here — `gl` (headless-gl) not installed |
