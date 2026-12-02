# Changelog

Dates reflect repository commits; a changelog entry is not release approval.

Generated from CHANGELOG_DATA/*.json files on 2026-11-29.

---

## Platform Features

### CORE TOOL

- **Find MyPathway** (LIVE) — added 2026-10-28
  Filter 75 evidence-gated pathways by goal, passport country, visa status and budget
- **Visa Wizard** (LIVE) — added 2026-09-15
  Guided 5-step tool for tourists, nomads and undecided movers
- **WorkAbroadAgent** (LIVE) — added 2026-11-09
  4-step wizard matching skilled/semi-skilled workers to verified agents
- **Budget Calculator** (LIVE) — added 2026-09-20
  Savings-readiness planning aid showing countries with verified cost data

### REFERENCE

- **Country Directory** (LIVE) — added 2026-09-10
  35 countries with official source trails and registry-backed metrics

### CONTENT

- **Research Blog** (LIVE) — added 2026-09-01
  166 posts across 7 categories with verified evidence trails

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
| Cloudflare Workers | live | 2026-10-25 | Production deployment platform |
| GitHub Actions CI/CD | live | 2026-11-23 | 4 workflows: deploy, quality gate, browser smoke, lint |
| Eleventy 3.1.8 | live | 2026-09-15 | Static site generator |
| Service Worker | live | 2026-10-28 | Cache-first for assets, network-first for HTML |
| Formspree | live | 2026-11-09 | WorkAbroadAgent lead capture |
| AdSense | live | 2026-11-05 | Publisher ID: ca-pub-8077583188666813 |
| Resend | built_not_deployed | N/A | WorkAbroadAgent notification worker (pending account) |

## Content Summary

**Total Posts:** 166
**Date Range:** 2026-09-01 to 2026-11-28

### Categories

- **country_audits** (15): Complete country audits covering all 35 countries
- **student_playbooks** (8): Scholarship guides, tuition-free study options, country comparisons
- **professional_playbooks** (6): Express Entry, Chancenkarte, talent passport deep dives
- **business_playbooks** (3): Company setup, GBL licenses, AfCFTA business corridors
- **case_studies** (12): Success stories, budget breakdowns, rejection analysis
- **guides** (18): Documentation, financial, mobility, work guides
- **policy_updates** (7): TSMIT increases, salary threshold changes, program cancellations

## Recent Bug Fixes (Last 30 Days)

- **2026-11-23** (logic): Missing age input now produces warning, not silent pass
- **2026-11-23** (logic): Salary period normalized before comparison (annual vs monthly)
- **2026-11-23** (logic): Currency normalization before comparison (EUR threshold vs USD income)
- **2026-11-23** (CI): Broken puppeteer step removed from build script
- **2026-11-09** (UI): Active nav link contrast fix (7.5:1 ratio achieved)
- **2026-11-09** (UI): Backtick-n nav/footer corruption removed from 79 files
- **2026-11-05** (content): Article template double 'min' bug fixed in blog-post.njk
- **2026-10-31** (navigation): Broken 404 URL fixed in wizard-engine.js
- **2026-10-31** (UI): Africa filter missing from countries page region selector

## Owner Actions (Blocked)

| ID | Task | Category |
|----|------|----------|
| OW-01 | Verify AU working holiday Nigerian eligibility at official source | content_verification |
| OW-02 | Verify IE working holiday Nigerian eligibility at official source | content_verification |
| OW-03 | Re-verify 15 stale evidence records at official sources | content_verification |
| OW-04 | WAA: set Resend API key secret + deploy agent-lead Worker | infrastructure |
| OW-05 | WAA: vet first agent, sign commercial agreement, add to agents.json | business |
| OW-06 | Legal review of privacy/disclaimer/terms | compliance |
| OW-07 | Live-browser ARIA audit (axe on homepage, Find MyPathway, Visa Wizard, Calculator) | accessibility |
| OW-08 | OG image: re-render og-image-design.html in Firefox at 1200×630, save as public/assets/og-image-fix.png | design |

## Integrations

- **Analytics** (LIVE): Sabilytics with event tracking across all tools
- **Formspree** (LIVE): WorkAbroadAgent lead capture forms
- **Resend** (BUILT_NOT_DEPLOYED): WAA notification worker (pending account setup)
- **YouTube Embeds** (LIVE): 87 embedded videos across blog posts + Featured Videos carousel
- **GitHub Actions** (LIVE): 4 workflows: deploy, quality gate, browser smoke, lint
- **Cloudflare Workers** (LIVE): Production deployment and edge hosting
- **AdSense** (LIVE): Publisher ID: ca-pub-8077583188666813



## [2026-12-02] - Day 2: Task 1 Verification + Task 3 Campaign Prep

### ✅ Completed
- **Task 1:** Worker endpoint verified 100% — Email delivery confirmed in Resend dashboard
  - Cloudflare Worker (agent-lead.js) operational
  - Resend API sending emails <300ms
  - Test lead: "Work abroad lead — NG-DE software_it" delivered to leads@techbridge-intl.de
  - Status: Ready for production lead flow
  
- **Task 2:** Demand data finalized at 100% — 59 records deployed
  - All corridors verified and published
  - No additional changes needed
  
- **Task 3:** Phase 2 campaign preparation complete
  - Research gaps filled: 15 agents identified
  - Consistence Dynamic (Nigeria-based) added
  - Bridge Up Employment (Ethiopia-based, Qatar operations) added
  - Branded email templates created (2 of 5 HTML templates)
  - Campaign tracker updated with all 15 agents
  
### 📋 Outstanding
- 5 branded test emails ready to send to oghenesuvwe@mypathway2global.org.uk
- Remaining 3 HTML templates (Agreement, Test Lead, Onboarding Success)
- CHANGELOG & sprint documentation updates
- Campaign send execution (pending approval)

### 🔄 Git Commits
- e468b9b: Session 4 summary — systems ready for execution
- ebb5765: Campaign execution tactical guide
- 0cfc42b: Research gaps filled, campaign tracker updated

### 📊 Sprint Progress
- Task 1: 100% ✅
- Task 2: 100% ✅
- Task 3: 30-40% (Phase 2 ready to launch)
- Task 4: 0% (Deferred)
- **Overall: 65-70%**

