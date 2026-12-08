# Browser support notes: effects-library platform features

Fetched 2026-12-08 through firecrawl. All values come from live sources. None are from memory.

**Sources**
- **webstatus.dev API (web-features Baseline):** the API returns no data timestamp, so the date for this data is "fetched 2026-12-08". Fetched URLs:
  - Single feature: https://api.webstatus.dev/v1/features/scroll-driven-animations
  - **Q1:** https://api.webstatus.dev/v1/features?q=transition&page_size=50
  - **Q2 (bulk id query):** https://api.webstatus.dev/v1/features?page_size=100&q=id:animations-css OR id:scroll-driven-animations OR id:timeline-scope OR id:view-transitions-types OR id:registered-custom-properties OR id:calc-size OR id:popover OR id:anchor-positioning OR id:motion-path OR id:clip-path OR id:masks OR id:mix-blend-mode OR id:backdrop-filter OR id:web-animations OR id:intersection-observer OR id:resize-observer OR id:requestidlecallback OR id:content-visibility OR id:prefers-reduced-motion OR id:scripting-media-query OR id:hover OR id:pointer OR id:inert OR id:scrollend OR id:scroll-snap OR id:text-wrap-balance OR id:text-wrap-pretty OR id:webgpu OR id:has OR id:container-queries OR id:relative-color OR id:oklab OR id:smil OR id:svg
  - **Q3 (name query):** https://api.webstatus.dev/v1/features?page_size=100&q=name:timeline OR name:types OR name:scripting OR name:hover OR name:pointer OR name:smil OR name:stroke OR name:commitStyles OR name:finished OR name:idle OR name:anchor OR name:"view transition"
  - **Q4 (media / animation query):** https://api.webstatus.dev/v1/features?page_size=100&q=name:media OR name:scope OR name:dash OR name:interaction OR name:"animation" OR name:composite OR name:reveal OR name:prefers
  - In the sections below, "bulk id query" = Q2, "name query" = Q3, "media query search" / "media / animation query" = Q4, and "transition query" = Q1.
- **MDN browser-compat-data (BCD) API:** `https://bcd.developer.mozilla.org/bcd/api/v0/current/<path>.json`. BCD version 8.1.12, timestamp 2026-12-08T00:01:40Z.
- **Current stable releases per BCD at that snapshot:** Chrome 158, Edge 158, Firefox 161 (162 is release-dated 2026-12-08 but still marked "beta" in the snapshot), Safari / iOS 27.2.

**How to read the versions (important)**
- **webstatus columns ("full-feature version"):** the browser version in which the *whole* web-features group became supported. This is not necessarily the first version with any support. For example, anchor positioning shows C157 on webstatus, but BCD `anchor-name` is C125.
- **BCD values:** these are per-property or per-API first versions. They are given where fetched.
- **Abbreviations:** C = Chrome, E = Edge, F = Firefox, S = Safari macOS, iOS = Safari iOS (shown only when it differs from S), "–" = not supported.

## Grouping rule (mechanical, from the Baseline status only)
- **Widely available** → Safe to use without fallback.
- **Newly available** → Use with progressive enhancement (feature-detect, or `@supports`, with a graceful no-effect path).
- **Limited availability** → Avoid, or polyfill / fallback required.

### Safe to use without fallback (Widely available)
CSS transitions, CSS @keyframes animations, linear() easing, clip-path (incl. basic shapes and animatable clip-path), masks / mask-image, mix-blend-mode, offset-path (Motion path), Web Animations API (incl. commitStyles and the finished promise; animation-composition), IntersectionObserver, ResizeObserver, prefers-reduced-motion, (scripting) media feature, hover / pointer media features ("interaction"), inert, CSS scroll-snap, text-wrap: balance, :has(), size container queries, SVG (stroke-dasharray), SMIL, oklch() (Oklab / OkLCh).

### Use with progressive enhancement (Newly available)
- Scroll-driven animations: Newly available since 2026-10-27, so very recent.
- View Transitions, same-document: startViewTransition, view-transition-class, and types through active-view-transition.
- @property.
- @starting-style.
- transition-behavior.
- Popover.
- backdrop-filter.
- scrollend.
- content-visibility.
- Relative color syntax.

