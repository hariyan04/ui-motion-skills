# Design Dos and Don'ts

Tags point to [design-reference-library.md](design-reference-library.md). `[Skill]` = Anthropic's frontend-design skill guidance (a separate source, not research). `[Convention]` = established practice.

## Composition and hierarchy

| Do | Don't |
|---|---|
| Open with the most characteristic thing in the subject's world: product UI, output, a world, a photo, or type itself `[W1, W4, R8, W5, W2]` | Default to "big number + small label + gradient accent" or a centred headline over a blurry gradient blob `[Skill]` |
| Let one element be the memorable thing; keep everything else quiet `[C9, C11, Skill]` | Spread boldness evenly so nothing stands out |
| Use whitespace to frame one focal object `[R3–R6, R9]` | Fill every gap with decoration, badges or stats |
| Use extreme scale contrast deliberately `[W2, R12]` | Use many similar mid-sized headings that compete |
| Add structural devices (numbers, rules, labels) only when they encode real information `[R9, Skill]` | Put 01 / 02 / 03 on things that aren't a sequence `[Skill]` |

## Typography

| Do | Don't |
|---|---|
| Use one family, or two clearly different ones `[R0, W1, W4, W5, W2]` | Mix three similar sans-serifs |
| Build hierarchy with tone/alpha before size `[R0, R3, R5]` | Make everything bold to make it important |
| Change only size and tracking of a typeface `[C10]` | Stretch, fake-italic or squash letterforms |
| Keep line length under ~80 characters `[Skill]` | Run body text full-width |
| Use sentence case for UI labels and headers `[Skill]` | Put a tracked-out ALL-CAPS eyebrow above every heading `[Skill]` |
| Treat display type as an active design element `[W2, B9, R13]` | Highlight one word in a headline with a different colour or italic `[Skill]` |

## Colour

| Do | Don't |
|---|---|
| Use a near-neutral ground plus one accent family `[R5, R8, R9, R15]` | Use several competing accents and gradient washes as decoration `[Skill]` |
| Tint neutrals subtly toward the brand hue `[R3, R2, W4]` | Default to the generic cream + terracotta or black + acid-green looks `[Skill]` |
| Reserve the saturated colour for the primary action or active state `[R8, B1]` | Use the accent on every icon, border and badge |
| Pair colour with text or shape for status `[R4, R14]` | Rely on red/green alone |
| Use single-hue ramps for magnitude `[R15]` | Use rainbow scales for sequential data |

## Surfaces and components

| Do | Don't |
|---|---|
| Vary radius by hierarchy; choose a radius that matches the personality `[W5 3px, W1 8px, W2 pills]` | Apply one border-radius to everything `[Skill]` |
| Use depth to mean something (a queue, a focus area) `[R4, R8]` | Put the same soft grey shadow under every card `[Skill]` |
| Group with spacing and alignment first; use cards only for real objects | Chop content into identical rounded cards `[Skill]` |
| Use crisp hairline rings for edges `[W1]` | Default to glassmorphism; use `backdrop-filter` only where it aids legibility over imagery `[R8]` |
| Make tiny data graphics carry status `[R4, R10, R15]` | Add decorative icons that repeat the label |

## Motion

| Do | Don't |
|---|---|
| Give every animation a job: show change, keep continuity, give feedback, pace reading `[B2, C12, C11, C1]` | Fade-and-slide every section on scroll and add hover lifts to every card `[Skill]` |
| Use one orchestrated moment per page `[C9, C11]` | Scatter unrelated effects |
| Make exits faster than entrances `[C5, C10]` | Use the same long duration both ways |
| Ease-out arrivals, ease-in-out moves, linear for scroll-linked values `[C2, C3, C4]` | Ease a scrubbed value, or use bouncy/elastic curves in productivity UI |
| Overlap tweens and attach to named moments `[C1, C3, C5]` | Chain everything sequentially with hard-coded delays |
| Write motion rules and reuse them per element type `[C10]` | Hand-tune each animation separately |
| Toggle text visibility; scrub only spatial values `[C3]` | Leave text half-faded at arbitrary scroll positions |
| Keep native scroll, keyboard and wheel behaviour `[C1, G1]` | Hijack scroll or remove the native cursor on inputs |
| Sleep animation when offscreen or idle `[C11]` | Run render loops forever |

## Accessibility and performance

| Do | Don't |
|---|---|
| Ship static first; gate motion in one `matchMedia` `[C4, G1]` | Treat reduced motion as an afterthought (only 4 of 12 Codrops articles show it, plus C1 in its source code) |
| Provide a CSS static fallback for every scroll scene `[G1]` | Leave content invisible until JS runs; hide initial states only under `(scripting: enabled)` `[C5]` |
| Mark outgoing pages `inert` and manage focus on route change `[C5]` | Let screen readers tab into a page that is animating out |
| Animate transform/opacity; FLIP for layout `[Convention, C12]` | Animate width, height, top or left on many elements |
| Preload media before starting scroll scenes `[C3]` | Start a scene that jumps when images arrive |
| Check contrast on tone-based hierarchy: R0's 48.6% black is about 3.8:1 and its 26.7% is far lower, both under 4.5:1 for body text `[R0]` | Copy alpha values from inspiration sites without measuring them |
| Offer pause for auto-moving content over 5s `[Convention, WCAG 2.2.2]` | Autoplay marquees and loops without controls |

## Copy (it affects how templated a design feels)

| Do | Don't |
|---|---|
| Name things by what users understand; use active, specific CTAs ("Save changes") `[Skill]` | Write "Submit", "Learn more →" everywhere, or vague marketing filler |
| Keep one action's name through the flow (Publish → "Published") `[Skill]` | Rename the same action across screens |
| Make empty states an invitation with one action `[R6]` | Write "Nothing here yet!" with no next step |
| Errors: say what happened and how to fix it `[Skill]` | Apologise vaguely |
