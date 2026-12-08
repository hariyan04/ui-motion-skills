---
name: motion-design
description: Research-backed motion design rules for interfaces, covering when to animate, duration and easing tokens, exits, staggering, transitions, scroll animation, micro-interactions, choreography, reduced motion, and a reusable spec of 18 patterns (M01–M18), with ready-made CSS and JSON tokens. Use this skill whenever you add, change or review any animation, transition, hover or press feedback, entrance or exit, loading or skeleton motion, page or route transition, scroll effect, count-up, toast, modal or drawer motion, or any duration or easing value, including asks like "make it feel smoother", "add some polish", "this feels janky" or "add animations". Pair it with frontend-effects for the implementation code.
---

# Motion design

**Reference files.** This skill ships with a knowledge base at `${CLAUDE_PLUGIN_ROOT}/design-knowledge/`. If that path shows up unsubstituted (the skill was copied by hand rather than installed as a plugin), the folder is `../../design-knowledge/` relative to this skill's directory. Below, `design-knowledge/...` means that folder.

`design-knowledge/animation-guidelines.md` is the single home for motion numbers. This skill carries the numbers you need most often. If the two ever disagree, the guideline wins. `node design-knowledge/tokens/check-tokens.mjs` (run from the plugin root) catches drift in the two token tables and the distance row. It doesn't check the spec table, stagger or choreography numbers, so update those by hand.

**Priority order: subtle, premium, purposeful.** When in doubt, use less motion and shorter durations.

## Defaults

These apply unless the user or the project says otherwise:

- Don't add animation everywhere. Prefer purposeful motion to visual noise.
- Never trade usability for an effect.
- **Respect the existing architecture.** Use the animation approach the app already has: CSS, Web Animations, GSAP, Framer Motion or whatever else. Add a library only when the lighter options can't do the job, and say why.

## Workflow

1. **Give each animation a job:** show a change, keep continuity, give feedback, direct attention, or pace content. Drop any animation without a job. Check: remove it, and if nothing about the state change becomes unclear, it's optional.
2. **Match it to a spec row** (M01–M18 below) and use that row's duration, easing and reduced-motion behaviour.
3. **Use tokens, never raw numbers.** Copy `design-knowledge/tokens/motion-tokens.css` into the project (for example `src/styles/motion-tokens.css`) and import that copy, or map its values into the app's existing token system (Tailwind theme, CSS-in-JS theme and so on). Never import it from the knowledge-base folder: in a plugin install that folder sits in Claude's plugin cache, outside the project, and its path changes on every update.
4. **Choreograph** with the rules below if more than one thing moves.
5. **Define reduced motion before you build,** not after.
6. **Implement** with the frontend-effects skill, which has the code, dependencies and browser support.
7. **Verify:** play the animation at 0.25× speed, emulate `prefers-reduced-motion: reduce`, and tab through with the keyboard.

## Tokens

| Token | Value | Reduced | Use |
|---|---|---|---|
| `--dur-instant` | 0ms | 0ms | Discrete state steps; reduced motion |
| `--dur-micro` | 120ms | 120ms | Hover colour, press, focus ring, checkbox tick |
| `--dur-short` | 240ms | 0ms | Tooltips, toggles, small exits, menu close |
| `--dur-medium` | 420ms | 120ms | Component entrances, content swaps, panels |
| `--dur-long` | 640ms | 120ms | Route entrances, theme inversion, large layout moves |
| `--dur-xl` | 1000ms | 0ms | Marketing hero only. **Never app UI.** |
| `--dur-short-exit` | 160ms | 0ms | Exit paired with short |
| `--dur-medium-exit` | 280ms | 120ms | Exit paired with medium |
| `--dur-long-exit` | 400ms | 120ms | Exit paired with long |
| `--motion-distance` | 12px | 0px | Default travel for enter offsets |

| Easing token | Value | GSAP | Use when… |
|---|---|---|---|
| `--ease-out` | cubic-bezier(0.22, 1, 0.36, 1) | `power3.out` | Something arrives, or a response to input (the default) |
| `--ease-expo-out` | cubic-bezier(0.16, 1, 0.3, 1) | `expo.out` | Large arrivals with a long settle |
| `--ease-in-out` | cubic-bezier(0.65, 0, 0.35, 1) | `power2.inOut` | Moving A to B while staying on screen |
| `--ease-in` | cubic-bezier(0.55, 0, 1, 0.45) | `power2.in` | Leaving, covering or wiping |
| `--ease-linear` | linear | `none` | Scroll-scrubbed or pointer-bound values, real progress |
| `--ease-step` | steps(1, end) | `steps(1)` | State changes with no spatial meaning (selection, counters) |

**Timing rules**
- **App UI stays within micro to medium.** Long and xl are for marketing, onboarding and storytelling.
- **Exits run at 0.5–0.75× the entrance,** so use the `-exit` tokens.
- **Frequency lowers duration.** If something happens dozens of times a session (row hover, tab switch, filter), go one band shorter, or don't animate it.
- **Never block input on motion.** The user can act as soon as the target is legible.
- **Avoid** bounce and elastic easing in product UI, and the generic `ease` and `ease-in-out` keywords.

## Staggering and choreography

