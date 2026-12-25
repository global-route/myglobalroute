# Documentation Index

**Last updated:** 2026-12-25

This index links to maintained documentation. Source code, tests, and configuration remain authoritative for implementation behavior.

---

## Current Work

📂 **All active work:** [current/](current/)

- [Sprint status](current/SPRINT.md) — deployment state, recently completed
- [Engineering backlog](current/ENGINEERING_BACKLOG.md) — technical tasks, features, agents
- [Growth backlog](current/GROWTH_BACKLOG.md) — traffic, SEO, content refresh, distribution
- [Owner actions](current/OWNER_BACKLOG.md) — external dependencies, vetting, reviews

## Project Implementation Plans

- [Product trust implementation plan](project/PRODUCT_TRUST_IMPLEMENTATION_PLAN.md) — phased technical approach, affected pages/files, dependencies and release gates
- [Product trust task register](project/PRODUCT_TRUST_TASKS.md) — official PT-0–PT-7 execution checklist and acceptance criteria
- [Traffic growth task context](project/TRAFFIC_GROWTH_TASKS.md) — related project-specific traffic work; use the current Growth Backlog as the canonical active traffic tracker

---

## Architecture & Standards

- [Data trust standard](architecture/DATA_TRUST_STANDARD.md) — evidence and claims policy
- [Evidence schema](architecture/EVIDENCE_SCHEMA.md) — structured evidence format
- [Privacy & security](architecture/PRIVACY_SECURITY.md) — compliance approach
- [SEO architecture](architecture/SEO_ARCHITECTURE.md) — indexing and discoverability

---

## Guides

**How-to procedures:**
- [Deployment](guides/DEPLOYMENT.md) — production deployment steps
- [Site verification](guides/SITE_VERIFICATION.md) — post-deploy checks
- [Contributing](guides/CONTRIBUTING.md) — code and content standards
- [Content creation](guides/CONTENT_CREATION.md) — blog post blueprint

---

## Monetization

**Revenue strategy:**
- [Strategy](monetization/STRATEGY.md) — approach and roadmap
- [Measurement](monetization/MEASUREMENT_IMPLEMENTATION.md) — analytics contract
- [Providers](monetization/PROVIDERS.md) — AdSense, Adsterra, affiliate
- [Partner framework](monetization/PARTNER_FRAMEWORK.md) — partner policy

---

## Data

- [Country source review manifest](data/country-source-review-manifest.json) — machine-readable review evidence

---

## Change Record

- [Changelog](../CHANGELOG.md) — generated from CHANGELOG_DATA/

---

## Organization Notes

**Completed work does NOT stay in task docs:**
- Once done → moves to "Recently completed" in SPRINT.md with date
- After 30 days → removed from SPRINT.md
- Historical record lives in CHANGELOG.md only

**One source of truth per topic:**
- Deployment state: SPRINT.md
- Day-to-day engineering backlog: ENGINEERING_BACKLOG.md
- Cross-cutting product trust programme: project/PRODUCT_TRUST_TASKS.md
- Active traffic/SEO/distribution tasks: GROWTH_BACKLOG.md
- Owner dependencies: OWNER_BACKLOG.md
- Do not duplicate open traffic tasks in the product-trust register

**Documentation maintenance:**
- Task docs: Updated after every delivery
- Reference docs: Reviewed quarterly
- Guides: Updated when process changes
