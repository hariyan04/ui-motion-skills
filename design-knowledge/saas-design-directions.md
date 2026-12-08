# Five Design Directions for Enterprise SaaS

These directions were developed from the recent.design study. Each one is a complete visual system: palette, type, density, layout and motion personality. They are not just five palettes on the same layout.

All five are shown on **the same screen**, so the comparison is fair: an **access-review console**. In identity governance, a reviewer works through a queue of "who has access to what" decisions: approve, revoke or escalate. The screen is dense and repetitive and mistakes are costly, which is typical of enterprise work.

A live rendering of all five is in [`showcase/directions.html`](showcase/directions.html).

## Evidence and limits

| What it rests on | IDs | Limit |
|---|---|---|
| Live SaaS/B2B sites from recent.design/websites | W1, W4, W6–W15 | Only W6 AuthKit, W7 Mixpanel, W8 Mintlify and W9 Increase are true B2B products. The rest are prosumer apps (W11–W13), a corporate hub (W10), a VC firm (W14) or a microsite (W15, poster only). Each site was seen above the fold only. |
| Interface component posts | R3, R4, R6, R16, R17 | Posters only. The Interface feed had no full dashboards, tables or settings pages. |
| Earlier recent.design study | R0–R15, W1–W5 | See `design-reference-library.md` |
| Contrast ratios | — | Computed with the WCAG 2.x formula for every text pair listed. *Extracted* hex values came from automated extraction and may be wrong where noted in the notes. |

The structural ideas behind each direction are taken from the sites. Their **application to a dense console is my design work** (labelled *Suggested* where it matters). None of the sites showed an enterprise console at page scale.

**Cross-site facts these directions build on** (from the raw site notes, which are not published because they quote site copy):
- 8 of 9 live sites are light.
- Near-black is the usual CTA colour (W7, W8, W10, W12).
- Chromatic colour goes in the backdrop or illustration, not the chrome.
- Product UI is shown real and legible.
- Radius is "small or pill, rarely between".
- Every site but one uses a named, non-system typeface.

## Comparison at a glance

| | D1 Ledger | D2 Instrument | D3 Trust Bands | D4 Workspace | D5 Briefing |
|---|---|---|---|---|---|
| Cluster | Monochrome precision | Product-forward, colour only in data | Fintech colour-blocked | Friendly productivity | Editorial statement |
| Mode | Light | Light | Light with navy bands | Light | Dark |
| Density | **High**: 32 px rows, 13 px body | Medium-high: 40 px rows, 14 px | Medium: 44 px rows, 14 px | **Low**: 56 px rows, 15 px | Low at the top, medium below |
| Main structure | Full-width table, hairlines, no containers | Health strip and table with inline micro-charts | Coloured zones: navy rail, mist summary band, white work area | Queue list and detail pane (inbox) | Narrative headline and big numerals over a ranked list |
| Colour strategy | Black and grey, plus one functional blue for focus and selection | Neutral chrome; a semantic data ramp carries all colour | Two brand colours as fills that define regions | One friendly blue plus one soft tint | Monochrome dark, plus semantic colours only |
| Type | One grotesk family (Geist), tabular figures | Instrument Sans | Manrope, large KPI figures | System UI stack | Newsreader (serif display) + Public Sans |
| Radius | 4 px | 6 px | 8 px | 12 px and pills | 2 px |
| Motion personality | Almost none: micro only | Data transitions: counts and bars | Zone and route transitions | Friendlier medium-duration responses | One choreographed load moment |
| Best user | Expert, daily operator | Analyst or admin who scans status | Regulated buyer: finance, health, government | Occasional reviewer (line managers) | Executive or auditor reading a summary |

---

## D1 — Ledger (monochrome precision)

**Idea:** the interface disappears so that the data is the design. Black text on white, hierarchy built only from weight, size and spacing. Colour has *one* job: showing where you are (focus, selection).

