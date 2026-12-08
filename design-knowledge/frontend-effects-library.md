# Frontend Effects Library

A reusable catalogue of web motion techniques, studied from Codrops tutorials, their source repositories and their demos. It is organised into eight areas, plus cross-cutting rules:

- **A.** CSS animations
- **B.** GSAP
- **C.** ScrollTrigger
- **D.** SVG effects
- **E.** Interactive hover states
- **F.** Page transitions
- **G.** Scroll-driven effects
- **H.** Advanced component interactions
- **Z.** Cross-cutting rules

Every technique has the same five fields: **Implementation, Dependencies, Browser support, Performance, Accessibility.** Live demos of a selection are in [`showcase/effects.html`](showcase/effects.html). Timing values come from [`animation-guidelines.md`](animation-guidelines.md) (tokens M01–M18).

## How to read this file

- **Snippets are original.** They were written for this knowledge base, not copied from Codrops. A few short fragments from MIT-licensed repos were quoted, with attribution, in the raw research notes, which are not published because they quote third-party text. Repos without a licence (C5's Amber demo, C8's ScrollMap pens) are only paraphrased.
- **Browser support** comes from `research-notes/browser-support-notes.md`: webstatus.dev Baseline status and MDN browser-compat-data 8.1.12, fetched 2026-12-08.
  - Stable releases in that snapshot: Chrome/Edge 158, Firefox 161, Safari 27.2.
  - Versions are written as C (Chrome), E (Edge), F (Firefox), S (Safari) first-supported versions.
  - "Widely" means safe without a fallback. "Newly" means use it as progressive enhancement. "Limited" means avoid it or provide a fallback.
  - Items the browser-support research could not verify are flagged here too.
- **GSAP:** since 3.13, GSAP and *all* its plugins (SplitText, Flip, DrawSVG, MorphSVG, ScrollTrigger, and so on) are free on npm (GSAP install docs, via Context7). API calls used here were checked in GSAP's docs or seen in studied source code.
  - GSAP's own browser requirements were **not** checked. Support for a GSAP effect is listed as the support of the CSS or SVG property it animates.
- **Dependency versions seen in the Codrops sources** (from the source-code pass):

| Package | Versions | Where |
|---|---|---|
| gsap | 3.12.7 `[banner]` | C2 |
| gsap | ^3.13.0 `[range]` | C3 |
| gsap | ^3.14.2 `[range]` | C13 |
| gsap | ^3.15.0 `[range]` | C5, C14, C15 |
| gsap | `gsap@3` floating CDN tag | C8 |
| lenis | 1.0.18 `[banner]` | C2 |
| lenis | ^1.3.17 | C3 |
| lenis | ^1.3.26 | C15 |
| @gsap/react | ^2.1.2 | C5, C15 |
| three | ^0.182 | C6, using `three/webgpu` + TSL |
| three | ^0.186 | C5 |

  `[range]` means a package.json range; lockfiles were not read, so the installed versions are unknown.

**Pick the lightest technique that works:** CSS transition, then CSS keyframes or scroll-driven CSS, then WAAPI, then GSAP, then Canvas or WebGL.

