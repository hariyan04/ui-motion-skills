---
name: visual-design
description: Research-backed visual design rules for building interfaces, covering layout, typography, colour, spacing, density, states, a list of generic AI-design tells to avoid, and five enterprise-SaaS design directions with measured contrast. Use this skill whenever you design, build, restyle or review any screen, page, component, dashboard, data table, form, empty state, landing page or design system. That includes choosing colours, typefaces, spacing, density, radius or layout, and vague asks such as "make this look more professional", "polish the UI", "it looks generic" or "redesign this page", even if the user never says "design". For animation timing use the motion-design skill, and for effect code use frontend-effects.
---

# Visual design

**Reference files.** This skill ships with a knowledge base at `${CLAUDE_PLUGIN_ROOT}/design-knowledge/`. If that path shows up unsubstituted (the skill was copied by hand rather than installed as a plugin), the folder is `../../design-knowledge/` relative to this skill's directory. Below, `design-knowledge/...` means that folder.

This skill is the short version: how to work, and the rules that always apply. The files hold the detail, the evidence and the reasoning. Open the section you need rather than whole files.

## Defaults

These apply unless the user or the project says otherwise:

- Learn principles; never copy a website's look or brand.
- Avoid unnecessary gradients and glassmorphism.
- Avoid excessive cards and decorative elements.
- Never trade usability for a visual effect.
- **Respect the existing application's architecture.** Extend its tokens, components and CSS approach. Don't introduce a parallel design system.

## Workflow

1. **Read the existing app first.** Find its colour and type tokens, component library, CSS approach (plain CSS, CSS modules, Tailwind, CSS-in-JS) and theme files. If the app already has an identity, use the directions below as a vocabulary to borrow from, not as a reskin. Changing an established identity is the product owner's decision, so ask before proposing one.
2. **Name the subject, the audience and the screen's primary job** in one sentence each. Distinctive choices come from the subject's world, not from a generic SaaS look.
3. **Pick a direction** with the table below, then read only that direction's section in `design-knowledge/saas-design-directions.md`. Each section gives tokens with measured contrast, type, density, a wireframe, motion and when not to use it.
4. **Write a compact plan before code:**
   - 4–6 named colours as hex
   - typefaces and their roles
   - an ASCII layout sketch, with alignment
   - 2–3 principles for this screen
5. **Review the plan for generic defaults** (see "Generic tells" below) and revise any part that would come out the same for any similar product.
6. **Build, take a screenshot, critique** against "Definition of done", and remove one decorative element before you call it finished.

## Choosing a direction

| If the main user is… | Start from | What it looks like |
|---|---|---|
| An expert who reviews daily | **D1 Ledger** | Monochrome, high density (32 px rows, 13 px body), hairlines, no containers, one functional blue, 4 px radius |
| An analyst or admin who watches status | **D2 Instrument** | Neutral chrome; colour only in data (health strip, inline micro-charts), 40 px rows, 6 px radius |
| A regulated buyer (finance, health, government) | **D3 Trust Bands** | Navy and mint fills that define zones, large KPI figures, 44 px rows, 8 px radius |
| An occasional reviewer, such as a line manager | **D4 Workspace** | Friendly queue and detail pane, low density (56 px rows, 15 px body), one blue, 12 px radius |
| An executive or auditor | **D5 Briefing** | Dark, an editorial serif headline that summarises status in a sentence, big numerals over a ranked list |

- **Combinations that work:** D4 for reviewers and D1 for admins, sharing tokens. D5 as a landing screen that links into D1 or D2.
- **Combinations that fail:** D3's colour zones with D2's semantic data colour (too many colour roles). D5's display type at D1's density.
- **See them rendered:** `design-knowledge/showcase/directions.html` shows all five on the same data.

## Rules that always apply

**Colour and contrast**
- Body text is at least 4.5:1. Large text, icons and component boundaries are at least 3:1. Measure alpha-tinted greys, because they often fail: a 48.6% black secondary text measured about 3.8:1.
- Colour never carries meaning alone. Pair it with a word, an icon or a shape.
- Use neutrals plus one accent family. The accent marks action, focus or the active state.

**Type**
- One family, or two that are clearly distinct.
- A 5–7 step scale: ratio about 1.2 for apps, 1.25–1.333 for marketing.
- Tabular figures for numbers in tables and KPIs.
- Line length up to about 80 characters.
- Separate secondary information by tone before adding another weight.

**Space and layout**
- A 4 or 8 px base scale with few steps (4, 8, 12, 16, 24, 32, 48, 64, 96).
- Space between groups is visibly larger than space within groups.
- Align to a few strong edges.
- On mobile, rethink the interaction rather than just stacking.

**Structure and states**
- One primary action per view.
- Every view has empty, loading, error and success states.
- The active navigation item uses redundant cues: tone, an indicator and `aria-current`.

**Tables and dashboards** (the evidence here is thin, so most of these rules are conventions)
- Text left, numbers right, tabular figures.
- Sticky header, sortable columns with a visible sort state, 36–44 px rows with a density toggle.
- One highlighted chart series, direct labels, and a table fallback.

## Generic tells: justify or replace

- A cream background with a serif and a terracotta accent. Black with a single acid-green accent. Broadsheet hairlines everywhere.
- Identical rounded cards with the same grey shadow. One radius on everything. Gradient washes as decoration.
- An all-caps tracked eyebrow over every heading. "A · B · C" meta strings. "→" on every link. Monospace for small labels by default.
- One accented word per headline. 01/02/03 markers on content that isn't a sequence.
- Fade-up on every section. A hover lift on every card.
- Copy such as "Submit", "Learn more" or "Unlock the power of…". Buttons say exactly what happens, and the action keeps the same name throughout the flow.

## Where to look

| Task | Open |
|---|---|
| Composition, type, colour, surfaces, dashboards in depth | `design-knowledge/visual-design-principles.md` (sections 1–7) |
| A direction's tokens, contrast pairs and wireframe | `design-knowledge/saas-design-directions.md`, the D1–D5 section |
| Quick do and don't tables | `design-knowledge/design-dos-and-donts.md` |
| Step-by-step procedure for SaaS UI, type, spacing, dashboards | `design-knowledge/design-skills-playbook.md` (sections 1–4 and 10) |
| A real-world example behind a rule (`[R3]`, `[W9]` and so on) | `design-knowledge/design-reference-library.md` |
| Pre-delivery checks | `design-knowledge/quality-checklist.md` |

## Definition of done

Run `design-knowledge/quality-checklist.md` sections 1–4, 6, 7, 9 and 10. At minimum:

- **Squint test:** blur the screenshot. The most important element is still the most visible, and there is only one.
- The primary action can be found within about 2 seconds.
- Every spacing value comes from the scale. More than about 8 distinct values means the scale is leaking.
- The colour list matches the plan. Contrast pairs are measured, not guessed.
- **Keyboard pass:** every interactive element has a visible `:focus-visible` state.
- Checked at 360, 768, 1024 and 1440 px widths.
- No generic tell remains without a stated reason.

## Being honest about evidence

The knowledge base labels its claims. `[C#]`, `[R#]`, `[W#]` and `[B#]` mean the claim was observed in that reference. `[Convention]` means established practice, not research. *Suggested* means a proposal. Keep those distinctions when you explain a choice to the user, and don't present a convention as a research finding. The research limits are listed in `design-knowledge/README.md`.
