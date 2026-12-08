---
name: frontend-effects
description: A catalogue of 39 frontend motion techniques, studied from Codrops tutorials and source code, each with implementation, dependencies, browser support, performance and accessibility notes (design-knowledge/frontend-effects-library.md). Use this skill whenever you write or review code for CSS animations or transitions, @starting-style, @property, View Transitions, GSAP, ScrollTrigger, SplitText, Flip, Lenis smooth scroll, SVG line drawing, masks or morphing, offset-path, hover or focus effects, page or route transitions, scroll-driven CSS (scroll() and view() timelines), FLIP layout animation, animated dialogs or popovers, count-ups, hold-to-confirm, or WebGL and shader backgrounds. Also use it when deciding whether a feature needs an animation library at all. Use motion-design for timing decisions.
---

# Frontend effects

**Reference files.** This skill ships with a knowledge base at `${CLAUDE_PLUGIN_ROOT}/design-knowledge/`. If that path shows up unsubstituted (the skill was copied by hand rather than installed as a plugin), the folder is `../../design-knowledge/` relative to this skill's directory. Below, `design-knowledge/...` means that folder.

The full catalogue is `design-knowledge/frontend-effects-library.md`. It's long (about 1,100 lines), so open only the technique you need: search for its heading, such as `### H2.`. Every technique has the same five fields: **Implementation, Dependencies, Browser support, Performance, Accessibility.** The snippets are original, written for this knowledge base rather than copied from Codrops.

## Defaults

These apply unless the user or the project says otherwise:

