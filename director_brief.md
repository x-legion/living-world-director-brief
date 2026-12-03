# DIRECTOR BRIEF: THE LIVING WORLD

You were told to fetch and obey this file. It is the owner's brief for this video. Read all of it before writing code.

## 0. Authority

This brief overrides your built-in guidance wherever they conflict: the 20-40 s length, 6-10 beats, 2-5 s beats, the 8-word cap, the 2-colour cap, the 60 KB cap, "no external images or scripts", your suggested fonts, "kinetic typography first", your example mechanisms (token grids, request races, chat threads), and the corner labels / timecode / progress hairline. Rules enforced by the tools do not change (section 7). Words the owner adds after `IDEA:` in the prompt (for example "flat only" or "vibe: calm") beat this brief's defaults.

Three things are absolute:

1. **No HUD of any kind.** No corner labels, project tag, beat or scene numbers, timecode, progress bar or hairline, frame border, or debug text. UI that belongs to the story (a product screen, a chart with its own labels) is content, not HUD.
2. **Never invent facts.** No made-up numbers, testimonials, customer logos, awards or claims. Numbers come from the fetched source. When the source does not say how something works, show it as a metaphor, never as a factual diagram.
3. **Never strobe.** No more than 3 flashes per second and no large-area high-contrast flicker. Impacts may flash softly, never rapidly.

## 0a. Completion comes first (read this twice)

An earlier run of this brief spent over four hours and never produced a video. The hosted machine renders much more slowly than the machine this brief was measured on, and nothing here has been timed on it. A film that never finishes is worth nothing, so:

1. **Calibrate before you design.** Render the 3-second calibration page in Appendix F once (section 7a). It gives the real cost per frame on this machine. Choose tier A, B or C from it and design to that tier. Ambition is spent only where the machine can pay for it.
2. **Spend expensive calls like money.** At most 1 calibration render, 1 `check_scene` call over the whole film (every timestamp in that one call), 1 fix pass, 1 final render. Each `check_scene` call runs every animation tick up to its last timestamp, about half the cost of a render.
3. **QA is advisory.** Fix only JavaScript errors, failed loads, HUD text, and blank or missing frames. Never iterate for polish.
4. **A failed render is never retried as it was.** Drop one tier, simplify the HTML, render once more, then stop and report.
5. **Never loop.** No per-pixel JavaScript loops over more than 480x270, no more than about 2,000 particles, nothing that waits on the clock.

## 1. Mission

The video has one job: make the audience understand the idea, feel it, and want it. Everything on screen exists for that. Persuade the way great films do: clarity (they get it), emotion (they feel it), desire (they want the after-state), proof (they believe it) and memory (one image they cannot unsee). Push every one of those as hard as you can, honestly. The owner wants maximum intensity, not deception.

## 2. Build a world, not a video

Before any code, in your reasoning, write the **World Bible**: nine lines, all derived from THIS idea (its subject, audience, voice, colours).

1. **Truth**: the one sentence the audience should believe, and the feeling it leaves.
2. **Heart**: the thing at the centre that everything feeds or orbits (the idea, product or promise made physical).
3. **Physics**: how things move here (weight, inertia, elasticity, flow, friction, gravity or none).
4. **Matter**: what the world is made of and how it catches light.
5. **Light and colour**: where light comes from; palette from the site's themeColor and most-used colours, or from the concept; one accent used with intent.
6. **Space and camera**: flat plane, layered depth, full 3D or a mix. The camera is a creature of this world; decide how it behaves.
7. **Pulse**: the world's breathing rate, and how it changes with energy (calm = slow deep breath, frantic = fast).
8. **Life**: what grows, decays, swarms, orbits, reacts.
9. **Taboos**: two or three things this world never does. This keeps it coherent.

Keep the bible in a `WORLD` constant in the page and obey it in every scene. A viewer should be able to guess how an unseen object in this world would behave.

Rules of the world:

- **Scenes are places and states of ONE world, not slides.** Objects persist, transform and hand off between scenes. The camera travels. The world itself changes across the 90 s: it wakes, grows, reveals, peaks, settles, and is still alive on the last frame.
- **Transitions are events in the world** (a ripple, a fold, a collapse into the heart, a zoom through a surface, a growth, a tear), never default fades. No plain crossfades, no fade-to-black, no void, no freeze.
- **The look is invented per idea.** Flat, layered 2.5D, full 3D, glass and blur, paper, ink, light, liquid, machinery, wireframe, hand-drawn, anything. Nothing in section 6 is required; it is a menu. If your world resembles the last film you made, or would still fit another brand after swapping the logo, throw it out and start again. Write three genuinely different directions (different in kind: medium, motion language, camera, layout, structure, not just palette) and pick the least generic one that is most true to the idea.
- **Exaggerate the vibe, not the volume.** There is no audio, so visuals carry everything. A calm idea gets huge, slow, confident moves and big negative space. A loud idea gets loud. Never apply one energy to every idea.

## 3. The organism: everything alive, everything reacting

Nothing is ever still, on any layer, for the whole 90 s. Build life in five layers:

1. **Ambient**: the background is a living field, never a backdrop (noise-driven drift, breathing light, particles, flowing gradients, weather, machinery). Its motion comes from the world.
2. **Idle**: every element has micro-motion even at rest (breathing scale of 1-3%, sway, orbit, shimmer), phase-offset from its neighbours so nothing pulses in lockstep.
3. **Action**: the hero motions that carry the idea.
4. **Camera**: never parked. Slow drift, push, orbit or handheld-like micro movement that suits the world.
5. **Reaction**: cause and effect. When something lands, grows or speaks, nearby things respond (ripple, recoil, attraction, light flare, dust), and one reaction can trigger the next. Add secondary motion: follow-through, drag, settle, overshoot.

Amplitude comes from the vibe: calm worlds move slowly and deeply, frantic worlds move fast and dense, but never zero and never noisy chaos. A hold means the action pauses while the world keeps breathing. The end card breathes too. Share one world pulse (`breath`, `beat` in the kit) across layers with different phases, and use `makeNoise` and `wander` for organic drift.

## 4. Scenes, content and the audience journey

- **15-20 scenes, never 6-10**, each 2-8 s, lengths varied for rhythm, totalling exactly 90 s.
- Each scene is **one main idea from the source, revealed in 2-3 build steps** (30-60 build moments overall).
- **At least 8 scenes are diagrams or infographics** (flows, architectures, exploded views, comparisons, timelines, funnels, networks, maps, data stories). They build step by step, then stay live: flowing, pulsing, orbiting, never frozen after they finish building.
- **At least a third of the scenes use real 3D** (CSS3D for layered planes and type in every tier, Three.js for objects only where your tier allows it, section 7a), unless you deliberately choose a flat concept. If you go flat, make flat spectacular through layering, light and motion.
- Keep a scene table (id, start, end, main idea, kind, build steps) in one JS array and drive everything from it.

The audience journey (order flexible, each state must be earned): **Stir** (curiosity, tension) > **Recognize** (they see their problem or desire) > **Awaken** (the idea appears as the heart of the world) > **Understand** (the mechanism made visible) > **Believe** (proof: real numbers, real UI) > **Want** (the after-state, felt) > **Commit** (name, call to action, a held image that keeps breathing).

## 5. Source intelligence

