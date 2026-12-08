# Design Reference Library

Every reference studied, with the seven fields requested. Other files in this folder cite these IDs.

| Prefix | Source | What was actually retrieved |
|---|---|---|
| **C1–C15** | Codrops (tympanus.net/codrops) | Article text with code fragments for all of them. **Source code read** for C2, C3, C5, C6 and C8 (repos and CodePens) and for C13–C15. The raw code notes are not published, because they quote third-party code. Live demos mostly not fetched. |
| **G1** | GitHub source for C1 | `src/` files read via Repomix |
| **B1–B9** | Behance Motion gallery | Page text, credits, ~17 stills. **No video watched.** |
| **B10–B11** | GIF modules of B1 and B2 | All 24 GIFs decoded frame by frame (WebCodecs) and measured: frame durations, motion segments, curve shape class. Contact sheets for every GIF. See `research-notes/behance-frame-analysis.md`. |
| **R0–R17** | recent.design feed | Captions, tags, credits, **one poster frame per post**. No motion seen. |
| **W1–W15** | Live sites linked from recent.design/websites (W6–W15 from the SaaS/AI/Finance/Product filters) | Automated font/colour extraction + one first-viewport screenshot. No interaction. |

**Evidence labels used in this file:** *Observed* = read in text/code or seen in a still. *Inferred* = my reading of a still or caption. *Suggested* = my implementation proposal, not from the source. Copyright: nothing here is copied code; techniques are paraphrased, with a few parameter values. Full working notes are in [research-notes/](research-notes/).

---

## Codrops (implementation)

