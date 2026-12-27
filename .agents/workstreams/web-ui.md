---
type: Work Stream Profile
title: Web UI work stream
description: Owns the static hero browser HTML, CSS, client-side JavaScript, and Node-based JavaScript tests.
tags:
  - workstream
  - web-ui
  - frontend
  - javascript
status: stable
generated:
  by: process:wi-02
  at: "2026-12-27"
x-use-when: Changing the static hero browser UI in site/, updating client-side rendering, layout, theming, chip/pill display, synergy sections, or JS unit tests.
x-owner: afkj-maintainers
x-paths:
  - "site/index.html"
  - "site/404.html"
  - "site/css/**"
  - "site/js/**"
  - "scripts/bundle_js.py"
  - "scripts/test_*.js"
---

# Web UI

## Scope

This work stream covers the static hero browser frontend, its JS bundler, and its JavaScript tests:

- Entry HTML pages: `site/index.html` and `site/404.html`
- Stylesheets and theme tokens under `site/css/**`
- Client-side JavaScript modules and bundles under `site/js/**`
- JavaScript bundler script `scripts/bundle_js.py`
- Node-based frontend unit tests matching `scripts/test_*.js`

## Out of scope

- Per-hero data (`data/**`), Python pipeline (`scripts/*.py` excluding `scripts/bundle_js.py`, `scripts/hero_pipeline/**`), generated root views (`Heroes.md`, `heroes-overview.md`, `heroes-overview.csv`), generated `site/data/**`, and `docs/**`, owned by `hero-pipeline.md`
- Work stream profiles and workflow metadata (`.agents/**`), owned by `repo-workflow.md`

## Relevant skills

- `web-ui` — static hero browser UI changes, chip/pill rendering, skill cards, views, layout, and wording
- `changelog` — update `docs/CHANGELOG.md` when coordinating a changelog entry (owned by `hero-pipeline.md`)
- `glossary` — repository-specific terminology

## Local checks

- `python3 scripts/bundle_js.py` — primary JS/CSS rebuild command (avoids regenerating `hero-pipeline`-owned files or downloading images like `just render-site`)
- `node --test scripts/test_*.js` — run Node-based JavaScript unit tests
