# Documentation Index

**Last updated:** 2026-12-25

Source code, tests, configuration and live verification remain authoritative for implementation behavior.

## Current execution

- [Sprint status](current/SPRINT.md) — latest commit, Actions/deployment state and accepted completed work.
- [Unified phase execution register](project/PRODUCT_TRUST_TASKS.md) — single cross-phase engineering/product checklist PT-0–PT-7, nested dependencies and exit gates.
- [Engineering execution index](current/ENGINEERING_BACKLOG.md) — links engineering work to PT task IDs; no duplicate task ledger.
- [Growth backlog](current/GROWTH_BACKLOG.md) — canonical traffic, GSC, crawler, SEO, distribution and advertising verification checklist (G-01–G-11).
- [Owner actions](current/OWNER_BACKLOG.md) — human, legal, partner, provider and account actions (OA-01–OA-09).
- [AdSense eligibility & low-content remediation](project/ADSENSE_LOW_CONTENT_AND_ELIGIBILITY_TASKS.md) — verified audit and fix plan (AS-1–AS-4) for AdSense serving eligibility, thin/duplicate pages, sitemap 404s, consent wall, CSP and ad networks.

## Project plans and workstream details

- [Product Trust implementation plan](project/PRODUCT_TRUST_IMPLEMENTATION_PLAN.md) — technical approach, affected files, dependencies and release gates.
- [Country coverage and agent corridors](project/COUNTRY_COVERAGE_PHASES.md) — corridor subregister nested under PT-4; partner approvals remain in Owner Backlog.
- [Traffic growth task context](project/TRAFFIC_GROWTH_TASKS.md) — detailed traffic strategy context; execute and track current tasks in Growth Backlog.
- [Archived project notes](project/README_ARCHIVED.md).

## Architecture and standards

- [Data trust standard](architecture/DATA_TRUST_STANDARD.md)
- [Evidence schema](architecture/EVIDENCE_SCHEMA.md)
- [Privacy and security](architecture/PRIVACY_SECURITY.md)
- [SEO architecture](architecture/SEO_ARCHITECTURE.md)

## Guides

- [Deployment](guides/DEPLOYMENT.md)
- [Site verification](guides/SITE_VERIFICATION.md)
- [Contributing](guides/CONTRIBUTING.md)
- [Content creation](guides/CONTENT_CREATION.md)

## Monetization

**Note:** Monetization docs are archived. Active monetization controls are tracked in:
- [Owner Backlog](current/OWNER_BACKLOG.md) → OA-07 (legal review), OA-09 (AdSense policy)
- [Product Trust Tasks](project/PRODUCT_TRUST_TASKS.md) → PT-6.5 (consent lifecycle)
- [Growth Backlog](current/GROWTH_BACKLOG.md) → G-11 (Adsterra verification)

## Data

- [Country source review manifest](data/country-source-review-manifest.json)

## Change record

- [Generated changelog](../CHANGELOG.md) — source entries live in CHANGELOG_DATA/.

## Operating rules

1. **One master phase register:** PRODUCT_TRUST_TASKS.md owns PT tasks and cross-phase status.
2. **One supporting checklist per dependency type:** Growth Backlog owns G tasks; Owner Backlog owns OA tasks; corridor file nests under PT-4.
3. **Completed work:** record accepted evidence in SPRINT.md; do not keep completed tasks open in active checklists.
4. **No false completion:** commit presence or green lint/deploy is not sufficient if the task's own acceptance criteria or required Quality Gate failed.
5. Update the relevant task register and this index when paths or ownership change.