### C1 — Choreographing Kinetic Typography on Scroll with GSAP
- **Source URL:** https://tympanus.net/codrops/2026/11/10/kinetic-typography-gsap/ · source: G1
- **What makes it visually effective:** A few words, shown one at a time at reading pace, with colour "ghost" trails behind each letter. One typeface (PP Frama) carries a retro VHS look. The text stays still and legible in the centre of the screen, which is the key detail.
- **Design principles used:** Disney principles stated by the author: slow-in at the centre, overlapping action, anticipation before a throw. Readability drives the curve choice.
- **Animation behavior (Observed):** Scroll progress drives *paused* timelines via `onUpdate → tl.progress(self.progress)`; no `scrub`. Steps overlap by changing only `end`. The author tried `power3.inOut` and replaced it with SlowMo `slow(0.25,0.95,false)` so text lingers mid-screen. Zoom (scale 0.3→1) overlaps the vertical move on a CustomEase that lands more slowly than it takes off. Char stagger 0.05 and ghost stagger 0.005 are *timeline-relative*, not seconds. The ending has a 0.1s anticipation dip, then a Physics2D throw (`ease: 'none'`), then the letter re-scales in over 1.5s.
- **Implementation techniques:** SplitText chars as `inline-block`; per-char `transform-origin` from the word centre, stored in a CSS custom property; ghost layers as pseudo-elements reading `attr(data-char)`; Lenis synced to `gsap.ticker` with `lagSmoothing(0)`; wrappers `200lvh` tall with an inner element `position: fixed; height: 100svh` for a stable centre on mobile.
- **Where useful:** Manifesto or brand-statement pages, product launch reveals. Not for app UI.
- **Performance & accessibility (Observed, G1):** Ghost layers multiply DOM nodes (6 per letter); the author suggests canvas for longer text. Cache layout reads; split after fonts load. In the source, all motion starts inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`, and a CSS reduced-motion block collapses steps to a static stack and hides decorative layers. Words are real HTML; clones are `aria-hidden`. ArrowDown, PageDown and Space trigger the same interaction as wheel.

### C2 — SVG Mask Transitions on Scroll
- **Source URL:** https://tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/
- **What makes it visually effective:** Scene changes read as designed events (blinds, shuffled grids) rather than image swaps. The stagger gives a "flap-flap" rhythm that answers the scroll.
- **Design principles used:** Transitions should carry the site's atmosphere. Rhythm comes from stagger order.
- **Animation behavior (Observed):** `scrub: 2.0–2.5` gives a trailing catch-up after scrolling stops. Stagger `each: 0.02` (timeline-relative). Random grid cells fade with `power3.out`. Choreography is set by *ordering the target array* (pairs, column-shuffled cells), not by custom delays.
- **Implementation techniques:** One `<svg viewBox="0 0 100 100">` per image, with a `<mask>` of white rects filled in by JS. `<image preserveAspectRatio="xMidYMid slice">` acts as `object-fit: cover`. A virtual coordinate system keeps height fixed at 100 and computes width. Timelines are killed and rebuilt on resize. `shape-rendering="crispEdges"` plus +0.01–0.1 overlaps hide sub-pixel seams. Grid columns: 14 / 10 / 6 by breakpoint.
- **Where useful:** Editorial or portfolio image sequences, chapter transitions.
- **Performance & accessibility:** Not discussed in the article. *Suggested:* gate behind reduced motion; with up to 30 rects × 2 per layer, test on low-end devices.

### C3 — Sticky Grid Scroll
- **Source URL:** https://tympanus.net/codrops/2026/03/02/sticky-grid-scroll-building-a-scroll-driven-animated-grid/
- **What makes it visually effective:** The sticky section is a stage and scrolling advances time inside it. Content only appears once the grid has opened space for it.
- **Design principles used:** Rhythm, spacing and progression over piling on effects. The scene is authored as a phase table first (0–45% reveal, 45–90% zoom, 90–95% text, 95–100% settle).
- **Animation behavior (Observed):** Master timeline uses `scrub: true`, `start: "top 25%"`. Reveal uses `power1.inOut`; zoom uses `power3.inOut` with grid scale 2.05; side columns move ±40 xPercent. The text toggle is *not* scrubbed: it is direction-aware, title 0.7s `power2.inOut`, description 0.4s (`power1.inOut` in, `power1.out` out), `overwrite: true`. Parallax uses `ease: "none"`.
- **Implementation techniques:** CSS `position: sticky` inside a `425vh` section, not ScrollTrigger `pin`. Fluid root `font-size: calc(100vw / 1440)`. Lenis `lerp: 0.08`, `wheelMultiplier: 1.4`. Images preloaded before init. Centring stored as `yPercent` so it stays fluid. Hidden content gets `pointer-events: none`.
- **Where useful:** Product feature tours, portfolio overviews, landing-page "how it works".
- **Performance & accessibility:** Not discussed. *Suggested:* the non-scrubbed text toggle is the accessible part (text is never half-visible); add a reduced-motion static layout.

### C4 — Scroll-Driven Animations with CSS `scroll()` and `view()` (2024)
- **Source URL:** https://tympanus.net/codrops/2024/01/17/a-practical-introduction-to-scroll-driven-animations-with-css-scroll-and-view/
- **What makes it visually effective:** Scroll feedback (progress, reveals, colour) with zero JS.
- **Design principles used:** The static, legible page is the default; motion is progressive enhancement.
- **Animation behavior (Observed):** `animation-timeline: scroll()` / `view()`, `animation-range` (`cover`, `contain`, `25vh 75vh`). The author prefers `linear` because scroll-linked motion should feel "linearly connected" to the gesture. Carousel keyframes: enter 0–20%, hold 20–80%, exit 80–100%.
- **Implementation techniques:** Guard with `@media (prefers-reduced-motion: no-preference)` and `@supports (animation-timeline: scroll())`. `timeline-scope` lets distant elements share a named timeline. A registered `@property --hue` is animated over scroll to drive an OKLCH palette. Pagination dots are real anchor links.
- **Where useful:** Reading-progress bars, sticky header shadows, light reveals, carousels.
- **Performance & accessibility:** Motion is gated behind `prefers-reduced-motion: no-preference` (Observed). No JS, so no main-thread animation loop. Whether a given property animates off the main thread depends on the browser and property `[Convention]`. Support data is from Jan 2024 (Chromium-only then). **Re-check current support before relying on it.**

### C5 — Parallel Page Transitions with GSAP and React Router
- **Source URL:** https://tympanus.net/codrops/2026/10/08/building-parallel-page-transitions-with-gsap-and-react-router/
- **What makes it visually effective:** Both pages are mounted on one timeline, so the old page leaves while the new one arrives and a persistent WebGL scene continues across them.
- **Design principles used:** Each component owns its enter/leave. Named moments on a master timeline replace hard-coded delays.
- **Animation behavior (Observed, real seconds):** Crossfade: out 0.4s, in 0.6s starting at `"<50%"`. Component recipe: leave y −12, 0.3s; enter y 12→0, 0.45s. Fallback: leave 0.35s, enter 0.7s. **Exit is shorter than entry in every case.**
- **Implementation techniques:** `useOutlet`; `history.scrollRestoration = "manual"`; pages stacked with `grid-area: 1/1`; outgoing page gets `inert` and `pointer-events: none`; resource gating with a 5s timeout; an interrupted navigation reverses roles. Use CSS sticky instead of ScrollTrigger `pin`.
- **Where useful:** Marketing sites and portfolios with a persistent visual layer. Apps with route transitions.
- **Performance & accessibility (Observed):** Callbacks receive `reduced: true` (you zero out durations yourself). Outgoing page is `inert`. The engine doesn't move focus: choose a focus target and add an `aria-live` route announcer. Hide the initial state only under `@media (scripting: enabled)`.

### C6 — Custom-Shaped Cursor Trail (Three.js + TSL)
- **Source URL:** https://tympanus.net/codrops/2026/09/24/custom-shaped-cursor-trail/
- **What makes it visually effective:** The trail mark is designer-swappable (hatch, dots, PNG alpha) instead of the generic radial blob. It warps text inside letterforms.
- **Design principles used:** The most-used interaction (the cursor) deserves a distinctive signature.
- **Animation behavior (Observed):** Velocity is sampled per frame. Frame-rate-independent decay `decay ** (delta * 60)` avoids fading twice as fast on 120Hz. A speed→colour ramp goes red→yellow→orange.
- **Implementation techniques:** CPU writes a 200×200 float DataTexture (direction plus speed); the GPU reads it with a 3×3 Gaussian. Warp strength is a uniform, not a constant baked into the shader. R3F `frameloop="never"` until WebGPU `init()` resolves. A `pointerleave` guard prevents jumps on re-entry.
- **Where useful:** Brand or portfolio hero text. Avoid in productivity UI.
- **Performance & accessibility (Observed):** With reduced motion on, users see the static, unwarped text. Touch is not discussed.

### C7 — Mouse-Following Square Lens (Three.js + GLSL)
- **Source URL:** https://tympanus.net/codrops/2026/08/25/building-a-mouse-following-square-lens-effect-with-three-js-and-glsl/
- **What makes it visually effective:** A colour square "cut out" of a grayscale image, with lens distortion and an RGB shift that grows toward the edges. A complex look built from a few simple parts.
- **Design principles used:** Contrast between a focused colour area and a muted surround.
- **Animation behavior (Observed):** Pointer smoothed per frame with `lerp(…, 0.1)`. The ambient sine wave plus noise on the outer image never stops.
- **Implementation techniques:** One fragment shader on a fullscreen plane; no post-processing. `getCoverUv()` replicates `background-size: cover`. Mask made from `step()` with aspect correction. Barrel distortion in square-local UV.
- **Where useful:** Image-led hero sections, gallery hovers.
- **Performance & accessibility:** Not discussed. The ambient motion runs regardless, so *Suggested:* stop the time uniform under reduced motion and use `smoothstep` for an anti-aliased edge.

### C8 — Scroll-Driven SVG Map
- **Source URL:** https://tympanus.net/codrops/2026/05/21/creating-scroll-driven-svg-map-animations-with-gsap/
- **What makes it visually effective:** A route draws itself while a "camera" follows the moving dot. Cinematic, lightweight, and no map API.
- **Design principles used:** "Position additional tweens with intention." Scrubbing backward is a free benefit.
- **Animation behavior (Observed):** ScrollTrigger `pin`, `scrub: 1`. Zoom 2.5→4 with `power1.inOut`. Camera uses two `quickTo` with duration 1 (seconds, real time) and `ease: 'expo'`. That stacks two lag stages: smoothed scroll and smoothed camera.
- **Implementation techniques:** DrawSVG (`'0 0'` from-state); MotionPath with `immediateRender: true`. A nested-group camera: the outer group handles centre and scale, the inner group translates by −target. `viewBox 1500×1500` with `xMidYMid slice`. `overscroll-behavior: none`.
- **Where useful:** Route storytelling, logistics and delivery tracking, onboarding journeys.
- **Performance & accessibility:** Reduced motion exists only in a linked CodePen (not fetched).

### C9 — Procedural & Organic Texture Shader (Propagande case study)
- **Source URL:** https://tympanus.net/codrops/2026/12/03/procedural-organic-texture/
- **What makes it visually effective:** A background that "breathes rather than moves", sitting between organic drift and a synthetic stroke grid. The rest of the page is deliberately still.
- **Design principles used:** One heavy signature effect with restraint everywhere else. Constrained randomness with a contrast guard keeps generated variants on-brand.
- **Animation behavior (Observed):** Very slow time factors (×0.06, ×0.1) and seeds drifting on low-frequency sines. No per-scroll animation anywhere.
- **Implementation techniques:** A single 0–1 float through all stages, coloured only at the end by a gradient map. Low-frequency noise is computed per vertex on a 32×32 plane. Voronoi pre-pass at 0.25 resolution. Everything is a uniform, texture or `select`, so there are no shader rebuilds.
- **Where useful:** Brand backgrounds, portfolio and landing atmospheres.
- **Performance & accessibility:** Stated principle: a full-screen background must never cost the page its smoothness. Reduced motion is not discussed. *Suggested:* freeze time under reduced motion.

### C10 — 6G Studio Portfolio (case study)
- **Source URL:** https://tympanus.net/codrops/2026/12/04/6g-studio-portfolio/
- **What makes it visually effective:** A 3D glass avatar in free fall with a helix gallery around it. Integration details (reflections, glossy shoes in #FF295E) make the avatar belong to the scene. "Zero gravity" mode inverts the page instead of a generic dark mode.
- **Design principles used:** Motion consistency written as **rules**: delayed entrances in a set per-page order; exit faster than entry; old elements leave before new arrive; the same timing for the same element kind; masked elements enter from below and leave upward. Type rule: change only size or tracking, never stretch letterforms (Eurostile Bold).
- **Animation behavior (Observed):** No transition durations published. The inversion uses a `body::after` white layer with `mix-blend-mode: difference` and `transition: background-color 0.6s ease`. The coin sprite uses `steps(4)` over 0.6s. Cloth motion was tuned from "jiggle" to about one wave every two seconds.
- **Implementation techniques:** Vite + TS with only `three` and `gsap`. Tuning values live in panels and are frozen as defaults. Prerendered routes on Cloudflare Pages. The site was built by Claude Code from Figma direction.
- **Where useful:** The motion-rules pattern applies to any design system. The difference-blend overlay suits a cheap global theme flip.
- **Performance & accessibility:** Frame time measured in headless Chrome; lighter textures on phones; Three.js code-split; audio worked in a worker. Reduced motion and keyboard access are **not discussed**.

### C11 — Noho Redesign: "Knowing When to Do Less" (case study)
- **Source URL:** https://tympanus.net/codrops/2026/10/15/noho-redesign/
- **What makes it visually effective:** The water-reveal effect appears only twice (key product section and quiz result), and rarity gives it weight. The cursor reflects how the chair behaves.
- **Design principles used:** Restraint creates hierarchy. Express product DNA through behaviour. The site "quiets itself down" when nobody is watching.
- **Animation behavior (Observed, spot-checked):** Contextual cursor uses `quickTo` 0.4s with `power2.out`, and mousemove is coalesced into one rAF. The screensaver appears after 60s idle; its bouncing chair uses WAAPI with `easing: 'linear'` between collisions. Pausing the site: Lenis `stop()`, `ScrollTrigger.disable(false)`, global timeline pause, `gsap.ticker.sleep()`, then the page is hidden after 380ms.
- **Implementation techniques:** Idle-time scheduler (IntersectionObserver urgency plus `requestIdleCallback`, with a 16ms `setTimeout` fallback). Frame consumers are tracked and the shared model-viewer loop stops when none remain. `content-visibility: hidden` when offscreen.
- **Where useful:** Any rich marketing or e-commerce site. The scheduler pattern suits heavy dashboards too.
- **Performance & accessibility (Observed):** A user-facing **Reduce Motion toggle** snaps entrance animations to their end state and calls `gsap.matchMediaRefresh()`. Whether it also reads the OS preference is not stated.

### C12 — Au-rel.io Portfolio (case study)
- **Source URL:** https://tympanus.net/codrops/2026/11/09/au-rel-io/
- **What makes it visually effective:** A 12-column square-module grid whose block formats (2×2, 4×2, 6×2, 2×3) match the media's native ratios, with 2px gaps. The cursor label becomes the hero label on the next page.
- **Design principles used:** Start from a shared rule, then break rhythm deliberately. Continuity from the point of interaction. Mobile changes the interaction model rather than shrinking it.
- **Animation behavior (Observed):** Page transition: x 0.8s at 0, content y→0 1.2s at 0.4, custom ease `'numbers'` (not published), whole timeline `timeScale(1.2)`. Intro media slides up inside masking containers in visual order (values not given).
- **Implementation techniques:** `unit = (W − 11·gap)/12`; hand-authored composition. The FLIP-like label hand-off is done by measuring source and target and tweening the delta. On phones, a looping vertical sequence where scroll-centre replaces the cursor.
- **Where useful:** Portfolios and catalogues. Shared-element transitions in any app.
- **Performance & accessibility:** Not discussed.

### C13 — Building Async Page Transitions in Vanilla JavaScript (Valentin Mor, Feb 2026)
- **Source URL:** https://tympanus.net/codrops/2026/02/26/building-async-page-transitions-in-vanilla-javascript/ (repo github.com/blenkcode/codrops-demo, read in full; the README claims MIT but there is no LICENSE file)
- **What makes it visually effective:** The new page wipes up with `clip-path` while the old one recedes (moves up 30 vh, scales to 0.8, fades to 0.4). Depth without 3D.
- **Design principles used:** Both pages are present during the overlap; the transition is chosen per route pair from a registry (`"home-to-about"`); there is one transition at a time.
- **Animation behavior (code):** 0.7 s with a CustomEase (the article's snippet says 1 s `power2.inOut`, so **the article and the repo differ**). Intro: chars 2.1 s `expo.out`, stagger 0.035. Link underline: in 0.8 s, out 0.5 s, `power3.out`.
- **Implementation techniques:** A delegated click router with `pushState`, dynamic `import()` per page, waiting for images, then removing the old container and clearing props. Web Components for the persistent header. gsap ^3.14.2, Vite ^7.2.4.
- **Where useful:** Marketing sites without a framework; effects library F2.
- **Performance & accessibility (code):** Layer promotion everywhere (`force3D`, `translateZ(0)`). **No** reduced motion, no focus move, no route announcement, no `inert`, a mouse-only hover, a hidden scrollbar, and SplitText `aria: false`.

### C14 — Infinite GSAP Scroll Gallery with Parallax and Flip Transitions (Surya Aditya, Jul 2026)
- **Source URL:** https://tympanus.net/codrops/2026/07/30/building-an-infinite-gsap-scroll-gallery-with-parallax-and-flip-transitions/ (repo read; README says MIT, package.json says ISC)
- **What makes it visually effective:** A seamless vertical loop with per-slide parallax factors; a thumbnail morphs into a full preview through a shared Flip ID, with an inner image counter-scale.
- **Design principles used:** A state machine (`closed | opening | open | closing`); one paused loop timeline scrubbed by input; reversible open.
- **Animation behavior (code):** Inertia proxy 0.75 s `power3.out`; Flip 1.2 s `power4.inOut`; close with `Flip.fit` 1.0 s `power3.inOut`; caption chars 0.4 s, stagger 0.025.
- **Implementation techniques:** A `data-flip-id` set before `Flip.getState`; `img.decode()` before the morph; the Observer plugin for wheel and touch; resize debounced at 200 ms, preserving progress. gsap ^3.15.0, Parcel ^2.16.4.
- **Where useful:** Galleries; the list → detail morph in effects library H1.
- **Performance & accessibility (code):** Keyboard open and close work, but there is **no** focus management, no dialog semantics, and no reduced motion. Native scroll is hijacked (`preventDefault` on wheel and touch).

### C15 — Animating with Agents: Museum of Motion (John Polacek, Oct 2026)
- **Source URL:** https://tympanus.net/codrops/2026/10/26/animating-agents-gsap-animaxxing/ (repo github.com/johnpolacek/museum-of-motion, MIT; core motion files read uncompressed)
- **What makes it visually effective:** A library of restrained, non-WebGL hover and SVG recipes governed by a written motion brief (`MOTION.md`): one entrance curve, one exit curve, and a timing table.
- **Design principles used:** Animate only transforms, opacity, clip-path and font axes. Hover always has a matching keyboard-focus state, and touch never sticks. Reduced motion means everything at rest. Any loop longer than 5 s gets a pause control.
- **Animation behavior (code):**
  - Brief: UI entrance 0.3–0.45 s, exits 0.25–0.35 s, hover 0.25 s in / 0.35 s out.
  - Recipes: `underlineSweep` 0.3 s; `directionalFill` 0.3 s in / 0.24 s out; `imageZoom` 1.05 over 0.6 s; `drawIn` 0.8 s, stagger 0.12.
- **Implementation techniques:** Each effect owns a `gsap.context` with a deterministic teardown; a unified "hot" state (mouse-only pointerenter + `:focus-visible` + touch press); IntersectionObserver pauses ambient SVG loops; a navigation outro with a 1500 ms watchdog. gsap ^3.15.0, next 16.3.8.
- **Where useful:** **The best accessibility model in the set.** Effects library E1–E4, D1, D4 and F3.
- **Performance & accessibility (code):** Decorative effects are skipped under reduced motion; state-carrying effects jump to their end state. Decorative clones are `aria-hidden`; underlines are RTL-aware; `noscript` fallbacks are provided.
### G1 — Source code for C1
- **Source URL:** https://github.com/AntoineW/Codrops-GSAP-Scroll (MIT). Details were recorded in the raw research notes, which are not published because they quote third-party text.
- **What makes it visually effective:** See C1 (same project).
- **Design principles used:** Static is the default; motion is opt-in for users without a reduced-motion preference; equal input paths for keyboard, wheel and touch.
- **Animation behavior:** Same as C1. Motion only initialises inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`.
- **Implementation techniques:** CSS reduced-motion fallback: steps become 100svh, the fixed inner element becomes relative, `transform: none`, `will-change: auto`, decorative layers `display: none`. A `keydown` handler for ArrowDown, PageDown and Space skips `defaultPrevented` and `isComposing` events. Pinch-zoom is ignored. Focus ring is 2px currentColor at 4px offset.
- **Where useful:** A template for gating *all* JS motion behind one media query, plus a matching CSS static layout.
- **Performance & accessibility:** This is the best-documented accessibility implementation in the set.

