# Sprint Status

> **AdSense status superseded:** This file contains historical AdSense and deployment notes. For current AdSense task ownership and readiness, use [the AdSense remediation register](../project/ADSENSE_LOW_CONTENT_AND_ELIGIBILITY_TASKS.md). Repository code is only one part of readiness; account setup, editorial/source review, legal review, live-origin verification and Google's review decision remain separate gates.

**Last reconciled:** 2026-12-30
**Current branch:** `main`
**Latest commit:** `1495151` (map Article Top/Mid/End AdSense units)
**Production SHA:** `1495151` pending post-deploy live ad-render verification

This file records release/deployment state and accepted completed work. Open tasks live in the [Unified Phase Execution Register](../project/PRODUCT_TRUST_TASKS.md), [Growth Backlog](GROWTH_BACKLOG.md), and [Owner Backlog](OWNER_BACKLOG.md).

## Latest repository and Actions state

| Workflow on current HEAD | Result | Interpretation |
|---|---|---|
| Quality Gate | Passing on `1495151` | Unit tests, build, build integrity and SEO/a11y passed |
| Deploy | Passing on `1495151` | Cloudflare deployment completed |
| Browser Smoke | Passing on `1495151` | Build, build integrity and SEO/a11y passed |
| Lint | Passing | Repository lint passed |

**Release status:** RELEASE CHECKS GREEN. AdSense unit mapping is deployed, but live consented ad rendering and Google policy/account review remain owner/runtime verification work.

## Latest commit sequence (2026-12-27)

Recent 10 commits:
- `382fb8b` — docs: update task registers with PT-0.1b, PT-5.3, PT-6.2 status
- `a922ad9` — docs: add end-of-day status summary (2026-12-27)
- `f6bdd8f` — feat(validation): add page quality validator + privacy controls (PT-0.1b, PT-5.3, PT-6.2)
- `a63ca46` — docs: update task register with PT-5.1, PT-5.5, PT-6.1 completion
- `e6c1945` — feat(validation): add published parity + wire conversion events (PT-5.1, PT-5.5, PT-6.1)
- `3c91e09` — docs: add ads force-grant testing guide
- `4361b50` — fix(ads): force-grant advertising consent for ad testing
- `5f76d29` — docs: add CTA & ads implementation walkthrough
- `7c72662` — docs: mark G-05 and G-11 as PENDING verification
- `30f37a8` — chore: stage pending changes

**Total commits today (2026-12-27):** 21 commits pushed to main

## Completed and recorded work

### PT-0 Series — Baseline & Validation — 2026-12-27 ✅
- [x] **PT-0.1b:** Confirmed production SHA `382fb8b` with deployment evidence (docs/technical/PRODUCTION_SHA_VERIFICATION.md)
- [x] **PT-0.2:** Fixed migration data validation (added `data:validate` script to package.json)
- [x] **PT-0.3:** Enforced deployment gate (deploy.yml depends on Quality Gate success via workflow_run)
- [x] **PT-0.5:** Added browser E2E tests (Puppeteer: Wizard, Calculator, Finder — 15 test cases)
- [x] **PT-0.6:** Dynamic sitemap generator (368 URLs, automated validation via sitemap:check)
- [x] **PT-0.7:** Fixed documentation integrity (INDEX.md cleanup, correct cross-references)
- Evidence: commits `1b280e4` (PT-0.2/PT-0.3), `390b163` (PT-0.5/PT-0.7), `3961611` (PT-0.6), `f6bdd8f` (PT-0.1b)

### PT-5 Series — SEO & Content — 2026-12-27 ✅
- [x] **PT-5.1:** Published post parity validation (created validate-published-parity.js, 183/183 perfect parity)
- [x] **PT-5.5:** Conversion event wiring complete (official_source_clicked events in Find MyPathway + Visa Wizard)
- 🔧 **PT-5.2:** Canonical counts validator created (validate-canonical-counts.js, needs CI integration)
- 🔧 **PT-5.3:** Page quality validator created (validate-page-quality.js, 10 SEO/a11y checks, needs build test)
- Evidence: commits `e6c1945` (PT-5.1/PT-5.5), `f6bdd8f` (PT-5.3)

