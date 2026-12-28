# Open Tasks Summary — 2026-12-27

**Last updated:** 2026-12-27 after PT-0.2, PT-0.3, PT-0.6 completion  
**Task registers:** `docs/current/GROWTH_BACKLOG.md`, `docs/project/PRODUCT_TRUST_TASKS.md`, `docs/current/OWNER_BACKLOG.md`

---

## Completed Critical Tasks (2026-12-27) ✅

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

### ✅ PT-0.6 — Canonical Content Count Validation (COMPLETE)
**Status:** COMPLETE  
**Commit:** `ffdad49`

**Implementation:** Created sitemap:check validator, verified product count tokens working  
**Findings:** 191 MD files = 191 metadata entries ✅ | Sitemap has 28 missing URLs ⚠️

---

## Remaining High-Priority Tasks

Deploy succeeded while Quality Gate failed. This is a release-control defect.

**Actions Required:**
1. Make production Deploy depend on required Quality Gate success
2. Prove deliberately failed check prevents deployment
3. Document and test release gate enforcement

**Location:** `docs/project/PRODUCT_TRUST_TASKS.md` → PT-0.3

---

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
**Status:** IN PROGRESS  
**Code-side:** ✅ Click tracking implemented

**Completed 2026-12-25:**
- ✅ CTA click tracking wired for Budget Calculator and Visa Wizard

**Remaining Actions:**
1. Test live mobile layouts at 375–412px
2. Verify no overlap/overflow on mobile
3. Verify CTA placement and fold position
4. Verify event delivery in analytics dashboard after consent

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


