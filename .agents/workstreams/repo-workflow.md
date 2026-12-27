---
type: Work Stream Profile
title: Repository workflow work stream
description: Owns agentic workflow metadata and work stream profiles under .agents/.
tags:
  - workstream
  - repo-workflow
  - metadata
status: stable
generated:
  by: agent/implementer
  at: "2026-12-27"
x-use-when: Creating, updating, or auditing work stream profiles, workflow boundaries, or other repository-level agent metadata under .agents/.
x-owner: afkj-maintainers
x-paths:
  - ".agents/**"
---

# Repository workflow

## Scope

This work stream covers repository-level agentic workflow metadata:

- Work stream profiles and workflow definitions under `.agents/**`

## Out of scope

- Per-hero data, Python pipeline code, generated site data, and docs, owned by `hero-pipeline.md`
- Static hero browser HTML, CSS, JS, and JS tests, owned by `web-ui.md`

## Relevant skills

- `glossary` — repository-specific terminology
- `changelog` — repository changelog conventions

## Local checks

- Validate YAML front matter of `.agents/workstreams/*.md` against OKF v0.3 required fields (`type`, `title`, `description`, `tags`, `status`, `generated`, `x-use-when`, `x-owner`, `x-paths`)
- Verify `x-paths:` entries are strictly disjoint across all work stream profiles
- Verify zero references to concrete model names/slugs inside `.agents/workstreams/`