### Avoid or polyfill (Limited availability)
- Cross-document view transitions (@view-transition)¹
- interpolate-size
- calc-size()
- CSS anchor positioning²
- requestIdleCallback (no Safari)
- text-wrap: pretty (no Firefox)
- WebGPU³
- display animation / overlay. These are needed for `allow-discrete` on `display` and top-layer exits. No Firefox.

**Footnotes**
1. **Cross-document view transitions:** the sources disagree. webstatus: Limited, no Firefox. BCD: Firefox 162, release date 2026-12-08, the day of the snapshot.
2. **Anchor positioning:** BCD `anchor-name` alone is C125 / F147 / S26. webstatus puts the whole group at C157 / S27 / F–. Not verified: which compat keys hold the group at those versions. Only `anchor-name` was fetched.
3. **WebGPU:** C/E 144 and Safari 26 (webstatus). Firefox 141+ is marked partial in BCD: no Linux, and no macOS on Intel.

## Compact table

| # | Feature | Baseline (webstatus) | C | E | F | S | iOS |
|---|---|---|---|---|---|---|---|
| 1a | CSS transitions | Widely (low 2015-09-30) | 26 | 12 | 16 | 9 | 9 |
| 1b | CSS animations (@keyframes) | Widely (low 2015-09-30) | 43 | 12 | 16 | 9 | 9 |
| 2 | Scroll-driven animations | Newly 2026-10-27 | 115 | 115 | 159 | 26 | 26 |
| 3a | View transitions (same-document) | Newly 2025-10-14 | 111 | 111 | 144 | 18 | 18 |
| 3b | view-transition-class | Newly 2025-10-14 | 125 | 125 | 144 | 18.2 | 18.2 |
| 3c | Active view transition (types) | Newly 2026-01-13 | 125 | 125 | 147 | 18.2 | 18.2 |
| 3d | Cross-document view transitions | Limited (webstatus); BCD says F162 | 126 | 126 | – (BCD: 162) | 18.2 | 18.2 |
| 4 | linear() easing | Widely (low 2023-12-11, high 2026-06-11) | 113 | 113 | 112 | 17.2 | 17.2 |
| 5 | @property | Newly 2024-07-09 | 85 | 85 | 128 | 16.4 | 16.4 |
| 6a | @starting-style | Newly 2024-08-06 | 117 | 117 | 129 | 17.5 | 17.5 |
| 6b | transition-behavior | Newly 2024-08-06 | 117 | 117 | 129 | 17.4 | 17.4 |
| 6c | display animation | Limited | 117 | 117 | – | 18 | 18 |
| 6d | overlay | Limited | 117 | 117 | – | – | – |
| 7a | interpolate-size | Limited | 129 | 129 | – | – | – |
| 7b | calc-size() | Limited | 129 | 129 | – | – | – |
| 8a | Popover | Newly 2025-01-27 | 116 | 116 | 125 | 17 | 18.3 |
| 8b | Anchor positioning (full group) | Limited | 157 | 157 | – | 27 | 27 |
| 9 | Motion path (offset-path) | Widely (low 2022-09-12) | 55 | 79 | 72 | 16 | 16 |
| 10a | clip-path (full group) | Widely (low 2021-01-21) | 88 | 88 | 71 | 13.1 | 13 |
| 10b | Animatable clip-path | Widely (low 2020-01-15) | 55 | 79 | 49 | 12.1 | 12.2 |
| 10c | Masks (mask-image) | Widely (low 2023-12-07, high 2026-06-07) | 120 | 120 | 53 | 15.4 | 15.4 |
| 11a | mix-blend-mode | Widely (low 2020-01-15) | 41 | 79 | 32 | 8 | 8 |
| 11b | backdrop-filter | Newly 2024-09-16 | 76 | 79 | 103 | 18 | 18 |
| 12 | Web Animations | Widely (low 2020-09-16) | 84 | 84 | 75 | 14 | 14 |
| 13a | IntersectionObserver | Widely (low 2019-03-25) | 58 | 16 | 55 | 12.1 | 12.2 |
| 13b | ResizeObserver | Widely (low 2020-07-28) | 64 | 79 | 69 | 13.1 | 13.4 |
| 14 | requestIdleCallback | Limited | 47 | 79 | 55 | – (TP behind flag) | – |
| 15 | content-visibility | Newly 2025-09-15 | 108 | 108 | 130 | 26 | 26 |
| 16a | prefers-reduced-motion | Widely (low 2020-01-15) | 74 | 79 | 63 | 10.1 | 10.3 |
| 16b | scripting media query | Widely (low 2023-12-07, high 2026-06-07) | 120 | 120 | 113 | 17 | 17 |
| 16c | Interaction media queries (hover/pointer) | Widely (low 2018-12-11) | 41 | 12 | 64 | 9 | 9 |
| 17 | inert | Widely (low 2023-04-11, high 2025-10-11) | 102 | 102 | 112 | 15.5 | 15.5 |
| 18a | scrollend | Newly 2025-12-12 | 114 | 114 | 109 | 26.2 | 26.2 |
| 18b | Scroll snap | Widely (low 2020-01-15) | 69 | 79 | 68 | 11 | 11 |
| 19a | text-wrap: balance | Widely (low 2024-05-13, high 2026-11-13) | 114 | 114 | 121 | 17.5 | 17.5 |
| 19b | text-wrap: pretty | Limited | 117 | 117 | – | 26 | 26 |
| 20 | WebGPU | Limited | 144 | 144 | – | 26 | 26 |
| 21a | :has() | Widely (low 2023-12-19, high 2026-06-19) | 105 | 105 | 121 | 15.4 | 15.4 |
| 21b | Container queries (size) | Widely (low 2023-02-14, high 2025-08-14) | 105 | 105 | 110 | 16 | 16 |
| 22a | SVG (group incl. stroke-dasharray) | Widely (low 2020-01-15) | 1 | 79 | 3 | 3 | 2 |
| 22b | SMIL SVG animations | Widely (low 2020-01-15) | 19 | 79 | 4 | 6 | 6 |
| 23a | Relative colors | Newly 2024-09-16 | 125 | 125 | 128 | 18 | 18 |
| 23b | Oklab / OkLCh (oklch()) | Widely (low 2023-05-09, high 2025-11-09) | 111 | 111 | 113 | 15.4 | 15.4 |