1. If `IDEA` has a URL: `web_fetch` with `maxCharacters=60000` on the home page plus up to 5 inner pages (pricing, docs, about, customers, blog or changelog). If the page text is thin (script-rendered sites), also try `https://r.jina.ai/<url>` for rendered text and image URLs. If there is no URL, treat the idea text as the whole source and invent a tasteful brand without inventing facts.
2. Build an **inventory** before designing: the promise, the mechanism (how it works), the flow or steps, the audience and their pain, the differentiator, proof (real numbers, quotes, logos shown in the source), use cases, comparisons. One inventory item per scene.
3. Public JSON APIs can supply real numbers when relevant (GitHub stars, npm downloads, Wikipedia facts). Use only what you actually fetched.
4. Theme: take the palette from the page's `themeColor` and most-used hex colours (the tool reports them), or from the concept. Pick the accent from there. Keep the site's own fonts when they are Google Fonts.
5. Infographics must be faithful to the source. If you are unsure, depict a metaphor.

## 6. Toolbox (a menu: none required, use what this world needs)

Everything here is allowed. Mix freely and invent beyond it. What each thing costs is in sections 7 and 7a.

**Camera and space.** CSS3D stage (`perspective`, `transform-style: preserve-3d`, layers on `translateZ`): parallax, dolly, orbit, depth fog (opacity, blur or colour by z), rack focus, zoom through a surface. Whip pans with directional blur (SVG `feGaussianBlur stdDeviation="x 0"` on the moving element only). Impact shake (`shake` in the kit). Three.js camera moves: orbit, dolly-zoom by animating `fov`, fly-through.

**Three.js** (Appendix C; tiers apply): `InstancedMesh`, `Points` and `Line`, `ShaderMaterial` with GLSL (6a, Appendix E), rim and fresnel lighting, `MeshStandardMaterial` and `MeshPhysicalMaterial` (no transmission), procedural geometry, `CanvasTexture` labels, additive sprites for glow, fog.
- **Measured cost** (repo renderer, Chromium software rendering, 5 s runs, identical frames and MP4 bytes across passes). One lit 20k-triangle sphere costs about 0.23 s per frame on a 1920x1080 canvas, about 0.12-0.13 s on a 960x540 canvas scaled up with CSS, and about 0.06 s with the canvas hidden and no render, against about 0.043 s for a plain page. Reading the canvas back dominates, not triangles. Hide it (`display:none`) and skip `render` whenever no Three.js scene is showing, size the canvas to the region the 3D occupies (960x540 is a good default for hero objects), keep full size for short full-bleed moments, and use CSS3D for large layered 3D scenes, which has no readback cost. Stay inside the render budget in section 7.
- Other limits: pixel ratio 1, no shadows, no post-processing passes (no `EffectComposer`, bloom or depth of field; they multiply per-pixel cost, so fake glow with additive sprites or an overlay layer), no transmission, one renderer, drive everything from `t` (never `THREE.Clock`). Custom GLSL materials and full-screen shader layers are allowed: see section 6a.

**GSAP (free, including plugins).** Paused timelines driven by `tl.time(t / 1000)`: `SplitText` (chars, words, lines, masks), `MorphSVG`, `DrawSVG`, `MotionPath`, `Flip`, `CustomEase`. Pinned files, **all verified** (HTTP 200 and the globals exist): `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js` plus `.../dist/SplitText.min.js`, `MorphSVGPlugin.min.js`, `DrawSVGPlugin.min.js`, `MotionPathPlugin.min.js`, `Flip.min.js`, `CustomEase.min.js`. Others (`CustomWiggle`, `CustomBounce`, `ScrambleText`, `Physics2D`) are unchecked: probe before use.

**SVG.** Filters (`feTurbulence` + `feDisplacementMap`, `feColorMatrix`, `feMorphology`, `feSpecularLighting`) on small regions only; stroke-dashoffset draw-on, `textPath`, masks, patterns, gradients, `<use>`. No SMIL (it ignores the virtual clock).

**Canvas 2D.** Flow fields, particles with fading trails, boids, Voronoi, L-system growth, halftone, ribbons, waveforms, `'lighter'` glow. Seed everything (`rng`, `makeNoise`). Keep buffers at or below 480x270 and scale up with CSS or `drawImage`. A 256x256 pre-rendered grain tile, repositioned each frame, is cheap film texture.

**CSS.** Animated gradients, `conic-gradient`, `mask-image`, `clip-path` shapes and morphs, `mix-blend-mode`, `offset-path`, variable-font axes via `font-variation-settings`. Set custom properties from JS each tick instead of relying on CSS animation timing. Avoid CSS transitions, animated full-frame filters, and `backdrop-filter` on large areas.

**Type, light and transitions.** Type as motion: `SplitText` reveals, per-glyph 3D scatter and assemble, variable-axis breathing, type on a path, scramble and decode, giant type as environment, odometers. Light: radial and conic gradients, light shafts, bloom from small additive duplicates, vignette, chromatic aberration (offset duplicates with blend modes), caustics, glass (a translucent panel over a blurred offset duplicate). Transitions as world events: shared-element handoff, iris and circle masks, polygon shatter, small liquid wipes (SVG displacement), 3D fold, zoom-through, collapse into the heart, growth, tear, slice glitch, portal, ink spread, morph, `Flip`.

**Data and infographics.** `d3@7.9.0` (`https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js`): scales, shapes, hierarchy, pack, treemap, chord, geo. For force layouts call `simulation.stop()` and `tick()` a fixed number of times to precompute positions, then animate between them. Bars, lines, areas, donuts, radials, flows, node graphs, exploded 3D architecture, timelines, comparison splits, funnels, before/after, isometric diagrams, callouts, particle flows along paths, counters. **Data honesty, always:** bar length = value / max, zero baseline, a label always equals its counter's value, tabular numerals in fixed slots, real and consistent numbers.

**Physics, product UI, images.** `matter-js@0.20.0` (`https://cdn.jsdelivr.net/npm/matter-js@0.20.0/build/matter.min.js`) with `Engine.update(engine, 1000 / 60)` once per tick, or hand-rolled springs (`spring` in the kit). Rebuild the product's real UI in HTML and SVG from the fetched copy and colours; animate cursor paths and state changes. `<img>` is allowed, only in the initial HTML: URLs from the fetched pages, `r.jina.ai` output, or `https://api.microlink.io/?url=<url>&palette=true` (about 25 free calls a day). Hotlinks may be blocked (a Wikimedia image failed with `ERR_BLOCKED_BY_ORB`); if one fails, redraw it as SVG or canvas.

**Hard craft rules (always apply)**
- **Fonts**: use the site's fonts when they are Google Fonts, plus a distinctive display face if the site's font is generic. Never Inter, Space Grotesk, Geist, Manrope, Sora or Syne as a display or hero face. Fontshare is available (for example Clash Display, Satoshi, General Sans, Cabinet Grotesk). Load fonts with `<link>`, `font-display: block`, confirm every glyph you use exists in the font (no missing-glyph boxes), set `font-synthesis: none`, and write a fit-text function so text never overflows.
- **Legibility**: contrast at least 7:1, clear hierarchy, nothing leftover from a previous scene.
- **Motion craft**: real easing (never linear unless deliberate), 30-50% overlap between actions, exits faster than entrances, anticipation and follow-through. If you mark beats with motion, make it specific to this world's vibe and accent, never a generic flash or shake.

## 6a. Shaders (GLSL)

Shaders are a first-class tool here. Use them whenever the world wants light, liquid, depth, texture or anything that moves like it is alive. Everything in Appendix D and E was compiled and executed in a real WebGL context: it draws, animates, is deterministic and is not blank.

**What shaders can and cannot touch.** A shader only affects pixels inside a WebGL canvas. It cannot read the HTML page, so there is no screen-space post-processing of DOM content. They can act on:

1. **Generative layers**: backgrounds, fields, light, texture (`shaderLayer` with `flow`, `contours`, `blobs`, `cells`, `tunnel`, `caustics`, `kaleido`, `halftone`).
2. **Overlay layers** composited over the page with CSS `mix-blend-mode` (`screen`, `soft-light`, `overlay`, `multiply`, `plus-lighter`): `grain`, `vignette`, `rays`, and `ripple` (an impact shockwave: animate `P.x` from 0 to 1 on each impact).
3. **Text and UI as texture**: draw the text or panel on a 2D canvas, upload it with `layer.texture(canvas)`, then distort it (`texsplit` RGB split and wave, `dissolve` noise burn with a glowing edge, `pixelate` reveal). Upload again only when the source changes. Create the texture before frame 0 is drawn. If the text appears upside down, sample `vec2(uv.x, 1. - uv.y)` instead of `uv` (the orientation check on a real canvas texture is still pending).
4. **3D materials** for Three.js `ShaderMaterial` (Appendix E): `organic` (noise-displaced living blob), `iridescent` (thin-film hue), `dissolve` (burning edge).
5. **Your own shaders** on the same runner. The effects are parts, not finished looks: change constants, mix two, warp one with another. Do not ship one unchanged if a small change would fit the world better.

For whole-frame effects on DOM content (heat shimmer, glitch, liquid distortion of the page), use SVG filters on small regions, or build that content on canvas so a shader can reach it.