**Evidence:**
- W8 Mintlify: near-black CTA, 4 px radius, character kept out of the chrome.
- W12 Aside: all chrome in ink.
- W10 Block: the extreme. #000 on #FBFBFB, whitespace does all the work.
- W1 Interfere: 13 px body, #646464 secondary text, hairline-ring shadow.
- R0: dense lists with secondary text in grey (but R0's 48.6% alpha fails contrast; see below).

**Tokens:**

| Role | Hex | Contrast |
|---|---|---|
| Paper | `#FFFFFF` | — |
| Ink (text, primary button) | `#000000` | 21:1 on paper |
| Muted text | `#5E6166` | 6.22:1 on paper; 5.71:1 on surface-2 |
| Surface-2 (header row, hover) | `#F5F5F6` | — |
| Hairline (dividers only) | `#E3E4E6` | 1.27:1, decorative only. **Input borders use `#8A8D93`** (3:1 rule for UI components) |
| Focus / selection | `#1F4FD1` | 6.78:1 |
| Danger text | `#B42318` | 6.57:1 |
| Warning text | `#8A5A00` | 5.93:1 |

- **Type:** Geist for everything (W4 uses Geist), with `font-variant-numeric: tabular-nums` on numbers. Scale: 13 / 15 / 20 / 28. Weights 400 / 500 / 600.
- **Density:** 32 px rows, 8 px cell padding, 4 px base unit (as on 7 of 9 sites).
- **Elevation:** none on the page. Popovers get a hairline ring and one soft shadow (the W1 pattern).

```
┌────┬──────────────────────────────────────────────────────────────┐
│logo│ Access reviews / Q4 certification            [Search…] [▣]   │
│    ├──────────────────────────────────────────────────────────────┤
│nav │ 214 open   38 high risk   Due Fri 12 Dec        [Bulk ▾]     │
│    │──────────────────────────────────────────────────────────────│
│    │ ☐ Person        System        Access         Last used  Risk │
│    │ ☐ Dana Okafor   Salesforce    Admin          94 d ago   High │
│    │ ☐ Luis Ferreira AWS prod      PowerUser      2 d ago    —    │
│    │ … 32px rows, hairline separators, no cards …                  │
└────┴──────────────────────────────────────────────────────────────┘
```

- **Layout:** left aligned. A full-width table is the page. A summary line of counts sits in body type (no KPI cards). Keyboard-first: `j/k` to move, `a`/`r` to approve or revoke (*Suggested*).
- **Motion:** M07 hover, M11 stepped selection, M03 crossfade. No entrance animation on the table.

**Strengths:**
- The highest information density of the five. Experts can review hundreds of rows with little eye travel.
- Accessible by construction: two text colours, both well above 4.5:1. Colour never carries meaning alone, because risk is also a word.
- Easy to theme, white-label and extend. Almost nothing in it can go out of style.
- Very fast to build and render: no images, gradients or shadows.

**Weaknesses:**
- Low memorability. It can look like every other dev tool and does nothing for the brand.
- Hierarchy depends on discipline. One careless bold or colour breaks it, because nothing else carries emphasis.
- Can feel cold and intimidating to occasional users.
- High density needs careful touch targets on tablets: 32 px rows are below 44 px, so a "comfortable" density switch is needed.

**Use when:** expert operators, dev tools, high-volume admin work. **Avoid when:** first-time or occasional users, or when the brand must feel warm.

**Stock-look check:** close to "broadsheet hairlines". It avoids that look with 4 px radius (not 0), no multi-column newspaper grid, and black used as true black instead of tinted near-black.

---

## D2 — Instrument (product-forward, colour lives in the data)

**Idea:** the chrome is neutral and *all* colour is data. Each row carries a tiny chart of its own state: a usage sparkline and a pixel-grid "last 12 weeks" glyph. The page opens with a health strip that answers "how bad is it?" before any reading.

**Evidence:**
- W7 Mixpanel: a neutral ink chrome; colour only in the charts and the backdrop.
- W6 AuthKit: real product as the hero, with one accent.
- R4 toasts: a pixel-grid status glyph inside a component, with semantic colour on numbers only.
- R16 Position Health: one metric, one bar, a semantic ramp, plain-language status.
- R15 contributions graph.

**Tokens:**

| Role | Hex | Contrast |
|---|---|---|
| Canvas | `#F6F7F9` | — |
| Surface (table) | `#FFFFFF` | — |
| Ink | `#1B2230` | 14.86:1 on canvas |
| Muted | `#596273` | 6.14:1 on surface, 5.73:1 on canvas |
| OK (text) / fill | `#16855A` / `#1F9D6B` | 4.63:1 text; 3.45:1 fill (meets 3:1 for graphics) |
| Watch (text) / fill | `#9A6A00` / `#E0A526` | 4.73:1 text; **fill 2.19:1, below 3:1**, so every amber mark must also have a label or shape |
| Risk (text) / fill | `#C93838` / `#D64545` | 5.11:1 / 4.38:1 |
| Info | `#3461D1` | 5.56:1 |

- **Type:** Instrument Sans. Scale: 12 (axis labels) / 14 / 16 / 24 / 32 (health numbers). Tabular figures.
- **Density:** 40 px rows. Micro-charts are 16 px tall, sitting in the row.
- **Elevation:** surfaces are separated by 1 px `#E6E8EC` and the canvas colour, not by shadows.

```
┌──────────────────────────────────────────────────────────────────┐
│ Access reviews            Q4 certification · due Fri   [Export]  │
├──────────────────────────────────────────────────────────────────┤
│ HEALTH  ████████████░░░░░░  62% reviewed   38 high  12 overdue   │
│         ▁▂▃▅▆▇ burn-down        by system: SF ▮▮▮ AWS ▮▮ GH ▮    │
├──────────────────────────────────────────────────────────────────┤
│ Person        System     Access     Usage(90d)   Signals    Risk  │
│ Dana Okafor   Salesforce Admin      ▁▁▁▁▁▁▁▁     ▪▪▫▫▪▫     ● High│
│ Luis Ferreira AWS prod   PowerUser  ▃▅▆▇▅▆▇▇     ▪▪▪▪▪▪     ○ Low │
└──────────────────────────────────────────────────────────────────┘
```

- **Layout:** a full-width health strip (one row, not a grid of KPI cards), then the table. Filters are chips derived from the strip: clicking a segment filters the table (*Suggested*).
- **Motion:** M12 KPI count on data refresh. Bars animate their width on first load only. M14 is not used. Data transitions use `--ease-out`.

**Strengths:**
- The strongest "information scent": problems are visible before reading, and the eye goes straight to red.
- Shows the product's analytical value. This is the right direction when insight *is* the product (W7's pitch).
- Inline micro-charts replace whole drill-down screens, which saves clicks.
- Neutral chrome stays calm even when the data is alarming.