"low" is the date the feature became Newly available. "high" is the date it became (or becomes) Widely available.

---

## Per-feature detail

### 1. CSS transitions / @keyframes
- **transitions:** Widely available. Newly 2015-09-30, Widely 2018-03-30.
  - Full-feature versions: C26, E12, F16, S9, iOS9.
- **animations-css:** Widely available. Newly 2015-09-30, Widely 2018-03-30.
  - Full-feature versions: C43, E12, F16, S9, iOS9.
- **Related:**
  - cubic-bezier-easing: Widely (C16, F4, S6).
  - steps-easing: Widely (C77, E79, F65, S14).
  - animations-css-animation-accessors: Newly 2026-09-14 (C151, F152, S27).
- **Source:** https://api.webstatus.dev/v1/features?q=transition&page_size=50 and the bulk id query (see Sources).

### 2. Scroll-driven animations (animation-timeline scroll()/view(), animation-range, scroll-timeline/view-timeline, timeline-scope)
- **webstatus `scroll-driven-animations`:** Newly available 2026-10-27.
  - Full-feature versions: C115 (2023-07-18), E115, F159 (2026-10-27), S26 (2025-09-15), iOS26.
  - Vendor positions: Mozilla positive, Apple support.
- **BCD `css.properties.timeline-scope`** (tagged web-features:scroll-driven-animations): C116, E116, F159, S26, iOS26.
  - The `timeline-scope: all` value is only behind `#enable-experimental-web-platform-features` in C/E 146. It is shipped in F159 and S26.
- **Not verified individually:** animation-range, scroll-timeline, view-timeline, and the scroll() / view() functions. Only the group-level `scroll-driven-animations` entry covers them; per-property BCD rows were not fetched.
- **Related:** `scroll-triggered-animations` is Limited (C146 only).
- **Sources:**
  - https://api.webstatus.dev/v1/features/scroll-driven-animations
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/css.properties.timeline-scope.json