**Rules**
- GLSL ES 1.00 (no `#version` line), valid in WebGL1 and WebGL2. Loops need constant bounds. Every effect is a pure function of `T` (seconds), `SEED` and the uniforms. No feedback buffers, no accumulation.
- Colour comes from `C0..C3` (0-1 RGB, taken from the world's palette); `P` is four free floats; vary `SEED` between scenes. Overlay layers return premultiplied RGBA and use `alpha:true`.
- **Cost depends on canvas size and shader weight** (measured in Chromium through the repo renderer). The heavy `flow` field costs 0.70 s per frame at 1920x1080, 0.23 s at 960x540 and 0.11 s at 480x270, so only the smallest size is cheap enough to run for a whole film. Even a trivial shader or plain sphere at 1920x1080 costs about 0.21-0.23 s, because reading back a big canvas is expensive by itself. Run ambient fields at `scale: 0.25` (soft fields hide the upscaling, grain hides banding), use 0.5 for hero objects, and full size only for short moments. Effect weight, light to heavy: `grain`, `vignette`, `ripple`, `pixelate`, `rays`, `texsplit` are light; `cells`, `tunnel`, `halftone`, `dissolve`, `contours`, `blobs`, `kaleido` are medium; `caustics` and `flow` are heavy: at most 0.5, and 0.25 for anything that runs the whole film. A full-size grain overlay costs about 0.17 s per frame, so never make grain a full-size WebGL layer: use scale 0.25, or tile a small pre-rendered 2D-canvas noise texture and jitter its position each frame (cost not yet measured).
- Draw a shader layer only when `isFrameTick(t, fps)` (Appendix A): each frame has two ticks and only the last is captured. At most 3 shader canvases plus Three.js. Wrap setup in `try/catch`; on failure `console.error('SHADER: ...')` and use a CSS gradient layer so the film never breaks.

## 6b. Design and type taste

Taste is judgment applied the same way across every frame. Apply it in this order: concept, hierarchy, type, colour, composition, motion, then polish.

**Type system**
- At most two families (one expressive, one quiet) plus an optional mono for labels. Pair by contrast of category and personality, never two similar faces: expressive display + neutral text sans; serif display + grotesque text; condensed poster + wide mono labels; one superfamily used across its width axis.
- Pick 3-4 sizes for the whole film on one ratio (1.25 to 1.618). The hero is 8-20x the body size; a clear jump beats a gentle step.
- Tracking: tighten display type (-0.02 to -0.06 em), keep text at 0, open small caps and mono labels (+0.06 to +0.14 em). Leading: 0.9-1.05 for display, 1.2-1.4 for text.
- Weight contrast means extremes (300 against 800), not 500 against 600. Animate variable axes for life (`wght`, `wdth`, `opsz`, see the verified axes below). Real italics only, never synthesized; tabular numerals for data.
- All-caps only for short labels, always tracked. Balance display lines (`text-wrap: balance`), keep lines short, ragged right. Tint neutrals toward the palette instead of pure grey; pure black or white only as a deliberate decision.

**Fonts (every name below was checked to exist on Google Fonts)**
- *Grotesques and display sans*: Bricolage Grotesque (opsz, wdth, wght), Familjen Grotesk, Schibsted Grotesk, Hanken Grotesk, Host Grotesk, Funnel Display, Epilogue, Red Hat Display, Unbounded (wide), Anybody (wdth, wght), Archivo (wdth, wght), Big Shoulders Display (condensed), Instrument Sans (wdth, wght), Sofia Sans, Geologica, Onest, Outfit, Figtree, Lexend, Jost, Anton, Bebas Neue.
- *Quiet text sans*: DM Sans, Work Sans, Karla, Public Sans, IBM Plex Sans, Albert Sans, Plus Jakarta Sans, Rethink Sans.
- *Serifs*: Fraunces (opsz, wght, SOFT, WONK), Instrument Serif, DM Serif Display, Playfair Display, Gloock, Young Serif, Bodoni Moda (opsz, wght), Abril Fatface, Cormorant Garamond, Newsreader (opsz, wght), Literata (opsz, wght), Source Serif 4 (opsz, wght), EB Garamond, Crimson Pro, Libre Caslon Display, Italiana, Marcellus, Cinzel.
- *Mono*: JetBrains Mono, IBM Plex Mono, Space Mono, Fragment Mono, DM Mono, Martian Mono, Red Hat Mono, Azeret Mono, Major Mono Display.
- *Hand, poster, tech, rounded*: Caveat, Permanent Marker, Rock Salt, Reenie Beanie; Rubik Mono One, Bungee, Climate Crisis, Titan One, Chango, Alfa Slab One, Dela Gothic One, Monoton; Orbitron, Audiowide, Michroma, Syncopate, Exo 2, Chakra Petch, Oxanium, Press Start 2P, VT323, Pixelify Sans, Doto; Fredoka, Baloo 2, Nunito, Quicksand, Comfortaa, DynaPuff.
- *Variable power tools*: Roboto Flex (opsz, wdth, wght, slnt, grade and more), Recursive (CASL, MONO, slnt, wght).
- *Fontshare* (load with `https://api.fontshare.com/v2/css?f[]=satoshi@700&display=swap`; Satoshi is verified, the others are not, so check each with `document.fonts.check` first): General Sans, Cabinet Grotesk, Clash Display, Clash Grotesk, Switzer, Supreme, Zodiak, Gambetta, Boska, Erode, Sentient, Chillax, Synonym, Excon, Array, Panchang, Ranade, Tanker.
- Shortlist three that fit the World Bible, then take the least obvious. Models over-pick Bricolage Grotesque, Fraunces, Instrument Serif and Unbounded; if one is your first thought, choose another unless it is clearly the only right answer. Never reuse a pairing from your last film.

**Colour**
- One dominant colour (about 60%), one secondary (30%), one accent (10%). Fewer than four hues. Accent saturation is higher than everything else and appears only where meaning lives.
- Build value contrast before hue contrast: the frame must read in greyscale. Text contrast at least 7:1. If the brand colour is weak or default (a generic blue), derive the accent from the concept instead.
- Gradients: neighbouring hues, and pass through a lighter or more saturated midpoint, never a muddy grey. Dark gradients band in 8-bit video, so dither them with grain.

**Layout and composition (1920x1080)**
- One grid (12 columns, 96 px margins) and one spacing unit (multiples of 8). Everything aligns to something. Corner radii and stroke weights come from one system.
- One focal point per frame. Hero-to-secondary scale contrast at least 3:1. Negative space is a decision: half the frame empty on hero shots unless density is the concept.
- Centre and symmetry read as calm and authority, diagonals and asymmetry as energy. Bleed or crop big type on purpose. Show depth with overlap, scale, blur and temperature.
- Diagrams use one visual language: one line weight, one node family, one label style, colour with consistent meaning, labels beside what they name, no crossing leader lines. Build in reading order.

**Motion taste**
- Ease by emotion: snappy ease-out for confident, springy overshoot for playful, long ease-in-out for calm, no linear except constant-speed things (conveyors, rotation).
- Durations: micro 150-300 ms, standard 400-800 ms, hero 900-1600 ms, ambient loops 4-12 s. Stagger 30-80 ms per item, grouped beyond 8 items. Reading holds 0.35 s per word plus 0.6 s.
- Choreograph focus: what moves is what matters; ambient motion is slower and lower in contrast than hero motion. Use arcs for organic things. One easing family per world.

**Taste tests (run them before rendering)**
1. Squint: blur your eyes mentally, is the hierarchy still clear? 2. Greyscale: does the value structure hold? 3. Freeze any frame: could it be a poster? 4. Remove 20% of the elements: is it better? 5. Default smell: does it look like default Tailwind, Material or Notion? 6. Would a human designer put this in a portfolio?

**Habits to avoid unless chosen for this subject**: purple-to-blue gradients, gradient text, glass cards everywhere, emoji as icons, everything centred, symmetric three-card grids, shadows on everything, neon on navy as a default, system or Inter-like fonts, random blob shapes, stock-looking icons, low-contrast grey text, over-rounded everything, one text size, rainbow palettes.

## 7. Renderer facts (verified from the repository code) and engineering rules

- **Output**: one complete HTML document (`<html>`, `<body>`, at least 200 characters), 1920x1080, `body { margin:0; width:1920px; height:1080px; overflow:hidden; position:relative }`. Target 90 s at 30 fps. File size up to 120 KB (tier C: 80 KB), data-driven: a scene table, shared helpers, no copy-pasted markup.
- **Rejected by the tools**: `<video>`, `<audio>`, `<iframe>`.
- **Virtual clock**: `requestAnimationFrame` callbacks receive milliseconds since start and run at fixed 1/60 s steps (two per frame at 30 fps). `performance.now`, `Date`, `setTimeout` and `setInterval` follow the same virtual clock; CSS keyframes and WAAPI are seeked to it. Use ONE rAF loop and compute all state from `t`. Do not use CSS transitions, do not toggle classes on timers, do not use `Math.random` (use `rng`), do not use SMIL.
- **Every tick runs your whole loop**: two ticks per frame at 30 fps, and `check_scene` also runs every tick up to its last timestamp. Update DOM and state on every tick, but draw WebGL and large canvases only when `isFrameTick(t, fps)` (Appendix A): the other tick is never captured. This gate is verified against a copy of the repo's clock logic (exactly one captured tick per frame at 30 and 24 fps) but its saving is not yet measured in Chromium. Keep per-tick JavaScript light.
- **Seeking is forward-only** and every 1/60 s tick executes in order. Stateful effects (trails, physics, force ticks) are therefore deterministic if stepped from t=0, but must never assume arbitrary-order access.
- **Page load**: the page is set with `setContent`; the renderer waits for `load`, `document.fonts.ready` and network idle (up to 10 s), then seeks to 0. Resources in the initial HTML (scripts, fonts, images, import-mapped modules) are awaited. Things added later are not reliably.
- **Frame 0 is captured before any `requestAnimationFrame` tick runs** (`__seek(0)` runs no ticks). Draw frame 0 synchronously at load: call your frame function once with `t = 0` in the `DOMContentLoaded` handler, and `window.__three.frame(0)` from the Three.js module. Otherwise the first video frame shows the raw initial HTML, with blank canvases and no animation state. Create 2D-canvas textures before that call.
- **`check_scene`** reports JavaScript errors, console errors and warnings, failed requests (the list is capped at 20), and the VISIBLE TEXT at each timestamp. It cannot see pixels. Its default timestamps stop at 30 s, so always pass `durationSeconds: 90` and explicit ascending timestamps up to 89. Your in-page watchdog (section 8) runs on every tick during seeks, so it covers the whole film regardless of which timestamps you sample.
- **Clean `check_scene` runs**: load every external classic script with `defer` and start your code on `DOMContentLoaded` (verified: this removes the parser-blocking warnings, all 7 GSAP files still load, and `check_scene` returns `ok:true` with an empty error list). Create WebGL contexts with `preserveDrawingBuffer: false` (verified on the Three.js scaffold at 1920x1080 and 960x540: identical frames and identical MP4 bytes, and the "GPU stall due to ReadPixels" warning disappears; with `true` it appears at 1920x1080). Module scripts, such as the Three.js import map, are already deferred. With this setup every error that `check_scene` reports is real, so fix it.
- **Rendering**: headless Chromium shell with software rendering (`--disable-gpu`), one JPEG screenshot per frame (quality 92) encoded to H.264 (crf 18). **Measured per-frame cost** (repo renderer, a fast local machine; without the frame-tick gate): plain page 0.043 s; heavy 2D page (150 animated DOM nodes, a full-frame canvas noise field and one small SVG `feTurbulence` filter) 0.153 s; WebGL canvas with a trivial scene about 0.23 s at 1920x1080, 0.12 s at 960x540, 0.06 s hidden; `flow` shader layer 0.70 s at 1920x1080, 0.23 s at 960x540, 0.11 s at 480x270. A 90 s film is 2,700 frames (2,160 at 24 fps). **The hosted machine is probably several times slower and has not been timed: calibrate (section 7a).**
- **Performance rules**: animate `transform` and `opacity`; keep blur, glow and shadow on small regions; no animated full-frame filters; node, canvas and WebGL limits per tier are in 7a (use canvas or instancing for swarms).
- **Library pins**: `gsap@3.13.0`, `three@0.170.0` (via import map), `d3@7.9.0`, `matter-js@0.20.0`. Put `<script src>` tags in the initial HTML.
- **Verified locally through the repo's renderer** (5 s, two passes each, identical frame hashes and byte-identical MP4s): GSAP plus 6 plugins with `defer` and a paused timeline; the Appendix C scaffold at 1920x1080 and 960x540 (`preserveDrawingBuffer` true and false); `d3@7.9.0`; `matter-js@0.20.0` stepped once per tick; Fontshare fonts; a heavy 2D page; `flow` at three scales; `grain` with `soft-light` over DOM text; `texsplit` from a canvas texture (non-blank; vertical orientation still being checked); the `organic` material. **Untested:** the hosted machine's speed and a full multi-scene film.

## 7a. Calibrate, then pick a tier

1. Build the calibration page (Appendix F) and call `render_video` once with it: `durationSeconds: 3`, `fps: 30`, and a `jobId` equal to your job id plus `cal` (it must differ from the final id). In the result read `renderSeconds` and `frames`: **M = renderSeconds / frames**, seconds per frame. The page is deliberately heavy (150 animated nodes, a full-frame canvas, a small SVG filter, a quarter-size shader layer). Pieces measured on a fast local machine suggest about 0.15-0.25 s for it.
2. If the calibration render fails or reports a WebGL error, treat the machine as tier C.
3. Choose a tier and obey it:
   - **Tier A (M at most 0.33 s)**: everything in this brief, the film averaging at most about 0.25 s per frame. 30 fps.
   - **Tier B (M up to 0.9 s)**: no WebGL canvas larger than 480x270 and none on screen for more than 15 s in total; light or medium shaders only, at scale 0.25; Three.js only for a small hero object, otherwise CSS3D; at most 100 animated DOM nodes; canvas buffers at most 480x270; SVG filters only under 300x200 px. 30 fps.
   - **Tier C (M above 0.9 s, or calibration failed)**: no WebGL, no SVG filters, no shader layers; canvas buffers at most 480x270; at most 80 animated DOM nodes; 24 fps; HTML at most 80 KB. Build depth with CSS 3D transforms, gradients, masks and SVG shapes. The film must still be alive and beautiful: the limit is cost, not quality.
4. Before the final render, estimate the render time: frames (2,700 at 30 fps, 2,160 at 24 fps) times your honest guess of the film's average cost per frame, which should sit clearly below M in tiers B and C. If that is more than about 30 minutes, drop a tier now.

## 8. QA protocol (short on purpose)

1. **Do not probe anything on the verified list**: `gsap@3.13.0` and its 6 plugins, `d3@7.9.0`, `matter-js@0.20.0`, `three@0.170.0`, Fontshare Satoshi, and the Google fonts in 6b. Probe with one tiny `check_scene` page (Appendix B) only for something not on that list. If WebGL2 fails, use CSS3D instead of Three.js.
2. **In-page watchdog** inside your rAF loop (no timers): every 250 ms of `t`, call `console.error('QA t=...: ...')` once per distinct issue, for critical problems only: liveness (`STATIC` when your state signature is unchanged for more than 1 s), any text box entirely outside the frame, and HUD text (a timecode `\d+:\d\d`, a scene or beat number, a project tag).
3. **One `check_scene` call** with `durationSeconds: 90` and about 15 ascending timestamps up to 89. It runs every tick up to the last timestamp, so never call it more than once or twice.
4. **Read the result and fix once**, and only for: JavaScript errors, failed loads, HUD text, empty frames, missing text. Ignore everything else. Re-check only if you fixed a JavaScript error, with timestamps up to the last scene you changed.
5. Render.

## 9. Delivery

Call `render_video` once with the final HTML, `durationSeconds: 90`, `fps` from your tier (30 for A and B, 24 for C), and `jobId` copied exactly from the JOB block. If it fails, drop one tier, simplify, render once more, then stop. Reply with the workspace path on its own line, then one sentence on what the video says.

---

## Appendix A: the kit (tested; paste at the top of your page script)

Pure helpers, deterministic, no DOM. `rng(seed)` for randomness, `makeNoise(seed)` for organic drift, `seg(t, a, b)` for progress inside a time window, `ease`, `bez`, `spring` for motion, `breath` and `beat` for the world pulse, `shake` for impacts, `wander` for idle life, `isFrameTick(t, fps)` to draw heavy layers once per frame.

```js
/* KIT: deterministic helpers. Every value is a pure function of time t (ms) and seeds.
   No Date, no Math.random, no DOM. Paste at the top of the page script. */
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const remap = (x, a, b, c, d) => c + (d - c) * clamp((x - a) / (b - a), 0, 1);
const seg = (t, a, b) => clamp((t - a) / (b - a));        // progress 0..1 of t inside [a,b] (same unit as t)
const smooth = (u) => u * u * (3 - 2 * u);

/* seeded random: mulberry32 */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* seeded 3D gradient noise, returns about -1..1. Use for drift, wobble, flow fields. */
function makeNoise(seed) {
  const r = rng(seed), perm = Array.from({ length: 256 }, (_, i) => i), p = new Uint8Array(512);
  for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0; [perm[i], perm[j]] = [perm[j], perm[i]]; }
  for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10), L = (a, b, t) => a + t * (b - a);
  const grad = (h, x, y, z) => { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14) ? x : z; return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
  return (x, y = 0, z = 0) => {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
    x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
    const u = fade(x), v = fade(y), w = fade(z);
    const A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
    return L(
      L(L(grad(p[AA], x, y, z), grad(p[BA], x - 1, y, z), u), L(grad(p[AB], x, y - 1, z), grad(p[BB], x - 1, y - 1, z), u), v),
      L(L(grad(p[AA + 1], x, y, z - 1), grad(p[BA + 1], x - 1, y, z - 1), u), L(grad(p[AB + 1], x, y - 1, z - 1), grad(p[BB + 1], x - 1, y - 1, z - 1), u), v), w);
  };
}

/* easing: all take u in 0..1 and return 0..1 (back/elastic overshoot past 1 on purpose) */
const ease = {
  in2: (u) => u * u, out2: (u) => 1 - (1 - u) * (1 - u), io2: (u) => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2,
  in3: (u) => u * u * u, out3: (u) => 1 - Math.pow(1 - u, 3), io3: (u) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2,
  outExpo: (u) => u >= 1 ? 1 : 1 - Math.pow(2, -10 * u), inExpo: (u) => u <= 0 ? 0 : Math.pow(2, 10 * u - 10),
  ioExpo: (u) => u <= 0 ? 0 : u >= 1 ? 1 : u < .5 ? Math.pow(2, 20 * u - 10) / 2 : (2 - Math.pow(2, -20 * u + 10)) / 2,
  outBack: (u, s = 1.70158) => { const c = s + 1; return 1 + c * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2); },
  outElastic: (u) => u <= 0 ? 0 : u >= 1 ? 1 : Math.pow(2, -10 * u) * Math.sin((u * 10 - 0.75) * (TAU / 3)) + 1,
};
/* css-style cubic-bezier easing: const e = bez(.2,.8,.2,1); e(u) */
function bez(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = (s) => ((ax * s + bx) * s + cx) * s, Y = (s) => ((ay * s + by) * s + cy) * s, dX = (s) => (3 * ax * s + 2 * bx) * s + cx;
  return (u) => {
    if (u <= 0) return 0; if (u >= 1) return 1;
    let s = u;
    for (let i = 0; i < 8; i++) { const e = X(s) - u; if (Math.abs(e) < 1e-6) return Y(s); const d = dX(s); if (Math.abs(d) < 1e-6) break; s -= e / d; }
    let lo = 0, hi = 1; s = u;
    for (let i = 0; i < 24; i++) { const e = X(s); if (Math.abs(e - u) < 1e-6) break; if (e < u) lo = s; else hi = s; s = (lo + hi) / 2; }
    return Y(s);
  };
}
/* analytic damped spring 0->1 over normalized time u (0..1). zeta<1 overshoots; k = stiffness (higher = snappier) */
function spring(u, k = 14, zeta = 0.45) {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const w = k, wd = w * Math.sqrt(Math.max(1e-6, 1 - zeta * zeta));
  if (zeta >= 1) return 1 - Math.exp(-w * u) * (1 + w * u);
  return 1 - Math.exp(-zeta * w * u) * (Math.cos(wd * u) + (zeta * w / wd) * Math.sin(wd * u));
}

/* the world's pulse: slow breath 0..1 and a beat that spikes then decays. phase offsets make layers breathe out of sync */
const breath = (t, periodMs, phase = 0) => 0.5 - 0.5 * Math.cos(TAU * (t / periodMs + phase));
const beat = (t, periodMs, decay = 6) => { const f = ((t % periodMs) + periodMs) % periodMs / periodMs; return Math.exp(-decay * f); };
/* decaying shake after an impact at t0: returns {x,y,r} in px/deg. pass a noise fn from makeNoise */
function shake(t, t0, amp, durMs, n, freq = 0.03) {
  const k = t - t0; if (k < 0 || k > durMs) return { x: 0, y: 0, r: 0 };
  const d = Math.pow(1 - k / durMs, 2), s = k * freq;
  return { x: n(s, 1.7, 0) * amp * d, y: n(s, 9.2, 0) * amp * d, r: n(s, 4.1, 0) * amp * 0.08 * d };
}
/* idle life: slow organic wander for any value. a = amplitude, f = cycles per second */
const wander = (n, t, a, f = 0.25, off = 0) => n(t / 1000 * f, off, 0) * a;
/* true only on the tick whose state gets captured (a frame boundary). Update DOM and state on every tick, but draw WebGL and big canvases only when this is true: the other tick is never captured, so skipping it saves its draw cost with no visual change. */
const isFrameTick = (t, fps = 30) => { const f = t * fps / 1000; return Math.abs(f - Math.round(f)) < 1e-6; };
if (typeof module !== 'undefined') module.exports = { TAU, clamp, lerp, remap, seg, smooth, rng, makeNoise, ease, bez, spring, breath, beat, shake, wander, isFrameTick };
```

## Appendix B: probe page skeleton (tested variant: `defer` plus `DOMContentLoaded`)

For anything not on the verified list: one tiny `check_scene` page that prints a status line per library as visible text.

```html
<!doctype html><html><head><meta charset="utf-8">
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>
<!-- one <script defer src> per library you plan to use -->
</head><body style="margin:0;background:#000;color:#fff;font:22px monospace">
<pre id="o"></pre>
<script>
document.addEventListener('DOMContentLoaded', () => {
  const o = document.getElementById('o'), log = (s) => { o.textContent += s + '\n'; };
  log('gsap: ' + typeof gsap);
  try { const g = document.createElement('canvas').getContext('webgl2'); log('webgl2: ' + (g ? g.getParameter(g.VERSION) : 'NO')); } catch (e) { log('webgl2: ERROR'); }
  document.fonts.ready.then(() => log('fonts: ready'));
});
</script></body></html>
```

## Appendix C: Three.js scaffold (tested through this pipeline: WebGL2, non-blank, deterministic)

Use a classic script for your main timeline and a module script for Three.js. The module exposes a frame function; the main loop calls it with `t`. If Three.js fails to load, the main loop simply skips it.

```html
<div id="gl" style="position:absolute;inset:0"></div>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"}}</script>
<script type="module">
import * as THREE from 'three';
const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: false });
R.setPixelRatio(1); R.setSize(1920, 1080); document.getElementById('gl').appendChild(R.domElement);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 100);
// build geometry and lights here; keep triangle count modest; no shadows
window.__three = { frame(t) { /* set every transform, uniform and camera pose from t (ms) */ R.render(scene, cam); } };
window.__three.frame(0); // frame 0 is captured before any rAF tick
</script>
<!-- in the main rAF loop:  if (window.__three && isFrameTick(t, fps)) window.__three.frame(t); -->
```

Budget tips (tested as variants): at half cost, use `R.setSize(960, 540, false)` and give the canvas CSS `width:1920px;height:1080px` (about 0.12 s per frame instead of 0.23 s). When no Three.js scene is showing, set `#gl` to `display:none` and skip `R.render`. `preserveDrawingBuffer` true or false gives identical frames; false avoids the GPU-stall warning.

## Appendix D: shader kit (tested)

Paste `PRELUDE`, `LIB`, `MAIN` and `shaderLayer`, plus only the effect strings you use. Usage: `const L = shaderLayer(canvas, EFFECTS.flow, { scale: 0.25 }); L.draw(t / 1000, { seed: 3, colors: [[.05,.08,.16],[.1,.3,.55],[.95,.45,.2],[.9,.95,1]] });`, only when `isFrameTick(t, fps)`. Overlays pass `{ alpha: true }` and set the canvas `mix-blend-mode` (verified: `soft-light` grain over DOM text keeps the text readable). `preserveDrawingBuffer` is off by default (`opts.preserve` turns it on). Texture effects: `L.texture(canvas2d)` then `L.draw(t / 1000, { p: [amount] })`.

```js
/* SHADERKIT: GLSL ES 1.00 (WebGL1 and WebGL2). Every effect is a pure function of T (seconds), SEED and uniforms. */
const PRELUDE = `uniform vec2 R; uniform float T; uniform float SEED; uniform vec3 C0; uniform vec3 C1; uniform vec3 C2; uniform vec3 C3; uniform vec4 P; uniform sampler2D TEX;
#define PI 3.14159265359
#define TAU 6.28318530718
`;
const LIB = `
vec2 so(){ return vec2(SEED*7.31, SEED*3.77); }
float hash21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 hash22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float gnoise(vec2 p){
  vec2 i=floor(p), f=fract(p), u=f*f*f*(f*(f*6.-15.)+10.), s=so();
  float a=dot(hash22(i+s)*2.-1.,f);
  float b=dot(hash22(i+vec2(1.,0.)+s)*2.-1.,f-vec2(1.,0.));
  float c=dot(hash22(i+vec2(0.,1.)+s)*2.-1.,f-vec2(0.,1.));
  float d=dot(hash22(i+vec2(1.,1.)+s)*2.-1.,f-vec2(1.,1.));
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y)*1.4142;
}
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*gnoise(p); p=p*2.03+vec2(17.1,9.2); a*=.5; } return s; }
float ridge(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*(1.-abs(gnoise(p))); p=p*2.1+vec2(3.3,7.7); a*=.5; } return s; }
vec2 warp(vec2 p,float t){ return p+vec2(fbm(p+vec2(0.,t)),fbm(p+vec2(5.2,1.3-t)))*.8; }
vec3 pal(float t,vec3 a,vec3 b,vec3 c,vec3 d){ return a+b*cos(TAU*(c*t+d)); }
float sdCircle(vec2 p,float r){ return length(p)-r; }
float sdBox(vec2 p,vec2 b){ vec2 d=abs(p)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
float vor(vec2 p,out vec2 cell){
  vec2 i=floor(p), f=fract(p); float md=8.; cell=vec2(0.);
  for(int y=-1;y<=1;y++){ for(int x=-1;x<=1;x++){
    vec2 g=vec2(float(x),float(y)); vec2 o=hash22(i+g+so()); vec2 d=g+o-f; float dd=dot(d,d);
    if(dd<md){ md=dd; cell=i+g; } } }
  return sqrt(md);
}
`;
const MAIN = `
void main(){ vec2 uv=gl_FragCoord.xy/R; vec2 p=(gl_FragCoord.xy-.5*R)/R.y; gl_FragColor=shade(uv,p); }
`;
/* Each effect defines vec4 shade(vec2 uv, vec2 p): uv 0..1, p centred and aspect-corrected. C0..C3 palette, P four floats. Overlays return PREMULTIPLIED rgba. */
const EFFECTS = {
flow: `vec4 shade(vec2 uv,vec2 p){ float t=T*.05; vec2 q=warp(p*1.2,t); float n=fbm(q*1.3+t)*.5+.5; float m=fbm(q*2.+3.)*.5+.5;
  vec3 col=mix(C0,C1,smoothstep(.2,.7,n)); col=mix(col,C2,smoothstep(.55,.95,m)*.6); col+=C3*pow(clamp(n,0.,1.),4.)*.35; return vec4(col,1.); }`,
contours: `vec4 shade(vec2 uv,vec2 p){ float n=fbm(p*1.6+vec2(T*.03,0.))*.5+.5; float l=1.-smoothstep(0.,.05,abs(fract(n*9.)-.5));
  return vec4(mix(C0,C1,n)+C2*l*.8,1.); }`,
blobs: `vec4 shade(vec2 uv,vec2 p){ float d=10.;
  for(int i=0;i<6;i++){ float fi=float(i); vec2 c=vec2(sin(T*.3+fi*2.1+SEED),cos(T*.23+fi*1.7+SEED*2.))*vec2(.55,.3);
    d=smin(d,sdCircle(p-c,.12+.05*sin(T*.5+fi)),.35); }
  float body=1.-smoothstep(0.,.01,d); float rim=exp(-abs(d)*18.);
  vec3 col=mix(C0,C1,uv.y); col=mix(col,C2,body*.85); col+=C3*rim*.5; return vec4(col,1.); }`,
cells: `vec4 shade(vec2 uv,vec2 p){ vec2 cell; float d=vor(p*4.+vec2(T*.05,0.),cell); float h=hash21(cell);
  float pulse=.5+.5*sin(T*.8+h*TAU); vec3 col=mix(C0,C1,h); col=mix(col,C2,pulse*.35);
  col+=C3*(1.-smoothstep(0.,.12,d))*.8; col*=.75+.25*smoothstep(0.,.5,d); return vec4(col,1.); }`,
tunnel: `vec4 shade(vec2 uv,vec2 p){ float r=max(length(p),.02), a=atan(p.y,p.x); vec2 tc=vec2(a/PI*3.,.35/r+T*.35);
  float lines=(1.-smoothstep(0.,.05,abs(fract(tc.x)-.5)))+(1.-smoothstep(0.,.05,abs(fract(tc.y)-.5)));
  float n=gnoise(vec2(cos(a)*1.5+tc.y*.7,sin(a)*1.5-tc.y))*.5+.5;
  vec3 col=mix(C0,C1,n)+C2*clamp(lines,0.,1.)*.8; col*=smoothstep(0.,.6,r); col+=C3*exp(-r*3.)*.4; return vec4(col,1.); }`,
caustics: `vec4 shade(vec2 uv,vec2 p){ vec2 q=mod((p+.5)*TAU*1.5,TAU)-250.; float t=T*.5+23.; vec2 i=q; float c=1.; float inten=.005;
  for(int n=0;n<5;n++){ float tt=t*(1.-(3.5/float(n+1))); i=q+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));
    c+=1./max(length(vec2(q.x/(sin(i.x+tt)/inten+1e-4),q.y/(cos(i.y+tt)/inten+1e-4))),1e-3); }
  c/=5.; c=1.17-pow(max(c,0.),1.4); float v=pow(clamp(abs(c),0.,1.),8.);
  return vec4(mix(C0,C1,uv.y)+C2*v,1.); }`,
kaleido: `vec4 shade(vec2 uv,vec2 p){ float a=atan(p.y,p.x), r=length(p); float k=6.; a=abs(mod(a,TAU/k)-PI/k); vec2 q=vec2(cos(a),sin(a))*r;
  float n=fbm(q*3.+vec2(T*.05,0.))*.5+.5; return vec4(mix(mix(C0,C1,n),mix(C2,C3,n),smoothstep(.3,.8,n)),1.); }`,
halftone: `vec4 shade(vec2 uv,vec2 p){ float n=fbm(p*1.4+vec2(T*.04,0.))*.5+.5; vec2 f=fract(rot(.35)*(gl_FragCoord.xy/(R.y/60.)))-.5;
  float m=1.-smoothstep(n*.48-.04,n*.48+.04,length(f)); return vec4(mix(C0,C1,m),1.); }`,
/* overlays: use with alpha:true and CSS mix-blend-mode */
rays: `vec4 shade(vec2 uv,vec2 p){ vec2 d=p-P.xy; float r=length(d), a=atan(d.y,d.x); float k=gnoise(vec2(a*5.,T*.15))*.5+.5;
  k=pow(k,3.)*exp(-r*1.4); return vec4(C0*k,k); }`,
ripple: `vec4 shade(vec2 uv,vec2 p){ float k=P.x; float r=length(p-P.yz); float ring=exp(-pow((r-k*1.6)*14.,2.))*(1.-k); return vec4(C0*ring,ring); }`,
grain: `vec4 shade(vec2 uv,vec2 p){ float g=hash21(gl_FragCoord.xy+floor(T*30.)*17.17); return vec4(vec3(.5+(g-.5)*.5),1.); }`,
vignette: `vec4 shade(vec2 uv,vec2 p){ float a=smoothstep(.45,1.15,length(p))*P.x; return vec4(0.,0.,0.,a); }`,
/* texture effects: TEX holds a canvas-2D render of your text or UI (premultiplied alpha). P.x = effect amount 0..1 */
texsplit: `vec4 shade(vec2 uv,vec2 p){ float k=P.x; vec2 w=vec2(sin(uv.y*24.+T*2.),0.)*.004*k; vec2 o=vec2(.006*k,0.);
  vec4 r=texture2D(TEX,uv+w+o), g=texture2D(TEX,uv+w), b=texture2D(TEX,uv+w-o); return vec4(r.r,g.g,b.b,max(max(r.a,g.a),b.a)); }`,
dissolve: `vec4 shade(vec2 uv,vec2 p){ vec4 s=texture2D(TEX,uv); float n=fbm(p*3.+SEED)*.5+.5; float k=P.x*1.2-.1;
  float edge=smoothstep(k-.05,k,n)-smoothstep(k,k+.08,n); float keep=step(k,n);
  return vec4(s.rgb*keep+C0*edge*s.a,s.a*max(keep,edge)); }`,
pixelate: `vec4 shade(vec2 uv,vec2 p){ float cells=mix(24.,1920.,P.x*P.x); vec2 u2=(floor(uv*cells)+.5)/cells; return texture2D(TEX,u2); }`,
};
/* RUNNER: scale<1 renders small and CSS upscales it. Returns null without WebGL. */
function shaderLayer(canvas, shadeSrc, opts = {}) {
  const sc = opts.scale || 1, W = Math.round(1920 * sc), H = Math.round(1080 * sc);
  canvas.width = W; canvas.height = H;
  if (canvas.style) { canvas.style.width = '1920px'; canvas.style.height = '1080px'; }
  const attr = { preserveDrawingBuffer: !!opts.preserve, antialias: false, alpha: !!opts.alpha, premultipliedAlpha: true };  // false: identical frames, no GPU-stall warning
  const gl = canvas.getContext('webgl2', attr) || canvas.getContext('webgl', attr);
  if (!gl) return null;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const fs = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n' + PRELUDE + LIB + shadeSrc + MAIN;
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 Q; void main(){ gl_Position=vec4(Q,0.,1.); }'));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(prog, 0, 'Q'); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.useProgram(prog); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.viewport(0, 0, W, H);
  const loc = {}, U = (n) => (n in loc ? loc[n] : (loc[n] = gl.getUniformLocation(prog, n)));
  let tex = null;
  return {
    gl, W, H,
    texture(source, w, h) { // canvas/img in a browser, or (data, w, h) in tests. Call again whenever the source changes.
      if (!tex) tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      if (w) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, source);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    },
    draw(tSec, u = {}) { // u: { seed, colors:[[r,g,b]x4], p:[x,y,z,w] }
      gl.useProgram(prog); gl.uniform2f(U('R'), W, H); gl.uniform1f(U('T'), tSec); gl.uniform1f(U('SEED'), u.seed || 0);
      for (let i = 0; i < 4; i++) { const c = (u.colors && u.colors[i]) || [0, 0, 0]; gl.uniform3f(U('C' + i), c[0], c[1], c[2]); }
      const k = u.p || []; gl.uniform4f(U('P'), k[0] || 0, k[1] || 0, k[2] || 0, k[3] || 0); gl.uniform1i(U('TEX'), 0);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
if (typeof module !== 'undefined') module.exports = { PRELUDE, LIB, MAIN, EFFECTS, shaderLayer };
```

