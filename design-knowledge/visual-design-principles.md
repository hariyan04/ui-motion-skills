# Visual Design Principles

What made the studied work look professionally art-directed, written as reusable principles.

**Evidence tags:** `[R3]`, `[W1]` etc. point to [design-reference-library.md](design-reference-library.md). `[Convention]` = established practice, not drawn from these sources. `[Skill]` = Anthropic's frontend-design skill guidance (a separate source, not research).

**Evidence limits:** recent.design gave one poster frame per post and no live-site links, so typography evidence comes mainly from R0's CSS and five live sites (W1–W5) via automated extraction. Dashboards and data tables have thin direct evidence (R4, R10, R15, B2); where guidance goes beyond them it is marked `[Convention]`. A later pass added nine live sites from recent.design's SaaS, AI and finance filters (W6–W14; only W6–W9 are true enterprise products) and two Interface posts (R16, R17). Those findings feed [saas-design-directions.md](saas-design-directions.md) rather than this file.

---

## 1. Composition

1. **One focal object, a lot of empty field.** Most UI posts centre a single component on a flat ground that fills most of the frame `[R3, R4, R5, R6, R10, R12]`. Portfolios do the same at page scale: one skewed image inside huge white margins `[R9]`. The empty space frames the object; it isn't leftover.
2. **The hero is the subject's world, not a headline with a gradient.** The studied heroes were the product UI `[W1]`, the product output `[W4]`, a 3D product world with the copy shrunk into a small card `[R8]`, a cinematic photograph `[W5]`, or type itself at 220px `[W2]`. Pick the most characteristic thing in the subject's world `[Skill]`.
3. **Copy gets out of the way of the proof.** When the visual carries the argument, headline and paragraph shrink and move to the edges: split left/right `[W1]`, bottom-left anchored `[W5]`, or a floating card `[R8]`.
4. **Scale contrast is the cheapest drama.** Huge display type over very small supporting text `[W2, R12]`. Avoid middle sizes that compete.
5. **Calm containers let content carry energy.** Flat colour panels with a small metadata header (Year / Type / Duration) frame the motion work `[B9]`. recent.design's own chrome recedes so the posts supply all the colour `[R0]`.

## 2. Typography

1. **One family is enough, and is the norm here.** Inter at essentially one size `[R0]`; Inter only `[W1]`; Geist only `[W4]`; Suisse Intl only `[W5]`. A second face appears as a functional contrast: a mono for tile labels next to a display grotesque `[W2]`. Use one or two families; if two, make them clearly different `[Skill]`.
2. **Hierarchy through tone before size.** Primary and secondary text are often the same size, separated by grey value or alpha: 48.6% / 26.7% black `[R0]`, #646464 secondary `[W1]`, active #020403 vs inactive #45474b `[R5]`, label vs time in one tooltip line `[R3]`. Add at most one weight step `[R4, R6]`.
3. **When type is the image, commit fully.** 220px heavy grotesque with tight leading `[W2]`; giant numerals as landscape behind a tiny figure `[B9]`; layered background numeral, foreground word and repeating strip `[B6]`; metric lines (ASC/CAP/X/BASE) as the graphic `[R13]`.
4. **Protect the letterforms.** Change only size or tracking, never stretch `[C10]`. Typeface choice can carry a whole concept `[C1]`: PP Frama for a VHS look.
5. **Reading comfort `[Convention]`:** body text 15–18px on marketing pages, 13–14px acceptable in dense app UI `[R0, W1 use 13px]`; line length under ~80 characters; slightly more line-height for serif body `[Skill]`.
6. **Type scale `[Convention]`:** choose a ratio (e.g. 1.2 for apps, 1.25–1.333 for marketing) and use 5–7 steps only. Tighten leading as size grows (display ~1.0–1.1, body ~1.4–1.6). Use fluid display sizes with `clamp()`.

## 3. Colour