**Accessibility baseline found in the sources.** Thorough reduced-motion handling was found in only 3 places: C5 (Amber/hyperkinetic), C15 (Museum of Motion) and G1 (C1's repo). C8 has a partial example (a CodePen toggle). C2, C3, C6, C13 and C14 have **no** reduced-motion code. Every technique below therefore includes its own reduced-motion and keyboard handling, and several fix gaps found in the source code.

---

## Foundation (used by every technique)

### 0.1 One motion gate

**Use:** every project that animates anything. **Source:** G1, C15, C11, GSAP docs (`matchMedia`, `matchMediaRefresh`).

```js
// motion.js
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export const mm = gsap.matchMedia();

export const reducedMotion = () =>
  document.documentElement.hasAttribute("data-reduce-motion") ||
  matchMedia("(prefers-reduced-motion: reduce)").matches;

export function withMotion(setup) {
  // setup runs only when motion is allowed; its tweens and ScrollTriggers are reverted automatically
  mm.add("(prefers-reduced-motion: no-preference)", (ctx) => {
    if (document.documentElement.hasAttribute("data-reduce-motion")) return; // the site toggle wins
    return setup(ctx);
  });
}

export function setReducedMotion(on) {
  document.documentElement.toggleAttribute("data-reduce-motion", on);
  gsap.matchMediaRefresh(); // re-evaluates every context, reverting animations already running
}
```

- **Implementation:**
  1. All GSAP setup goes through `withMotion`.
  2. CSS reads the same switch through the token overrides in `tokens/motion-tokens.css` (the `prefers-reduced-motion` media query plus `:root[data-reduce-motion]`).
  3. A visible site setting calls `setReducedMotion`. C15 uses the same idea with `html[data-motion="reduced" | "full"]`.
  4. **Effects that carry state** (a fill showing progress, an underline marking the current page) must *jump to their end state* under reduced motion. **Decorative effects** are skipped entirely (C15 makes this split per effect).
- **Dependencies:** gsap ≥ 3.11 for `matchMedia`; this research used 3.13+.
- **Browser support:** `prefers-reduced-motion` is Widely available (C74, E79, F63, S10.1). `matchMediaRefresh` is a GSAP API.
- **Performance:** none.
- **Accessibility:** this *is* the accessibility baseline. Also make sure content is visible with no JS: hide pre-animation states only under `@media (scripting: enabled)` (Widely; pattern seen in C3 and C5).

### 0.2 Motion tokens

**Source:** `animation-guidelines.md` §1–2, §11. The token file is [`tokens/motion-tokens.css`](tokens/motion-tokens.css), with a JSON twin. `tokens/check-tokens.mjs` keeps both in sync with the guideline.

**Put the tokens in the project.** Copy the CSS file into the app's own styles and import that copy, or map its values into the app's existing token system. Don't import it from this folder: when these files come from a plugin install, they live outside the project and move on every update.

- **Implementation:** import the CSS once. Components use `var(--dur-medium)` and `var(--ease-out)`, never raw numbers. In JS, read the JSON, or mirror it with `{ medium: 0.42, mediumExit: 0.28 }` and `ease: "power3.out" / "power2.in"`.
- **Dependencies:** none.
- **Browser support:** custom properties and `cubic-bezier()` are universally available (not covered by the browser-support research). `steps()` is part of CSS animations, which is Widely available.
- **Performance:** none.
- **Accessibility:** the reduced-motion overrides shorten crossfades to 120 ms instead of deleting every transition, so state changes stay perceivable.

---

## A. CSS animations

### A1. Enter and exit with transitions and `@starting-style`

**Use:** toasts, inline panels, rows added to a list. Spec M01/M02. **Source:** C5 (exit shorter than entrance); the platform feature comes from the browser-support research.

```css
.toast {
  transition:
    opacity var(--dur-medium) var(--ease-out),
    translate var(--dur-medium) var(--ease-out);
}
@starting-style {               /* the state the element animates FROM when it first renders */
  .toast { opacity: 0; translate: 0 var(--motion-distance); }
}
.toast.is-leaving {             /* exit: shorter and accelerating */
  opacity: 0; translate: 0 calc(var(--motion-distance) * -0.67);   /* tokens, so reduced motion removes the travel */
  transition-duration: var(--dur-medium-exit);
  transition-timing-function: var(--ease-in);
}
```

- **Implementation:**
  1. Insert the element. `@starting-style` gives it a "from" state with no JS class juggling.
  2. To remove it, add `.is-leaving`, wait for `transitionend` (or a timeout of the exit duration), then remove the node.
- **Dependencies:** none.
- **Browser support:**
  - Transitions: Widely available.
  - `@starting-style`: **Newly** available (C117, F129, S17.5). Where unsupported, the element simply appears, which is the correct fallback.
  - The `translate` property itself was not covered by the browser-support research. `transform: translateY()` is the fully safe alternative.
- **Performance:** opacity and translate are composited, with no layout.
- **Accessibility:**
  - Reduced motion: tokens set `--motion-distance: 0` and the duration to 120 ms, leaving a fade only.
  - Announce toasts with `role="status"`. Never auto-dismiss errors.

### A2. Custom easing curves with `linear()`

**Use:** a long-tailed "settle" for large arrivals, matching the front-loaded arrivals measured in B10/B11. **Source:** browser-support research; shape classes from `research-notes/behance-frame-analysis.md`.

```css
:root {
  /* approximation of a strong ease-out with a long, soft tail (sampled by hand, not measured) */
  --ease-settle: linear(0, 0.42 8%, 0.7 18%, 0.86 30%, 0.94 45%, 0.98 65%, 1);
}
.panel-enter { transition: translate var(--dur-long) var(--ease-settle); }
```

- **Implementation:**
  - `linear()` takes stops (`value position%`) and interpolates linearly between them. More stops give a smoother curve.
  - Use it for curves `cubic-bezier` cannot express: overshoot-free long tails, or springs with a settle.
  - **One signature curve per product**, not one per component (C15's motion brief does the same with one entrance curve and one exit curve).
- **Dependencies:** none.
- **Browser support:** `linear()` is **Widely** available (C113, F112, S17.2; widely available since 2026-06-11).
- **Performance:** same as any timing function.
- **Accessibility:** a long tail must not delay input. The element is usable as soon as it is legible.

### A3. Animating custom properties with `@property`

**Use:** values CSS cannot normally interpolate, such as a gradient angle, a conic progress ring or a hue. **Source:** C4 (`@property --hue`), B3 (gradient motion).

```css
@property --p {                                    /* register so the browser knows it is a number */
  syntax: "<number>"; inherits: false; initial-value: 0;
}
.ring {
  inline-size: 40px; aspect-ratio: 1; border-radius: 50%;
  background: conic-gradient(currentColor calc(var(--p) * 1turn), #E3E4E6 0);
  transition: --p var(--dur-medium) var(--ease-out);
}
/* JS: ring.style.setProperty("--p", 0.62) */
```

- **Implementation:**
  1. Register the property.
  2. Set it from JS or a class.
  3. Transition it like any other property. Unregistered custom properties jump instead of animating.
- **Dependencies:** none.
- **Browser support:** `@property` is **Newly** available (C85, F128, S16.4). The fallback is that the value jumps to its end state, which is acceptable.
- **Performance:** a changing gradient repaints its whole box, so keep these elements small. Large animated gradient backgrounds are expensive (B3 note).
- **Accessibility:** give a ring a text value (`role="meter"` with `aria-valuenow`, or a visible percentage).

---

## B. GSAP

### B1. Enter and exit tweens

**Use:** JS-driven components; the same spec as A1 (M01/M02). **Source:** C5 (12 px offset, exit shorter than entrance).

```js
import { gsap } from "gsap";
import { reducedMotion } from "./motion.js";

const D = { medium: 0.42, mediumExit: 0.28, reduced: 0.12 };

export const enter = (el) => reducedMotion()
  ? gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: D.reduced })
  : gsap.fromTo(el, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: D.medium, ease: "power3.out" });

export const leave = (el) => reducedMotion()
  ? gsap.to(el, { autoAlpha: 0, duration: D.reduced })
  : gsap.to(el, { autoAlpha: 0, y: -8, duration: D.mediumExit, ease: "power2.in" });
```

- **Implementation:**
  - `autoAlpha` also sets `visibility: hidden` at 0, so the element is removed from the accessibility tree and from tab order.
  - Return the tween so callers can `await` it (GSAP tweens are thenable).
- **Dependencies:** gsap 3.x.
- **Browser support:** depends on the animated properties (opacity, transform).
- **Performance:** transform and opacity only. GSAP batches all tweens on one rAF ticker.
- **Accessibility:** move focus into an opened region and back on close. Give the outgoing region `inert` during overlap (C5 does this, and tests it).

### B2. Route-change choreography (accelerate out, swap, decelerate in)

**Use:** view changes inside an app shell. Spec M04. **Source:** shape from B10 (a8c9a7, 5a3738); C5 (one paused master timeline per navigation, labels, `inert`); C12 (`timeScale`).

```js
export function routeTransition(oldView, newView, swap) {
  const tl = gsap.timeline({ paused: true });
  tl.to(oldView, { autoAlpha: 0, y: -8, duration: 0.16, ease: "power2.in" })      // short-exit, accelerating
    .add(() => { oldView.inert = true; swap(); }, "swap")                          // instant swap at peak speed
    .fromTo(newView, { autoAlpha: 0, y: 12 },
                     { autoAlpha: 1, y: 0, duration: 0.42, ease: "power3.out" }, "swap") // decelerating
    .add(() => newView.querySelector("h1")?.focus(), ">-0.2");                    // focus once it's legible
  return tl.play();
}
// To tighten the whole choreography later: tl.timeScale(1.2) rather than retuning each tween (C12).
```

- **Implementation:**
  1. Build one paused timeline per navigation and name the moments with labels.
  2. Make the swap a callback on the timeline, so it is exactly synchronised.
  3. Lock navigation while it runs. If the user navigates again, `tl.progress(1)` and start the new one. C5 guards stale runs with a generation counter; C13 uses a boolean lock.
- **Dependencies:** gsap 3.x.
- **Browser support:** opacity and transform; `inert` is Widely available (C102, F112, S15.5).
- **Performance:** about 0.6 s in total, which stays within the 700 ms choreography budget.
- **Accessibility:**
  - Move focus to the new view's heading (with `tabindex="-1"`) and announce the route; see F4.
  - Reduced motion: replace the timeline with a 120 ms crossfade.

### B3. Text reveal by line (SplitText)

**Use:** one hero headline or one statement per page, not every heading. **Source:** C1, G1 (`aria: 'none'` on its split), GSAP docs (`autoSplit` + `onSplit`), C13 (counter-example: `aria: false`).

```js
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(SplitText);

withMotion(() => {
  // created synchronously so the matchMedia context reverts it; autoSplit re-splits after fonts load or on resize
  SplitText.create(".headline", {
    type: "lines", mask: "lines", autoSplit: true,
    onSplit: (self) => gsap.from(self.lines, { yPercent: 100, duration: 0.8, ease: "power3.out", stagger: 0.06 }),
  });
});
```

- **Implementation:**
  - `mask: "lines"` wraps each line in an overflow-clipped box, so lines rise out of an invisible slot.
  - Return the tween from `onSplit` so GSAP can re-sync it after a re-split.
  - The 0.8 s duration and 0.06 s per-line stagger are marketing values (C15's brief gives 0.6–1.1 s for display type and 0.06 s per line).
- **Dependencies:** gsap 3.13+ with the SplitText plugin (free since 3.13).
- **Browser support:** transform. Splitting is plain DOM work.
- **Performance:**
  - Line splits are cheap; character splits on long text are expensive (C1).
  - `autoSplit` avoids stale line breaks after resizing or font load.
- **Accessibility:**
  - Keep SplitText's default aria handling (an `aria-label` on the parent, split pieces hidden from screen readers).
  - C13 sets `aria: false`, which **disables** that handling, so screen readers may read the text letter by letter. Don't copy it.
  - Under reduced motion, there is no split at all (C15 rule).

### B4. Pointer follower (`quickTo`)

**Use:** portfolio or brand sites only, never productivity apps. **Source:** C11 (`quickTo` 0.4 s `power2.out`, rAF coalescing), C8 (`quickTo` 1 s `expo` camera), C7 (lerp 0.1).

```js
withMotion(() => {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const dot = document.querySelector(".cursor");
  const xTo = gsap.quickTo(dot, "x", { duration: 0.4, ease: "power2.out" });
  const yTo = gsap.quickTo(dot, "y", { duration: 0.4, ease: "power2.out" });
  let last = null;
  const onMove = (e) => {
    if (!last) requestAnimationFrame(() => { xTo(last.clientX); yTo(last.clientY); last = null; });
    last = e;                                   // keep only the newest event per frame
  };
  addEventListener("pointermove", onMove, { passive: true });
  return () => removeEventListener("pointermove", onMove);   // runs when motion is switched off
});
```

- **Implementation:** `quickTo` reuses one tween and re-targets it, instead of creating a tween per event. Make it contextual: grow it and add a label over interactive targets (C11), or don't add it at all.
- **Dependencies:** gsap 3.x (`quickTo` since 3.10, per GSAP docs).
- **Browser support:** transform; `hover`/`pointer` media queries are Widely available.
- **Performance:** one rAF per frame at most; a passive listener.
- **Accessibility:**
  - Never hide the native cursor over inputs or text.
  - Off on touch devices and under reduced motion.
  - Keyboard users get the normal focus ring.

---

## C. ScrollTrigger

### C1. Batched reveal on entering the viewport

**Use:** lists of cards or sections appearing for the first time. Spec M13. **Source:** GSAP docs (`ScrollTrigger.batch`); the reveal threshold is `[Convention]`.

```js
withMotion(() => {
  gsap.set(".reveal", { autoAlpha: 0, y: 12 });          // reverted automatically if motion is turned off
  ScrollTrigger.batch(".reveal", {
    start: "top 85%", once: true, batchMax: 6,           // 6 × 0.05 s → total stagger ≤ 0.3 s
    onEnter: (batch) => gsap.to(batch, {
      autoAlpha: 1, y: 0, duration: 0.42, ease: "power3.out", stagger: 0.05, overwrite: true,
    }),
  });
});
```

- **Implementation:**
  - `batch` creates one ScrollTrigger per element but groups callbacks that fire within a short interval. Elements entering together get one staggered tween.
  - `once: true` means content is never re-hidden.
  - `batchMax` caps the stagger total.
- **Dependencies:** gsap 3.x + ScrollTrigger.
- **Browser support:** opacity and transform.
- **Performance:**
  - Fine for dozens of elements. For hundreds, use CSS `view()` (G2) or IntersectionObserver (G4).
  - If you set an initial `y`, ScrollTrigger measures positions *with* that offset. The docs show resetting it in a `refreshInit` listener; 12 px rarely matters.
- **Accessibility:**
  - Under reduced motion `gsap.set` never runs, so content is visible.
  - Never apply this to table rows or search results (see `animation-guidelines.md` §3).

### C2. Sticky "stage" scene (CSS sticky + scrubbed timeline)

**Use:** feature tours and product storytelling, **at most one per page, marketing only.** **Source:** C3 code (a sticky wrapper inside a 425 vh block; a scrubbed master timeline; a *time-based* content toggle fired from a callback on the scrubbed timeline), C8 (pin + `scrub: 1`), G1 (CSS reduced-motion fallback).

```html
<section class="stage">                       <!-- height: 400vh -->
  <div class="stage__inner">…</div>           <!-- position: sticky; top: 0; height: 100svh; overflow: clip -->
</section>
```

```js
withMotion(() => {
  const tl = gsap.timeline({
    defaults: { ease: "none" },                                   // scrubbed values are linear (C3, C4)
    scrollTrigger: { trigger: ".stage", start: "top top", end: "bottom bottom", scrub: 1 },
  });
  tl.from(".stage__media", { scale: 0.85 })                      // phase 1: 0–50 %
    .to(".stage__media", { xPercent: -20 }, ">");                // phase 2: 50–100 %

  gsap.from(".stage__copy", {                                     // text is toggled, never half-scrubbed
    autoAlpha: 0, y: 16, duration: 0.42, ease: "power3.out",
    scrollTrigger: { trigger: ".stage", start: "60% center", toggleActions: "play none none reverse" },
  });
});
```

```css
@media (prefers-reduced-motion: reduce) {        /* G1: collapse the stage into normal flow */
  .stage { height: auto; }
  .stage__inner { position: relative; height: auto; }
  .stage__media, .stage__copy { transform: none !important; opacity: 1 !important; will-change: auto; }
}
```

- **Implementation:**
  1. Plan the phases as a percentage table before coding (C3).
  2. Prefer CSS `position: sticky` over ScrollTrigger `pin` when page transitions are involved (C5).
  3. On resize, kill and rebuild, or use `invalidateOnRefresh: true` with function-based values. C2 debounces resize by 250 ms. C3 measures once and doesn't handle resize (a gap).
- **Dependencies:** gsap + ScrollTrigger; versions as in the header table.
- **Browser support:** `position: sticky` was not covered by the browser-support research (not verified here). Transforms only.
- **Performance:**
  - Preload images before measuring (C3 uses imagesLoaded).
  - Use `will-change: transform` only on animated layers.
  - The scrub smoothing value (`scrub: 1–2.5`) is in seconds of lag.
- **Accessibility:**
  - Never hide the scrollbar. C3 sets `scrollbar-width: none`, which is a negative pattern.
  - Keep text legible at every scroll position.
  - Reduced motion gives stacked sections (G1's CSS above).

### C3. Smooth scroll synced to ScrollTrigger (Lenis)

**Use:** art-directed marketing pages only. **Never in app UI** (breaks find-in-page, anchors and assistive tech expectations). **Source:** C3 code; C2 (with the same sync; vendored Lenis 1.0.18 uses `smoothTouch: !isTouch`).

```js
import Lenis from "lenis";
withMotion(() => {
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);                  // ScrollTrigger reads Lenis's position
  const raf = (time) => lenis.raf(time * 1000);              // GSAP ticker time is in seconds
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(raf); lenis.destroy(); };
});
```

- **Implementation:** one rAF loop drives both libraries (`gsap.ticker`). `lagSmoothing(0)` stops GSAP from compensating for dropped frames, which would desync scroll. C3 uses `lerp: 0.08` with `wheelMultiplier: 1.4`; C2 uses `lerp: 0.15`.
- **Dependencies:** lenis ^1.3 (C3, C15 ranges) or 1.0.18 (C2, vendored); gsap + ScrollTrigger.
- **Browser support:** standard scroll APIs. Lenis's own support matrix was not checked.
- **Performance:** a single loop. Wheel smoothing adds input latency by design.
- **Accessibility:**
  - Off under reduced motion; the cleanup restores native scroll.
  - Keyboard scrolling must still work. G1 adds explicit ArrowDown/PageDown/Space handling and skips events that are `defaultPrevented` or `isComposing`.

### C4. Scroll-scrubbed path with a lagging camera

**Use:** route maps, timelines and process diagrams on marketing pages. **Source:** C8 demo (`quickTo` on the map group, 1 s `expo`; `motionPath` dot and `drawSVG` path with `ease: "none"`; pinned, `scrub: 1`). The reduced-motion CodePen of C8 keeps the path drawing but drops the camera follow and the zoom. C8 has no licence, so this is described, not quoted.

- **Implementation:**
  1. One scrubbed timeline draws the path (DrawSVG `0 → 100%`) and moves a dot along it (MotionPath), both linear.
  2. In `onUpdate`, read the dot's position (`gsap.getProperty`) and feed it to two `quickTo` setters on the map group, so the "camera" chases the dot with a lag that is independent of scroll speed.
  3. Optionally zoom mid-route with a yoyo tween.
- **Dependencies:** gsap 3.13+ with ScrollTrigger, DrawSVGPlugin and MotionPathPlugin (all free).
- **Browser support:** SVG transforms; SVG is Widely available.
- **Performance:**
  - Transform a `<g>` rather than re-rendering the map.
  - C8 calls `ScrollTrigger.refresh()` on every resize event without debouncing. Debounce it (C2: 250 ms).
- **Accessibility:**
  - Follow C8's CodePen: under reduced motion, keep the user-controlled path drawing, but remove the camera follow and zoom.
  - Provide the route as text (an ordered list of stops).
  - C8's close button is icon-only with no accessible name. Give it one.

---

## D. SVG effects

### D1. Line drawing with `stroke-dashoffset`

**Use:** checkmarks, chart lines, diagram connectors, signature underlines. **Source:** B1 (lines drawn from a node, *Suggested*), C15 (`drawIn` 0.8 s `power2.inOut`, stagger 0.12; `drawOut` `power2.in`), C8 (DrawSVG).

```html
<svg viewBox="0 0 24 24" aria-hidden="true"><path class="tick" pathLength="1" d="M5 12l5 5L20 7"/></svg>
```

```css
.tick { fill: none; stroke: currentColor; stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; }
.is-done .tick { stroke-dashoffset: 0; transition: stroke-dashoffset var(--dur-short) var(--ease-out); }
@media (prefers-reduced-motion: reduce) { .is-done .tick { transition: none; } }   /* state still shows */
```

- **Implementation:**
  - `pathLength="1"` normalises the path length, so `dasharray: 1` and `dashoffset: 1 → 0` work for any shape without measuring.
  - With GSAP: `gsap.from(path, { drawSVG: 0 })` handles complex cases (draw from the middle, multiple segments).
  - Prepare paused timelines at progress 0 *before* the first paint, so there is no flash of the finished drawing (C15).
- **Dependencies:** none (CSS); or gsap 3.13+ with DrawSVGPlugin.
- **Browser support:** SVG including `stroke-dasharray` is Widely available. **Animating `stroke-dashoffset` specifically was not verified** by the browser-support research.
- **Performance:** a cheap paint on a small area. Long or complex paths repaint more.
- **Accessibility:**
  - A drawing that carries state (a tick) jumps to its end state under reduced motion.
  - Decorative drawings are skipped.
  - The meaning ("Saved") must also be in text.

### D2. Motion along a path with `offset-path`

**Use:** a token travelling between two nodes (a data packet, a step marker). **Source:** C15 (`followPath`, MotionPath with `align`/`autoRotate`, 6 s per lap, linear).

```css
.packet {
  offset-path: path("M10 80 C 80 10, 160 10, 230 80");
  offset-rotate: 0deg;                                /* no rotation; keep a dot upright */
  animation: travel var(--dur-long) var(--ease-in-out) both;
}
@keyframes travel { from { offset-distance: 0%; } to { offset-distance: 100%; } }
@media (prefers-reduced-motion: reduce) { .packet { animation: none; offset-distance: 100%; } }
```

- **Implementation:** CSS moves any element (HTML or SVG) along a path string. For SVG-native paths, responsive alignment or `autoRotate`, use GSAP MotionPathPlugin.
- **Dependencies:** none, or gsap + MotionPathPlugin.
- **Browser support:** Motion path (`offset-path`) is **Widely** available (C55, E79, F72, S16).
- **Performance:** `offset-*` animations are transform-like.
- **Accessibility:** ambient loops (C15's 16 s-per-lap `pathLoop`) need a pause control and must stop when off-screen. C15 pauses them with IntersectionObserver.

### D3. SVG mask reveal ("blinds" and grid tiles)

**Use:** image-to-image chapter transitions on editorial pages. **Source:** C2 (MIT; code read).

```js
// original illustration of C2's idea: white rects inside a <mask> reveal the image; animating their attributes opens it
const rects = [...mask.querySelectorAll("rect.strip")];            // created by JS in a 0–100 viewBox space
withMotion(() => {
  gsap.to(rects, {
    attr: { height: (i, el) => +el.dataset.h + 0.01 },              // +0.01 overlap hides anti-aliasing seams
    ease: "none", stagger: { each: 0.02, from: "start" },           // the stagger ORDER shapes the wave
    scrollTrigger: { trigger: ".chapter", start: "top top", end: "bottom bottom", scrub: 2 },
  });
});
```

- **Implementation (from C2's code):**
  1. One `<svg preserveAspectRatio="none">` per image.
  2. A `<mask>` with a black full-size rect (hidden) plus a group of white strips. The image references the mask.
  3. The viewBox is set to `0 0 100 (h/w × 100)`, so 1 unit = 1% of the viewport width.
  4. 30 strips, each a *pair* of rects that grow from the strip centre. `shape-rendering: crispEdges` prevents anti-aliasing seams.
  5. On resize, a 250 ms debounce rebuilds the rects and the master timeline.
  6. Variants: vertical blinds; a random grid via `gsap.utils.shuffle` (6, 10 or 14 columns by breakpoint).
- **Dependencies:** gsap + ScrollTrigger (C2 vendors 3.12.7) + Lenis 1.0.18 (optional).
- **Browser support:** SVG masks inside SVG are part of SVG (Widely). CSS `mask-image` on HTML is Widely available (C120, F53, S15.4).
- **Performance:** many SVG nodes, and a full-viewport image repaints every frame. Test on mobile, and lazy-load later chapters (C2 loads everything up front).
- **Accessibility:**
  - C2 has none: its SVG `<image>` elements have no alternative text, and there is no reduced-motion path.
  - Give each image a text alternative (`<title>` or a visually hidden caption).
  - Under reduced motion, show the images stacked, with no mask animation.

### D4. Shape morphing

**Use:** an icon changing state (menu ↔ close, play ↔ pause). **Source:** C15 (`morphToggle` 0.35 s `power2.inOut`; `morphScrub` scroll-linked).

- **Implementation:**
  - For simple icon pairs, swap two paths with a crossfade, or rotate them; that is usually enough.
  - For a true morph, use `gsap.to(path, { morphSVG: otherPath, duration: 0.35, ease: "power2.inOut" })`.
  - Snapshot and restore the original `d` on teardown (C15).
- **Dependencies:** gsap 3.13+ with MorphSVGPlugin.
- **Browser support:** SVG `d` attribute updates. CSS `d` property animation was not checked.
- **Performance:** fine for icons. Morphing large detailed paths is CPU-heavy.
- **Accessibility:**
  - The button's accessible name must change with the state (`aria-label` "Open menu" / "Close menu", or `aria-expanded`).
  - Reduced motion: instant swap. C15 treats morphToggle as state-carrying and jumps it to the end state.

---

## E. Interactive hover states

### E1. One "hot" state for hover, keyboard focus and touch

**Use:** **every** hover effect. **Source:** C15 code (MIT): hover counts only for `pointerType === "mouse"`, `:focus-visible` focus mirrors hover, a touch press is handled with `pointercancel`, and `focusout` inside the control keeps it hot.

```css
/* CSS version: hover needs a real pointer; focus-visible gets the same treatment */
@media (hover: hover) and (pointer: fine) { .link:hover { --hot: 1; } }
.link:focus-visible { --hot: 1; }
```

```js
// JS version for effects that need the pointer position (E3): one boolean, three inputs
function hotState(el, onChange) {
  let hovered = false, focused = false;
  const update = () => onChange(hovered || focused);
  el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { hovered = true; update(); } });
  el.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { hovered = false; update(); } });
  el.addEventListener("focusin", (e) => { focused = e.target.matches(":focus-visible"); update(); });
  el.addEventListener("focusout", (e) => { if (!el.contains(e.relatedTarget)) { focused = false; update(); } });
}
```

- **Implementation:**
  - Effects subscribe to the hot state instead of to `mouseenter`.
  - Touch never triggers hover, so there are no "stuck" hovers after a tap.
- **Dependencies:** none.
- **Browser support:** `hover`/`pointer` media queries are Widely available. `:focus-visible` was not covered by the browser-support research (not verified here).
- **Performance:** event listeners only.
- **Accessibility:**
  - This fixes the most common gap found in the sources: C13's link underline is mouse-only (`mouseenter`/`mouseleave`).
  - Hover-only information is never acceptable. Hover effects only *decorate* an affordance that is already visible.

### E2. Underline sweep (enter from the start, exit toward the end)

**Use:** text links and nav items. **Source:** C13 (1 px bar: `translateX(-101% → 0)` in, `→ 101%` out; in 0.8 s, out 0.5 s, `power3.out`); C15 (`underlineSweep` 0.3 s `power2.out`, RTL-aware). UI timing here follows the tokens, not C13's slower marketing values.

```css
.link { position: relative; text-decoration: none; }
.link::after {
  content: ""; position: absolute; inset-inline: 0; bottom: -2px; height: 1px; background: currentColor;
  transform: scaleX(0); transform-origin: right;                                 /* exits toward the end */
  transition: transform var(--dur-short) var(--ease-in);
}
@media (hover: hover) and (pointer: fine) {
  .link:hover::after { transform: scaleX(1); transform-origin: left; transition: transform var(--dur-medium) var(--ease-out); }
}
.link:focus-visible::after { transform: scaleX(1); transform-origin: left; }
[dir="rtl"] .link::after { transform-origin: left; }
[dir="rtl"] .link:is(:hover, :focus-visible)::after { transform-origin: right; }
```

- **Implementation:** switching `transform-origin` between the hover-on and hover-off states makes the line enter from the start and leave toward the end. In-flow links keep a static underline or another non-hover cue (see accessibility).
- **Dependencies:** none.
- **Browser support:** transitions are Widely available.
- **Performance:** a composited transform on a pseudo-element.
- **Accessibility:**
  - Links in body text must be identifiable without hover: keep a permanent underline or 3:1 colour contrast with the surrounding text.
  - Use the sweep for nav and stand-alone links.
  - Reduced motion: tokens shorten the transition. The underline still appears.

### E3. Directional fill (fills from the edge the pointer entered)

**Use:** prominent buttons and tiles on marketing pages. **Source:** C15 `directionalFill` (clip-path collapses to the nearest edge; in 0.3 s `power3.out`, out 0.24 s `power2.in`; keyboard focus fills from the bottom).

```js
const EDGE = { top: "inset(0 0 100% 0)", bottom: "inset(100% 0 0 0)", left: "inset(0 100% 0 0)", right: "inset(0 0 0 100%)" };
function nearestEdge(e, el) {
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  const d = { left: x, right: 1 - x, top: y, bottom: 1 - y };
  return Object.keys(d).reduce((a, b) => (d[a] < d[b] ? a : b));
}
function directionalFill(btn) {
  const fill = btn.querySelector(".fill");                       // absolutely positioned, aria-hidden
  let lastEdge = "bottom";
  btn.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") lastEdge = nearestEdge(e, btn); });
  hotState(btn, (on) => {                                        // from E1
    if (reducedMotion()) { fill.style.clipPath = on ? "inset(0)" : EDGE.bottom; return; }
    fill.animate(
      on ? [{ clipPath: EDGE[lastEdge] }, { clipPath: "inset(0)" }] : [{ clipPath: "inset(0)" }, { clipPath: EDGE[lastEdge] }],
      { duration: on ? 300 : 240, easing: on ? "cubic-bezier(0.22,1,0.36,1)" : "cubic-bezier(0.55,0,1,0.45)", fill: "forwards" }
    );
  });
}
```

- **Implementation:**
  - `inset()` with 100% on one side collapses the fill onto the opposite edge.
  - Animating from that collapsed state to `inset(0)` makes it grow from that edge.
  - WAAPI keeps it dependency-free. With GSAP use `gsap.fromTo(fill, { clipPath: … }, …)`.
  - C15 weights the nearest-edge test by aspect ratio; this simplified version normalises by width and height.
- **Dependencies:** none.
- **Browser support:**
  - Animatable `clip-path` is Widely available (C55, F49, S12.1).
  - Web Animations is Widely available (C84, F75, S14).
- **Performance:** clip-path animation is usually paint-only on a small element, so it is cheap at button size.
- **Accessibility:**
  - Keyboard focus fills from a fixed edge.
  - The text colour must keep ≥ 4.5:1 against both the filled and unfilled backgrounds.
  - Reduced motion: instant state.

### E4. Image zoom inside a fixed frame

**Use:** media tiles and case-study cards (marketing). **Source:** C15 (`imageZoom`: scale 1.05 inside an `overflow: clip` frame, 0.6 s `power2.out`).

```css
.media { overflow: clip; border-radius: inherit; }
.media img { transition: transform var(--dur-long) var(--ease-out); }
@media (hover: hover) and (pointer: fine) { .tile:hover .media img { transform: scale(1.05); } }
.tile:focus-within .media img { transform: scale(1.05); }
@media (prefers-reduced-motion: reduce) { .media img { transition: none; transform: none !important; } }
```

- **Implementation:** the frame stays still and only the image scales. The layout never shifts.
- **Dependencies:** none.
- **Browser support:** transitions are Widely available. `overflow: clip` was not checked; `overflow: hidden` is the universal fallback.
- **Performance:** composited transform. Large images on low-end GPUs may raster at the higher scale.
- **Accessibility:** decorative, so it is skipped under reduced motion (C15 skips it entirely).

### E5. Symmetry-aware icon rotation

**Use:** logos and icons with rotational symmetry. **Source:** W4 (a five-petal logo rotates 72° on hover over 500 ms, gated with Tailwind `motion-safe:`).

```css
@media (prefers-reduced-motion: no-preference) {
  .logo-mark { transition: transform 500ms var(--ease-out); }
  .logo:is(:hover, :focus-visible) .logo-mark { transform: rotate(72deg); }   /* 360° / 5 petals */
}
```

- **Implementation:** rotate by 360°/n so the shape lands on an identical silhouette. Nothing looks "left mid-way".
- **Dependencies:** none. **Browser support:** transitions are Widely available. **Performance:** trivial.
- **Accessibility:** gated, and triggered by focus as well as hover.

---

## F. Page transitions

### F1. Same-document View Transitions (SPA route or view swap)

**Use:** the default page transition for apps and sites when no live choreography is needed. Spec M04/M05. **Source:** browser-support research; C5's article contrasts its GSAP approach with the View Transitions API (snapshot-based vs live elements).

```js
const supportsTypes = typeof ViewTransition !== "undefined" && "types" in ViewTransition.prototype;

export async function swapView(update, direction = "forward") {
  if (!document.startViewTransition || reducedMotion()) { await update(); focusMain(); return; }
  const vt = supportsTypes
    ? document.startViewTransition({ update, types: [direction] })
    : document.startViewTransition(update);
  await vt.updateCallbackDone;   // the DOM has changed: move focus now, don't wait for the animation
  focusMain();
}
const focusMain = () => document.querySelector("main h1")?.focus();   // h1 has tabindex="-1"
```

```css
@media (prefers-reduced-motion: no-preference) {
  ::view-transition-old(root) { animation: vt-out var(--dur-short-exit) var(--ease-in) both; }
  ::view-transition-new(root) { animation: vt-in var(--dur-medium) var(--ease-out) 80ms both; }
  html:active-view-transition-type(back)::view-transition-new(root) { animation-name: vt-in-back; }
  .detail-hero { view-transition-name: detail-hero; }      /* shared element: unique name per page */
}
@keyframes vt-out     { to   { opacity: 0; transform: translateY(-8px); } }
@keyframes vt-in      { from { opacity: 0; transform: translateY(12px); } }
@keyframes vt-in-back { from { opacity: 0; transform: translateY(-12px); } }
```

- **Implementation:**
  1. The browser snapshots the old state, runs your DOM update, then animates pseudo-elements between the two.
  2. Named elements (`view-transition-name`) morph between their old and new boxes, which gives a free shared-element transition.
  3. *Types* (`forward` / `back`) select direction-specific CSS through `:active-view-transition-type()`.
  4. The `supportsTypes` check is my feature detection; verify it in your target browsers.
- **Dependencies:** none.
- **Browser support:**
  - Same-document view transitions are **Newly** available (C111, F144, S18).
  - `view-transition-class` is Newly available (C125, F144, S18.2).
  - Types (`:active-view-transition-type`) are Newly available (C125, F147, S18.2).
  - **Cross-document** (`@view-transition`) is **Limited**; the sources disagree on Firefox (webstatus: none; MDN BCD: F162, dated the day of the snapshot).
  - Fallback: an instant swap, which the code above handles.
- **Performance:** the old state is a static image, so it is cheap. Live content in the old page stops updating during the transition. Keep transitions under about 500 ms so the stale snapshot isn't noticed.
- **Accessibility:**
  - Move focus to the new heading and announce the route change (F4).
  - Reduced motion: instant swap.
  - Do not give `view-transition-name` to more than one element at a time; duplicates abort the transition.

### F2. Clip-path wipe over a receding page (vanilla JS + GSAP)

**Use:** marketing sites with a router. Spec M04 (marketing timing). **Source:** C13 code (MIT per its README; no LICENSE file in the repo):
- the next container is `position: fixed` with `clip-path: inset(100% 0 0 0)`;
- the current page moves up 30 vh, scales to 0.8 and fades to 0.4 while the next page wipes in (0.7 s, custom ease);
- the router locks during a transition, waits for images, removes the old container, then clears props.

```js
export async function wipeTo(prev, next) {
  prev.inert = true;                                               // C13 doesn't do this: add it
  Object.assign(next.style, { position: "fixed", inset: "0", zIndex: "10", clipPath: "inset(100% 0 0 0)" });
  prev.after(next);
  await Promise.all([...next.querySelectorAll("img")].map((img) => img.decode().catch(() => {})));
  if (!reducedMotion()) {
    await gsap.timeline()
      .to(prev, { y: "-8vh", autoAlpha: 0.6, duration: 0.64, ease: "power2.in" }, 0)        // recede, accelerating
      .to(next, { clipPath: "inset(0% 0 0 0)", duration: 0.64, ease: "power3.inOut" }, 0);  // wipe
  }
  prev.remove();
  next.removeAttribute("style");
  next.querySelector("h1")?.focus();                                // C13 has no focus management: add it
}
```

- **Implementation:**
  1. Keep both pages in the DOM during the overlap.
  2. The incoming page is fixed to the viewport, so scroll doesn't move it. Reset scroll to the top after the old page is removed (C5 does the same with `scrollRestoration = "manual"`).
  3. Lock navigation while transitioning (C13 uses `isTransitioning`; C15 uses a lock plus a 1500 ms outro watchdog, so a stuck animation can never block navigation).
  4. Code-split pages with dynamic `import()` (C13).
- **Dependencies:** gsap (C13: ^3.14.2, with CustomEase and SplitText); Vite in C13.
- **Browser support:** animatable `clip-path` and `inert` are Widely available. `img.decode()` was not checked.
- **Performance:**
  - Two full pages are painted during the overlap. Remove the old one promptly.
  - C13 adds `force3D`, `translateZ(0)` and `backface-visibility: hidden` to promote layers. Use these sparingly, because every promoted layer costs memory.
- **Accessibility:**
  - C13 has **no** reduced-motion handling, no focus move, no route announcement, a mouse-only link hover, and a hidden scrollbar. All of these are fixed in the snippet above or listed in F4.

### F3. Parallel transitions with live choreography (framework apps)

**Use:** React or Next.js apps where outgoing and incoming pages animate together with real elements, not snapshots. **Source:** C5 code:
- the hyperkinetic engine (MIT) and the Amber app (no licence, paraphrased);
- C15's TransitionProvider (MIT).

- **Implementation (pattern, not code):**
  1. Keep both route elements mounted (`data-page-outgoing` + `inert`, `data-page-incoming`).
  2. Build **one paused GSAP timeline** per navigation:
     1. Each page registers recipes: `prepare`, `leave`, `enter` at a named label, and `complete`.
     2. Await any resources the new page needs, with a timeout.
     3. Play the timeline, then remove the outgoing page in the same commit.
  3. Cancel stale runs with a generation counter and call `tl.kill()`. On error, `tl.revert()` and still clean up.
  4. Compute the `reduced` flag once per run and pass it to every recipe; recipes set durations and staggers to 0.
  5. C15's variant: each owner registers an `outro` promise. `Promise.race([outros, 1500 ms watchdog])`, then `router.push`. Back/forward never runs an outro. After the route change, run `ScrollTrigger.clearScrollMemory("manual")` and `ScrollTrigger.refresh()` on the next frame.
- **Dependencies:**
  - C5: gsap ^3.15.0, @gsap/react ^2.1.2, react-router 8.4.0 (pinned), hyperkinetic 0.1.0-alpha.0 (the README marks it experimental).
  - C15: next 16.3.8 (pinned).
- **Browser support:** depends on the animated properties; `inert` is Widely available.
- **Performance:**
  - Targets are resolved once per direction, with no DOM walking during play.
  - Use a `gsap.context` per component, reverted on unmount.
  - Lazy-load heavy scenes (C5: `import()` + Suspense, R3F `frameloop="demand"`, DPR capped at 1.5).
- **Accessibility:**
  - C5 is the strongest example found: `inert` on the outgoing page (covered by a browser test), the `reduced` flag everywhere, and Tailwind `motion-reduce:` variants.
  - Still add focus management and a route announcement (F4).

### F4. Focus and announcement after any route change (required)

**Use:** with F1–F3. **Source:** gaps found in C13 and C14 (no focus management); `[Convention]`.

```js
export function announceRoute(title) {
  document.title = title;
  const live = document.getElementById("route-announcer");   // <div id="route-announcer" aria-live="polite" class="sr-only">
  live.textContent = "";                                      // clear first so a repeated title is announced again
  requestAnimationFrame(() => (live.textContent = title));
}
```

- **Implementation:**
  1. After the DOM swap (not after the animation), move focus to the new `h1` (with `tabindex="-1"`) and update the live region.
  2. Restore scroll position only on back/forward.
- **Dependencies:** none. **Browser support:** standard ARIA live regions. **Performance:** none.
- **Accessibility:** this is the accessibility part of every page transition. Without it, screen-reader users don't learn that the page changed.

---

## G. Scroll-driven effects (CSS)

### G1. Reading progress bar

**Use:** long documents and articles. **Source:** C4.

```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: scroll()) {
    .progress { transform-origin: 0 50%; animation: grow linear both; animation-timeline: scroll(root); }
    @keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  }
}
```

- **Implementation:** the animation's progress is the scroll position; there is no JS. Easing is linear on purpose (C4).
- **Dependencies:** none.
- **Browser support:**
  - Scroll-driven animations are **Newly** available, only since **2026-10-27** (C115, F159, S26).
  - `scroll()`, `view()` and `animation-range` were verified only as part of that group.
  - Fallback: no bar, which is acceptable.
- **Performance:** runs off the main thread where the browser can composite it (transform/opacity). C4 claims this; the claim was relabelled as not verified in the earlier review.
- **Accessibility:** decorative. Hide it from assistive tech, or expose it as `role="progressbar"` with values updated by JS if progress matters.

### G2. Reveal on entering the view

**Use:** light reveals on long marketing pages. Spec M13. **Source:** C4.

```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .reveal { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% cover 30%; }
    @keyframes rise { from { opacity: 0; transform: translateY(24px); } }
  }
}
```

- **Implementation:**
  - `view()` tracks the element crossing the viewport.
  - `animation-range: entry 0% cover 30%` completes the reveal early, so text is fully readable well before the centre of the screen.
  - Content is visible by default; the effect only applies where it is supported.
- **Dependencies:** none.
- **Browser support:** as G1 (Newly, 2026-10-27).
- **Performance:** cheaper than JS observers for many elements.
- **Accessibility:** scrolling back reverses the animation, which is fine because it is scroll-linked. Don't reveal every section (`design-dos-and-donts.md`).

### G3. Header that compacts on scroll

**Use:** sticky app or site headers that gain a separator once content scrolls under them. **Source:** C4 technique; `[Convention]` use.

```css
@supports (animation-timeline: scroll()) {
  .site-header { animation: header-sep linear both; animation-timeline: scroll(root); animation-range: 0 64px; }
  @keyframes header-sep { to { background-color: #FFFFFF; box-shadow: 0 1px 0 #E3E4E6; } }
}
```

- **Implementation:** a short `animation-range` (the first 64 px of scroll) turns a scroll-linked animation into a near-instant state change, with no scroll listener.
- **Dependencies:** none. **Browser support:** as G1; the fallback is a static separator.
- **Performance:** animates paint properties (background, shadow) on one small element; acceptable. Do **not** animate `height` or `padding` here, because that would re-layout the page on every scroll frame.
- **Accessibility:** the header must not shrink below 44 px tap targets.

### G4. IntersectionObserver fallback for reveals

**Use:** browsers without scroll-driven animations, or when a reveal must run exactly once. **Source:** `[Convention]`; IO usage seen in C15 (pausing loops).

```js
if (!CSS.supports("animation-timeline: view()") && !reducedMotion()) {
  document.documentElement.classList.add("io-reveal");                  // CSS hides .reveal only under this class
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }, { rootMargin: "0px 0px -15% 0px" });                               // ≈ start at 85 % of viewport height
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}
```

```css
.io-reveal .reveal { opacity: 0; transform: translateY(12px); transition: opacity var(--dur-medium) var(--ease-out), transform var(--dur-medium) var(--ease-out); }
.io-reveal .reveal.is-in { opacity: 1; transform: none; }
```

- **Implementation:** hidden states exist only after JS has run and opted in, so content can never be stuck invisible.
- **Dependencies:** none. **Browser support:** IntersectionObserver is Widely available (C58, F55, S12.1).
- **Performance:** one observer for all elements; unobserve after reveal.
- **Accessibility:** under reduced motion, nothing is hidden.

---

## H. Advanced component interactions

### H1. Shared-element morph (FLIP)

**Use:** list → detail, card → modal, filter and sort reflow, dashboard drill-down. Spec M05. **Source:**
- C14 code (MIT/ISC): a shared `data-flip-id` set *before* `Flip.getState`; `Flip.from(…, { duration: 1.2, ease: "power4.inOut", absolute: true })`; `img.decode()` before the morph; `tl.reverse()` if closed mid-open; `Flip.fit` to close.
- C12 (FLIP-like), B2 (same token across states).

```js
import { Flip } from "gsap/Flip";
gsap.registerPlugin(Flip);

async function openDetail(card, panel) {
  const img = panel.querySelector("img");
  img.src = card.querySelector("img").src;
  await img.decode().catch(() => {});                  // C14: avoid a blank first frame
  card.dataset.flipId = panel.dataset.flipId = "item"; // shared id: Flip morphs between the two elements
  const state = Flip.getState(card);
  panel.hidden = false; card.style.visibility = "hidden";
  if (reducedMotion()) return focusPanel(panel);
  Flip.from(state, { targets: panel, duration: 0.5, ease: "power2.inOut", absolute: true, onComplete: () => focusPanel(panel) });
}
const focusPanel = (p) => p.querySelector("h2")?.focus();
```

- **Implementation:**
  1. Record the state, change the layout through CSS or DOM, then animate the difference. Layout reads happen once.
  2. C14 also counter-scales the image inside its clipped wrapper (1.2 → 1) for an inner parallax feel. That is marketing polish.
  3. App timing is 0.5 s `power2.inOut` (both ends are visible). C14's 1.2 s is a gallery value.
  4. For page-level morphs without GSAP, see F1 (`view-transition-name`).
- **Dependencies:** gsap 3.13+ with the Flip plugin (C14: ^3.15.0, Parcel 2).
- **Browser support:** transform only.
- **Performance:**
  - One `getState` read, then transforms.
  - C14 disables its scroll Observer while the overlay is open, and debounces resize (200 ms) to rebuild while preserving progress.
- **Accessibility:**
  - C14 has keyboard open/close (`tabindex=0`, `role="button"`, Enter/Space, Escape) but **no focus management, no dialog semantics, no `inert` background, and no reduced-motion handling**. It also hijacks wheel and touch scrolling.
  - Fix these: use a `<dialog>` or `aria-modal`, move focus in and return it on close, make the background `inert`, and use an instant swap under reduced motion.

### H2. Dialog and popover enter/exit in pure CSS

**Use:** modals, menus, popovers. Spec M06. **Source:** browser-support research (`@starting-style`, `transition-behavior`, Popover).

```css
dialog, [popover] {
  opacity: 0; translate: 0 calc(var(--motion-distance) * 0.67);
  transition:
    opacity var(--dur-medium-exit) var(--ease-in),
    translate var(--dur-medium-exit) var(--ease-in),
    overlay var(--dur-medium-exit) allow-discrete,
    display var(--dur-medium-exit) allow-discrete;
}
dialog[open], [popover]:popover-open {
  opacity: 1; translate: 0 0;
  transition-duration: var(--dur-medium); transition-timing-function: var(--ease-out);
}
@starting-style { dialog[open], [popover]:popover-open { opacity: 0; translate: 0 var(--motion-distance); } }
dialog::backdrop { background: rgb(0 0 0 / 0.4); }
```

- **Implementation:**
  - `@starting-style` defines the entry "from" state.
  - Animating `display` and `overlay` with `allow-discrete` keeps the element rendered (and in the top layer) until the exit transition ends.
  - Use `showModal()` for modal dialogs: you get focus trapping, Escape to close and an inert background for free.
- **Dependencies:** none.
- **Browser support:**
  - `@starting-style` (C117, F129, S17.5) and `transition-behavior` (C117, F129, S17.4) are **Newly** available.
  - Popover is Newly available (C116, F125, S17).
  - **Exit animations need `display`/`overlay` animation, which is Limited:** **no Firefox**; `overlay` is Chrome-only.
  - In Firefox the dialog disappears instantly on close. Entry still animates.
- **Performance:** opacity and translate; the backdrop fade is composited.
- **Accessibility:**
  - Native `<dialog>` with `showModal()` gives correct semantics.
  - Return focus to the trigger on close (the browser does this for dialogs; verify for popovers).
  - Reduced motion: tokens reduce this to a fade.

### H3. Hold-to-confirm

**Use:** irreversible actions such as delete, revoke all, or transfer. Spec M17. **Source:** R14 (concept; motion not observed).

```js
function holdToConfirm(btn, onConfirm, seconds = 1.2) {
  const hold = gsap.to(btn.querySelector(".fill"), { scaleX: 1, duration: seconds, ease: "none", paused: true,
    onComplete: () => { onConfirm(); btn.querySelector(".sr-status").textContent = "Confirmed"; } });
  const start = () => hold.timeScale(1).play();
  const cancel = () => { if (hold.progress() < 1) hold.timeScale(seconds / 0.24).reverse(); };   // rewinds in ≈ 0.24 s
  btn.addEventListener("pointerdown", start);
  ["pointerup", "pointerleave", "pointercancel"].forEach((t) => btn.addEventListener(t, cancel));
  btn.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); start(); } });
  btn.addEventListener("keyup", (e) => { if (e.key === "Enter" || e.key === " ") cancel(); });
}
```

- **Implementation:**
  - One paused tween *is* the progress. Releasing early reverses it, quickly (`timeScale` speeds up the rewind).
  - Linear easing, because the fill represents time.
  - The duration of 1.2–2 s is `[Convention]`.
- **Dependencies:** gsap 3.x (or WAAPI with `playbackRate`).
  - WAAPI pitfall, found while building the showcase: a cancelled hold rewinds to 0 and then reports `playState === "finished"` too. Track completion with your own flag, set in `onfinish` only when `playbackRate > 0`. Never infer it from `playState`.
- **Browser support:** transform; Pointer Events were not checked.
- **Performance:** trivial.
- **Accessibility:**
  - Holding is hard for some motor impairments. Always offer an alternative confirm path (a dialog with a typed confirmation).
  - Announce completion through a live region (`.sr-status` with `aria-live="polite"`).
  - Never use hold-to-confirm as the only path.

### H4. KPI count-up with an accessible final value

**Use:** dashboards on data refresh, report landing pages (D2, D3, D5). Spec M12. **Source:** B11 8f3b0a (a stat counting from 48% to 54%, measured); `[Convention]` accessibility pattern.

```html
<p class="kpi"><span class="kpi__anim" aria-hidden="true">0</span><span class="sr-only">214</span> open reviews</p>
```

```js
const fmt = new Intl.NumberFormat();
export function countTo(root, to) {
  const out = root.querySelector(".kpi__anim");
  root.querySelector(".sr-only").textContent = fmt.format(to);         // screen readers get the final value at once
  const from = Number(out.dataset.value ?? 0);
  out.dataset.value = to;
  if (reducedMotion() || from === to) { out.textContent = fmt.format(to); return; }
  const o = { v: from };
  gsap.to(o, { v: to, duration: 0.42, ease: "power3.out", overwrite: true,
    onUpdate: () => (out.textContent = fmt.format(Math.round(o.v))) });
}
```

- **Implementation:**
  - Tween a plain object and write formatted text each frame.
  - Use `font-variant-numeric: tabular-nums` so the width doesn't jitter.
  - Count only on *change* (refresh), or once on first view, never on every scroll.
- **Dependencies:** gsap 3.x (or rAF).
- **Browser support:** `Intl.NumberFormat` is standard.
- **Performance:** text updates at 60 fps on one node, which is fine. For many KPIs updating at once, stagger them or skip the animation.
- **Accessibility:**
  - The animated digits are `aria-hidden`; the real value is in the DOM immediately.
  - Reduced motion: instant.

### H5. Data-driven stagger

**Use:** chart entrances, grid reveals, heatmaps. **Source:** B8 (each pixel's lightness controls its time offset), C2 (the order of the target array shapes the wave), B10 b8c28e (a radial grid build, measured as symmetric, about 800 ms).

```js
const bars = gsap.utils.toArray(".bar");
const max = Math.max(...bars.map((b) => +b.dataset.value));
withMotion(() => {
  gsap.from(bars, {
    scaleY: 0, transformOrigin: "50% 100%", duration: 0.42, ease: "power3.out",
    delay: (i, el) => (el.dataset.value / max) * 0.3,                 // bigger values land last; ≤ 0.3 s spread
  });
});
// Radial from the centre of a grid instead: stagger: { amount: 0.3, grid: "auto", from: "center" }
```

- **Implementation:** delay by meaning (value, distance from the trigger, reading order), not by DOM index. `stagger.grid` with `from: "center"` gives B10-style radial builds.
- **Dependencies:** gsap 3.x. **Browser support:** transform.
- **Performance:** one tween with function-based values.
- **Accessibility:** chart values must exist as text or in a table; the animation is garnish. Skip it under reduced motion (it is wrapped in `withMotion`).

### H6. Theme inversion overlay

**Use:** a concept-driven "negative" mode on a portfolio. **Not** a replacement for a designed dark theme. **Source:** C10 (`body::after` + `mix-blend-mode: difference`, 0.6 s background transition).

```css
body::after {
  content: ""; position: fixed; inset: 0; pointer-events: none; z-index: 9999;
  background: transparent; mix-blend-mode: difference; transition: background-color var(--dur-long) var(--ease-in-out);
}
body.is-inverted::after { background: #fff; }
```

- **Implementation:** one full-screen layer blended with `difference` inverts everything beneath it. Toggle it with a class.
- **Dependencies:** none.
- **Browser support:** `mix-blend-mode` is Widely available (C41, F32, S8).
- **Performance:** a full-viewport blended layer. Test on low-end GPUs and video-heavy pages.
- **Accessibility:**
  - Inverted images and brand colours can lose meaning, and contrast must be re-checked in the inverted state.
  - Respect `prefers-color-scheme` for real theming.
  - Under reduced motion it switches instantly (tokens: 120 ms).

### H7. Stepped selection in dense grids

**Use:** calendar cells, heatmap cursors, keyboard navigation in data grids (D1, D2). Spec M11. **Source:** B10 b8c28e (highlight changes measured as single-frame steps, not tweens).

```css
.cell[aria-selected="true"] { outline: 2px solid #1F4FD1; outline-offset: -2px; }  /* no transition: the state just changes */
```

- **Implementation:**
  - Selection moves instantly. A gliding indicator over dozens of cells adds latency and visual noise to a very frequent action.
  - Use a sliding indicator only for small sets (3–6 tabs) with `--dur-short` and `--ease-in-out`.
- **Dependencies:** none. **Browser support:** universal. **Performance:** none.
- **Accessibility:**
  - Use the grid pattern (`role="grid"`, roving `tabindex`, `aria-selected`).
  - The selection outline must be ≥ 3:1 against the cell (#1F4FD1 on white is 6.78:1).

---

## Z. Cross-cutting

### Z1. Idle and offscreen management

**Source:** C11 (sleep when idle), C15 (IntersectionObserver pause of ambient loops; the only IO use found). Gap: **no repo read pauses its render loop on `visibilitychange`** (C2, C3, C5, C6, C8, C13, C14).

```js
// Run a render loop only while its element is on screen AND the tab is visible
let onScreen = false;
const sync = () => (onScreen && !document.hidden ? start() : stop());
new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); }).observe(canvas);
document.addEventListener("visibilitychange", sync);
```

- **Implementation:** any continuous animation (WebGL, video, SVG loops, GSAP `repeat: -1`) gets this guard.
- **Dependencies:** none.
- **Browser support:** IntersectionObserver is Widely available.
  - `requestIdleCallback`, which C11 uses to schedule non-urgent work, is **Limited**: there is no Safari support (Technology Preview only, behind a flag). Always fall back to `setTimeout`.
- **Performance:** the biggest single saving for pages with ambient motion.
- **Accessibility:** loops longer than 5 s also need a visible pause control (WCAG 2.2.2). C15 uses `aria-pressed` pills.

### Z2. Shader backgrounds and distortions (WebGL / WebGPU)

**Use:** one signature moment per site, only if the brand calls for it. Never in app UI. **Source:** C6 (code read), C7, C9, C10.

- **Implementation principles** (no snippet; see the sources):
  - Write a low-resolution field on the CPU and read it on the GPU. C6 uses a 200×200 float `DataTexture` with per-frame decay; the article shows the frame-rate-independent form `decay ** (delta * 60)`.
  - Keep the pipeline scalar and apply colour last with a gradient map (C9).
  - Do low-frequency maths per vertex and run expensive passes at 0.25 resolution (C9).
  - Use uniforms, not shader rebuilds (C6, C9).
  - Cap DPR (C6: `dpr={[1,1]}` + AdaptiveDpr; C5: `[1, 1.5]`). Use `frameloop="demand"` with `invalidate()` when idle (C5). Probe for WebGL2 before mounting (C5).
- **Dependencies:** three ^0.182 (`three/webgpu`, TSL) with @react-three/fiber ^9.5 in C6; three ^0.186 in C5.
- **Browser support:** **WebGPU is Limited** (C144, S26; Firefox partial, not on Linux or Intel Macs per BCD). C6 has **no WebGPU-unsupported fallback**, so a WebGL fallback or a static image is required. WebGL support was not checked.
- **Performance:** measure frame time on a mid-range phone and ship lighter assets there (C10). Pause when hidden (Z1).
- **Accessibility:**
  - C6 has **no reduced-motion code** (only an article caption claims a still frame).
  - Stop time under reduced motion and show a still frame.
  - Content must never depend on the shader.

---

## Coverage map: the eight areas

| Area | Techniques | Strongest evidence |
|---|---|---|
| CSS animations | 0.2, A1, A2, A3, E2, E4, E5, G1–G3, H2, H6, H7 | Browser-support data; C4, C10, W4 |
| GSAP | 0.1, B1–B4, H1, H3, H4, H5 | Code: C5, C14, C15, G1; GSAP docs |
| ScrollTrigger | C1–C4, D3 | Code: C2, C3, C8; GSAP docs |
| SVG effects | D1–D4 | Code: C2, C8, C15 |
| Interactive hover states | E1–E5, B4 | Code: C13, C15; W4 |
| Page transitions | F1–F4, B2 | Code: C5, C13, C15; browser-support data |
| Scroll-driven effects | G1–G4, C2 | C4; browser-support data |
| Advanced component interactions | H1–H7 | Code: C14; B8, B10, B11, R14 |

**Not covered, and why:**
- **Menu and navigation interactions:** no 2025–2026 Codrops reference was found within the scanned scope.
- **A native View Transitions tutorial:** none found on Codrops for 2025–2026 (the tag holds only 2023–2024 posts). F1 is therefore based on platform documentation data, not a tutorial.
- **Live demos:** mostly not fetched. Source code was read instead (partial reads are recorded in the unpublished raw notes).
