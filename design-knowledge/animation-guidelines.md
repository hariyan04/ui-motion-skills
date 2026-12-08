# Animation Guidelines and Motion Specification

This file is the single home for motion **numbers**. The *why* is in `motion-design-principles.md` and the code is in `frontend-effects-library.md`.

Machine-readable copies of the tokens are in `tokens/motion-tokens.json` and `tokens/motion-tokens.css`. `tokens/check-tokens.mjs` (run with Node) checks that they match this file.

**Priority order:** subtle, premium, purposeful. When in doubt, use less motion and shorter durations.

## Read this before using any number

| Evidence | What it can support |
|---|---|
| `[C#]` Codrops real-time values | **Durations.** Sources: C5 page transitions, C11 cursor `quickTo`, C3 toggles/fades, C8 camera, C10 theme transition, C12 page transition, C1 anticipation/recovery tweens. Also `[W4]`: 500 ms, read from markup. |
| `[C#]` Codrops stagger values (0.005–0.06, `amount: 0.1`) | **Not seconds.** They sit inside scrubbed or progress-driven timelines, so they are fractions of scroll progress. No time-based stagger was observed. |
| `[B10]` `[B11]` Behance GIFs, measured frame by frame (`research-notes/behance-frame-analysis.md`) | **Curve shape classes and rhythm only:** front-loaded vs symmetric vs back-loaded; stepped vs tweened; regular beats. No bezier values, and no UI durations. Film settles and loops are not turned into tokens. |
| `[B1–B9]` Behance page text and stills | Concepts only. |
| `[Convention]` | Established practice, not from these sources. Use it, but know that it is not research. |

---

## 1. Timing

### 1.1 Duration tokens

| Token | Value | Band | Use | Evidence |
|---|---|---|---|---|
| `--dur-instant` | 0ms | 0 | Reduced motion; discrete state steps | `[G1, C5]` (reduced → 0); `[B10]` (stepped highlights) |
| `--dur-micro` | 120ms | 100–150ms | Hover colour, press feedback, focus ring, checkbox tick | `[Convention]`; 0.1 s anticipation dip `[C1]` |
| `--dur-short` | 240ms | 200–300ms | Tooltips, toggles, small component exits, menu close | 0.3 s component leave `[C5]` |
| `--dur-medium` | 420ms | 400–500ms | Component entrances, content swaps, panels, cursor follow | 0.4 s crossfade out and 0.4 s `quickTo` `[C5, C11]`; 0.45 s enter `[C5]`; 0.4 s fade `[C3]`; 500 ms hover `[W4]` |
| `--dur-long` | 640ms | 600–800ms | Route entrances, theme inversion, large layout moves | 0.6 s enter `[C5]`; 0.6 s theme `[C10]`; 0.7 s title `[C3]`; 0.8 s move `[C12]` (≈0.67 s effective) |
| `--dur-xl` | 1000ms | 1–1.5s | Marketing hero choreography, camera follow. **Never app UI.** | 1 s camera `[C8]`; 1.2 s slide `[C12]` (1.0 s effective); 1.5 s recovery `[C1]` |

The concrete value is the default. Move within the band only for a reason: bigger distance or area means longer; repeated many times a day means shorter.

### 1.2 Timing rules

1. **App UI lives in micro to medium.** Long and xl are for marketing, onboarding moments and storytelling `[Convention]`.
2. **Exits run at 0.5–0.75× the entrance.** Observed pairs: 0.4/0.6, 0.3/0.45, 0.35/0.7 `[C5]`. Also stated as a rule in `[C10]`. Use the exit tokens in §1.3.
3. **Frequency lowers duration.** If an interaction happens dozens of times a session (row hover, tab switch, list filter), go one band shorter, or use no motion `[Convention]`.
4. **Never block input on motion.** The user can act as soon as the target is legible. Long-tailed ease-outs help here: in `[B10]` 9441e2 most of the change happens early and the rest is a soft settle. Do not wait for the settle to end before allowing input.
5. **Tighten whole choreographies with `timeScale`.** Change one multiplier instead of every tween: `[C12]` uses `timeScale(1.2)`.

### 1.3 Exit durations

| Entrance token | Exit token | Value | Ratio |
|---|---|---|---|
| `--dur-medium` (420) | `--dur-medium-exit` | 280ms | 0.67 |
| `--dur-long` (640) | `--dur-long-exit` | 400ms | 0.63 |
| `--dur-short` (240) | `--dur-short-exit` | 160ms | 0.67 |

---

## 2. Easing