### 3. View Transitions API
- **Same-document (`view-transitions`):** Newly available 2025-10-14.
  - Full-feature versions: C111, E111, F144, S18, iOS18.
  - BCD `api.Document.startViewTransition`: C111, E111, F144, S18, iOS18.
  - The `options` parameter and `options.types` (BCD): C125, E125, F147, S18.2, iOS18.2.
- **`view-transition-class`:** Newly 2025-10-14. C125, E125, F144, S18.2.
- **`active-view-transition`** (`:active-view-transition` / types): Newly 2026-01-13. C125, E125, F147, S18.2.
- **Cross-document (`cross-document-view-transitions`, `@view-transition { navigation: auto }`): the sources DISAGREE.**
  - webstatus: Limited. C126, E126, F – (none), S18.2, iOS18.2.
  - BCD `css.at-rules.view-transition` (and its `navigation` and `types` descriptors): C126, E126, F162 (release_date 2026-12-08), S18.2, iOS18.2.
  - In the same BCD snapshot, Firefox 162 is still marked "beta" in the browser release list. Not verified: why the sources differ. A release-day timing lag is possible.
  - Neither source currently reports it as Baseline.
- **Element-scoped view transitions:** Limited (C147 only).
- **Sources:**
  - https://api.webstatus.dev/v1/features?q=transition&page_size=50
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/api.Document.startViewTransition.json
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/css.at-rules.view-transition.json

### 4. linear() easing
- **`linear-easing`:** Widely available. Newly 2023-12-11, Widely 2026-06-11.
  - C113, E113, F112, S17.2, iOS17.2.
- **Source:** webstatus transition query (above).

### 5. @property (registered custom properties)
- **`registered-custom-properties`:** Newly available 2024-07-09.
  - C85, E85, F128, S16.4, iOS16.4.
- **Source:** webstatus bulk id query.

### 6. @starting-style and transition-behavior: allow-discrete
- **`starting-style`:** Newly 2024-08-06. C117, E117, F129, S17.5, iOS17.5.
- **`transition-behavior`:** Newly 2024-08-06. C117, E117, F129, S17.4, iOS17.4.
- **Caveat for the main use case (animating `display` and exiting from the top layer):**
  - `display-animation` is Limited: C117, E117, F –, S18.
  - `overlay` is Limited: C117, E117 only (F –, S –).
  - So `allow-discrete` itself is Baseline, but a `display: none` exit animation works only in Chromium and Safari, and the `overlay` property only in Chromium.
- **Source:** webstatus transition query.

### 7. interpolate-size / calc-size()
- **`interpolate-size`:** Limited. C129, E129, F –, S –.
- **`calc-size`:** Limited. C129, E129, F –, S –.
- **Source:** webstatus transition query and the bulk id query.

### 8. Popover API and CSS anchor positioning
- **`popover`:** Newly available 2025-01-27.
  - C116, E116, F125, S17, iOS **18.3** (iOS differs from desktop Safari).
- **`anchor-positioning` (whole group): Limited per webstatus.** C157, E157, F –, S27, iOS27.
- **BCD `css.properties.anchor-name`** (core property):
  - C125 (2024-05-14), E125, F147 (2026-01-13), S26 (2025-09-15), iOS26.
  - Subfeature "positioning applies after layout (zoom/transform)": C144, F – (bug 1993692), S27.
- **Sources differ in scope.** BCD `anchor-name` alone shows support in all three engines. webstatus puts the whole group at C157 / S27 / F–.
  - Not verified: which compat keys cause this. Only `anchor-name` was fetched.
  - The one Firefox gap seen in that fetch (`position_after_layout`) is tagged to a different feature: `anchor-positioning-transforms`.
- **Related, all Limited:**
  - anchor-positioning-animations: C125, S26, F –.
  - anchor-positioning-transforms: C144, S27, F –.
  - container-anchor-position-queries: C143 only.
- **Sources:**
  - webstatus bulk id query and the name query
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/css.properties.anchor-name.json

### 9. offset-path (Motion path)
- **`motion-path`:** Widely available. Newly 2022-09-12, Widely 2025-03-12.
  - C55, E79, F72, S16, iOS16.
- **Source:** webstatus bulk id query.

### 10. clip-path, mask-image
- **`clip-path`:** Widely available. Newly 2021-01-21, Widely 2023-07-21.
  - Full-feature versions: C88, E88, F71, S13.1, iOS13.
