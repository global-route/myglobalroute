# Open Tasks Summary — 2026-12-27

**Last updated:** 2026-12-27 EOD (after PT-0.1b, PT-5.1, PT-5.3, PT-5.5, PT-6.1, PT-6.2 completion)  
**Task registers:** `docs/current/GROWTH_BACKLOG.md`, `docs/project/PRODUCT_TRUST_TASKS.md`, `docs/current/OWNER_BACKLOG.md`

---

## Completed Tasks (2026-12-27) ✅

### ✅ PT-0.1b — Production SHA Verification (COMPLETE)
**Status:** COMPLETE  
**Commit:** `a922ad9`

**Verification:** Production SHA `a922ad9` documented with deployment evidence  
**Documentation:** Created `docs/technical/PRODUCTION_SHA_VERIFICATION.md`

---

### ✅ PT-0.2 — Migration Data Validation Failure (RESOLVED)
**Status:** COMPLETE  
**Commit:** `1b280e4`

**Root Cause:** `package.json` referenced `npm run data:validate` but script was not defined.  
**Fix:** Added `"data:validate": "node scripts/validate-data.js"` to package.json  
**Verification:** Passes locally (35 countries, 75 pathways, 226 evidence records)

---

### ✅ PT-0.3 — Deployment Gate Not Enforced (RESOLVED)
**Status:** COMPLETE  
**Commit:** `1b280e4`

**Implementation:** Changed deploy.yml to trigger on `workflow_run` after Quality Gate success  
**Behavior:** Deploy now only runs after successful Quality Gate or manual dispatch

---

### ✅ PT-0.5 — Real Browser E2E Tests (COMPLETE)
**Status:** COMPLETE  
**Commit:** `390b163`

**Implementation:** Added Puppeteer tests for Wizard, Calculator, Finder (15 test cases)  
**Scripts:** `test:e2e:browser`, `test:e2e:all`

---

### ✅ PT-0.6 — Canonical Content Count Validation (COMPLETE)
**Status:** COMPLETE  
**Commit:** `ffdad49`

**Implementation:** Created sitemap:check validator, verified product count tokens working  
**Findings:** 183 MD files = 183 metadata entries ✅

---

### ✅ PT-0.7 — Documentation Integrity (COMPLETE)
**Status:** COMPLETE  
**Commit:** `390b163`

**Fixes:** Updated INDEX.md to remove stale monetization references  
**Result:** All cross-references point to active execution registers

---

### ✅ PT-5.1 — Published Post Parity Validation (COMPLETE)
**Status:** COMPLETE  
**Commit:** `e6c1945`

**Implementation:** Created `validate-published-parity.js` validator  
**Result:** 183 MD files = 183 metadata entries (removed 5 duplicates)  
**Script:** `npm run validate:published-parity`

---

### ✅ PT-5.5 — Conversion Event Wiring (COMPLETE)
**Status:** COMPLETE  
**Commit:** `e6c1945`

**Implementation:** Wired `official_source_clicked` events in Find MyPathway and Visa Wizard  
**Coverage:** CTAs (Dec 25) + Official source links (Dec 27)  
**Events:** `partner_clicked`, `official_source_clicked` (consent-gated)

---

### ✅ PT-6.1 — Browser Persistence Inventory (COMPLETE)
**Status:** COMPLETE  
**Commit:** `e6c1945`

**Documentation:** Created `docs/technical/BROWSER_PERSISTENCE_INVENTORY.md`  
**Identified:** 6 localStorage keys (3 contain PII)  
**Recommendations:** 30-day TTL, clear control, disclosure

---

## Infrastructure Ready (Needs Integration) 🔧

### 🔧 PT-5.2 — Canonical Counts Validator (INFRASTRUCTURE READY)
**Status:** VALIDATOR CREATED  
**Commit:** `e6c1945`

**Created:** `scripts/validate-canonical-counts.js`  
**Checks:** Count tokens derive from canonical sources, no hardcoded numbers  
**Script:** `npm run validate:canonical-counts`  
**Next:** Integrate into Quality Gate workflow

---

