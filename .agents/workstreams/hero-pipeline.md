---
type: Work Stream Profile
title: Hero pipeline work stream
description: Owns hero source data, AI sidecars, Python analysis and view generation pipeline, generated site data, and repository documentation.
tags:
  - workstream
  - hero-pipeline
  - data
  - python
status: stable
generated:
  by: process:wi-02
  at: "2026-12-27"
x-use-when: Adding or updating heroes, editing per-hero data or AI sidecars, changing Python analysis/relationship/render pipeline code, regenerating site/data artifacts, or updating docs and ADRs.
x-owner: afkj-maintainers
x-paths:
  - "data/**"
  - "scripts/*.py"
  - "!scripts/bundle_js.py"
  - "scripts/hero_pipeline/**"
  - "Heroes.md"
  - "heroes-overview.md"
  - "heroes-overview.csv"
  - "site/data/**"
  - "docs/**"
---

# Hero pipeline

## Scope

This work stream covers the Python data pipeline, per-hero data bundles, generated overview/site payloads, and documentation:

- Per-hero data and AI sidecars under `data/**`
- Top-level pipeline scripts and Python tests under `scripts/*.py` (excluding `scripts/bundle_js.py`, owned by `web-ui.md`)
- Modular pipeline package under `scripts/hero_pipeline/**`
- Generated root views (`Heroes.md`, `heroes-overview.md`, `heroes-overview.csv`) produced by `hero_pipeline_cli.py views`
- Generated browser data payloads under `site/data/**`
- Architecture docs, algorithms, ADRs, validations, and changelog under `docs/**`

## Out of scope

- Browser UI files (`site/index.html`, `site/404.html`, `site/css/**`, `site/js/**`), the JS bundler (`scripts/bundle_js.py`), and JS tests (`scripts/test_*.js`), owned by `web-ui.md`
- Work stream profiles and workflow metadata (`.agents/**`), owned by `repo-workflow.md`

## Relevant skills

- `add-hero` — add a new hero to the per-hero roster
- `audit-heroes` — audit detected skill effects against descriptions and overviews
- `behavior-tags` — audit and update curated combat-role tags
- `counter` — write or refresh PVP counter overviews
- `extract-skill-effects` — extract schema-valid skill effects into `ai.json`
- `changelog` — update `docs/CHANGELOG.md`
- `glossary` — repository-specific terminology

## Local checks

- `just validate` — validate processed JSON against `Heroes.md` and pipeline parity
- `just validate-semantics` — content and semantic checks against local caches and AI sidecars
- `just typecheck` — strict `mypy` check for `scripts/hero_pipeline`
- `just test` — parallel `pytest` suite across `scripts/`
- `just assert-rendered-outputs` — verify committed rendered outputs match pipeline output
