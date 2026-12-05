# MyPathway2Global — Documentation Index

> **Updated:** 2026-12-04  
> **Purpose:** Canonical map for public project documentation. Keep one current source of truth per topic; dated or superseded execution notes belong in `archive/`.

## Current Status (2026-12-04)

**Production:** Live and stable. 155 blog posts, 209 sitemap URLs, 228/228 tests passing.  
**Sprint:** Sprint G active (25 posts queued: 7 language, 7 work history, 11 country depth).  
**O-gates:** 7/11 complete (O0, O1, O4, O5, O7 PASS; O2, O6, O10, O11 partial; O3, O8, O9 pending).  
**Owner actions:** 2/10 complete (deploy, OG image); 8 pending (WAA, verification, audit, sign-off, legal).  
**Freshness audit due:** 2027-03-01 (15 evidence records to re-verify).

## Start here

| Need | Canonical document |
|---|---|
| **Documentation audit & status** | [Documentation Audit 2026-12-04](DOCUMENTATION_AUDIT_2026_12_04.md) — what exists, what's missing, recommendations |
| Current sprint, priorities and blockers | [Active Sprint](project/ACTIVE_SPRINT.md) — Sprint G (25 posts queued) |
| Owner-side actions and external dependencies | [Owner Actions](OWNER_ACTIONS.md) — 2/10 complete, 8 pending |
| Phase status, open gates, Phase 6 roadmap | [Phase Status](project/PHASE_STATUS.md) — 7/11 O-gates complete, production live |
| Blog post inventory and content gaps | [Content Pipeline](project/CONTENT_PIPELINE.md) — 155 live, 25 queued, all 35 countries covered |
| Release evidence / deployment state | [Phase Status](project/PHASE_STATUS.md) — production live, 155 posts, 209 sitemap URLs, 228/228 tests PASS |
| UI redesign findings | [UI/UX Audit & Classic Design Roadmap](product/UI_UX_AUDIT_AND_CLASSIC_DESIGN_ROADMAP.md) |
| Product corrections and future expansion | [Product Improvement & Implementation Blueprint](product/MYPATHWAY2GLOBAL_PRODUCT_IMPROVEMENT_IMPLEMENTATION_BLUEPRINT.md) |
| Full assessment and correction register | [Overhaul Assessment](overhaul.md) |
| Official overhaul execution checklist | [Overhaul Taskfile](project/OVERHAUL_TASKFILE.md) |
| Documentation structure and ownership | [Documentation Map](README.md) |

## Overhaul correction programme

- [Overhaul Assessment](overhaul.md) — consolidated findings and correction register.
- [Overhaul Taskfile](project/OVERHAUL_TASKFILE.md) — official task-level execution checklist and acceptance criteria.

## Project planning

- [Phase Status](project/PHASE_STATUS.md) — phase completion, open gates, Phase 6 roadmap, product north star. **Canonical source of truth.**
- [Active Sprint](project/ACTIVE_SPRINT.md) — current priorities, owner actions, Phase C/D/E content sprint queue.
- [Content Pipeline](project/CONTENT_PIPELINE.md) — 155 live posts, coverage gap analysis, Phase C/D/E plan (22 posts), coverage map for all 35 countries.
- [Owner Actions](OWNER_ACTIONS.md) — owner-managed actions with step-by-step instructions.
- [Archive](archive/) — historical/superseded planning and execution records. Not current status.

## Product and design

- [UI/UX Audit & Classic Design Roadmap](product/UI_UX_AUDIT_AND_CLASSIC_DESIGN_ROADMAP.md) — screenshot findings, classic UI principles, Figma workflow.
- [Product Improvement & Implementation Blueprint](product/MYPATHWAY2GLOBAL_PRODUCT_IMPROVEMENT_IMPLEMENTATION_BLUEPRINT.md) — assessment findings, implementation walkthrough, acceptance criteria, evidence governance and future JobAgent concept.
- [Deep Website & Product Assessment](MYPATHWAY2GLOBAL_DEEP_WEBSITE_PRODUCT_ASSESSMENT_AND_IMPLEMENTATION_WALKTHROUGH.md) — full assessment text, all identified weaknesses, benchmark findings, preservation decisions, correction priorities and detailed implementation walkthrough.

