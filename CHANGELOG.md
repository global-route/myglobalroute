# Changelog

Dates reflect repository commits; a changelog entry is not release approval.

Generated from CHANGELOG_DATA/*.json files on 2026-12-31.

---

## Platform Features

### CORE TOOL

- **Find MyPathway** (LIVE) — added 2026-10-28
  Filter 75 evidence-gated pathways by goal, passport country, visa status and budget
- **Visa Wizard** (LIVE) — added 2026-09-15
  Guided 5-step tool for tourists, nomads and undecided movers
- **WorkAbroadAgent** (LIVE) — added 2026-11-09
  Four-step wizard matching users to verified agents with Cloudflare Worker lead routing
- **Budget Calculator** (LIVE) — added 2026-09-20
  Savings-readiness planning aid showing countries with verified cost data

### REFERENCE

- **Country Directory** (LIVE) — added 2026-09-10
  35 countries with official source trails and registry-backed metrics

### CONTENT

- **Research Blog** (LIVE) — added 2026-09-01
  203 Markdown articles across 7 categories; blog search metadata reconciliation remains open

### PLATFORM

- **Newsletter signup** (VERIFICATION_PENDING) — added 2026-12-19
  Explicit-consent signup through the Resend-backed Cloudflare Worker; positive production signup check remains open

## Development Phases

| Phase | Name | Status | Completed |
|-------|------|--------|-----------|
| Phase-0 | Production Integrity | COMPLETE | 2026-11-23 |
| Phase-1 | Migration Intelligence | CODE_COMPLETE | 2026-11-05 |
| Phase-2 | Canonical Product Core | COMPLETE | 2026-09-20 |
| Phase-3 | Content & Acquisition | COMPLETE | 2026-11-28 |
| Phase-4 | Trust/Compliance/Accessibility | CODE_COMPLETE | 2026-11-09 |
| Phase-5 | Growth/Monetization | COMPLETE | 2026-11-05 |
| Phase-6 | UI/UX Transformation | COMPLETE | 2026-10-31 |
| Phase-7 | Rebrand | COMPLETE | 2026-10-29 |
| Phase-8 | Production Readiness | COMPLETE | 2026-10-25 |
| Phase-9 | Scale & Wizard | COMPLETE | 2026-10-28 |

## Data Model Changes

| Field | Type | Added | Scope |
|-------|------|-------|-------|
| sourceAuthority | frontmatter | 2026-11-09 | all blog posts |
| sourceUrl | frontmatter | 2026-11-09 | all blog posts |
| lastFactChecked | frontmatter | 2026-11-09 | all blog posts |
| evidenceStatus | frontmatter | 2026-11-09 | all blog posts |
| postVersion | frontmatter | 2026-11-09 | all blog posts |
| supersededBy | frontmatter | 2026-11-09 | selected blog posts |
| eligibilityReviewStatus | frontmatter | 2026-11-05 | working holiday visa articles |
| pathwayCounts | countries.json | 2026-11-05 | all countries |
| verifiedCost | countries.json | 2026-11-05 | all countries |

## Infrastructure

| Component | Status | Deployed | Description |
|-----------|--------|----------|-------------|
| Cloudflare Workers | live | 2026-12-19 | Production site and leads API; newsletter endpoint deployed |
| GitHub Actions CI/CD | live | 2026-11-23 | 4 workflows: deploy, quality gate, browser smoke, lint |
| Eleventy 3.1.8 | live | 2026-09-15 | Static site generator |
| Service Worker | live | 2026-10-28 | Cache-first for assets, network-first for HTML |
| AdSense | configured_pending_live_verification | 2026-12-31 | Publisher and three Article ad units mapped; consent-gated live rendering and Google policy review remain pending |
| Resend | live | 2026-12-19 | WAA lead email and newsletter segment integration; consent-true newsletter test pending |

## Content Summary

**Total Posts:** 203
**Date Range:** 2026-01-10 to 2026-12-04

### Categories

- **country_audits** (48): Complete country audits covering all 35 countries
- **student_playbooks** (10): Scholarship guides, tuition-free study options, country comparisons
- **professional_playbooks** (25): Express Entry, Chancenkarte, talent passport deep dives
- **business_playbooks** (5): Company setup, GBL licenses, AfCFTA business corridors
- **case_studies** (12): Success stories, budget breakdowns, rejection analysis
- **guides** (99): Documentation, financial, mobility, work guides
- **policy_updates** (4): TSMIT increases, salary threshold changes, program cancellations

## Recent Bug Fixes (Last 30 Days)

- **2026-12-31** (monetization): Mapped three owner-created AdSense units to consent-aware Article Top, Article Mid and Article End placements; live rendering and AdSense review remain pending
- **2026-12-20** (UI): Blog card images now preserve the full 1200x630 artwork instead of cropping poster content
- **2026-12-20** (UI): Optional article tags now render valid script, restoring back-to-top visibility and smooth scrolling
- **2026-12-20** (performance): The blog landing page no longer loads Fuse.js eagerly, and listing/category CSS URLs are versioned; existing service-worker clients still need a versioned blog-loader URL.

## Integrations

- **Analytics** (LIVE): Sabilytics event tracking
- **Resend** (LIVE): WAA lead email and newsletter segment signup; positive newsletter test pending
- **YouTube Embeds** (LIVE): Embedded video content and featured video surfaces
- **GitHub Actions** (LIVE): 4 workflows: deploy, quality gate, browser smoke, lint
- **Cloudflare Workers** (LIVE): Production deployment and edge hosting
- **AdSense** (CONFIGURED_PENDING_LIVE_VERIFICATION): Publisher configured; Article Top, Article Mid and Article End numeric units mapped; consent-gated rendering and Google policy review pending
- **Monetag** (LIVE): Consent-gated ad placements