**Weaknesses:**
- Semantic colour overload. When everything has a colour, nothing stands out. Needs strict rules on which states get colour.
- Colour-vision deficiency: green and red ramps need shape or label backup. The amber fill fails 3:1 against white.
- Micro-charts are expensive to design well and easy to make meaningless. Each needs a defined question it answers.
- Easily drifts into the "card-kit dashboard" stock look if the health strip gets split into cards.

**Use when:** monitoring, analytics, security posture, any product where status at a glance matters. **Avoid when:** the data is sparse or mostly text.

---

## D3 — Trust Bands (fintech colour-blocked)

**Idea:** big flat colour zones carry the structure. A navy rail means "navigation". A mist band means "summary, read-only". White means "your work". Mint is used *as a fill with navy text*, never as text. Large figures give the summary weight.

**Evidence:**
- W9 Increase: navy `#1A2B3B` and mint `#31F2BF` extracted; mist `#EDF1F5` as the theme-color meta; a hard trust ladder (badge, then logos, then KPI figures); a strong grid; 8 px radius.
- The cluster interpretation from the SaaS notes (a signal of dependable infrastructure aimed at regulated buyers).

**Tokens:**

| Role | Hex | Contrast |
|---|---|---|
| Navy (rail, headings) | `#10243A` | White on navy 15.72:1 |
| Ink | `#1A2B3B` | 14.46:1 on white |
| Mint (fills only) | `#31F2BF` | Navy text on mint 10.92:1. **Mint on white is 1.44:1, so mint is never used for text or thin lines on white** |
| Mist (summary band) | `#EDF1F5` | Slate on mist 5.65:1 |
| Slate (secondary text) | `#4E6172` | 6.41:1 on white. W9's extracted `#687887` measures 4.54:1, a bare pass, so it is darkened here for margin |
| Rail muted text | `#9FB3C8` | 7.31:1 on navy |

