# Design Skills Playbook

A repeatable procedure for future frontend tasks, one section per capability. Each section says what to do, which files in this folder to use, and how to tell whether it worked.

**Before any UI task:**
1. **Respect the existing architecture.** Read the app's current tokens, component library, CSS approach and animation stack first. Extend them; don't introduce a parallel system or a new animation library unless there is a clear need.
2. **Identify the subject, audience and primary job** of the screen. Distinct visual choices come from the subject's world `[Skill]`.
3. **Write a compact plan before code:** 4–6 named colours (hex), typefaces and roles, a layout sketch (ASCII is fine), and 2–3 principles. Then **review the plan for generic defaults** (see [design-dos-and-donts.md](design-dos-and-donts.md)) and revise before building `[Skill]`.
4. **Use the skill files.**
   - Enterprise SaaS: start from one of the five directions in [saas-design-directions.md](saas-design-directions.md).
   - Motion: take timing and easing from the project's copy of [tokens/motion-tokens.css](tokens/motion-tokens.css) and the spec table in [animation-guidelines.md](animation-guidelines.md).
   - Effects: take them from [frontend-effects-library.md](frontend-effects-library.md), which gives support and accessibility notes for each. To feel the tokens before choosing, open [showcase/effects.html](showcase/effects.html).
5. Build, take screenshots, critique against [quality-checklist.md](quality-checklist.md), and remove one accessory.

---

## 1. Polished enterprise SaaS interfaces
- **Do:** grey-scale chrome where content is the colour; alpha-tinted text tokens (primary / secondary / tertiary) `[R0, W1]`, **but measure them**: R0's own 48.6% secondary is about 3.8:1 and fails body-text contrast, so use ≥ 60% black (or an equivalent solid grey) for any readable text; one accent for primary action and focus. Product UI as marketing hero `[W1]`.
- **Structure:** sidebar or top nav with a clear active state using redundant cues (tone + indicator + `aria-current`) `[R5]`; page header (title, one primary action, secondary actions in a menu); content area.
- **States:** design empty, loading, error and success for every view `[R6]`. Toasts with status graphics plus text and `aria-live` `[R4]`.
- **Check:** can you tell the primary action on every screen in 2 seconds? Are there more than two button emphasis levels visible at once?

## 2. Sophisticated typography systems
- One family (or two clearly distinct). Pick deliberately, not the default reach.
- Type scale: 5–7 steps, ratio about 1.2 (app) or 1.25–1.333 (marketing); fluid display sizes with `clamp()`; tighter leading as size grows `[Convention]`.
- Tokens: `--text-xs … --text-display`, plus colour tokens for tone hierarchy `[R0]`.
- Numbers in tables: `font-variant-numeric: tabular-nums`. Loading: `font-display: swap` with metric-matched fallbacks.
- Signature move (marketing only): one typographic element as the image `[W2, B9, R13]`.
- **Check:** do secondary items differ by tone rather than a third weight? Line length ≤ ~80ch?

## 3. Consistent spacing and layout systems
- 4px or 8px base scale with limited steps (4, 8, 12, 16, 24, 32, 48, 64, 96) `[W1/W4/W5 base units; Convention]`.
- Grid: 12 columns for pages. For media-heavy layouts, derive the module from the content's aspect ratios `[C12]`.
- Rule: space between groups is visibly larger than within groups. Align to a few strong edges.
- Mobile: rethink the interaction (e.g. cursor-driven → scroll-centre), don't just stack `[C12]`.
- **Check:** list every distinct margin/padding value on a screen; more than ~8 means the scale is leaking.

## 4. Dashboards and data tables
Evidence is thin here `[R4, R10, R15, B2]`; most of this is `[Convention]`.
- **Layout:** most important metric or chart top-left; related controls inline with the data they affect (filters above the table, row actions at row end).
- **Rows that fuse data:** label, metadata in grey, inline micro-visual, control `[R10]`; grey the whole row when disabled.
- **Tables:** text left, numbers right with tabular figures; sticky header; 36–44px rows with a density toggle; sortable headers with visible sort state; hover tint; selection with a checkbox column; sentence-case headers.
- **Charts:** one highlighted series, others muted; direct labels; single-hue ramps for magnitude `[R15]`; value tooltips reachable by keyboard; table fallback.
- **Motion:** drill-downs keep the same visual token (row → bar → panel) via FLIP `[B2]`; chart entrance staggered by value, short (≤ 0.5s total) `[B8]`; no motion on data refresh beyond a subtle value change highlight.
- **Check:** can a user find a specific number without hovering? Is any information colour-only?