### PT-6 Series — Privacy & Controls — 2026-12-27 ✅
- [x] **PT-6.1:** Browser persistence inventory (documented all 6 localStorage keys, identified 3 with PII)
- 🔧 **PT-6.2:** Privacy controls created (privacy-controls.js with 30-day auto-expiry, needs UI integration)
- Evidence: commits `e6c1945` (PT-6.1), `f6bdd8f` (PT-6.2)

### Growth Tasks — 2026-12-25 & 2026-12-27 🔧
- [x] **G-05 (partial):** CTA click tracking wired (partner_clicked events, dashboard verification pending)
- [x] **G-05 (complete):** Official source click tracking wired (official_source_clicked events)
- [x] **G-11 (partial):** Advertising consent event dispatch implemented; three AdSense unit mappings deployed 2026-12-31, live rendering verification pending
- Evidence: commits `5f76d29` (CTA walkthrough), `4361b50` (force-grant), `e6c1945` (official source tracking)

### Content Updates — 2026-12-27 ✅
- [x] Added 8 professional playbook blog posts (Dec 19 batch)
- [x] Fixed 5 duplicate metadata entries (188 → 183 entries)
- [x] Perfect blog metadata parity (183 MD files = 183 metadata entries)
- Evidence: commits `b704f42` (8 posts), `e86a275` (metadata), `e6c1945` (duplicates removed)

### Homepage and content — 2026-12-22 ✅
- [x] 5-card featured intelligence grid replaced carousel
- [x] Click-to-load video facades replaced eager YouTube iframes
- [x] Hero metrics, section order and navigation refined
- [x] 20 redundant posts removed
- Evidence: commits `fb3d6e7` through `161aa71`

### Analytics foundation — 2026-12-22 & 2026-12-27 ✅
- [x] Central event schema, consent gate and sensitive-field validation implemented
- [x] Sabilytics page-view requests and CSP browser-verified
- [x] **NEW:** partner_clicked events wired (Budget Calculator + Visa Wizard CTAs)
- [x] **NEW:** official_source_clicked events wired (Find MyPathway + Visa Wizard)
- [x] **NEW:** Events consent-gated via GlobalRoute.Analytics.track()
- [ ] Dashboard verification pending (needs Sabilytics login - owner action)

### Advertising — 2026-12-27 🔧
- [x] Consent-aware adapter source exists (AdSense, Monetag, Adsterra)
- [x] Advertising consent event dispatch implemented
- [x] Three AdSense article units mapped in `src/js/admob-loader.js` on 2026-12-31: Article Top `7764467887`, Article Mid `5666642958`, Article End `1667688191`
- [ ] Live consented ad rendering verification pending (G-11)
- [ ] AdSense policy/account confirmation pending (OA-09)

### SEO and indexing — 2026-12-25 ✅
- [x] Dynamic sitemap generator at `/sitemap.xml` (368 URLs)
- [x] `robots.txt` declares root sitemap URL
- [x] Sitemap content reconciled (5 missing Dec-19 URLs added)
- [ ] Owner GSC action pending: remove `/public/sitemap.xml`, submit root (OA-08)

## Validation Infrastructure Created — 2026-12-27 🔧

**Scripts ready for CI integration:**
1. `validate-published-parity.js` — Markdown ↔ metadata parity (PT-5.1) ✅
2. `validate-canonical-counts.js` — Count tokens from canonical sources (PT-5.2) 🔧
3. `validate-page-quality.js` — 10 SEO/a11y checks (PT-5.3) 🔧
4. `privacy-controls.js` — 30-day auto-expiry + clear data UI (PT-6.2) 🔧

**npm scripts added:**
- `npm run validate:published-parity` ✅
- `npm run validate:canonical-counts` 🔧
- `npm run validate:page-quality` 🔧

## Current execution order

1. ✅ **PT-0:** Baseline fixed (data validation, deployment gate, E2E tests, sitemap, docs)
2. 🔧 **Integration:** Add validators to Quality Gate workflow
3. 🔧 **PT-6.2:** Integrate privacy controls UI into privacy page
4. **PT-1–PT-3:** Evidence lifecycle, route semantics, financial correctness
5. **PT-4:** Partner/corridor work (blocked by OA-02, OA-07)
6. **PT-5/G:** Traffic baseline, content refresh (blocked by owner GSC access)
7. **PT-6/PT-7:** Accessibility (blocked by OA-06), mobile, production verification

See the [Unified Phase Execution Register](../project/PRODUCT_TRUST_TASKS.md) for detailed status.