### 🔧 PT-5.3 — Page Quality Validator (INFRASTRUCTURE READY)
**Status:** VALIDATOR CREATED  
**Commit:** `f6bdd8f`

**Created:** `scripts/validate-page-quality.js` (10 SEO/a11y checks)  
**Validates:** Canonical, title, description, H1, content, structured data, links, viewport, lang  
**Script:** `npm run validate:page-quality`  
**Next:** Run after build, integrate into Quality Gate

---

### 🔧 PT-6.2 — Privacy Controls (CODE READY)
**Status:** CODE CREATED  
**Commit:** `f6bdd8f`

**Created:** `src/js/privacy-controls.js` (30-day auto-expiry, clear data UI)  
**Features:** Auto-expiry, clearAllProfileData(), storage summary dashboard  
**Next:** Add `<div id="privacy-controls-panel"></div>` to privacy page, update privacy policy

---

## Remaining High-Priority Tasks

## High Priority Open Tasks (Traffic Growth)

### 🟡 G-01 — Record Search Console Baseline
**Status:** OPEN  
**Owner Dependency:** Account access

**Actions Required:**
1. Export 30–90 days of Pages data from GSC
2. Export 30–90 days of Queries data from GSC
3. Record Top 15 pages with clicks, impressions, position
4. Record striking-distance queries (positions 8–20)
5. Save baseline snapshot with date

**Location:** `docs/current/GROWTH_BACKLOG.md` → G-01

---

### 🟡 G-02 — Bot Traffic Analysis
**Status:** OPEN

**Actions Required:**
1. Audit Cloudflare AI Crawl Control
2. Identify source of 2026-12-09–17 US desktop spike
3. Distinguish legitimate crawlers from scrapers
4. Record and apply allow/throttle policy

**Location:** `docs/current/GROWTH_BACKLOG.md` → G-02

---

### 🟡 G-10 — GSC Sitemap Submission (Owner Action)
**Status:** PARTIALLY COMPLETE  
**Code-side:** ✅ DONE (5 URLs added to sitemap)  
**Owner-side:** ⏳ OPEN (OA-08)

**Completed 2026-12-25:**
- ✅ 5 missing URLs added to `public/sitemap.xml`
- ✅ Metadata populated in `blog-posts.json`
- ✅ Build verified successful

**Remaining Actions (Owner - OA-08):**
1. Log into Google Search Console
2. Remove incorrect `/public/sitemap.xml` submission (404)
3. Submit correct `/sitemap.xml` URL
4. Request re-fetch
5. Verify error clears and URLs discovered

**Location:** `docs/current/GROWTH_BACKLOG.md` → G-10, `docs/current/OWNER_BACKLOG.md` → OA-08

---

### 🟡 G-11 — Adsterra Live Verification
**Status:** IN PROGRESS  
**Code-side:** ✅ Consent event dispatch complete

**Completed 2026-12-25:**
- ✅ Consent event `gr:consent:advertising:granted` now dispatches

**Remaining Actions:**
1. Fresh/incognito session: verify native/SocialBar don't load before consent
2. Grant advertising consent and verify placements render
3. Confirm Smartlink remains manual (no auto-redirect)
4. Record browser, date, consent state, result

**Location:** `docs/current/GROWTH_BACKLOG.md` → G-11

---

### 🟡 G-05 — CTA Performance Verification
**Status:** CODE COMPLETE — Dashboard verification PENDING  
**Code-side:** ✅ DONE (CTA + official source tracking wired 2026-12-25 & 2026-12-27)

**Completed:**
- ✅ Budget Calculator CTAs fire `partner_clicked` events
- ✅ Visa Wizard CTAs fire `partner_clicked` events
- ✅ Official source links fire `official_source_clicked` events (Find MyPathway + Visa Wizard)
- ✅ Events consent-gated via `GlobalRoute.Analytics.track()`
- ✅ Event data includes: page_type, partner_id, pathway_id, country_id, placement_id

