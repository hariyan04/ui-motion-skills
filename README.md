# ui-motion-skills

Research-backed UI and motion guidance for building interfaces with [Claude Code](https://code.claude.com). It's three skills that Claude uses on its own when you design, style or animate a UI, backed by a knowledge base it reads as needed.

> **Status: v0.1, early.** The guidance is written and checked for internal consistency. It hasn't yet been measured against Claude's output without the skills. The plugin install below follows Claude Code's plugin docs but hasn't been run end to end yet; if it fails, use the manual install and please open an issue. Feedback and test results are welcome.

## What's inside

| Skill | Claude uses it when you… | What it brings |
|---|---|---|
| **visual-design** | Design, restyle or review a screen, component, dashboard, table or landing page, or say "make this look less generic" | A design workflow; rules for contrast, type, spacing and states; a list of generic AI-design tells; five enterprise-SaaS directions (D1–D5) with measured contrast |
| **motion-design** | Add or change any animation, transition, hover feedback or duration | Duration and easing tokens with reduced-motion values; stagger and choreography rules; an 18-pattern motion spec (M01–M18) |
| **frontend-effects** | Write the code for an effect: CSS, View Transitions, GSAP, ScrollTrigger, SVG, scroll-driven CSS, FLIP, dialogs | 39 techniques, each with implementation, dependencies, browser support, performance and accessibility notes |

**Also included:**
- [`design-knowledge/`](design-knowledge/): the full references, 60 annotated sources, a quality checklist, motion tokens as CSS and JSON, and two live showcase pages.
- [`templates/CLAUDE-snippet.md`](templates/CLAUDE-snippet.md): an optional block for your project's `CLAUDE.md`.

**Defaults the skills follow:**
- Respect the existing codebase: extend its tokens, components and animation stack.
- No animation without a job.
- No decorative gradients, glassmorphism or extra cards.
- Every animation has a reduced-motion path.
- Usability comes before effects.

## Who it's for

- **Developers and design engineers** who build UI with Claude Code and want consistent, accessible, less generic output.
- **Designers who prototype in code** with Claude Code.

It is **not** a UX research toolkit: there's no user research, information architecture or usability testing. It doesn't work inside Figma.

## Install

### As a plugin (recommended)

Inside Claude Code:

```
/plugin marketplace add hariyan04/ui-motion-skills
/plugin install ui-motion-skills@ui-motion-skills
```

Or from a terminal:

```
claude plugin marketplace add hariyan04/ui-motion-skills
claude plugin install ui-motion-skills@ui-motion-skills
```

The skills are namespaced as `ui-motion-skills:visual-design`, `ui-motion-skills:motion-design` and `ui-motion-skills:frontend-effects`.

### By hand

Copy the skills and the knowledge base side by side, so each skill finds the knowledge base at `../../design-knowledge/`:

```
your-project/.claude/
├── skills/
│   ├── visual-design/SKILL.md
│   ├── motion-design/SKILL.md
│   └── frontend-effects/SKILL.md
└── design-knowledge/
```

Use `~/.claude/` instead of `your-project/.claude/` to make the skills available in every project.

### Optional: keep the rules always in view

Skills load when a task matches their description. To keep the core rules in view on every task, append [`templates/CLAUDE-snippet.md`](templates/CLAUDE-snippet.md) to your project's `CLAUDE.md`.

## Try it

- "Restyle the settings page so it looks less templated."
- "Add an entrance animation to the toast and a hover state to the table rows."
- "Add a page transition between the list and detail views, and make sure it works with reduced motion."
- "Which direction fits an admin console for compliance officers?"

## How it was built, and its limits

The guidance comes from a study of recent.design, Behance Motion and Codrops on 2026-12-08:
- **Codrops:** articles and source code.
- **recent.design:** posts and live sites.
- **Behance:** project pages, plus 24 motion GIFs measured frame by frame.

Every claim is labelled with its evidence: `[C5]`, `[R3]` and similar mean observed in a reference, and `[Convention]` means established practice. The main limits:

- **No video was watched.** Behance supports curve shapes and rhythm only. The bezier values and stagger timings are conventions.
- **Evidence for dashboards and data tables is thin.**
- **Browser support is a snapshot** from webstatus.dev and MDN browser-compat-data, fetched 2026-12-08. It will age.
- **Narrow testing:** the showcase pages were tested in Chromium only.

[`design-knowledge/README.md`](design-knowledge/README.md) has the full list. The raw research notes aren't published because they quote third-party text and code; every reference keeps its source URL.

## Showcase

Open these pages in a browser:
- [`design-knowledge/showcase/directions.html`](design-knowledge/showcase/directions.html): the five directions on one screen.
- [`design-knowledge/showcase/effects.html`](design-knowledge/showcase/effects.html): live motion demos.

## Contributing

Issues and pull requests are welcome, especially:
- before-and-after comparisons of Claude's output with and without the skills;
- corrections to browser-support data;
- evidence for or against a `[Convention]` value.

If you change a motion number, edit `design-knowledge/animation-guidelines.md` first, then run:

```
node design-knowledge/tokens/check-tokens.mjs
```

## License

[MIT](LICENSE). The knowledge base cites and describes third-party work for reference; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). This project isn't affiliated with Codrops, Behance, recent.design or any site or library it mentions.
