# Design knowledge base

This is the reference material behind the three skills in this plugin. It's research-backed guidance for building distinctive, considered interfaces instead of generic templated UI. It was built on 2026-12-08 from recent.design, Behance Motion and Codrops.

The skills (`../skills/`) hold the workflow and the rules that always apply, and point to the sections here. You rarely need to read these files from start to finish. See the [plugin README](../README.md) for installation.

## Files

### Core references, one per skill

| File | Use it for |
|---|---|
| [saas-design-directions.md](saas-design-directions.md) | **visual-design.** Five design directions for enterprise SaaS, shown on one access-review console: D1 Ledger, D2 Instrument, D3 Trust Bands, D4 Workspace and D5 Briefing. Each comes with tokens and measured contrast, type, density, a wireframe, motion, strengths, weaknesses and when to use it. |
| [animation-guidelines.md](animation-guidelines.md) | **motion-design.** The one home for motion numbers: duration, exit and easing tokens, stagger, transitions, scroll, micro-interactions, choreography, the M01–M18 spec table, reduced motion and the performance budget. |
| [frontend-effects-library.md](frontend-effects-library.md) | **frontend-effects.** 39 techniques (sections A–H plus Z), each with implementation, dependencies, browser support, performance and accessibility, followed by a coverage map and a "not covered" list. |
| [tokens/](tokens/) | `motion-tokens.css` and `motion-tokens.json` are the motion tokens as code, including reduced-motion overrides. `check-tokens.mjs` (Node 18+) checks that the CSS, the JSON, the guideline tables and the motion-design skill agree. |
| [showcase/directions.html](showcase/directions.html) | All five directions rendered with the same fictional data, plus a switch to compare them. |
| [showcase/effects.html](showcase/effects.html) | Live CSS and Web Animations demos of the tokens, enter and exit, route change, hover with focus parity, SVG, scroll-driven animation and component interactions. It uses no libraries and respects reduced motion, with a switch to preview full motion. |

### Foundations

| File | Use it for |
|---|---|
| [design-reference-library.md](design-reference-library.md) | All 60 references (C1–C15, G1, B1–B11, R0–R17, W1–W15). Each has a source URL plus effectiveness, principles, animation, implementation, use cases, performance and accessibility notes. |
| [visual-design-principles.md](visual-design-principles.md) | Composition, typography, colour, layout, surfaces, SaaS and dashboard guidance |
| [motion-design-principles.md](motion-design-principles.md) | Why motion works: purpose, easing, choreography, continuity, restraint |
| [design-dos-and-donts.md](design-dos-and-donts.md) | Quick do and don't tables, including generic-AI tells |
| [design-skills-playbook.md](design-skills-playbook.md) | Step-by-step procedures for 10 capabilities, from enterprise SaaS UI to avoiding generic patterns |
| [quality-checklist.md](quality-checklist.md) | A pre-delivery checklist with concrete tests |

### Research notes

| File | Contents |
|---|---|
| [research-notes/behance-frame-analysis.md](research-notes/behance-frame-analysis.md) | Frame-by-frame measurement of 24 Behance GIFs (B10, B11): method, tables and limits |
| [research-notes/browser-support-notes.md](research-notes/browser-support-notes.md) | Baseline and browser-compat data, fetched 2026-12-08, behind every support claim in the effects library |

The other raw notes are **not published**: the recent.design posts, the live-site captures, the Behance project notes, and the Codrops article and source-code notes. They quote third-party text and code verbatim. Every reference keeps its source URL in `design-reference-library.md`, so each claim can still be traced to its source.

## Evidence labels

- `[C5]`, `[R3]` and similar mean the claim was observed in that reference (see the library).
- `[Convention]` means established practice that doesn't come from these sources.
- `[Skill]` means Anthropic's frontend-design skill guidance. It's a separate source, not research.
- *Inferred* and *Suggested* mark the author's own interpretation or implementation proposal.

## Limits

- **No video was watched.**
  - Behance hero films were not analysed.
  - The 24 GIF modules of two projects (B1, B2) were decoded frame by frame (B10, B11). They support curve **shape classes** and **rhythm** only; no bezier values or UI durations come from Behance.
  - The other seven Behance projects are concept-only.
- **recent.design posts were seen as one poster frame each.**
  - Motion was known only from captions.
  - Linked posts on X and aave.com were not studied.
  - 14 live sites from recent.design's Websites section were captured instead (W1–W14). Each got automated font and colour extraction plus one above-the-fold screenshot; W3 only showed its preloader.
  - W15 is a poster only.
- **Codrops: articles plus source code, but no running demos.**
  - Source was read for G1 and in a code pass covering C2, C3, C5, C6, C8, C13, C14 and C15.
  - Lockfiles weren't read, so dependency versions are package.json ranges unless marked `[banner]` or `[pinned]`.
- **Thin evidence for enterprise dashboards and data tables.** Most of that guidance is labelled `[Convention]`. Of the ten second-pass sites (W6–W15), only four (W6–W9) are true enterprise or B2B products.
- **Timings:**
  - The research-backed timings come from Codrops source.
  - Stagger values inside scrubbed timelines are relative proportions, not seconds.
  - The token values themselves are conventions, chosen to fit those observations.
- **Browser support** is a snapshot. It comes from webstatus.dev and MDN browser-compat-data, fetched 2026-12-08, not from testing in each browser, and it will age. Items the data didn't settle are flagged in the effects library.
- **Showcases** were checked only in Chromium, with reduced motion both on and off. In `directions.html`, the crossfade and the KPI count-up were not observed animating. Neither page was tested in Firefox or Safari. `directions.html` loads Google Fonts, so offline it falls back to system fonts.
- **Scope:** this is UI and motion guidance for building interfaces. It doesn't cover UX research, information architecture or usability testing.

## Keeping it consistent

1. Edit motion numbers in `animation-guidelines.md` first.
2. Update `tokens/` and `../skills/motion-design/SKILL.md` to match.
3. From the plugin root, run:

```
node design-knowledge/tokens/check-tokens.mjs
```