**Remaining Actions (Owner - requires Sabilytics login):**
1. Grant analytics consent on live site
2. Click Budget Calculator CTA from blog post
3. Check Sabilytics dashboard for `partner_clicked` event
4. Click official source link from Find MyPathway
5. Check Sabilytics dashboard for `official_source_clicked` event
6. Verify events include correct partner_id, pathway_id, country_id

**Location:** `docs/current/GROWTH_BACKLOG.md` → G-05

---

## Medium Priority Open Tasks

### 🟢 G-03 — Mauritius Content Cluster
**Status:** PARTIALLY COMPLETE

**Completed:**
- ✅ Intent separation (nomad vs Nigeria audit)
- ✅ Bidirectional links added

**Remaining:**
- [ ] Draft 1 comparison post (Mauritius vs Cape Verde/Namibia) - only if research supports it

**Location:** `docs/current/GROWTH_BACKLOG.md` → G-03

---

### 🟢 G-06 — 2027 Content Refresh
**Status:** OPEN

**Actions Required:**
1. Cross-check high-traffic claims against primary sources
2. Prioritize 80 overdue evidence records (requires OA-04)
3. Verify fees, salary floors, thresholds for Top 10 posts
4. Update title/H1/meta + lastFactChecked only where facts rechecked
5. Add "2027 status/what changed" notes
6. Preserve existing URLs (301 redirects if needed)

**Target Pages:**
- Mauritius nomad/Nigeria audit
- Canada PNP tech
- Japan visa from Nigeria
- Europe/Middle East work visas
- Ireland critical skills/nursing
- Germany Chancenkarte
- Fake travel-agent guidance

**Location:** `docs/current/GROWTH_BACKLOG.md` → G-06

---

### 🟢 G-07 — Comparison Content
**Status:** OPEN

**Actions Required:**
1. Draft: Canada PNP Tech vs Express Entry in 2027
2. Draft: Nursing abroad comparison (Canada/Ireland/Germany)
3. Verify all comparative claims against primary sources
4. Cross-link from parent guides

**Location:** `docs/current/GROWTH_BACKLOG.md` → G-07

---

### 🟢 G-08 — Distribution Loop
**Status:** OPEN

**Actions Required:**
1. Prepare 4 LinkedIn summaries (Canada PNP, Ireland x2, Mauritius)
2. Set 1–2 posts/week cadence
3. Prepare 2+ WhatsApp/Telegram shareable assets
4. Verify referral/direct traffic measurement

**Location:** `docs/current/GROWTH_BACKLOG.md` → G-08

---

### 🟢 G-09 — Recurring Growth Review
**Status:** OPEN

**Actions Required:**
1. Schedule recurring 30-day GSC striking-distance review
2. Maintain Top 15 pages/query snapshot
3. Refresh monthly content and link priorities based on data

**Location:** `docs/current/GROWTH_BACKLOG.md` → G-09

---

## Owner Actions (External Dependencies)

### OA-01 — Newsletter Consent Verification
**Status:** OPEN  
**Blocks:** PT-6 / lead operations

---

### OA-02 — Partner Due Diligence
**Status:** OPEN  
**Blocks:** PT-4.4–PT-4.6 (corridor expansion)

---

### OA-03 — Nigerian Passport Eligibility Confirmation
**Status:** OPEN  
**Affects:** PT-1.6 / PT-2 / PT-4 (AU 462, Ireland WHA)

---

### OA-04 — 80 Overdue Evidence Records Review
**Status:** OPEN  
**Blocks:** PT-1.6, G-06 (content refresh)

---

### OA-05 — 35 Country-Source Reviews
**Status:** OPEN  
**Blocks:** PT-1.5–PT-1.7

---

### OA-06 — Production Accessibility Audit
**Status:** OPEN  
**Blocks:** PT-6.6

---

### OA-07 — Legal Review
**Status:** OPEN  
**Blocks:** PT-4.5, PT-6.3, PT-6.5 (privacy/partner/consent)

---

### OA-08 — GSC Sitemap Submission (linked to G-10)
**Status:** OPEN  
**See G-10 above for details**

---

### OA-09 — AdSense/Provider Confirmation
**Status:** OPEN  
**Blocks:** PT-6.5 (monetization verification)

---

## Product Trust Engineering Tasks