1. **Near-neutral ground, one accent family per piece.** Off-white or near-black backgrounds with one tight colour family: a violet ramp `[R15]`, a single blue `[R5]`, a reserved CTA blue `[R8]`, a deep red accent `[R9]`, one orange node `[B1]`.
2. **Tint your neutrals.** A green-tinted black (approx. #060b07) reads richer than #000 `[R3]`; a lavender wash replaces flat white `[R2]`; a warm off-white page `[W4]`. Keep the tint subtle and deliberate, tied to the brand hue.
3. **Reserve the accent for meaning.** The one saturated colour marks the conversion action `[R8]` or the active node `[B1]`. If the accent appears everywhere, it marks nothing.
4. **Colour can be wayfinding.** Each workspace owns a gradient "material" reused in its small elements `[R7]`; felt colour maps to intent (green confirm, blue send, red delete) `[R14]`. Always pair with a label (accessibility).
5. **Text-on-status colours are darker shades of the status hue** (diff text darker than the cells it describes) `[R4]`, which keeps the family while improving legibility.
6. **Sequential data uses a single-hue ramp** `[R15]`, ordered by luminance. Categorical data needs distinct hues `[Convention]`.
7. **Build colour with tokens in OKLCH `[C4 uses OKLCH + relative colour syntax; rest Convention]`**, so lightness steps are perceptually even and themes can be derived.

## 4. Layout and spacing

1. **Use a real grid, and derive it from the content.** Au-rel.io's 12-column square module uses block formats matched to the media's native ratios, with a 2px gap `[C12]`. The scroll scene is planned as a phase table `[C3]`.
2. **Structure is information.** Hairline crosshairs, numbered index columns and tiny labels `[R9]` work because the content *is* an index. Numbered markers only for real sequences `[Skill]`.
3. **Spacing scale `[Convention, with W1/W4/W5 reporting 8px / 4px base units]`:** a 4px or 8px base with a limited set of steps (4, 8, 12, 16, 24, 32, 48, 64, 96, 128). Space between groups is visibly larger than space within groups.
4. **Fluid scaling options:** a root `font-size: calc(100vw / 1440)` scales a whole composition without media queries `[C3]`, but it breaks user font-size preferences, so use it only for art-directed scenes. Prefer `clamp()` tokens for app UI `[Convention]`.
5. **Mobile is a different interaction model, not a shrunken desktop.** The cursor-driven grid becomes a looping vertical sequence where scroll-centre replaces the cursor `[C12]`.

## 5. Surfaces, depth and radius

1. **Depth signals structure, not decoration.** Stacked toasts peek behind to say "queue" `[R4]`. Tilt-shift blur focuses the CTA region `[R8]`.
2. **Hairline-ring shadows instead of borders:** a 0.5px ring at about 6% black plus tiny soft drop shadows gives crisp edges `[W1]`.
3. **Radius is a personality token.** 3px reads precise `[W5]`, 8px neutral `[R0, W1]`, pills friendly `[W2, R0 chips]`. Vary radius by hierarchy (container > control) rather than one radius everywhere `[Skill]`.
4. **Fake 3D cheaply.** Everpure's 3D look came from compositing alone `[B2]`; perspective-scaled 2D layers give travel without real 3D `[B5]`.

## 6. Micro-detail that signals craft

- Tiny data graphics replace icons: a status cell grid `[R4]`, ticks on a 24h track with a "now" flag `[R10]`, a heatmap `[R15]`.
- Three redundant active cues (text tone, indent, bent rail) instead of a highlight block `[R5]`.
- One hand-made element: a handwritten annotation on an empty state `[R6]`; analog grain or typewriter details against precise motion `[B1]`.
- A symmetry-aware logo hover: a five-petal mark rotates 72° and lands on the same silhouette `[W4]`.
- A difference-blend overlay to invert the whole page, canvas included `[C10]`.

## 7. Enterprise SaaS, dashboards and tables

Direct evidence: `[R4, R10, R15, B2, R0, W1]`. Everything not tagged is `[Convention]`.

- **Content is the colour.** Grey-scale chrome, alpha-tinted text tokens, one accent for primary action and focus `[R0]`.
- **Fuse related data in one row:** label, cadence, timeline, control `[R10]`. Grey the whole row for disabled.
- **Keep the visual token when drilling down:** a list row becomes a chart bar becomes a detail panel, and labels travel with the data `[B2]`.
- **Status = small graphic + text,** never colour alone `[R4]`.
- Tables: left-align text; right-align numbers with `font-variant-numeric: tabular-nums`. Row height 36–44px with comfortable density as default and a compact option. Sticky header; zebra striping only if rows are wide; hover row highlight, a subtle tint. Column headers are sentence case, not all caps.
- Charts: one highlighted series, the rest muted; direct labels over legends when possible; sequential ramps for magnitude `[R15]`.
- Empty, loading and error states are designed screens: illustration (decorative), clear headline, helper text, one action `[R6]`.
