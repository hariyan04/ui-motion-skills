# Frontend Quality Checklist

Run this before delivering any frontend implementation. Each item gives a **concrete test**, not just a question. Mark ✅ / ⚠️ (justified exception, write why) / ❌ (fix before delivery).

## 1. Visual hierarchy
- [ ] **Squint test:** blur the screenshot. Is the most important element still the most visible, and is there exactly one?
- [ ] The primary action is identifiable within ~2 seconds; at most one primary-styled button per view.
- [ ] Secondary information is separated by tone or alpha before size or weight `[R0]`.

## 2. Spacing consistency
- [ ] Every margin, padding and gap comes from the spacing scale (list the distinct values; more than ~8 is a warning).
- [ ] Space between groups is visibly larger than space within groups.
- [ ] Elements align to a small number of shared edges.

## 3. Intentional typography
- [ ] One or two families, chosen for this subject (state why in one sentence).
- [ ] Type sizes come from the scale; body line length ≤ ~80 characters.
- [ ] No faked styles, stretched letterforms `[C10]`, or default "one accented word" headlines `[Skill]`.
- [ ] Tabular figures in tables and changing numbers.

## 4. Purposeful colour
- [ ] Palette = neutrals + one accent family (list the hex values); the accent marks action, focus or active state only `[R8]`.
- [ ] Status and data never rely on colour alone `[R4]`.
- [ ] Contrast: body text ≥ 4.5:1, large text and UI glyphs ≥ 3:1 (check alpha greys especially `[R0]`).
- [ ] Dark and light themes (if any) are both checked.

## 5. Meaningful animation
- [ ] For each animation, write its job (show change, continuity, feedback, attention, pacing). Delete any without one.
- [ ] At most one orchestrated, non-user-triggered moment per page `[C9, C11, Skill]`.
- [ ] Exits are shorter than entrances; same element type, same timing `[C5, C10]`.
- [ ] Scroll-linked values use linear easing; text is toggled, not scrubbed `[C3, C4]`.
- [ ] Every duration, easing and stagger comes from the project's own copy of [tokens/motion-tokens.css](tokens/motion-tokens.css) (or the app tokens mapped from it), not an import from the knowledge-base folder, or the M01–M18 spec in [animation-guidelines.md](animation-guidelines.md). Search the diff for raw `ms`, `s` and `cubic-bezier` values and justify each one.
- [ ] **Reduced motion:** emulate `prefers-reduced-motion: reduce`. Is all content visible, in order, with no parallax, zoom or loops? `[G1]`

## 6. Intuitive interactions
- [ ] Every interactive element has hover, focus-visible, active and disabled states.
- [ ] **Keyboard pass:** Tab through everything; focus order follows visual order; custom interactions have key equivalents `[G1]`; Esc closes overlays.
- [ ] CTAs say exactly what happens; the action name is consistent through the flow `[Skill]`.
- [ ] Empty, loading, error and success states exist and offer a next step `[R6]`.

## 7. Responsive
- [ ] Check at 360, 768, 1024, 1440 and ≥1920px widths.
- [ ] Touch targets ≥ 44×44px on touch layouts; hover-only effects disabled for `(hover: none)`.
- [ ] Mobile layout reconsiders the interaction, not just stacks it `[C12]`.
- [ ] No horizontal scroll and no text overflow at 200% zoom.

## 8. Performance
- [ ] Animations touch only `transform` and `opacity` (or justify the exception).
- [ ] Record a performance trace during the heaviest interaction. No long tasks over 50ms during animation; steady frame rate.
- [ ] Offscreen and hidden-tab animation is paused `[C11]`; media is preloaded before scroll scenes `[C3]`.
- [ ] Heavy libraries (Three.js, large GSAP plugins) are code-split or loaded only where used `[C10]`.
- [ ] No layout shift from web fonts or late images (CLS).

## 9. Consistency across pages
- [ ] The same component looks and behaves the same everywhere (spot-check 3 pages).
- [ ] Tokens (colour, type, space, radius, motion) are used, not hard-coded values.
- [ ] New UI matches the existing app's architecture and conventions; no parallel component or animation system was introduced.

## 10. Professionally art-directed?
- [ ] **Generic-pattern scan:** none of the tells in [design-skills-playbook.md §10](design-skills-playbook.md) appear without justification.
- [ ] One memorable element; everything around it is quiet `[Skill]`.
- [ ] **Remove-one-accessory pass:** name one decorative element you removed before shipping.
- [ ] Compare a screenshot against 2–3 entries in [design-reference-library.md](design-reference-library.md) with a similar job. Does it hold up in craft (alignment, spacing rhythm, type detail)?

---

**Delivery note template**

```
Hierarchy: ✅
Spacing: ✅
Type: ✅ family X, chosen because …
Colour: ✅ #…, #…, accent #…
Motion: ✅ n animations (jobs: …), reduced motion verified
Interaction: ✅ keyboard pass done
Responsive: ✅ 360–1920
Performance: ⚠️ WebGL hero ~55fps on a mid-range phone, paused offscreen
Consistency: ✅
Art direction: ✅ removed the decorative gradient behind cards
```