---

## Behance Motion

Note for B1–B9: **timing, easing and stagger were not observable from the pages.** No embedded video was played. B10 and B11 (below) later measured the GIF modules of B1 and B2 frame by frame; the other projects' GIFs and all hero films remain unmeasured. Only whole-piece lengths appear (Everpure 30s films; SBS clips 0:16 and 0:15; Rio 0:51).

### B1 — Introducing Index by Parallel (Please Call Me Champ)
- **Source URL:** https://www.behance.net/gallery/251986353/INTRODUCING-INDEX-BY-PARALLEL
- **What makes it visually effective:** A minimal system language of dots, grids and lines on paper texture; near-monochrome with one orange accent (still).
- **Design principles used (text):** Alternate restraint and complexity (pacing by density). Analog grain and typewriter details humanise precise motion.
- **Animation behavior:** Not observable from the page. *Inferred from still:* connections radiate from a central node. Its GIFs were later measured: see **B10**.
- **Implementation techniques (Suggested):** SVG lines drawn from a focal node (DrawSVG or `stroke-dashoffset`); a subtle grain overlay as a static texture.
- **Where useful:** Product-story hero sections, onboarding explainers.
- **Performance & accessibility (Suggested):** Keep grain static (an animated noise overlay costs repaints); provide a static diagram under reduced motion.

