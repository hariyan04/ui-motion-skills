# Motion Design Principles

Why motion works, not just what it looks like. Concrete numbers live in [animation-guidelines.md](animation-guidelines.md).

## Where the evidence comes from (read first)

- **Behance B1–B9 supplied concepts only** (page text and stills; no video played). **B10 and B11** are frame-by-frame measurements of 24 GIFs from B1 and B2 (`research-notes/behance-frame-analysis.md`). They show curve *shape classes* (arrivals front-loaded, exits back-loaded, cuts on accelerating motion, stepped state changes) and *rhythm* (a 500 ms beat). They give no bezier values, and their film durations are **not** used as UI durations. Numbers live in `animation-guidelines.md`.
- **recent.design (R1–R15) supplied captions and poster frames.** Motion was described in captions ("morphs", "bends", "rolls") but never seen.
- **Codrops (C1–C15, G1) supplied real values**, from article code and, in a later pass, repository source and CodePens (the raw notes are not published because they quote third-party code). Those are the only research-backed timings. Values inside scrubbed timelines are relative, not seconds.
- `[Convention]` marks established motion practice that is not from these sources (e.g. Material and Apple HIG norms, Disney's principles as commonly applied to UI).

---

## 1. Motion must have a job

Every animation should do at least one of these:

| Job | Example from the research |
|---|---|
| **Show what changed** (state, place, relationship) | Monolith becomes chart column becomes plane; objects change role instead of cutting `[B2]`; carousel card morphs into a nav orb `[R7]` |
| **Preserve continuity across views** | Cursor label becomes the next page's hero label `[C12]`; persistent WebGL scene across route changes `[C5]` |
| **Give feedback to an action** | Contextual cursor grows and labels targets `[C11]`; hold-to-confirm ball rolls to the pocket `[R14]` |
| **Direct attention once** | A water reveal used only twice on the whole site `[C11]` |
| **Pace reading** | Kinetic type lingers at the centre so it can be read `[C1]` |
| **Express the brand's behaviour** | Noho's cursor "behaves like the chair" `[C11]`; a background that "breathes rather than moves" `[C9]` |

If it does none of these, cut it. User-triggered motion that shows a change is welcome; ambient motion is used sparingly and on purpose `[Skill]`.

## 2. Restraint is a design decision

- **Rarity gives weight.** Noho limited its signature effect to two places and wrote that this is why it lands `[C11]`.
- **One heavy effect, quiet elsewhere.** Propagande's portfolio has no per-scroll animation so the shader background can be the centrepiece `[C9]`.
- **Pace by density, not only speed.** Index by Parallel alternates restraint and complexity `[B1, text]`.
- The counter-example: 6G Studio uses many effects but binds them with written rules (§5) `[C10]`. Many effects only work with a strict system.

## 3. Easing expresses physics and intent

- **Ease-out for things arriving or responding** (fast start, gentle settle): `power3.out` for grid reveals `[C2]`, `power2.out` for cursor follow `[C11]`, `expo` for a smoothed camera `[C8]`.
- **Ease-in-out for things moving from A to B on screen:** `power1.inOut`, `power2.inOut`, `power3.inOut` in the scroll scene `[C3]`; `power1.inOut` zoom `[C8]`.
- **Linear for anything bound directly to a gesture or physics:** scrubbed parallax `[C3]`, CSS scroll timelines ("linear feels better", because the motion is linearly connected to the gesture) `[C4]`, a Physics2D throw `[C1]`, WAAPI bouncing between collisions `[C11]`. Easing a scroll-linked value makes the page feel like it's fighting the hand.
- **Custom curves for signature moments:** SlowMo, so text lingers at the readable centre `[C1]`; a CustomEase whose landing is slower than its take-off `[C1]`; an unpublished `'numbers'` ease `[C12]`. The curve is a translation of intent: here, *readability* became a curve.
- **Ease-in alone is rare in UI** (it starts slow and ends abrupt), and is mostly for elements leaving `[Convention]`.

## 4. Timing and choreography

- **Exits are faster than entrances.** This was consistent wherever both were given: 0.4 out / 0.6 in, 0.3 / 0.45, 0.35 / 0.7 `[C5]`, and stated as a rule `[C10]`. The user has already decided to leave, so make way quickly. The new content needs a moment to be read.
- **Old leaves before (or as) new arrives.** Out-before-in `[C10]`; overlapped crossfade with the entrance starting halfway through the exit (`"<50%"`) `[C5]`.
- **Overlap rather than queue.** Overlapping action (a zoom starting before the vertical move ends) `[C1]`; labelled overlaps in a master timeline `[C3]`. Strict sequences feel slow.
- **Anticipation before a big move.** A tiny counter-movement before the throw `[C1]`.
- **Publish named moments, not hard-coded delays.** Components attach to labels like `content-in` or "titles finished leaving" `[C5]`.
- **Same element kind, same timing, everywhere** `[C10]`. Consistency is what makes motion feel designed rather than decorated.
- **Directional consistency:** masked elements enter from below and leave upward `[C10]`; even and odd grid columns come from opposite sides `[C3]`.

## 5. Write motion as rules, not one-offs

6G Studio's spec is a portable pattern for any design system `[C10]`:
1. Elements appear after a short delay, in a set per-page order.
2. Leaving is faster than entering.
3. The old page's elements always leave before the new ones arrive.
4. The same delays and durations apply across pages for the same element kind.
5. Masked elements enter from below and leave upward.

Behance shows the same idea at brand scale: one motion system produced the hero films (the page says four, then describes three) plus around 100 exports `[B2]`; one gradient language spans idents and building screens `[B3]`; one mascot has an expression per UI state `[B7]`.

## 6. Continuity: the strongest reason to animate

- **Shared-element thinking:** keep one visual token and move it between states (list row, chart bar, detail panel) `[B2]`; cursor label to hero label via measured delta (FLIP-like) `[C12]`.
- **Labels travel with the thing they describe** `[B2]`.
- **Parallel transitions keep context:** both pages mounted on one timeline `[C5]`.
- **Persistent layers** (a WebGL scene, a nav) continue across navigation `[C5]`.

## 7. Stagger as rhythm, and stagger driven by data

- Small, consistent staggers create a "flap-flap" rhythm that answers scroll `[C2]`.
- **Stagger order is choreography:** order the target array (pairs, shuffled columns, macro wave plus micro randomness) instead of per-item delays `[C2]`.
- **Data-driven stagger:** each pixel's lightness sets its time offset `[B8, text]`. In UI, delay by value, by distance from the pointer, or by reading order, not by DOM index.
- Keep total stagger time short so the last item isn't late `[Convention]`.

## 8. Scroll-linked motion

- **Scroll advances time on a stage.** A sticky section is a fixed stage and scrolling moves time forward inside it `[C3]`.
- **Plan as a phase table** (percent ranges per beat) before coding `[C3]`.
- **Scrub smoothing is a feel decision:** `scrub: true` (locked to scroll) `[C3]`, `1` `[C8]`, `2.0–2.5` (trailing catch-up after you stop) `[C2]`.
- **Don't scrub text visibility.** A direction-aware toggle means text is never half-visible at an arbitrary scroll position `[C3]`.
- **Keep native scrolling** (Lenis wraps it; keyboard and wheel still work) `[C1, G1]`.

## 9. Ambient and idle motion

- Very slow time factors: "breathes rather than moves" `[C9]`. Cloth tuned from "jiggle" to about one wave every two seconds `[C10]`.
- **Sleep when nobody is watching:** pause GSAP, ScrollTrigger and Lenis, stop render loops when offscreen or idle `[C11]`.
- Ambient motion must stop under reduced motion. Several studied effects never stop: C7's wave and noise, C9's drift `[observed gap]`.

## 10. Character and emotional motion

- Reserve character animation for emotional moments: onboarding, waiting, progress, rewards, achievements. Keep core navigation calm `[B7, text]`.
- An expression guide is a state-to-animation map `[B7]`.
- A playful metaphor can carry standard semantics (pool felt colour = intent) `[R14]`.

## 11. Analog warmth for precise motion

- Grain, paper and typewriter details soften system-driven motion `[B1, text + still]`; frame-by-frame, hand-made animation adds human rhythm `[B4, text]`.
- In UI: a static grain texture or one hand-drawn annotation `[R6]`. Don't use animated noise everywhere (performance).

## 12. Accessibility is part of the motion design

- **Static is the default; motion is the enhancement** `[C4]`.
- **Gate all JS motion in one place:** everything initialises inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`, with a CSS block that collapses the scene to a readable static layout `[G1]`.
- **Offer a user toggle that snaps to the end state,** not just one that disables future animation `[C11]`.
- **Equal input paths:** keyboard keys trigger the same interaction as wheel or touch `[G1]`.
- Only 4 of 12 Codrops pieces implemented reduced motion `[C4, C5, C6, C11]` (plus G1's source for C1). Treat this as a known gap in the craft, not a norm to copy.