- **Type:** Manrope (a geometric grotesk standing in for W9's TT Interphases Pro, which is commercial). Large figures at 40 px weight 600 in the band. 14 px body.
- **Density:** 44 px rows; 16 px band padding; 8 px radius on buttons and inputs.
- **Elevation:** none. The zones do the layering.

```
┌────────┬─────────────────────────────────────────────────────────┐
│▓▓NAVY▓▓│ ░░░░░░░░░░░░░░░░░░ MIST SUMMARY BAND ░░░░░░░░░░░░░░░░░░ │
│ rail   │  214          38             12            Fri 12 Dec    │
│ ▸ Revs │  open         high risk      overdue       deadline      │
│   Pol. │  [▮ mint: Start high-risk review]                        │
│   Rpts ├─────────────────────────────────────────────────────────┤
│        │ WHITE WORK AREA: table, 44px rows, 8px controls         │
│ (white │ Person · System · Access · Owner · Last used · Decision │
│  text) │                                                         │
└────────┴─────────────────────────────────────────────────────────┘
```

- **Layout:** a three-zone grid. The summary band is the single place where big figures are allowed. The primary action is the only mint element on screen.
- **Motion:** M04 route change. The band figures use M12 once per visit. Zone colours never animate.

**Strengths:**
- Instant wayfinding: the user always knows which zone they are in, even on a projector or in a screenshot.
- Signals stability and seriousness, which helps regulated buyers (finance, health, public sector) and procurement reviews.
- The single mint CTA gives very clear hierarchy, with no competing calls to action.
- Large figures make the summary easy to report upward.

**Weaknesses:**
- Heavy. Large colour fields tire the eyes over a full working day, and the navy rail takes about 220 px.
- Brand colours become structural, so a rebrand or white-label means redesigning the layout.
- Mint's contrast traps: it is unusable as text or as thin lines on white, so designers need guardrails.
- The KPI-band pattern invites vanity numbers. Every figure must link to a filtered view.

**Use when:** fintech, compliance, any buyer whose first question is "can we trust you?". **Avoid when:** a white-label product, or tools used 8 hours a day.

**Stock-look check:** avoids the "big number + label + gradient accent" hero, because the figures sit in a flat band with no gradient and each one is a link.

---

## D4 — Workspace (friendly productivity)

**Idea:** most access reviewers are *not* experts. They are managers doing this once a quarter. So it is built like an inbox: one decision at a time, with context right next to it. Generous spacing, rounded surfaces, one friendly blue, and plain language throughout.

**Evidence:**
- W11 Amie: Inter, `#11A8FF`, 12 px radius, `#5C5C5C` text, blush secondary `#FBEBE9`.
- W13 Paste: system-ui, iOS blue `#0A84FF`, pills, very clear hierarchy.
- W12 Aside: one CTA only.
- R6 Interactive empty state: line illustration plus one primary action.
- R3 Morphing tooltips: a variant family.

**Tokens:**

| Role | Hex | Contrast |
|---|---|---|
| Background | `#FAFAFA` | — |
| Surface | `#FFFFFF` | — |
| Ink | `#1D1D1F` | 16.12:1 |
| Muted | `#5C5C5C` | 6.41:1 (W11's value) |
| Blue (primary) | `#0A6CDB` | White text on it 5.02:1. **W11's `#11A8FF` gives white text only 2.6:1 and W13's `#0A84FF` only 3.65:1. Both fail 4.5:1 for button labels, so the blue is darkened here** |
| Blush (context highlight) | `#FBEBE9` | Ink on blush 14.56:1 |

- **Type:** the system UI stack (W13), so it feels native on every operating system. Scale: 13 / 15 / 18 / 24. Sentence case everywhere.
- **Density:** 56 px queue items; 24 px panel padding; 12 px radius on panels; pill buttons.
- **Elevation:** the detail pane is one raised surface with a soft shadow. Nothing else is raised.

```
┌──────────────────────────┬───────────────────────────────────────┐
│ Your reviews       14 left│  Dana Okafor has Admin in Salesforce │
│ ┌──────────────────────┐ │  Last used 94 days ago.               │
│ │● Dana · Salesforce   │ │  ┌ Why you're seeing this ──────────┐ │
│ │  Admin · 94 days     │◀│  │ Admin rights unused for 90+ days │ │
│ └──────────────────────┘ │  └──────────────────────────────────┘ │
│   Luis · AWS prod        │  Teammates with this access: 2 of 9   │
│   Priya · GitHub org     │                                       │
│   …                      │  ( Keep access )  ( Remove access )   │
└──────────────────────────┴───────────────────────────────────────┘
```

- **Layout:** a queue on the left and one decision on the right. Every decision has a "why you're seeing this" box. Actions use full verbs ("Keep access" / "Remove access", not "Approve/Revoke").
- **Motion:** M01 for the detail pane on each new item (medium, ease-out). M02 when an item leaves the queue. A progress count ("14 left") updates with M12.

**Strengths:**
- The best fit for occasional, non-expert users. It reduces wrong decisions by showing context at the moment of choice.
- Friendly and approachable, so adoption is less painful. Also suits self-serve, product-led growth.
- One decision at a time lowers cognitive load and makes good keyboard flows (next, previous) easy.
- The system font means no font loading and a native feel.

**Weaknesses:**
- The lowest density: experts reviewing 500 rows will find it slow. It needs a table view for power users.
- Can read as "consumer" or lightweight to enterprise procurement (the notes flag this for W11 and W13).
- Rounded corners and a bright blue are very common, so the brand has little that is its own.
- The detail pane needs real "why" data. Without it, the direction is just whitespace.

**Use when:** occasional workflows (reviews, approvals, onboarding), product-led growth, mixed-skill audiences. **Avoid when:** bulk operations or monitoring.

---

## D5 — Briefing (editorial statement, dark)

**Idea:** the first screen reads like the opening of a report. One sentence in large serif states the situation, with the key numbers *in the sentence*. Below it, a ranked list of what matters most. Detail sits further down. It is built for people who need to understand, not operate.

**Evidence:**
- W14 Topology: 180 px against small labels, extreme scale contrast; text `#E4E2D8`.
- W15 1Password Future: a dark, illustrative scrolling narrative that explains complexity.
- The Interface posts (R3, R4, R6, R17) are 4 of 5 dark and minimal.
- W2 Shopify Design: a 220 px display face.

**Tokens:**

| Role | Hex | Contrast |
|---|---|---|
| Canvas | `#14161B` | — |
| Surface | `#1D2028` | — |
| Text | `#ECEAE4` | 15.04:1 on canvas |
| Muted | `#A3A8B3` | 7.59:1 on canvas, 6.83:1 on surface |
| Rule | `#2E333D` | 1.43:1, decorative only |
| Amber / Red / Green (semantic only) | `#E8B04A` / `#F28B82` / `#6CCF9F` | 9.26 / 7.58 / 9.53 on canvas |

- **Type:** Newsreader (serif) for the summary sentence and the large figures (40–56 px); Public Sans for everything else (14 px). Serif text gets more line-height (1.25 at display size, 1.6 in prose).
- **Density:** sparse top third, medium list (48 px rows), 2 px radius.
- **Elevation:** none. Sections are separated by space and rules.

```
┌──────────────────────────────────────────────────────────────────┐
│  Q4 certification                                                │
│                                                                  │
│  38 people hold high-risk access they                            │
│  haven't used in 90 days. 12 reviews                             │
│  are overdue, and the deadline is Friday.       (serif, 48px)    │
│                                                                  │
│  Most urgent ──────────────────────────────────────────────────  │
│  1  Salesforce admin, unused 94 days       Dana Okafor    Review  │
│  2  AWS prod PowerUser, owner left company Luis Ferreira  Review  │
│  3  …                                                            │
│  ──────────────────────────────────────────────────────────────  │
│  By system    By manager    Full table ↓                         │
└──────────────────────────────────────────────────────────────────┘
```

- **Layout:** a left-aligned single column, about 72 ch for the sentence, with a 12-column grid below. Numbering is used *only* because the list really is a ranking.
- **Motion:** one choreographed moment per visit. The sentence fades in and its numbers count up (M01 + M12, ≤ 700 ms in total). Nothing else moves.

**Strengths:**
- The fastest route to understanding, for executives, auditors, and anyone opening the product once a month.
- The most memorable and distinctive of the five; works as a brand statement and screenshots well into reports.
- The sentence summary is also an accessibility win: a screen reader gets the whole situation in one sentence.
- Dark mode is often expected by security and dev audiences (Interface posts: 4 of 5 dark).

**Weaknesses:**
- Poor for repetitive operations. The big type pushes the working list below the fold.
- Generating the sentence needs reliable data and careful copy. A wrong summary is worse than none.
- Dark-only hurts printing, long reading in bright rooms, and some users with astigmatism. A light theme must be designed too, not just inverted.
- Serif display in a product UI is unusual, and engineering teams may resist it.

**Use when:** executive summaries, audit views, report landing pages, the first screen of a monthly workflow. **Avoid when:** the main task is bulk or real-time work.

**Stock-look check:** not "near-black with one acid accent": there is no brand accent at all, only semantic colours. Not "cream + serif": it is dark, and the serif is limited to the summary.

---

## Choosing between them

| If the main user is… | Start from | Borrow from |
|---|---|---|
| An expert who reviews daily | D1 Ledger | D2's inline signals, for risk |
| An analyst or admin who watches status | D2 Instrument | D1's density switch |
| A regulated buyer at evaluation | D3 Trust Bands | D5's summary sentence, for the band |
| A manager doing quarterly reviews | D4 Workspace | D1's table as a power-user view |
| An executive or auditor | D5 Briefing | D2's health strip below the sentence |

**Combinations that work** (*Suggested*):
- D4 for reviewers, D1 for admins, sharing tokens. One product can serve both audiences.
- D5 as the landing screen of the same product, linking into D1 or D2.

**Combinations that fail:** D3's colour zones with D2's semantic colour (too many colour roles), and D5's display type in D1's density (the scale contrast breaks the grid).

## Rules shared by all five

These come from `visual-design-principles.md` and `design-dos-and-donts.md`.

1. Text is at least 4.5:1, and UI-component boundaries are at least 3:1. This is checked for every pair above.
2. Colour never carries meaning alone. Risk is always a word or a shape as well.
3. Numbers use tabular figures.
4. One primary action per view.
5. Motion follows `animation-guidelines.md`. App UI stays within micro to medium durations.
