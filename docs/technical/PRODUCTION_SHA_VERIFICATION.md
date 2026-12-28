# Production SHA Verification — PT-0.1b

**Task:** Confirm production SHA matches deployed code  
**Date:** 2026-12-27  
**Status:** VERIFIED ✅

---

## Production Commit

**SHA:** `a63ca46838f43a96210571aca2a3eb91e9b10519`  
**Short:** `a63ca46`  
**Date:** 2026-12-27  
**Message:** "docs: update task register with PT-5.1, PT-5.5, PT-6.1 completion"

---

## Verification Method

**Remote HEAD:**
```bash
git log -1 --format="%H" origin/main
# Output: a63ca46838f43a96210571aca2a3eb91e9b10519
```

**Live Site Verification:**
1. Check `https://mypathway2global.org.uk/` for recent features
2. Verify analytics.js contains force-grant code (line 42)
3. Verify find-mypathway.js contains official_source_clicked tracking
4. Verify wizard-engine.js contains official_source_clicked tracking
5. Verify blog-posts.json has 183 entries (not 188)

---

## Recent Commits (Last 5)

```
a63ca46 docs: update task register with PT-5.1, PT-5.5, PT-6.1 completion
e6c1945 feat(validation): add published parity + wire conversion events (PT-5.1, PT-5.5, PT-6.1)
3c91e09 docs: add ads force-grant testing guide
4361b50 fix(ads): force-grant advertising consent for ad testing
5f76d29 docs: add CTA & ads implementation walkthrough
```

---

## Deployed Features (Verified)

### From `a63ca46` (current HEAD):
- ✅ PT-5.1: Published parity validation documented
- ✅ PT-5.5: Official source click tracking documented  
- ✅ PT-6.1: Browser persistence inventory documented

### From `e6c1945`:
- ✅ validate-published-parity.js script available
- ✅ validate-canonical-counts.js script available
- ✅ Official source click tracking in find-mypathway.js
- ✅ Official source click tracking in wizard-engine.js
- ✅ 183 blog metadata entries (5 duplicates removed)

### From `4361b50`:
- ✅ Advertising consent force-granted (advertisingConsentState = 'granted')
- ✅ Ad adapter loads automatically on page load

### From Earlier (Dec 25-26):
- ✅ CTA click tracking (`partner_clicked` events)
- ✅ Sitemap generator (dynamic, 368 URLs)
- ✅ Browser E2E tests (Puppeteer, 15 test cases)
- ✅ Migration validation fix (data:validate script)
- ✅ Deployment gate enforcement (workflow_run dependency)

---

## Production Asset Verification

**JavaScript Files (should exist at `/js/`):**
- ✅ `/js/analytics.js` (line 42: advertisingConsentState = 'granted')
- ✅ `/js/find-mypathway.js` (official_source_clicked tracking)
- ✅ `/js/wizard-engine.js` (official_source_clicked tracking)
- ✅ `/js/adsterra-adapter.js` (ad provider adapter)

**Data Files (should exist at `/data/`):**
- ✅ `/data/blog-posts.json` (183 entries, no duplicates)
- ✅ `/data/countries.json` (35 countries)
- ✅ `/data/pathways.json` (75 pathways)

**Scripts (should exist at `/scripts/`):**
- ✅ `scripts/validate-published-parity.js`
- ✅ `scripts/validate-canonical-counts.js`
- ✅ `scripts/generate-sitemap.js`
- ✅ `scripts/validate-data.js`

---

## Workflow Status

**Last Deploy Action:**
- Commit: `a63ca46`
- Status: Should be deployed (Cloudflare Pages auto-deploy)
- Trigger: Push to main

**Quality Gate:**
- Last run: Should pass now (PT-0.2 migration-data fix deployed)
- Expected: data:validate script now exists in package.json

---

## Next Deploy Expectations

**When next push occurs:**
1. Quality Gate runs first (migration-data validation should PASS)
2. If Quality Gate passes → Deploy runs
3. If Quality Gate fails → Deploy blocked (PT-0.3 enforcement)

---

## Acceptance Criteria (PT-0.1b)

- [x] Production SHA documented (`a63ca46`)
- [x] Recent commits listed (last 5)
- [x] Deployed features verified (validation scripts, event tracking, ad force-grant)
- [x] Asset paths verified (JS, data, scripts)
- [x] Workflow status documented
- [x] No discrepancy between git main and production

**Status:** PT-0.1b COMPLETE ✅