## 5. Meaningful micro-interactions
- Every micro-interaction answers an action: press, toggle, copy, save, hover-reveal.
- Patterns: contextual cursor `[C11]`; bending active indicator `[R5]`; morphing tooltip `[R3]`; symmetry-aware logo hover `[W4]`; hold-to-confirm for irreversible actions `[R14]`.
- Duration: micro to short (100–300ms). Ease-out.
- **Check:** remove the animation. Is anything about the state change now unclear? If not, the animation is optional; keep it only if it's cheap and quiet.

## 6. Professional entrance and exit animations
- Exit 0.5–0.75× entrance (0.3/0.45, 0.4/0.6) `[C5]`; old leaves before or overlapping new `[C5, C10]`; 8–24px offsets; ease-out in, ease-in or ease-out out.
- Write per-element-type rules and reuse them across pages `[C10]`.
- Use named moments (labels) rather than delays `[C5]`.
- Route transitions: outgoing page `inert`, focus moved, route announced `[C5]`.
- **Check:** play it at 0.25× speed. Do things move in a consistent direction? Does anything arrive before what it depends on?

## 7. Scroll-based interactions (only when appropriate)
- Appropriate for storytelling and marketing pages; **not** for app UI.
- One scroll scene per page. Plan it as a phase table `[C3]`; CSS sticky stage; scrubbed spatial values with linear easing; toggled (not scrubbed) text `[C3]`.
- Light effects (progress bars, header shadow) with CSS scroll-driven animations as enhancement `[C4]`.
- **Check:** with JS disabled or reduced motion on, is every piece of content readable in order?

## 8. Advanced CSS and GSAP effects
- Use the escalation order: CSS → scroll-driven CSS → WAAPI → GSAP → WebGL ([frontend-effects-library.md](frontend-effects-library.md)).
- GSAP essentials: one `gsap.matchMedia()` gate `[G1]`; `quickTo` for pointer-bound values `[C8, C11]`; `Flip` for layout changes; SplitText with `autoSplit` + `onSplit` for text `[docs]`; context or matchMedia for cleanup.
- WebGL only for a single signature moment, with C9's performance rules.
- **Check:** does the effect still read correctly at 30fps on a mid-range phone?

## 9. Accessibility and performance
- Accessibility: reduced motion (static-first, gated, CSS fallback, optional toggle) `[C4, G1, C11]`; keyboard parity for custom interactions `[G1]`; visible `:focus-visible` rings (e.g. 2px currentColor, 4px offset `[G1]`); contrast ≥ 4.5:1 for body text; tooltip and hover content dismissible and keyboard-reachable; pause for loops over 5s.
- Performance: transform/opacity only; `will-change` sparingly; cache layout reads `[C1]`; IntersectionObserver pausing and idle scheduling `[C11]`; preload scene media `[C3]`; code-split heavy libraries `[C10]`.
- **Check:** run Lighthouse or a performance trace; test with `prefers-reduced-motion: reduce` emulated; tab through the whole page.

## 10. Avoiding generic AI-generated patterns
Before shipping, scan for these tells `[Skill]` and justify or replace each:
- Cream background + serif + terracotta accent; black + single acid-green accent; broadsheet hairlines everywhere.
- Identical rounded cards with the same grey shadow; one radius on everything; gradient washes as decoration.
- ALL-CAPS tracked eyebrows over every heading; "A · B · C" meta strings; "→" appended to every link; a mono font for small labels by default.
- One accented word in each headline; 01/02/03 markers on non-sequences.
- Fade-up on every section; hover lift on every card.
- Copy: "Submit", "Learn more", "Unlock the power of…".

Replace with choices rooted in the subject (§ "Before any UI task", step 2) and the principles in [visual-design-principles.md](visual-design-principles.md).