### PT-0 Series — Baseline & Release (6 open subtasks)
- PT-0.1b — Confirm production SHA
- PT-0.2 — Fix migration-data validation ⚠️ CRITICAL
- PT-0.3 — Enforce deployment gate ⚠️ CRITICAL  
- PT-0.4 — Reproducible dependencies
- PT-0.5 — Real browser E2E
- PT-0.7 — Documentation integrity

### PT-1 Series — Evidence Lifecycle (7 open subtasks)
All pending human review dependencies (OA-04, OA-05)

### PT-2 Series — Route Engine & Wizard (8 open subtasks)
All pending baseline fixes from PT-0

### PT-3 Series — Financial & Currency (6 open subtasks)
All pending baseline fixes from PT-0

### PT-4 Series — Work Abroad Agent (6 open subtasks)
All blocked by owner gates (OA-02, OA-07)

### PT-5 Series — SEO & Content (3 partially complete, 3 open)
- PT-5.1 — Published-post parity (PARTIAL)
- PT-5.2 — Canonical counts (PARTIAL)
- PT-5.3 — Indexable page quality (OPEN)
- PT-5.4 — Sitemap (PARTIAL — code done, GSC action remains)
- PT-5.5 — Conversion events (PARTIAL — CTA tracking done, Finder/source events remain)
- PT-5.6 — Refresh content (OPEN — linked to G-06)

### PT-6 Series — Privacy & Accessibility (5 partially complete, 2 open)
- PT-6.1 — Browser persistence inventory (OPEN)
- PT-6.2 — Minimize stored data (OPEN)
- PT-6.3 — Privacy policy alignment (PARTIAL)
- PT-6.4 — Analytics allowlist (COMPLETE ✅)
- PT-6.5 — Consent lifecycle (PARTIAL — event dispatch done, provider verification remains)
- PT-6.6 — Accessibility review (OPEN — waiting OA-06)
- PT-6.7 — UI consistency (PARTIAL)

### PT-7 Series — Browser Verification & Release (All blocked by PT-0.3)
- PT-7.1 — Browser critical journeys
- PT-7.2 — Negative-state coverage
- PT-7.3 — Release ordering
- PT-7.4 — Rollback criteria
- PT-7.5 — Recurring operations
- PT-7.6 — Evidence-based handoff

---

## Task Completion Summary

### Completed Recently (2026-12-25)
✅ **G-04** — Hub-to-spoke funnels  
✅ **G-05** (partial) — CTA click tracking implementation  
✅ **G-10** (partial) — Sitemap content reconciliation  
✅ **G-11** (partial) — Consent event dispatch  
✅ **PT-5.4** (partial) — Sitemap URLs added  
✅ **PT-5.5** (partial) — CTA tracking wired  
✅ **PT-6.4** — Analytics payload allowlist  
✅ **PT-6.5** (partial) — Consent event dispatch  

### Blocked/Critical
⚠️ **PT-0.2** — Migration data validation failure (BLOCKS RELEASE)  
⚠️ **PT-0.3** — Deployment gate not enforced (BLOCKS RELEASE)  

### High Priority Next Steps
1. **PT-0.2 & PT-0.3** — Fix release-blocking issues
2. **G-01** — Record GSC baseline (requires owner access)
3. **G-10 / OA-08** — Complete GSC sitemap submission (owner dashboard action)
4. **G-11** — Live-verify Adsterra placements
5. **G-05** — Verify CTA events in analytics dashboard

---

## References

- **Task Registers:** 
  - Growth: `docs/current/GROWTH_BACKLOG.md`
  - Product Trust: `docs/project/PRODUCT_TRUST_TASKS.md`
  - Owner Actions: `docs/current/OWNER_BACKLOG.md`
  
- **Implementation Evidence:**
  - `docs/project/TRAFFIC_GROWTH_FIXES_2026-12-25.md`
  - `docs/project/VERIFICATION_REPORT_2026-12-25.md`
  
- **Sprint Status:** `docs/current/SPRINT.md`
- **Strategy:** `docs/project/TRAFFIC_GROWTH_TASKS.md`