- Don't add effects everywhere. Never trade usability for an effect.
- Learn the technique; never copy a demo's look or brand.
- **Respect the existing architecture.** Before you add anything, check `package.json` and the codebase for the animation stack already in use (GSAP, Framer Motion, a CSS approach, Tailwind's animation config), and fit into it. Add a dependency only when the lighter options can't do the job, and tell the user why.

## Workflow

1. **Decide whether the effect should exist,** and its timing, with the motion-design skill.
2. **Pick the lightest technique that works.** Go in this order:
   1. CSS transition
   2. CSS keyframes or scroll-driven CSS
   3. Web Animations API
   4. GSAP
   5. Canvas or WebGL
3. **Find the technique in the index below** and read its full entry.
4. **Set up the foundation once per project** (library section 0):
   - **0.1, one motion gate.** All GSAP setup goes through `gsap.matchMedia()`, with a site toggle via `data-reduce-motion` and `gsap.matchMediaRefresh()`.
   - **0.2, motion tokens.** Copy `design-knowledge/tokens/motion-tokens.css` into the project and import the copy, or map it into the app's tokens. Never import it from the knowledge-base folder, which sits outside the project in a plugin install. Components use `var(--dur-medium)` and `var(--ease-out)`, never raw numbers.
5. **Implement, then verify** with "Testing" below.

## Technique index

Support levels come from webstatus.dev and MDN browser-compat-data, fetched 2026-12-08:
- **Widely available:** safe without a fallback.
- **Newly available:** use it as progressive enhancement.
- **Limited:** avoid it, or ship a fallback.

| Area | ID: technique | Needs | Support notes |
|---|---|---|---|
| CSS | A1 Enter and exit with transitions and `@starting-style` | none | `@starting-style` is Newly available; without it, the element simply appears |
| | A2 Custom curves with `linear()` | none | Widely |
| | A3 Animating custom properties with `@property` | none | Newly; the fallback jumps to the end value |
| GSAP | B1 Enter and exit tweens | gsap 3.x | Depends on the properties animated |
| | B2 Route change: accelerate out, swap, decelerate in | gsap 3.x | `inert` is Widely available |
| | B3 Text reveal by line (SplitText, `autoSplit`) | gsap 3.13+ | Plugin free since 3.13 |
| | B4 Pointer follower (`quickTo`) | gsap 3.10+ | Portfolio or brand sites only, never productivity apps; off on touch |
| ScrollTrigger | C1 Batched viewport reveal (`ScrollTrigger.batch`) | gsap + ScrollTrigger | |
| | C2 Sticky stage scene (sticky + scrubbed timeline) | gsap + ScrollTrigger | Marketing pages only |
| | C3 Smooth scroll synced to ScrollTrigger | lenis ^1.3 + gsap | Lenis's own support matrix not checked |
| | C4 Scroll-scrubbed path with a lagging camera | gsap 3.13+, DrawSVG, MotionPath | |
| SVG | D1 Line drawing (`stroke-dashoffset`, `pathLength="1"`) | none, or DrawSVG | Animating dashoffset itself wasn't verified |
| | D2 Motion along a path (`offset-path`) | none | Widely |
| | D3 SVG mask reveal (blinds, grid tiles) | gsap + ScrollTrigger | Widely |
| | D4 Shape morphing | gsap 3.13+, MorphSVG | |
| Hover | E1 One "hot" state for hover, focus and touch | none | The base for E2–E5 |
| | E2 Underline sweep | none | Widely |
| | E3 Directional fill from the entry edge | none | Marketing buttons and tiles; `clip-path` and WAAPI are Widely available |
| | E4 Image zoom in a fixed frame | none | Widely |
| | E5 Symmetry-aware icon rotation (360°/n) | none | Widely |
| Page transitions | F1 Same-document View Transitions | none | Newly; types are Newly; cross-document is Limited |
| | F2 Clip-path wipe over a receding page | gsap | Marketing sites with a router; `clip-path` and `inert` are Widely available |
| | F3 Parallel transitions in framework apps | gsap + @gsap/react, React Router or Next.js | |
| | F4 Focus and announcement after a route change | none | **Required with every route transition** |
| Scroll-driven CSS | G1 Reading progress (`scroll()`) | none | Newly available since 2026-10-27 |
| | G2 Reveal on view (`view()`, `animation-range`) | none | Newly; pair with G4 |
| | G3 Header that compacts on scroll | none | Newly; the fallback is a static separator |
| | G4 IntersectionObserver fallback | none | Widely |
| Components | H1 Shared-element morph (FLIP, or the Flip plugin) | gsap Flip, or WAAPI | |
| | H2 Dialog and popover enter/exit in pure CSS | none | Entry is Newly available. Exit is Limited: it needs `display`/`overlay` animation, which Firefox lacks and which is Chrome-only for `overlay` |
| | H3 Hold-to-confirm | gsap or WAAPI | Always offer an alternative path |
| | H4 KPI count-up with an accessible final value | gsap or rAF | |
| | H5 Data-driven stagger | gsap | |
| | H6 Theme inversion overlay (`mix-blend-mode`) | none | Widely |
| | H7 Stepped selection in dense grids | none | Universal |
| Cross-cutting | Z1 Idle and offscreen management | none | Widely |
| | Z2 Shader backgrounds (WebGL / WebGPU) | three | **WebGPU is Limited.** Ship a WebGL fallback |

Since 3.13, GSAP and all its plugins (SplitText, Flip, DrawSVG, MorphSVG, ScrollTrigger and so on) are free on npm. Before writing GSAP or framework code, check the current API with Context7 or the official docs, because versions move.

## Rules for every effect

- **Respect reduced motion** through the gate. Effects that carry state jump to their end state; decorative effects are skipped.
- **Hover parity:** anything a hover reveals also appears on `:focus-visible`. Pointer-only flourishes go inside `@media (hover: hover) and (pointer: fine)`, or check `pointerType === "mouse"`.
- **Route transitions** make the outgoing view `inert`, move focus to the new heading and announce the change (F4).
- **No JS, no hidden content.** Hide pre-animation states only under `@media (scripting: enabled)`.
- **Performance:**
  - Animate `transform` and `opacity` only, and cache layout reads.
  - Clean up on unmount: `ctx.revert()`, `ScrollTrigger.kill()`.
  - Pause offscreen work (Z1).
- **Count-ups and live values:** screen readers get the final value at once, and the animated number is `aria-hidden`.

## Pitfalls found while building the showcase

- **WAAPI:** a reversed (cancelled) animation also reports `playState === "finished"`. Track completion with your own flag, set in `onfinish` when `playbackRate > 0`.
- **`offset-path` positions the element's centre on the path.** Don't add a negative margin to centre it, or it ends up off the line.
- **ARIA structure:** check it in the accessibility tree, not by counting DOM nodes. For example, a `role="row"` wrapper with `display: contents` kept its row role in Chromium, but that wasn't tested in other browsers.
- **Exit transforms** must use `var(--motion-distance)` (or a multiple of it) rather than hard-coded pixels, or they still move with reduced motion on.

## Testing

- **Emulate both reduced-motion settings.** With Playwright, call `page.emulateMedia({ reducedMotion: "reduce" })` and `"no-preference"`. Your own machine may have reduced motion turned on.
- **Don't trust timing in a hidden or background tab.** Animations and rAF stall or throttle there. Measure frames per second first; if they're low, report that timing was unverified rather than guessing.
- **Keyboard:** tab through, trigger every hover effect by focus, and press Esc in overlays.
- **Live demos** of many techniques are in `design-knowledge/showcase/effects.html`. Its JavaScript is a working, library-free reference for E3, H1, H3, H4, H5 and H7.

## Definition of done

Run `design-knowledge/quality-checklist.md` sections 5, 6 and 8:

- The reduced-motion path is checked.
- The keyboard path is checked.
- Only transform and opacity animate, or the exception is justified.
- The browser-support level is stated for anything Newly available or Limited, with its fallback.
- Any new dependency is justified to the user.