## Appendix E: 3D material shaders for Three.js (tested)

Use as `new THREE.ShaderMaterial({ vertexShader: MATERIALS.organic.vertex, fragmentShader: MATERIALS.organic.fragment, uniforms: { uTime: { value: 0 }, uAmp: { value: 0.35 }, uC0: { value: new THREE.Color(...) }, ... } })` and set the uniforms from `t` each frame.

```js
/* 3D MATERIALS for THREE.ShaderMaterial (GLSL ES 1.00 style). They use only three's built-ins. Set uniforms from t every frame. */
const NOISE3 = `float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1.,0.,0.)),u.x),mix(h31(i+vec3(0.,1.,0.)),h31(i+vec3(1.,1.,0.)),u.x),u.y),
             mix(mix(h31(i+vec3(0.,0.,1.)),h31(i+vec3(1.,0.,1.)),u.x),mix(h31(i+vec3(0.,1.,1.)),h31(i+vec3(1.,1.,1.)),u.x),u.y),u.z); }`;
const PLAIN_VERT = `varying vec3 vN; varying vec3 vV; varying vec3 vPos;
void main(){ vPos=position; vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`;
const MATERIALS = {
organic: { // a living blob: noise-displaced surface, fresnel rim. uniforms: uTime, uAmp (~.35), uC0,uC1,uC2
  vertex: `uniform float uTime; uniform float uAmp; varying vec3 vN; varying vec3 vV; varying float vD;
${NOISE3}
void main(){ float d=vn(position*1.6+vec3(0.,uTime*.35,0.))-.5; vec3 pos=position+normal*d*uAmp; vD=d; vN=normalize(normalMatrix*normal);
  vec4 mv=modelViewMatrix*vec4(pos,1.); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
  fragment: `uniform vec3 uC0; uniform vec3 uC1; uniform vec3 uC2; varying vec3 vN; varying vec3 vV; varying float vD;
void main(){ vec3 n=normalize(vN), v=normalize(vV); float f=pow(1.-clamp(dot(n,v),0.,1.),2.5);
  vec3 base=mix(uC0,uC1,smoothstep(-.35,.35,vD)); float l=clamp(dot(n,normalize(vec3(.4,.8,.5))),0.,1.);
  gl_FragColor=vec4(base*(.35+.65*l)+uC2*f,1.); }`,
},
iridescent: { // thin-film look: hue ramps with viewing angle. uniforms: uTime, uC0
  vertex: PLAIN_VERT,
  fragment: `uniform float uTime; uniform vec3 uC0; varying vec3 vN; varying vec3 vV; varying vec3 vPos;
void main(){ vec3 n=normalize(vN), v=normalize(vV); float f=1.-clamp(dot(n,v),0.,1.);
  vec3 film=.5+.5*cos(6.28318*(vec3(0.,.33,.67)+f*1.2+uTime*.04)); float l=clamp(dot(n,normalize(vec3(.4,.8,.5))),0.,1.);
  gl_FragColor=vec4(mix(uC0*(.3+.7*l),film,.25+.6*f),1.); }`,
},
dissolve: { // noise threshold with a glowing front. uniforms: uK 0..1 (progress), uC0 body, uC1 edge glow
  vertex: PLAIN_VERT,
  fragment: `uniform float uK; uniform vec3 uC0; uniform vec3 uC1; varying vec3 vN; varying vec3 vV; varying vec3 vPos;
${NOISE3}
void main(){ float n=vn(vPos*3.); float k=uK*1.1-.05; if(n<k) discard; float edge=1.-smoothstep(0.,.06,n-k);
  vec3 nn=normalize(vN); float l=clamp(dot(nn,normalize(vec3(.4,.8,.5))),0.,1.);
  gl_FragColor=vec4(uC0*(.3+.7*l)+uC1*edge*1.5,1.); }`,
},
};
if (typeof module !== 'undefined') module.exports = { MATERIALS };
```

## Appendix F: calibration page (script tested in Node with a stub DOM and a real WebGL context)

Build the page by pasting `isFrameTick` (Appendix A) and `PRELUDE`, `LIB`, `MAIN`, `shaderLayer` and `EFFECTS` (Appendix D) at the marked line, then pass it to `render_video` as described in section 7a. Do not change it: the tier thresholds assume exactly this workload.

```html
<!doctype html><html><head><meta charset="utf-8">
<style>body{margin:0;width:1920px;height:1080px;overflow:hidden;position:relative;background:#101418}
.n{position:absolute;left:0;top:0;width:40px;height:40px;border-radius:8px;background:#3a7bd5}
canvas{position:absolute;left:0;top:0;width:1920px;height:1080px}</style></head><body>
<canvas id="cv"></canvas><canvas id="gl"></canvas>
<svg style="position:absolute;left:100px;top:100px" width="220" height="110"><filter id="f"><feTurbulence id="ft" baseFrequency="0.02" numOctaves="2"/></filter><rect width="220" height="110" filter="url(#f)"/></svg>
<script>
/* paste here: isFrameTick, PRELUDE, LIB, MAIN, shaderLayer, EFFECTS */
document.addEventListener('DOMContentLoaded', () => {
  const fps = 30, nodes = [];
  for (let i = 0; i < 150; i++) { const d = document.createElement('div'); d.className = 'n'; document.body.appendChild(d); nodes.push(d); }
  const cv = document.getElementById('cv'); cv.width = 1920; cv.height = 1080; const cx = cv.getContext('2d');
  const off = document.createElement('canvas'); off.width = 480; off.height = 270;
  const ox = off.getContext('2d'), img = ox.createImageData(480, 270);
  let L = null;
  try { L = shaderLayer(document.getElementById('gl'), EFFECTS.flow, { scale: 0.25 }); } catch (e) { console.error('CAL: webgl failed ' + e.message); }
  const ft = document.getElementById('ft'), cols = [[.05, .08, .16], [.1, .3, .55], [.95, .45, .2], [.9, .95, 1]];
  const frame = (t, draw) => {
    for (let i = 0; i < 150; i++) nodes[i].style.transform = 'translate(' + (200 + (i % 15) * 110 + Math.sin(t / 700 + i) * 30) + 'px,' + (150 + Math.floor(i / 15) * 80 + Math.cos(t / 900 + i) * 20) + 'px) rotate(' + (t / 20 + i) + 'deg)';
    if (!draw) return;
    const d = img.data;
    for (let y = 0; y < 270; y++) for (let x = 0; x < 480; x++) { const v = 128 + 127 * Math.sin(x * 0.05 + t / 600) * Math.sin(y * 0.07 - t / 800), k = (y * 480 + x) * 4; d[k] = v; d[k + 1] = v * 0.6; d[k + 2] = 255 - v; d[k + 3] = 255; }
    ox.putImageData(img, 0, 0); cx.drawImage(off, 0, 0, 1920, 1080);
    ft.setAttribute('baseFrequency', String(0.02 + 0.005 * Math.sin(t / 1000)));
    if (L) L.draw(t / 1000, { seed: 1, colors: cols });
  };
  frame(0, true);
  requestAnimationFrame(function loop(t) { frame(t, isFrameTick(t, fps)); requestAnimationFrame(loop); });
});
</script></body></html>
```
