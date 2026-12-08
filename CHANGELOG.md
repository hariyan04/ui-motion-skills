# Changelog

## 0.1.0 (unreleased)

First public version.

- Three skills: `visual-design`, `motion-design` and `frontend-effects`.
- A knowledge base with five SaaS design directions, motion guidelines and tokens, 39 effect techniques, 60 annotated references and a quality checklist.
- Two showcase pages: `directions.html` and `effects.html`.
- `check-tokens.mjs`, which keeps the tokens, the guideline and the motion skill consistent.
- **Known gaps:**
  - No measured comparison yet of Claude's output with and without the skills.
  - Showcases tested in Chromium only.
  - Browser-support data is a snapshot from 2026-12-08.
  - The plugin install has not been run yet. `claude plugin validate`, the marketplace with `"source": "./"` at the repo root, and the `${CLAUDE_PLUGIN_ROOT}` path in the skills are untested.