- **BCD `css.properties.clip-path`:**
  - Property overall: C55 (-webkit- since 23), E79, F3.5, S9.1 (-webkit- since 7), iOS 9.3.
  - `basic_shape`: C23, E79, F54, S7, iOS7.
  - `path()`: C88, E88, F71, S13.1 (-webkit- since 10).
  - The C88 on webstatus is set by path().
- **`clip-path-animatable`:** Widely. Newly 2020-01-15. C55, E79, F49, S12.1, iOS12.2. BCD `is_animatable` matches.
- **`masks`:** Widely available. Newly 2023-12-07, Widely 2026-06-07.
  - Full-feature versions: C120, E120, F53, S15.4, iOS15.4.
- **BCD `css.properties.mask-image`:**
  - Unprefixed: C120, E120, F53, S15.4.
  - With the -webkit- prefix: Chrome since 1, Edge since 79, Safari since 4.
  - Safari note (partial): it cannot reference an SVG `<mask>` element from a non-SVG element.
- **Sources:**
  - webstatus bulk id query and the transition query
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/css.properties.clip-path.json
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/css.properties.mask-image.json

### 11. mix-blend-mode, backdrop-filter
- **`mix-blend-mode`:** Widely available. Newly 2020-01-15. C41, E79, F32, S8, iOS8.
- **`backdrop-filter`:** Newly available 2024-09-16. C76, E79, F103, S18, iOS18.
- **BCD backdrop-filter:**
  - Safari / iOS 18 is the unprefixed version. `-webkit-backdrop-filter` has been supported since Safari 9.
  - Firefox note: before Firefox 123, it was not supported on systems with an unknown GPU vendor.
- **Sources:**
  - webstatus bulk id query
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/css.properties.backdrop-filter.json

### 12. Web Animations API (element.animate, commitStyles, finished)
- **`web-animations`:** Widely available. Newly 2020-09-16, Widely 2023-03-16.
  - C84, E84, F75, S14, iOS14.
- **BCD `api.Animation.commitStyles`:** C84, E84, F75 (Android 79), S13.1, iOS13.4.
  - Subfeature "commitStyles() automatically fills values": C144, E144, F142, S26.2. This is newer behavior; do not rely on it.
- **BCD `api.Animation.finished`:** C84, E84, F63, S13.1, iOS13.4.
- **Related:**
  - animation-composition: Widely. Newly 2023-07-04. C112, F115, S16.
  - iterationComposite: Limited (F80, S16.4, no Chromium).
- **Sources:**
  - webstatus bulk id query and the media / animation query
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/api.Animation.commitStyles.json
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/api.Animation.finished.json

### 13. IntersectionObserver, ResizeObserver
- **`intersection-observer`:** Widely. Newly 2019-03-25. C58, E16, F55, S12.1, iOS12.2.
- **`resize-observer`:** Widely. Newly 2020-07-28. C64, E79, F69, S13.1, iOS13.4.
- **Source:** webstatus bulk id query.

### 14. requestIdleCallback
- **`requestidlecallback`:** Limited. C47, E79, F55, S –, iOS –.
- **Safari specifically (BCD `api.Window.requestIdleCallback`):**
  - Safari desktop: `version_added: "preview"`, behind the `requestIdleCallback` preference flag. Technology Preview only, not in any stable release.
  - Safari iOS and WebView iOS: false.
- **Sources:**
  - webstatus bulk id query
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/api.Window.requestIdleCallback.json

### 15. content-visibility
- **`content-visibility`:** Newly available 2025-09-15. C108, E108, F130, S26, iOS26.
- **Source:** webstatus bulk id query.

### 16. prefers-reduced-motion; (scripting); hover/pointer
- **`prefers-reduced-motion`:** Widely. Newly 2020-01-15. C74, E79, F63, S10.1, iOS10.3.
- **`scripting`:** Widely available. Newly 2023-12-07, Widely 2026-06-07. C120, E120, F113, S17, iOS17.
- **`interaction` (web-features group "Interaction media queries"):** Widely. Newly 2018-12-11. C41, E12, F64, S9, iOS9.
  - `hover` is tag-confirmed in this group (see BCD below).
  - The `pointer` media feature is not verified separately; BCD `css.at-rules.media.pointer` was not fetched.