- **Stagger:** 30 ms per small item, 60 ms per large item, and **at most 300 ms in total** (400 ms on marketing pages). Stagger only the first visible batch (about 6–8 items). Order by meaning: reading order, distance from the trigger, or data value.
- **One lead:** each screen change has one main moving element. Everything else fades or stays still.
- **Order:** container, then primary content, then secondary details, then actions. Each starts 60–100 ms after the previous one and overlaps it (start the next at about 60–75% of the previous).
- **Budget:** a UI choreography finishes within **700 ms** (a marketing hero within 1.6 s).
- **Cause before effect:** the element the user acted on moves first.
- **At most 3** independently moving groups at once. Follow a burst of motion with a hold.

## Spec: M01–M18

| ID | Pattern | Duration | Easing | Reduced motion |
|---|---|---|---|---|
| M01 | Fade-up enter (translateY 12→0) | medium | out | Opacity only, 120 ms |
| M02 | Exit (translateY 0→−8) | medium-exit | in | Opacity, 120 ms |
| M03 | Crossfade swap (tab or filter) | 160 out / 240 in | in / out | Instant |
| M04 | Route change: exit, swap, enter | short-exit + medium | in → out | Crossfade, 120 ms |
| M05 | Shared element (FLIP) | medium–long | in-out | Crossfade |
| M06 | Overlay in and out (scale 0.98→1 or from an edge) | medium / medium-exit | out / in | Opacity |
| M07 | Hover feedback (colour or background) | micro | out | Same |
| M08 | Press (scale 0.97) | micro | out | None |
| M09 | Toggle | short | in-out | Instant |
| M10 | Tooltip (after a 400–600 ms hover delay) | short / short-exit | out / in | Opacity |
| M11 | Selection step in a dense grid | instant | step | Same |
| M12 | KPI count | medium | out | Final value at once |
| M13 | Scroll reveal (at 85% of the viewport) | medium | out | Visible, static |
| M14 | Scroll scrub | driven by scroll | linear | Static layout |
| M15 | Pointer follow (`quickTo`) | 400 ms | power2.out | Off |
| M16 | Theme inversion | long | in-out | 120 ms crossfade |
| M17 | Hold to confirm | 1.2–2 s | linear | Same, plus a way to confirm without holding |
| M18 | Ambient loop (marketing) | 3–6 s loop | linear / in-out | **Off**, with a pause control |

The full table, with triggers, properties, stagger and provenance, is in section 8 of `design-knowledge/animation-guidelines.md`.

## Reduced motion (mandatory)

- **Default to static.** Add motion only under `prefers-reduced-motion: no-preference`. In GSAP, put all setup behind one `gsap.matchMedia()` gate.
- **Reduced doesn't mean none.** Keep opacity crossfades of up to 120 ms and colour changes. Remove parallax, zoom, large translation, spinning and auto-playing loops.
- **Effects that carry state** (a progress fill, the current-page underline) jump to their end state. **Decorative effects** are skipped entirely.
- **Auto-moving content** that lasts more than 5 s needs a pause control (WCAG 2.2.2).
- **A site-level toggle** can force reduced motion: `tokens/motion-tokens.css` applies the reduced values under `:root[data-reduce-motion]`. To let people preview full motion when their system asks for less, add an override as `showcase/effects.html` does (`data-motion-override`). The token file doesn't do this on its own.

## Scroll and micro-interactions

- **Scroll-linked motion belongs on storytelling and marketing pages, not in app UI.** Use one scroll scene per page, scrub spatial values linearly, and toggle text rather than scrubbing it. With JS off or reduced motion on, all content must be readable in order.
- **Micro-interactions** answer an action (press, toggle, copy, save, hover-reveal). They run micro to short, with ease-out, and every hover effect has a keyboard-focus equivalent.

## Performance

- Animate `transform` and `opacity` only. Use FLIP for layout changes.
- Set `will-change` only while an element is animating.
- Never interleave layout reads and writes.
- Pause offscreen and hidden-tab work.
- Preload media before scroll scenes.

## Where to look

| Need | Open |
|---|---|
| Why a rule exists | `design-knowledge/motion-design-principles.md` |
| Every number with its evidence; transitions (section 4), scroll (5), micro-interactions (6), distance (9), pointer (10) | `design-knowledge/animation-guidelines.md` |
| Procedures for micro-interactions, enters and exits, scroll | `design-knowledge/design-skills-playbook.md` (sections 5–7) |
| How the Behance curve shapes were measured | `design-knowledge/research-notes/behance-frame-analysis.md` |
| A live feel for the tokens | `design-knowledge/showcase/effects.html` |

## Definition of done

Run `design-knowledge/quality-checklist.md` section 5 ("Meaningful animation") and section 8 ("Performance"). At minimum:

- Every animation has a written job.
- There is at most one orchestrated moment the user didn't trigger per page.
- Every duration and easing is a token, or the exception is justified. Search the diff for raw `ms`, `s` and `cubic-bezier` values.
- Exits are shorter than entrances.
- With reduced motion emulated, all content is visible and in order, with no parallax, zoom or loops.

## Being honest about evidence

The research supports less than the tokens might suggest:
- Codrops source supplied the real-time durations.
- Behance frame measurements support only curve shape (arrivals ease out, exits ease in, discrete states step) and rhythm.
- The stagger values, the choreography budget and the exact bezier values are conventions.

Say so when it matters, and don't present these numbers as measured.