### 2.1 Easing tokens

| Token | CSS `[Convention]` | GSAP | Shape class | Use | Evidence |
|---|---|---|---|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | `power3.out` | front-loaded | **Default** for entrances, responses, settling | `[C11, C2]`; front-loaded arrivals `[B10 fb7a60, f66b64, 9441e2; B11 8bdeb0, 078f0b, 8f3b0a, 55a4b8, 960dd4]` |
| `--ease-expo-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | `expo.out` | strongly front-loaded, long tail | Premium settle for large arrivals; pointer/camera follow | `[C8]` (`expo` with `quickTo`); long tail `[B10 9441e2]` |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | `power2.inOut` | symmetric | Moves where the element stays on screen (A→B), reorders, zooms | `[C3, C8]`; symmetric moves `[B10 b8c28e]` (490 ms marker change, radial build) |
| `--ease-in` | `cubic-bezier(0.55, 0, 1, 0.45)` | `power2.in` | back-loaded | Exits, covers, wipes, "accelerate into the swap" | Back-loaded exits and fills `[B10 c23408, 96b0ae; B11 70254a, 7f199f]` |
| `--ease-linear` | `linear` | `none` | constant | Anything scrubbed by scroll, progress bars tied to real progress, constant drift | `[C3, C4, C1, C11]` |
| `--ease-step` | `steps(1, end)` | `steps(1)` | stepped | Discrete state changes: selection hops in dense grids, ticking counters | Single-frame state changes `[B10 b8c28e]` |

The cubic-bezier values are common approximations. **No control point was measured.** The Behance evidence supports the *class* of curve only.

### 2.2 Choosing an easing

Ask one question: *where does the element start and end?*

| Motion | Easing | Reason |
|---|---|---|
| Arrives from off-screen or from nothing | `--ease-out` | It should be fast at first and calm when it arrives where the eye lands `[B10, B11 arrivals]` |
| Leaves the screen or disappears | `--ease-in` | It gathers speed and gets out of the way; the eye is already on what comes next `[B10 c23408]` |
| Moves from A to B while staying on screen | `--ease-in-out` | Both ends are seen `[C3, C8; B10 b8c28e]` |
| Follows a pointer or scroll | `--ease-linear` (scrub) or `quickTo` with ease-out | The motion belongs to the input, so it gets no curve of its own `[C3, C4, C11]` |
| Changes state with no spatial meaning (selected/unselected, count) | `--ease-step` or a ≤ 120 ms colour fade | A tween implies travel that did not happen `[B10 b8c28e]` |

**Avoid:**
- Bounce and elastic in product UI. They read as playful and slow, and they draw attention to the animation instead of the content `[Convention]`.
- `ease` and `ease-in-out` keywords as defaults: their curves are weak and generic `[Convention]`.

---

## 3. Staggering

Every millisecond value in this section is `[Convention]`. Codrops staggers were scroll-relative, and B10 b8c28e shows a radial stagger whose individual onsets were not measured.

| Rule | Value |
|---|---|
| Per-item delay, small items (list rows, chips, icons) | **30ms** (range 20–40) |
| Per-item delay, large items (cards, panels, sections) | **60ms** (range 40–80) |
| Cap on total stagger time | **≤ 300ms** (marketing: ≤ 400). In GSAP use `stagger: { amount: 0.3 }` instead of `each` for long lists |
| Maximum items staggered | First visible batch only (≈ 6–8). Everything else appears with the last staggered item |
| Order | By meaning: reading order, distance from the trigger, or data value `[B8]`. Radial-from-origin for grids `[B10 b8c28e]`. Shuffle within structure for organic reveals `[C2]` |
| Inside scroll-scrubbed timelines | Fraction of progress: `each: 0.02` `[C2]`, `each: 0.06` `[C3]` |

**Don't:**
- Stagger table rows, search results or anything the user is waiting to *read*. Show them together.
- Stagger again on every filter change. Animate the first load only; later changes swap in place or use FLIP.

---

## 4. Transitions

### 4.1 Enter, exit, swap

| Transition | Spec | Evidence |
|---|---|---|
| **Enter** | opacity 0→1 + translateY 12px→0, `--dur-medium` (420), `--ease-out` | 12 px offset, 0.45 s `[C5]`; ease class `[B10, B11]` |
| **Exit** | opacity 1→0 + translateY 0→−8px (optional), `--dur-medium-exit` (280), `--ease-in` | Ratio `[C5]`; ease class `[B10 c23408]` |
| **Content swap in place** (tabs, filters) | Crossfade: out 160 ms `--ease-in`, then in 240 ms `--ease-out`, overlapping by 80 ms. No movement. | `[Convention]`; crossfade 0.4 s `[C5]` (marketing) |
| **Route / view change** | 1. Exit the old view, accelerating: `--dur-short-exit` to `--dur-medium-exit`, `--ease-in`.<br>2. Swap instantly at peak speed.<br>3. Enter the new view, decelerating: `--dur-medium`, `--ease-out`. | Shape: accelerate-in, cut, decelerate-out `[B10 a8c9a7, 5a3738, 9441e2]`; durations `[C5, C12]` |
| **Shared element** (list item → detail) | FLIP or View Transitions, `--dur-medium` to `--dur-long`, `--ease-in-out` (both ends visible) | `[C12]` FLIP-like; ease class `[B10 b8c28e]` |
| **Overlay** (modal, drawer, sheet) | In: `--dur-medium`, `--ease-out`, scale 0.98→1 or translate from its edge. Out: `--dur-medium-exit`, `--ease-in`. Scrim fades with it, linear. | `[Convention]` |
| **Theme / inversion** | `--dur-long` (640), `--ease-in-out`; or instant with a 120 ms crossfade under reduced motion | 0.6 s `[C10]` |

### 4.2 Transition rules

1. **Only one thing travels.** In a swap, either the container moves or the content moves, never both `[Convention]`.
2. **Direction carries meaning.** Forward in a flow moves left/up; back moves right/down. Keep it consistent across the app `[Convention]`.
3. **Mask large moves.** A page-level slide happens inside an `overflow: clip` mask or a clip-path reveal, never as a free-flying block `[C5, C12]`.
4. **An interrupted transition reverses from where it is.** It does not jump to the end and replay. Use `tl.reverse()` or WAAPI `reverse()` `[Convention]`.

---

## 5. Scroll animations

| Need | Setting | Evidence |
|---|---|---|
| Value locked to scroll | `scrub: true`, `ease: "none"` / CSS `animation-timeline` with `linear` | `[C3, C4]` |
| Lightly smoothed | `scrub: 1` | `[C8]` |
| Trailing catch-up | `scrub: 2–2.5` | `[C2]` |
| Per-step control, overlapping steps | Paused timeline + `onUpdate: s => tl.progress(s.progress)` | `[C1]` |
| Pinning | CSS `position: sticky` first; ScrollTrigger `pin` only when needed | `[C3, C5]`, `[G1]` sticky stage |
| One-shot reveal on entering view | Not scrubbed: `toggleActions: "play none none reverse"`, `--dur-medium`, `--ease-out` | `[C3]` |
| Reveal threshold | Start when the element's top passes **85%** of viewport height. Do not wait for it to be centred. | `[Convention]` |
| Smooth scroll | Lenis synced to `gsap.ticker`, `lagSmoothing(0)`. **Marketing pages only.** | `[C1, C3]` |

Rules:
1. **Scroll-linked motion is linear.** Easing a scrubbed value fights the user's hand `[C3, C4]`.
2. **No scroll hijacking in product UI.** Never pin, smooth or snap scroll in an app; it breaks find-in-page, anchors and assistive tech `[Convention]`.
3. **Reveal once.** Content that has been seen does not re-animate on scrolling back up, unless the direction-aware toggle is part of a story `[C3]`.
4. **Keep it legible at every scroll position.** Text must be readable at any stopping point, not only at the end of its animation `[Convention]`.
5. **Reduced motion:** scroll stages collapse into normal stacked sections; nothing is pinned `[G1]`.

---

## 6. Micro-interactions

| Interaction | Property | Duration | Easing | Notes / evidence |
|---|---|---|---|---|
| Hover (button, link, row) | colour, background, border | `--dur-micro` (120) | `--ease-out` | **Instant in, short out** is also fine. No movement on rows `[Convention]` |
| Hover (featured element, marketing) | transform ≤ 2px or ≤ 1.02 scale; icon rotate | `--dur-medium` | `--ease-out` | 72° logo rotate over 500 ms, gated by `motion-safe:` `[W4]` |
| Press | scale 0.97–0.98 | 80–`--dur-micro` | `--ease-out` | Release springs back over `--dur-short` `[Convention]`. Anticipation dip 0.1 s `[C1]` (marketing) |
| Focus ring | outline appears | **instant** (0) | — | Never animate focus in. 2 px currentColor ring with 4 px offset `[G1]` |
| Toggle / switch | thumb translate + track colour | `--dur-short` (240) | `--ease-in-out` | Both ends visible, so in-out `[Convention]` |
| Checkbox tick | stroke-dashoffset draw | `--dur-short` | `--ease-out` | `[Convention]` |
| Tooltip | opacity + 4 px translate | in `--dur-short`, after a **400–600 ms hover delay**; out `--dur-short-exit` | out / in | `[Convention]` |
| Selection hop (grid, calendar, tabs in dense UI) | position/colour | `--dur-instant` (step) **or** `--dur-short` slide | `--ease-step` / `--ease-in-out` | Step when items are dense and many `[B10 b8c28e]`; slide an indicator when there are few tabs `[Convention]` |
| Counter / KPI change | number | step per frame over `--dur-medium`, or instant | `--ease-out` on the value | Counting stat `[B11 8f3b0a]`. Show the final value immediately to screen readers `[Convention]` |
| Skeleton → content | crossfade | `--dur-short` | linear | No shimmer under reduced motion `[Convention]` |
| Hold to confirm (destructive) | progress fill | **1.2–2 s hold** | `--ease-linear` | `[C1]`-style anticipation; fill reverses at `--dur-short` on release `[Convention]` |
| Success confirm | icon draw, then a static check | `--dur-medium` | `--ease-out` | Then stop: no looping celebration `[Convention]` |

Rules:
1. **Respond within 100 ms.** Visual feedback starts in the same frame as the input, even if the action is still running `[Convention]`.
2. **Micro means small.** ≤ 4 px translation, ≤ 1.04 scale. Larger moves stop being "micro" and start competing with content `[Convention]`.
3. **Hover effects need a pointer:** `@media (hover: hover) and (pointer: fine)` `[Convention]`.

---

## 7. Motion choreography

| Rule | Spec | Evidence |
|---|---|---|
| **One lead** | Each screen change has one primary moving element. Everything else is a supporting fade or stays still. | `[Convention]`; single-subject films `[B10]` |
| **Order** | Container → primary content → secondary details → actions. Each starts 60–100 ms after the previous one (overlapping, not sequential). | `[Convention]` |
| **Overlap** | The next tween starts at about 60–75% of the previous one (GSAP position `"-=0.15"` or `"<0.1"`). Strict sequence feels slow. | `[Convention]`; overlapping steps `[C1]` |
| **Total budget** | A UI choreography finishes in **≤ 700 ms** from first frame to last settle (marketing hero ≤ 1.6 s). | `[Convention]` |
| **Cause before effect** | The element that was acted on moves first; the reaction follows. | `[Convention]` |
| **Beat** | Repeated or system-driven sequences use a fixed interval, so they read as a system. | 500 ms beat `[B10 75b5d6]`; cuts 1.37 s apart `[B10 a8c9a7]` |
| **Density pacing** | Alternate busy moments with still ones. A burst of motion is followed by a hold. | Restraint vs complexity `[B10, text]`; holds between beats `[B10 75b5d6]` |
| **Chaos → order** | A complex reveal may start scattered and resolve into structure, with a front-loaded curve. **Marketing or onboarding only.** | `[B11 8bdeb0]` |
| **Max simultaneous** | At most 3 independently moving groups on screen at once. | `[Convention]` |

---

## 8. Reusable animation specification

Copy these rows into component specs. Durations are tokens from §1; easings are tokens from §2.

| ID | Pattern | Trigger | Properties | Duration | Easing | Stagger | Reduced motion | Provenance |
|---|---|---|---|---|---|---|---|---|
| M01 | Fade-up enter | Mount / reveal | opacity, translateY 12→0 | medium | out | 30–60 ms, ≤ 300 total | opacity only, 120 ms | C5, B10/B11 shape |
| M02 | Exit | Unmount | opacity, translateY 0→−8 | medium-exit | in | none | opacity, 120 ms | C5, B10 c23408 |
| M03 | Crossfade swap | Tab/filter change | opacity | 160 out / 240 in | in / out | none | instant | Convention |
| M04 | Route change | Navigation | exit, swap, enter | short-exit + medium | in → out | content only | crossfade 120 ms | C5, C12, B10 a8c9a7 |
| M05 | Shared element | Open detail | transform (FLIP) | medium–long | in-out | none | crossfade | C12, B10 b8c28e |
| M06 | Overlay in/out | Open/close | opacity, scale 0.98→1 / translate from edge | medium / medium-exit | out / in | none | opacity | Convention |
| M07 | Hover feedback | Pointer enter | colour/background | micro | out | none | same | Convention |
| M08 | Press | Pointer down | scale 0.97 | micro | out | none | none | Convention, C1 |
| M09 | Toggle | Click | thumb x, colour | short | in-out | none | instant | Convention |
| M10 | Tooltip | Hover 400–600 ms | opacity, 4 px y | short / short-exit | out / in | none | opacity | Convention |
| M11 | Selection step | Arrow keys / click in dense grid | position | instant | step | none | same | B10 b8c28e |
| M12 | KPI count | Data update | number | medium | out | none | instant final value | B11 8f3b0a |
| M13 | Scroll reveal | Enters at 85% | opacity, translateY | medium | out | first batch | visible, static | C3, Convention |
| M14 | Scroll scrub | Scroll | transform | — (scroll) | linear | progress-relative | static layout | C3, C4, C2 |
| M15 | Pointer follow | pointermove | x/y via `quickTo` | 400 ms | power2.out | none | off | C11 |
| M16 | Theme invert | Toggle | colour, clip-path | long | in-out | none | 120 ms crossfade | C10 |
| M17 | Hold to confirm | Press and hold | fill scaleX | 1.2–2 s | linear | none | same; also a non-hold alternative | C1-style, Convention |
| M18 | Ambient loop | Always (marketing) | transform | 3–6 s loop | linear / in-out | none | **off**, with a pause control | B11 (brand film), WCAG 2.2.2 |

---

## 9. Distance

`[Convention, consistent with C5]`
- UI entrance offsets: **8–24 px**. C5 used 12 px in both directions.
- Page-level slides: up to one viewport, only inside masks or with overlap.
- Scale from **0.95–0.98**, never from 0. Scaling from 0 looks cartoonish, except for small icons.

## 10. Pointer-follow defaults

- `gsap.quickTo(el, "x", { duration: 0.4, ease: "power2.out" })` for cursor followers `[C11]`; duration 1 with `expo` for slow cameras `[C8]`.
- Coalesce `pointermove` into one rAF per frame `[C11]`.
- In shaders, lerp the pointer per frame (factor ≈ 0.1) `[C7]`.
- Frame-rate-independent decay: `k = decay ** (delta * 60)` `[C6]`.
- Disable on touch: `@media (hover: hover) and (pointer: fine)` `[Convention]`.

## 11. Reduced motion (mandatory)

1. **Default to static.** Add motion only under `prefers-reduced-motion: no-preference` `[C4, G1]`.
2. **Gate all GSAP setup in one `gsap.matchMedia()`** `[G1]` (API confirmed in GSAP docs), or use `context.conditions.reduceMotion` to set durations to 0.
3. **Provide a static CSS fallback:** remove transforms, reset `will-change`, hide decorative layers, collapse scroll stages `[G1]`.
4. **"Reduced" does not mean "none".**
   - Keep opacity crossfades (≤ 120 ms in these tokens) and colour changes.
   - Remove parallax, zoom, large translation, spinning and auto-playing loops `[Convention]`.
5. **A site-level toggle** snaps running entrances to their end state and rebuilds contexts with `gsap.matchMediaRefresh()` `[C11]`.
6. **Pause control:** auto-moving content that lasts more than 5 s needs a way to pause or stop it (WCAG 2.2.2) `[Convention]`.

Reduced-motion token overrides (these match `tokens/motion-tokens.css`):

| Token | Default | Reduced |
|---|---|---|
| `--dur-micro` | 120ms | 120ms (colour only) |
| `--dur-short` | 240ms | 0ms |
| `--dur-medium` | 420ms | 120ms (opacity only) |
| `--dur-long` | 640ms | 120ms (opacity only) |
| `--dur-xl` | 1000ms | 0ms |
| `--motion-distance` | 12px | 0px |

## 12. Performance budget

- **Animate `transform` and `opacity` only** in UI. Use FLIP for layout changes `[C12, Convention]`.
- Set `will-change: transform` only on elements that are animating, and remove it afterwards `[C1, G1]`.
- **Cache layout reads; never interleave reads and writes in a loop** `[C1]`.
- **Pause offscreen work** (IntersectionObserver) and sleep everything when the page is hidden or idle `[C11]`.
- Heavy scenes:
  - Use reduced-resolution passes (0.25), low-frequency maths in the vertex stage, and uniforms instead of rebuilds `[C9]`.
  - Use lighter textures on phones, code-split Three.js, and measure frame time `[C10]`.
- Kill and rebuild timelines on resize, or let `autoSplit` / `matchMedia` do it `[C2; GSAP docs]`.
- Preload images before starting scroll scenes `[C3]`.