> Archived: `WIZARD_PLAN.md`, `IMPLEMENTATION_WALKTHROUGH.md`, `ENHANCEMENT_TASKS.md`, `PRODUCTION_READINESS_TASKS.md`, UI sprint docs — all tasks complete, moved to `archive/`.

## Technical reference

- [Architecture](reference/ARCHITECTURE.md)
- [Technology Stack](reference/TECH_STACK.md)
- [Dependencies](reference/DEPENDENCIES.md)
- [Deployment](reference/DEPLOYMENT.md)
- [Design Blueprint](reference/DESIGN_BLUEPRINT.md)
- [Data Trust Standard](reference/DATA_TRUST_STANDARD.md)
- [Evidence Schema](reference/EVIDENCE_SCHEMA.md)
- [Privacy and Security](reference/PRIVACY_SECURITY_COMPLIANCE.md)
- [SEO Architecture](reference/SEO_ARCHITECTURE.md)
- [Pages Required](reference/PAGES_REQUIRED.md)
- [Blueprint to Execution](reference/BLUEPRINT_TO_EXECUTION.md)
- [Original Project Blueprint](reference/Global%20Route%20Blueprint.md) — retained as a historical vision/reference; current evidence and trust standards take precedence where older claims conflict.

## Data and evidence

- [Country Source Review Manifest](data/country-source-review-manifest.json) — country-source review status and sign-off tracking.
- [Evidence Schema](reference/EVIDENCE_SCHEMA.md)
- [Data Trust Standard](reference/DATA_TRUST_STANDARD.md)

## Monetization and revenue

- [Monetization Roadmap](monetization/MONETIZATION_ROADMAP.md)
- [Monetization Registry](monetization/MONETIZATION_REGISTRY.md) — runtime inventory and commercial firewall.
- [Revenue Architecture](monetization/REVENUE_ARCHITECTURE.md)
- [AdSense Strategy](monetization/ADSENSE_STRATEGY.md)
- [Ad Placement Map](monetization/AD_PLACEMENT_MAP.md)
- [Affiliate Strategy](monetization/AFFILIATE_STRATEGY.md)
- [Partner Revenue](monetization/PARTNER_REVENUE.md)
- [Measurement Implementation](monetization/MEASUREMENT_IMPLEMENTATION.md)
- [Revenue Metrics](monetization/REVENUE_METRICS.md)
- [MRR Model](monetization/MRR_MODEL.md)

> Monetization strategy and implementation documentation is public repository documentation. Do not store credentials, publisher secrets, private contracts, bank details or confidential forecasts in these files.

## Guides and content

- [Quick Start](guides/QUICK_START.md)
- [Contributing](guides/CONTRIBUTING.md)
- [Content Strategy](guides/CONTENT_STRATEGY.md)
- [Blueprint Implementation](guides/BLUEPRINT_IMPLEMENTATION.md)
- [AdMob Integration Guide](guides/ADMOB_INTEGRATION.md) — historical/general guide; verify against current AdSense and monetization registry before following.
- [Blog Structure](phase-3/BLOG_STRUCTURE.md)
- [Blog Posts Guide](phase-3/BLOG_POSTS_GUIDE.md)
- [Privacy Data Inventory](phase-4/PRIVACY_DATA_INVENTORY.md)

## Historical material

Use `docs/archive/` for dated handovers, old task plans, checkpoint reports and superseded assessments. Do not treat archived metrics, test counts, hosting claims or checkboxes as current without checking the active sprint, phase tracker and latest release evidence.

## Confidential/local-only documents

Private operational plans, individual role details, internal timelines and financial forecasts are not stored in this public repository. Keep local copies under ignored paths such as `docs/internal/`, `docs/private/` or `internal/`. See the root `.gitignore`.

**Important:** Git ignore rules do not hide files that are already tracked. Never put credentials or sensitive commercial details in a committed document; if a secret was committed, rotate it and remove it from repository history as appropriate.