### B2 — Everpure • Bloomberg TV Motion Series (ILLO Studio)
- **Source URL:** https://www.behance.net/gallery/257363323/Everpure-Bloomberg-TV-Motion-series
- **What makes it visually effective:** One shape grammar plays every role: a monolith becomes a chart column, rectangles gather and travel, AI appears as recombining gradients. Labels ride on the data shapes (still: dark label chips on a gradient blob).
- **Design principles used (text):** Data gets room to be seen. Continuity comes from objects changing role, not from cuts. 3D look achieved through compositing only.
- **Animation behavior:** Not observable from the page beyond the text-described transformations. Its GIFs were later measured: see **B11**.
- **Implementation techniques (Suggested):** Shared-element morphs (GSAP Flip or the View Transitions API) from list row to chart bar to detail panel; labels as children of the moving element.
- **Where useful:** **Dashboards and analytics**: keep the same visual token when drilling down.
- **Performance & accessibility (Suggested):** Animate transform/opacity only; announce the state change textually, since the morph alone isn't accessible.

### B3 — SBS Gradient ID 2026 (HGF 3000)
- **Source URL:** https://www.behance.net/gallery/253929645/SBS-GRADIENT-ID-2026
- **What makes it visually effective:** One gradient language across idents and building LED screens; soft 3D folds converging on the mark (still).
- **Design principles used (text):** Fluid colour transitions convey expansion and kinetic energy. Consistency across contexts.
- **Animation behavior:** Not observable. *Inferred:* an unfold reveal centred on the logo.
- **Implementation techniques (Suggested):** A registered `@property` colour or angle animated in CSS for gradient motion (see C4's `@property --hue`).
- **Where useful:** Brand loaders, splash states, signage-like hero areas.
- **Performance & accessibility (Suggested):** Large animated gradients repaint the whole area, so keep them small or short and static under reduced motion.

### B4 — Far East LA Title Sequence (Uoi Studio)
- **Source URL:** https://www.behance.net/gallery/257833897/Far-East-LA-Title-Sequence
- **What makes it visually effective:** A fixed title lockup mixing three lettering styles; each episode varies palette and content. Hand-made, frame-by-frame.
- **Design principles used (text):** Series continuity through a fixed structure with variable content.
- **Animation behavior:** Text says "quick rhythm and transitions"; no values.
- **Implementation techniques (Suggested):** Per-section theming via CSS custom properties on a constant layout; frame-by-frame sprites with `steps()` (as in C10).
- **Where useful:** Multi-section campaigns, product lines that share one template.
- **Performance & accessibility:** n/a beyond general practice.

### B5 — JUJU Motion Design Project (Ju Rocha)
- **Source URL:** https://www.behance.net/gallery/256857027/JUJU-Motion-Desing-Project
- **What makes it visually effective:** A huge stylised eye with receding speed lines: 2D shapes plus depth cues create travel without real 3D (still).
- **Design principles used:** Storyboard before animating (storyboard slider on the page, images off-site).
- **Animation behavior:** Not observable. *Inferred:* forward zoom.
- **Implementation techniques (Suggested):** Perspective-scaled 2D layers; plan UI transition beats on a storyboard first.
- **Where useful:** Process lesson more than a UI pattern.
- **Performance & accessibility:** Zoom-through motion is a vestibular trigger, so it needs a reduced-motion alternative.

### B6 — Escuela 2026 (Eltoro Studio)
- **Source URL:** https://www.behance.net/gallery/253425809/Escuela-2026-Motion-Design-Class-Promotional-Video
- **What makes it visually effective:** Layered type in depth: a large outlined background numeral, a lime extended-caps foreground word, and a small repeating strip (still).
- **Design principles used:** Typographic depth layers; the main word stays legible.
- **Animation behavior:** Not observable. *Inferred:* the strip looks like a marquee.
- **Implementation techniques (Suggested):** Different parallax rates per type layer; marquee via CSS transform loop.
- **Where useful:** Event and campaign heroes.
- **Performance & accessibility (Suggested):** Marquees need a pause control (WCAG 2.2.2 for auto-moving content over 5s).

### B7 — BLOOMBOOK App (Tilt Studio)
- **Source URL:** https://www.behance.net/gallery/257176211/BLOOMBOOK-APP
- **What makes it visually effective:** A mascot and 65 illustrated flowers in soft pastels, with an expression guide per character state.
- **Design principles used (text):** Character animation is reserved for onboarding, waiting screens, progress, rewards and achievements. Core navigation stays calm.
- **Animation behavior:** Purpose described; timing not given.
- **Implementation techniques (Suggested):** A state→animation map (one expression per UI state), e.g. Lottie or Rive keyed to app state.
- **Where useful:** Consumer apps; empty, success and waiting states in SaaS.
- **Performance & accessibility (Suggested):** Lazy-load animation assets; mascots must not be the only carrier of status (pair with text).

### B8 — Pixelator v2.0 (Bartosz Szymkiewicz)
- **Source URL:** https://www.behance.net/gallery/256289425/Pixelator-v20
- **What makes it visually effective:** A camera feed becomes live abstract animation.
- **Design principles used (text, spot-checked):** **Each pixel's lightness controls its offset in time**: a data-driven stagger. Multiple preset "Styles" run over one engine.
- **Animation behavior:** Stagger rule stated; no values.
- **Implementation techniques (Suggested):** GSAP `stagger` accepts a function, or `gsap.utils.distribute`, so the delay can be computed from a data value or the distance from the pointer.
- **Where useful:** Chart entrance animations (delay by value), grid reveals keyed to content.
- **Performance & accessibility:** Camera-based; not applicable to most UI.

### B9 — Rio 40°
- **Source URL:** https://www.behance.net/gallery/257113267/Rio-40
- **What makes it visually effective:** Huge glowing "40" numerals act as landscape behind a tiny figure; grain throughout; flat colour panels with a small Year/Type/Duration header (stills).
- **Design principles used:** Type as environment, not overlay. Calm containers let embedded motion carry the energy.
- **Animation behavior:** Not observable (embed errored).
- **Implementation techniques (Suggested):** Oversized low-contrast display type behind content (`z-index` layering); metadata header pattern for case studies.
- **Where useful:** Case-study pages, campaign heroes.
- **Performance & accessibility (Suggested):** Decorative type must have sufficient separation from foreground text or be `aria-hidden`.

### B10 — Index by Parallel, GIF measurements (data set for B1)
- **Source URL:** https://www.behance.net/gallery/251986353/INTRODUCING-INDEX-BY-PARALLEL (12 GIF modules, 600×338, 30 fps)
- **What makes it visually effective:** Motion is as rationed as the palette. Single-subject moves, hard cuts on action, stepped state changes and a regular beat make it read as "system-driven" rather than decorative (*Observed* in contact sheets and frame data).
- **Design principles used:** Arrivals front-loaded, exits back-loaded; accelerate into a cut, decelerate out of it; discrete states stepped, not tweened; repetition on a fixed beat (*Observed* shape classes).
- **Animation behavior (measured):**
  - A marker change of 490 ms and a radial grid build of about 800 ms, both symmetric.
  - A zoom accelerates for about 350–500 ms into a match cut, then settles in about 300 ms (a8c9a7).
  - After a cut, motion rises for about 200 ms, then decays over about 0.8 s (9441e2).
  - Exit shrink of 760 ms, back-loaded (c23408). Growth to full-bleed of 1.53 s, back-loaded (96b0ae).
  - A 440 ms motion + 60 ms hold beat, repeating every 500 ms (75b5d6).
  - Single-frame highlight hops (b8c28e).
  - A full-frame texture swap every 10 frames, about 3 fps (*Inferred*).
- **Implementation techniques (Suggested):** --ease-out for arrivals and --ease-in for exits; the route-change pattern M04; steps(1) for dense selection changes (M11). See nimation-guidelines.md §2 and §4.
- **Where useful:** Defining curve classes and rhythm for product UI; product-story films.
- **Performance & accessibility (Suggested):** Stepped changes are cheap and calm. A texture boil is brand-film craft that repaints constantly, so it should not be used in UI. Cuts need no reduced-motion fallback; zooms do.

### B11 — Everpure × Bloomberg TV, GIF measurements (data set for B2)
- **Source URL:** https://www.behance.net/gallery/257363323/Everpure-Bloomberg-TV-Motion-series (12 GIF modules, 12 fps)
- **What makes it visually effective:** Data shapes (bars, panels, columns) arrive chaotically and resolve into readable structure. The resolve is what the eye rests on (*Observed*).
- **Design principles used:** Builds and resolves are front-loaded; wipes and growth are back-loaded; ambient loops never stop (*Observed* shape classes).
- **Animation behavior (measured):**
  - 6 of 12 loops are front-loaded (half-energy at 0.18–0.35): the bars-to-data-panel resolve, the bar-chart dashboard build, a stat counting from 48% to 54%.
  - 4 are symmetric and 2 are back-loaded (a pixel wipe and a growing bar).
  - Loops last 2.75–5.75 s, and 10 of 12 move continuously.
- **Implementation techniques (Suggested):** KPI count pattern (M12); chaos-to-order reveal for onboarding or marketing only; ambient loops (M18) with a pause control.
- **Where useful:** Analytics marketing, onboarding, empty-state illustrations.
- **Performance & accessibility (Suggested):** Continuous loops violate WCAG 2.2.2 without a pause control, and they must be off under reduced motion. A counting number must expose its final value to assistive tech.
---

## recent.design (visual taste)

Note for all R entries: **motion was not observed** (poster frame only). Hex values are pixel samples, approx. Washed frames (R1, R2) are not used for colour facts.

### R0 — recent.design itself
- **Source URL:** https://recent.design/
- **What makes it visually effective:** The UI recedes so the work supplies the colour.
- **Design principles used (Observed in CSS):** Inter at essentially one size (13px/18.2px body, 16px/500 section heading). Hierarchy from **alpha-tinted black**: secondary text 48.6%, tertiary 26.7%. Pill chips with a black active state. 8px card radius. Masonry media grid.
- **Animation behavior:** Not observed.
- **Implementation techniques:** Text colour tokens defined as black at fixed alpha steps; a controlled tag vocabulary (Style / Color / Type / Interaction).
- **Where useful:** **Content-heavy SaaS chrome, admin panels, galleries**: where the content should be the colour.
- **Performance & accessibility (Suggested):** Check contrast. Black at 48.6% on white is about #838383, roughly 3.8:1, which is **below** the 4.5:1 minimum for body text. 26.7% is far below. Copy the *method* (alpha-tinted tones), but pick alpha values that pass, e.g. secondary at ≥ 60% black (about 5.7:1).

### R1 — Pond Website Redesign
- **Source URL:** https://recent.design/i/9o8elw9-pond-website-redesign
- **What makes it visually effective:** Only the restrained nav with a single CTA pill is visible; the frame is washed out.
- **Design principles used:** Not enough evidence.
- **Animation behavior:** Tagged "Transitions"; not observed.
- **Implementation techniques:** n/a.
- **Where useful:** Weak reference; listed for completeness.
- **Performance & accessibility:** n/a.

### R2 — Aave Website Navigation
- **Source URL:** https://recent.design/i/9ytatmc-aave-website-navigation
- **What makes it visually effective:** A soft brand-tinted wash instead of flat white; an editorial stack (big card, title, excerpt, meta) in one narrow column.
- **Design principles used:** Brand-tinted atmosphere; generous margins.
- **Animation behavior:** Caption says "smooth" page transitions; not observed.
- **Implementation techniques (Suggested):** Body background as a very light brand tint; cross-page transitions (compare C5).
- **Where useful:** Blogs and resource centres for SaaS brands.
- **Performance & accessibility:** n/a.

### R3 — Morphing Tooltips
- **Source URL:** https://recent.design/i/e4yk23h-morphing-tooltip-components
- **What makes it visually effective:** A green-tinted black field (approx. #060b07) reads richer than pure black. One line holds icon, primary label and grey secondary value, separated by a hairline divider.
- **Design principles used:** Tone, not size, for hierarchy. A single component family that morphs between eight variants.
- **Animation behavior:** Morphing described in the caption; not observed.
- **Implementation techniques (Suggested):** A single tooltip container that animates width/height via FLIP while content crossfades.
- **Where useful:** Rich tooltips in data UIs (charts, maps, timelines).
- **Performance & accessibility (Suggested):** Tooltips must be reachable by keyboard focus and dismissible with Esc (WCAG 1.4.13).

### R4 — Agentic Toast Notifications
- **Source URL:** https://recent.design/i/jxikl9m-agentic-toast-notifications
- **What makes it visually effective:** The icon is information: a mini cell-grid shows CI status. Stacked toasts peek behind to signal a queue. Diff text uses darker shades of the cell colours (approx. #2d7743 / #771c36 vs cells #55d36f / #d8424c).
- **Design principles used:** Data-viz as iconography. Depth signals a queue without extra UI.
- **Animation behavior:** Caption says icons fill or animate with status; not observed.
- **Implementation techniques (Suggested):** SVG or CSS grid of cells whose fill updates; stacked toasts via translateY + scale per depth.
- **Where useful:** **Enterprise SaaS:** background jobs, deployments, sync status.
- **Performance & accessibility (Suggested):** `role="status"` / `aria-live="polite"`; status must not be colour-only (add text).

### R5 — Bending Nav Indicator
- **Source URL:** https://recent.design/i/u8fpnli-bending-nav-indicator (spot-checked)
- **What makes it visually effective:** Three redundant active cues: darker text, a slight indent, and a blue rail bending outward (approx. #125eaf). No background block, so the TOC stays airy.
- **Design principles used:** Redundant cues; tone for hierarchy (all items share one size and weight).
- **Animation behavior:** The bend is described; not observed.
- **Implementation techniques (Suggested):** An SVG path whose control points move to the active item, or a CSS pseudo-element with `border-radius` and transform.
- **Where useful:** Docs sites, settings pages, long-form "On this page" navigation.
- **Performance & accessibility (Suggested):** `aria-current="location"` on the active link.

### R6 — Interactive Empty State (Profound)
- **Source URL:** https://recent.design/i/yb741sq-interactive-empty-state
- **What makes it visually effective:** A monochrome isometric line illustration with one blue accent and a hand-drawn annotation, then headline, helper text and a single CTA.
- **Design principles used:** An empty state is an invitation to act. Personality through one hand-made detail.
- **Animation behavior:** Click-to-modal from the caption; not observed. (Caption says click, still says "drag": unreconciled.)
- **Implementation techniques:** Standard centred stack; inline SVG illustration.
- **Where useful:** **SaaS empty states** (knowledge bases, projects, dashboards).
- **Performance & accessibility (Suggested):** The illustration is decorative (`aria-hidden`); the CTA is a real button.

### R7 — Carousel to Top Nav Transition
- **Source URL:** https://recent.design/i/14gap8c-carousel-to-top-nav-transition
- **What makes it visually effective:** Each workspace owns a gradient "material" reused in its small elements (play orb, checkmarks), so colour becomes wayfinding. The rest is neutral.
- **Design principles used:** Colour as identity and navigation; the morph keeps object continuity (carousel card to orb).
- **Animation behavior:** Morph described; not observed.
- **Implementation techniques (Suggested):** Shared-element transition (Flip / View Transitions) from card to orb.
- **Where useful:** Workspace and project switchers in productivity SaaS.
- **Performance & accessibility (Suggested):** Workspace identity must not rely on colour alone; keep the name visible.

### R8 — Claimed Waitlist Landing Page
- **Source URL:** https://recent.design/i/94slfma-claimed-waitlist-landing-page
- **What makes it visually effective:** The hero is the product world (a 3D city) with tilt-shift blur; copy shrinks into a small floating card; one saturated blue is reserved for the CTA (approx. #00a1ff).
- **Design principles used:** Show, don't tell. A reserved accent marks conversion.
- **Animation behavior:** Camera pan and moving pins from the caption; not observed.
- **Implementation techniques (Suggested):** Pre-rendered video or WebGL scene; CSS `backdrop-filter` on the card (use sparingly).
- **Where useful:** Consumer launch pages.
- **Performance & accessibility (Suggested):** Provide a poster image and pause control; ensure card text contrast over a moving background.

### R9 — .solutions Website Portfolio
- **Source URL:** https://recent.design/i/kydn5g1-solutions-website-portfolio
- **What makes it visually effective:** A Swiss-grid index: tiny type, hairline crosshairs, numbered columns and huge white margins make one skewed image the focal point. Monochrome plus a deep red accent (approx. #931a1c).
- **Design principles used:** Extreme whitespace; one focal object; structure as information.
- **Animation behavior:** Scroll and zoom from the caption; not observed.
- **Implementation techniques:** CSS grid with hairline borders; a 3D-transformed image plane.
- **Where useful:** Portfolios, catalogues, editorial indexes.
- **Performance & accessibility (Suggested):** Small type needs a ≥14px floor for body copy, or compensating contrast.

### R10 — AI Agent Scheduler UI
- **Source URL:** https://recent.design/i/2mk19o6-ai-agent-scheduler-ui
- **What makes it visually effective:** Each row fuses table, timeline and control: task name, grey cadence line, ticks on a 24h track, and a toggle. A black "now" flag gives temporal context. Disabled rows grey out entirely.
- **Design principles used:** Information density with clear grouping; a status chip personifies the agent.
- **Animation behavior:** Chip updates from the caption; not observed.
- **Implementation techniques (Suggested):** CSS grid rows with a shared time axis; `position: absolute` ticks by percentage of the day.
- **Where useful:** **Enterprise dashboards:** job schedulers, cron UIs, monitoring.
- **Performance & accessibility (Suggested):** Toggles need labels; the timeline needs a text equivalent (next run time), which the footer provides.

### R11 — Inception AI Thinking States
- **Source URL:** https://recent.design/i/zx1w0u6-inception-ai-thinking-states
- **What makes it visually effective:** Checkerboard-pixel spheres, strictly monochrome on black; eight states vary only pattern and brightness.
- **Design principles used:** A distinctive, constrained visual language for loading instead of a spinner or gradient.
- **Animation behavior:** "Shifting" from the caption; not observed.
- **Implementation techniques (Suggested):** Canvas or shader; or CSS grid of cells with keyframed opacity.
- **Where useful:** AI product loading and thinking indicators.
- **Performance & accessibility (Suggested):** Loading states need `aria-busy` plus text. Loops must be gentle; stop after completion.

### R12 — Allo Font Iteration
- **Source URL:** https://recent.design/i/40ga8dy-allo-font-website
- **What makes it visually effective:** A huge heavy wordmark versus a small light tagline; a polarity flip puts all actions in one near-black card (approx. #111111) on a white page.
- **Design principles used:** Scale contrast; concentrate actions in one block.
- **Animation behavior:** Layout iteration and slider from the caption; not observed.
- **Implementation techniques:** Single dark card with hairline row dividers and pill buttons.
- **Where useful:** Developer-tool landing pages (install / npm / GitHub rows).
- **Performance & accessibility:** n/a.

### R13 — Variable Font Motion Studies (PLANT)
- **Source URL:** https://recent.design/i/cvlbs4p-variable-font-motion-studies
- **What makes it visually effective:** Typographic metric lines (ASC, CAP, X, BASE, DESC) used as the graphic itself. Flat saturated two-tone fields (approx. green #0e6a48, cobalt #1c39b8, yellow #f0c30a) with white hairlines.
- **Design principles used:** Spec-sheet aesthetic; type anatomy as ornament.
- **Animation behavior:** Axis cycling from the caption; not observed.
- **Implementation techniques (Suggested):** Animate `font-variation-settings` or `font-weight`/`font-stretch` on variable fonts.
- **Where useful:** Type-led brand moments, font specimens.
- **Performance & accessibility (Suggested):** Animating variable axes causes text reflow, so isolate it from layout (fixed box, `contain: layout`).

### R14 — Pool Hold To Confirm
- **Source URL:** https://recent.design/i/ltfstm1-billiard-hold-buttons
- **What makes it visually effective:** A skeuomorphic pool table where felt colour maps to intent (green confirm, blue send, red delete) and the ball-to-pocket distance doubles as progress.
- **Design principles used:** A playful metaphor that still carries standard semantics.
- **Animation behavior:** The ball rolls into the pocket (caption); not observed.
- **Implementation techniques (Suggested):** A pointerdown-hold timer driving one tween's progress; cancel and reverse on release.
- **Where useful:** Destructive or irreversible confirmations in consumer apps; use sparingly in enterprise.
- **Performance & accessibility (Suggested):** Hold gestures need a keyboard alternative and adjustable or no time limit. The tone-on-tone label may fail contrast.

### R15 — Contributions Graph
- **Source URL:** https://recent.design/i/prks09l-contributions-graph-color-theme
- **What makes it visually effective:** A single-hue violet ramp (approx. #1f1e25 → #5a42a1 → #cbb7fc) makes the heatmap bespoke; the number is brighter than its label.
- **Design principles used:** Sequential single-hue palette for magnitude; tone for hierarchy.
- **Animation behavior:** Theme transition and hover tooltips from the caption; not observed.
- **Implementation techniques (Suggested):** A 7-row CSS grid; colour tokens as a 4–5 step ramp; theme switch via custom properties.
- **Where useful:** **Dashboards:** activity heatmaps, usage calendars.
- **Performance & accessibility (Suggested):** Heatmap cells need values in tooltips or a table fallback; the ramp needs enough luminance steps.

### R16 — Position Health Screen (Phantom)
- **Source URL:** https://recent.design/i/l4fdlpj-position-health-screen
- **What makes it visually effective:** One metric ("89%, your buffer"), one thick bar with a marker and end labels, a plain-language status line. Nothing competes with the number (poster).
- **Design principles used:** A semantic colour ramp from healthy to critical (green → teal → blue → red, per the caption); status in words as well as colour.
- **Animation behavior:** The caption says the bar animates through the ramp as health changes. Not observed (poster only).
- **Implementation techniques (Suggested):** A `<meter>` or `role="meter"` bar with `aria-valuetext` in words. The colour comes from thresholds, transitioned with `--dur-medium`.
- **Where useful:** **Enterprise health, quota and usage cards**; D2 Instrument's health strip.
- **Performance & accessibility (Suggested):** Never colour alone: keep the status sentence. Check the ramp's middle steps for 3:1 against the track.

### R17 — Fabric Map Component
- **Source URL:** https://recent.design/i/few8uk7-fabric-map-component
- **What makes it visually effective:** A monochrome dotted halftone map in a compact dark card with a small caption. Texture without colour (poster).
- **Design principles used:** Progressive disclosure (compact card, then an unfolded detail panel, per the caption); monochrome data art.
- **Animation behavior:** The unfold transition is described in the caption, not observed.
- **Implementation techniques (Suggested):** An SVG or canvas dot grid sampled from a mask; a FLIP or View Transition from card to panel (M05).
- **Where useful:** Location, asset and region views in D1 and D5.
- **Performance & accessibility (Suggested):** A decorative map needs a text list of the locations it shows.

---

## Live sites from recent.design/websites

Fonts and sizes below come from automated Firecrawl `branding` extraction, with its confidence noted. Each was checked against one first-viewport screenshot.

### W1 — Interfere
- **Source URL:** https://interfere.com/ (confidence 0.89)
- **What makes it visually effective:** The real product UI (an issue detail view) is the hero. The headline (56px) and a short grey paragraph sit split left/right above it.
- **Design principles used:** Single family (Inter); body 13px; secondary text #646464; 8px base unit.
- **Animation behavior:** Not observed.
- **Implementation techniques (Observed):** Primary button #0D0D0D, 8px radius, no shadow. Secondary button white with a layered hairline-ring shadow (0.5px ring at 6% black + tiny soft drop shadows), giving a crisp edge without a visible border.
- **Where useful:** **Enterprise SaaS landing pages**: show the product, not illustrations.
- **Performance & accessibility (Suggested):** A product screenshot as hero needs real alt text; 13px body is small for marketing copy.

### W2 — Shopify Design
- **Source URL:** https://shopify.design/ (confidence 0.83)
- **What makes it visually effective:** Extreme scale contrast: a 220px heavy grotesque headline ("Antique Legacy") over a tiny tagline, then colourful work tiles. The chrome is pure black and white.
- **Design principles used:** Type as the image; colour supplied by content. Pill buttons.
- **Animation behavior:** Not observed.
- **Implementation techniques:** Fluid display type (e.g. `clamp()`, *Suggested*), tight leading on display sizes; mono labels ("Fragment Mono") on tiles.
- **Where useful:** Design-team, brand and launch pages.
- **Performance & accessibility (Suggested):** Use `font-display` and size-adjusted fallbacks to avoid layout shift with large webfonts.

### W3 — Podium
- **Source URL:** https://podium.global/ (confidence **0.32**)
- **What makes it visually effective:** Only the preloader was captured: a single dot and a "93%" counter on white.
- **Design principles used:** Minimal loader. Fonts reported (Futura, Univers Condensed) are low-confidence.
- **Animation behavior:** Not observed.
- **Implementation techniques:** n/a.
- **Where useful:** Weak reference.
- **Performance & accessibility (Suggested):** Preloaders delay content; prefer progressive rendering.

### W4 — Orior AI
- **Source URL:** https://www.oriorai.com/ (confidence 0.88)
- **What makes it visually effective:** A centred bold headline (Geist, 60px), short grey subcopy, then a large portrait of the product's output. Warm off-white page; small right-aligned nav with a black pill CTA.
- **Design principles used:** Product output as hero; single typeface.
- **Animation behavior (Observed in markup):** The five-petal logo rotates exactly **72°** (360/5) on hover with a 500ms transition, so it lands on an identical silhouette. It is gated by Tailwind's `motion-safe:` variant.
- **Implementation techniques:** `motion-safe:` utility classes (compiles to `@media (prefers-reduced-motion: no-preference)`); symmetry-aware rotation.
- **Where useful:** Logo and icon micro-interactions anywhere.
- **Performance & accessibility:** A good example of reduced-motion-aware micro-motion.

### W5 — Displace Agency
- **Source URL:** https://displace.agency/ (confidence 0.77)
- **What makes it visually effective:** A full-bleed cinematic photo or video hero with the headline anchored bottom-left in white (Suisse Intl, 88px) and a floating white pill nav centred at the top.
- **Design principles used:** Image-led mood; precise small radii (3px) on buttons and inputs.
- **Animation behavior:** Not observed (may be video; not verified).
- **Implementation techniques:** Absolute-positioned copy over media; consistent 3px radius token.
- **Where useful:** Agency and brand homepages.
- **Performance & accessibility (Suggested):** Ensure text contrast over imagery (scrim or darkened region); provide pause for background video.

### W6 — AuthKit (WorkOS)
- **Source URL:** https://www.authkit.com/ (redirects to workos.com/authkit; extraction confidence 0.95)
- **What makes it visually effective:** The actual component a buyer would ship (fanned sign-in modals) is the hero, centred under a two-line headline, on a soft lilac-to-peach line field.
- **Design principles used:** Product as proof; one accent (#6366F1 extracted); colour only in the backdrop.
- **Animation behavior:** Not observed.
- **Implementation techniques (Observed, extracted):** Untitled Sans plus IBM Plex Mono; 8 px base unit; a multi-layer, indigo-tinted soft shadow on the primary button.
- **Where useful:** Dev-tool and infrastructure landing pages; D2.
- **Performance & accessibility (Suggested):** Real UI used as an image needs a text equivalent; backdrop lines must stay below the text's contrast.

### W7 — Mixpanel
- **Source URL:** https://mixpanel.com/home/ (confidence 0.92)
- **What makes it visually effective:** A large, dense, real analytics dashboard sits under a left-aligned headline. All colour is in the charts and in soft vertical backdrop bars; the chrome is ink (#1F2023).
- **Design principles used:** Neutral chrome, chromatic data. Pill buttons soften an otherwise technical page.
- **Animation behavior:** Not observed.
- **Implementation techniques (Observed, extracted):** Garnett for headings, Apercu Pro for body; 14 px body; pill buttons (radius 100 px); 4 px base unit.
- **Where useful:** **Analytics products**; the origin of D2 Instrument.
- **Performance & accessibility (Suggested):** A third-party chat widget overlaps the hero, which costs focus order and LCP. Load it late.

### W8 — Mintlify
- **Source URL:** https://www.mintlify.com/ (confidence 0.89)
- **What makes it visually effective:** Near-black type and CTA (#08090A). Character comes only from fine green wave-line illustration; the docs-app screenshot bleeds off the bottom-right.
- **Design principles used:** Monochrome precision; accent (#18E299) kept to the illustration and logo; 4 px radius reads precise.
- **Animation behavior:** Not observed (tagged "Motion" library on recent.design).
- **Implementation techniques (Observed, extracted):** Inter body; heading family `arizonaFlare` with a serif fallback (not confirmed visually); Tailwind + shadcn.
- **Where useful:** Dev-tool and docs products; D1 Ledger.
- **Performance & accessibility (Suggested):** Green line art must stay decorative (`aria-hidden`); a green accent on white fails text contrast.

### W9 — Increase
- **Source URL:** https://increase.com/ (confidence **0.69**: h1 size unreliable)
- **What makes it visually effective:** A sober type column next to one loud zig-zag 3D ribbon (lime → cyan → blue), then a trust ladder: an FDIC badge, a logo strip, KPI figures.
- **Design principles used:** Trust before features; colour-blocked brand (navy #1A2B3B, mint #31F2BF, mist #EDF1F5 extracted); strong grid; 8 px radius.
- **Animation behavior:** Not observed (tagged "Transitions").
- **Implementation techniques (Observed, extracted):** TT Interphases Pro; hairline shadow on secondary buttons; mint for the hero CTA, navy for the nav CTA.
- **Where useful:** **Fintech and regulated B2B**; the origin of D3 Trust Bands.
- **Performance & accessibility:** Measured: the extracted text colour #687887 is 4.54:1 on white (a bare pass); mint on white is 1.44:1, so it is unusable as text.

### W10 — Block
- **Source URL:** https://block.xyz/ (confidence **0.49**)
- **What makes it visually effective:** An almost empty off-white canvas (#FBFBFB) with a 3×3 black square mark, a two-line lowercase statement and tiny nav. Pure restraint.
- **Design principles used:** Whitespace as the whole design; #000000 only.
- **Animation behavior:** Not captured (the post tags say Animation and 3D; the live page no longer matches its tags).
- **Implementation techniques (Observed):** Cash Sans; 0 px radius; 8 px base unit.
- **Where useful:** Proof that type and space alone can carry a brand; D1's extreme end. Not a product-sell pattern.
- **Performance & accessibility (Suggested):** The tiny all-caps nav is hard to read; keep nav at ≥ 13 px in sentence case.

### W11 — Amie
- **Source URL:** https://amie.so/ (confidence 0.95; extracted h1 size wrong)
- **What makes it visually effective:** A very white page, a bold two-line headline, and a large, detailed real app window (meeting notes, to-dos).
- **Design principles used:** Friendly productivity: Inter, a bright blue (#11A8FF), 12 px radius, blush secondary (#FBEBE9), text #5C5C5C.
- **Animation behavior:** Not observed.
- **Implementation techniques (Observed, extracted):** Layered hairline shadow on secondary buttons; Tailwind + shadcn.
- **Where useful:** Prosumer productivity; the origin of D4 Workspace.
- **Performance & accessibility:** Measured: white text on #11A8FF is 2.6:1, which fails for button labels. The app UI in the hero is low-contrast.

### W12 — Aside
- **Source URL:** https://aside.com/ (confidence 0.77; real font names hidden behind CSS aliases)
- **What makes it visually effective:** All chrome is ink (#090B0C); all mood comes from a full-bleed pastel sky. Exactly one CTA.
- **Design principles used:** One call to action; mood kept out of the UI.
- **Animation behavior:** Not observed (the mostly empty window may animate in; not captured).
- **Implementation techniques (Observed, extracted):** 13 px body; 4 px base unit; Tailwind + Base UI.
- **Where useful:** AI products and single-action landing pages; D1 and D4.
- **Performance & accessibility (Suggested):** Text over a photo needs a guaranteed-contrast zone.

### W13 — Paste
- **Source URL:** https://pasteapp.io/ (confidence 0.93)
- **What makes it visually effective:** An Apple-native look: system font, iOS blue, pills, a device trio showing the product.
- **Design principles used:** Platform-native familiarity; very clear hierarchy (heavy headline, grey subhead, one filled and one outlined pill).
- **Animation behavior:** Not observed.
- **Implementation techniques (Observed, extracted):** `system-ui` stack; #0A84FF; radius 999 px.
- **Where useful:** Apple-platform tools; D4's type choice.
- **Performance & accessibility:** Measured: white text on #0A84FF is 3.65:1, which fails 4.5:1 for normal text. The system font means zero font loading.

### W14 — Topology
- **Source URL:** https://www.topology.vc/ (confidence **0.33**; dark/light mismatch unresolved)
- **What makes it visually effective:** Extreme scale contrast: a 180 px thin grotesk headline (extracted) against tiny mono corner labels, with an iridescent ring sculpture.
- **Design principles used:** Editorial statement; type as architecture.
- **Animation behavior:** Not observed (tagged "Scrolling Animation").
- **Implementation techniques (Observed, extracted):** Magnetik, Lazare Grotesk, Space Mono; text #E4E2D8.
- **Where useful:** Brand and section openers; D5's scale contrast.
- **Performance & accessibility:** White headline on light grey (approx. 1.4:1 by my estimate from the screenshot) would fail. Do not copy that pairing.

### W15 — 1Password, "A Vision of the Future" (poster only)
- **Source URL:** https://www.future.1password.com/ (scrape failed on a TLS certificate error; not bypassed)
- **What makes it visually effective:** Deep navy with thin teal line-art paths; overlapping coloured sign-in chips connected by lines explain "many logins" as a diagram (two poster frames).
- **Design principles used:** Diagrammatic illustration explains complexity; a scrolling narrative.
- **Animation behavior:** Not observed (tagged "Scrolling Animation").
- **Implementation techniques (Suggested):** SVG paths drawn on scroll (`stroke-dashoffset` with a scroll timeline), with a static diagram fallback.
- **Where useful:** Security and identity storytelling; D5.
- **Performance & accessibility (Suggested):** A scroll narrative needs every step readable without scrolling effects.