- **BCD `css.at-rules.media.hover`** (tag-confirmed web-features:interaction): C38, E12, F64, S9.
  - Chrome before 41 was buggy: it reported `(hover: none)` with a mouse.
  - On some Android devices (certain Samsung models), `(hover: hover)` may incorrectly match.
- **Sources:**
  - webstatus media query search
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/css.at-rules.media.hover.json

### 17. inert
- **`inert`:** Widely available. Newly 2023-04-11, Widely 2025-10-11. C102, E102, F112, S15.5, iOS15.5.
- **Source:** webstatus bulk id query.

### 18. scrollend; CSS scroll-snap
- **`scrollend`:** Newly available 2025-12-12. C114, E114, F109, S26.2, iOS26.2.
- **`scroll-snap`:** Widely. Newly 2020-01-15. C69, E79, F68, S11, iOS11.
- **Source:** webstatus bulk id query.

### 19. text-wrap: balance / pretty
- **`text-wrap-balance`:** Widely available. Newly 2024-05-13, Widely 2026-11-13. C114, E114, F121, S17.5.
- **`text-wrap-pretty`:** Limited. C117, E117, F –, S26, iOS26.
- **Source:** webstatus bulk id query.

### 20. WebGPU
- **`webgpu`:** Limited. Full-feature versions: C144, E144, F –, S26, iOS26.
- **BCD `api.GPU`:**
  - Chrome / Edge 113: partial ("Supported on ChromeOS, macOS, and Windows").
  - Chrome / Edge 144: adds Linux (Intel Gen12+ GPUs only).
  - Firefox 141 (2025-07-22): partial. Full BCD notes:
    - All contexts except service workers.
    - Windows since 141.
    - macOS Tahoe on Apple silicon since 145.
    - Older macOS on Apple silicon since 147.
    - Does not support macOS on Intel CPUs.
    - Does not support Linux.
  - Safari / iOS 26.
- **Sources:**
  - webstatus bulk id query
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/api.GPU.json

### 21. :has(), container queries (size)
- **`has`:** Widely available. Newly 2023-12-19, Widely 2026-06-19. C105, E105, F121, S15.4.
- **`container-queries`:** Widely. Newly 2023-02-14, Widely 2025-08-14. C105, E105, F110, S16.
- **Source:** webstatus bulk id query.

### 22. SVG stroke-dasharray line drawing; SMIL
- **`svg`:** Widely (Newly 2020-01-15). C1, E79, F3, S3, iOS2.
- **BCD `css.properties.stroke-dasharray`** (tagged web-features:svg): C1, E ≤15, F1.5, S4, iOS3.2.
- **Not verified:** stroke-dashoffset itself and its animatability through CSS transitions or keyframes. Neither was fetched.
- **`smil-svg-animations`:** Widely. Newly 2020-01-15. C19, E79, F4, S6, iOS6.
- **Sources:**
  - webstatus bulk id query and the name query
  - https://bcd.developer.mozilla.org/bcd/api/v0/current/css.properties.stroke-dasharray.json

### 23. Relative color syntax / oklch()
- **`relative-color`:** Newly available 2024-09-16. C125, E125, F128, S18, iOS18.
- **`oklab`** (Oklab and OkLCh): Widely available. Newly 2023-05-09, Widely 2025-11-09. C111, E111, F113, S15.4.
- **Source:** webstatus bulk id query.

---

## Unverified, partial, or disputed items
- **Cross-document view transitions:** disputed. webstatus says Limited; BCD says Firefox 162, release date 2026-12-08.
- **Anchor positioning:** BCD `anchor-name` is C125 / F147 / S26; the webstatus group is Limited (C157 / S27 / F–). Not verified: which keys gate the group.
- **animation-range, scroll-timeline, view-timeline, scroll() / view():** not verified individually. They are covered only by the group-level scroll-driven-animations entry.
- **`pointer` media feature:** not verified individually. Only `hover` was tag-confirmed in the "interaction" group.
- **stroke-dashoffset and its animation:** not verified. The SVG group and stroke-dasharray are verified.
- **caniuse.com:** not consulted. webstatus and MDN BCD covered every item, so no cross-check was needed.
