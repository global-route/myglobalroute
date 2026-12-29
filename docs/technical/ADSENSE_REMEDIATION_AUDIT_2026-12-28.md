# AdSense Remediation Audit — 2026-12-28

**Baseline:** `main` @ `a628641` (post-doc cleanup)  
**Audit date:** 2026-12-28  
**Audited against:** `docs/project/ADSENSE_LOW_CONTENT_AND_ELIGIBILITY_TASKS.md`

---

## Executive Summary

**Status:** 🟡 **PARTIAL PROGRESS** — 7/14 tasks complete, 7 remain open  
**Critical blockers:** AS-1.1 (duplicate pathways), AS-1.2 (thin stubs), AS-1.3 (JS archives), AS-3.2 (competing ads)

### ✅ **Completed (7/14)**
- AS-2.1: robots.txt `/data/` unblocked ✅
- AS-2.2: Sitemap 404s fixed (129→0) ✅
- AS-3.1: Consent blocking removed ✅
- AS-3.3: CSP updated for AdSense ✅
- AS-4.1: Privacy policy updated ✅
- AS-4.2: Editorial authorship added ✅
- AS-1.4: HTML structure fixed ✅

### ❌ **Open (7/14)**
- AS-1.1: Duplicate pathway content (75 pages) — **NOT FIXED**
- AS-1.2: Thin pathway stubs (66/75 <100w) — **NOT FIXED**
- AS-1.3: JS-only category archives (7 × 18w) — **NOT FIXED**
- AS-1.5: Boilerplate country pages — **NOT VERIFIED**
- AS-1.6: Hidden FAQs + short posts — **PARTIAL**
- AS-1.7: Sparse tool pages — **NOT VERIFIED**
- AS-3.2: Adsterra still active — **NOT FIXED**

---

## Detailed Findings

### ❌ AS-1.1 — Duplicate Pathway Content
**Status:** NOT FIXED — Critical blocker

`content/pathways.njk` still generates 75 duplicate pages using `filterByPathway()` filter. Pages marked `noindex` with canonical tags but duplicates persist.

**Fix:** Retire `content/pathways.njk` OR verify filter registration in `.eleventy.js`

---

### ❌ AS-1.2 — Thin Pathway Stubs
**Status:** NOT FIXED — Critical blocker

75 pathway pages remain thin (<100w). No enrichment detected. Still `index,follow` (should be `noindex` if <300w).

**Fix:** Add `noindex,follow` meta tag + enrich with evidence trail and blog links

---

### ❌ AS-1.3 — JS-Only Category Archives
**Status:** NOT FIXED — Critical blocker

7 category pages (`blog-category-*.html`) remain JS-dependent shells fetching `/data/blog-posts.json`.

**Fix:** Convert to Eleventy `.njk` for server-side rendering

---

### ✅ AS-1.4 — Broken HTML
**Status:** FIXED ✅

Both `pathways-funded-study.html` and `pathways-regional-skilled.html` now have proper `</head><body>` tags.

---

### 🟡 AS-1.6 — Short Posts & Hidden FAQs
**Status:** PARTIAL

FAQPage JSON-LD exists but FAQs are **NOT rendered visibly** in `blog-post.njk`. Risks structured data policy violation.

**Fix:** Add visible FAQ section after article content

---

### ✅ AS-2.1 — robots.txt `/data/` Block
**Status:** FIXED ✅

`public/robots.txt` now allows all paths. `/data/` crawlable.

---

### ✅ AS-2.2 — Sitemap 404s
**Status:** FIXED ✅

`npm run sitemap:check` → ✅ PASSED  
Before: 368 URLs, 129 404s (35% error rate)  
After: 299 URLs, 0 404s (0% error rate)

---

### ✅ AS-3.1 — Consent Blocking
**Status:** FIXED ✅

Force-grant removed. No `inert` blocking. Non-blocking banner with Reject option. Content accessible immediately.

---

### ❌ AS-3.2 — Competing Ad Networks
**Status:** PARTIAL — Critical blocker

**Monetag:** Disabled (mount() returns false) ✅  
**Adsterra:** Still active, loading native ads (bauval.org) ❌  
**Monetag SW:** `sw.js` still exists at root ❌  
**ads.txt:** Cleaned ✅

**Fix:** Disable Adsterra adapter + remove SW registration

---

### 🟡 AS-3.3 — AdSense Loader & CSP
**Status:** PARTIAL

CSP updated with all AdSense hosts ✅  
But `admob-loader.js` line 27 uses wrong attribute:
```javascript
ins.dataset.adSlotId = slotId;  // ❌ Should be: ins.dataset.adSlot
```

**Fix:** Change to `ins.dataset.adSlot = slotId;`

---

### ✅ AS-4.1 — Privacy Policy
**Status:** FIXED ✅

Privacy page includes AdSense/DoubleClick disclosures, Sabilytics, opt-out links, and privacy-settings link.

---

### ✅ AS-4.2 — Editorial Authorship
**Status:** FIXED ✅

`blog-post.njk` includes Julius Oghenesuvwe as Person author + MyPathway2Global Org as publisher in schema.

---

## Validation Results

### ✅ Passing
- `npm run sitemap:check` → PASSED (0 404s)
- `npm run validate:page-quality` → 1 error (404.html canonical), 318 warnings
- robots.txt allows `/data/` ✅
- CSP allows AdSense ✅
- Privacy compliant ✅
- Authorship present ✅

### ❌ Failing
- 75 duplicate pathways exist
- 66/75 pathways <100w
- 7 category archives JS-dependent
- Adsterra active
- FAQs not visible
- admob-loader uses wrong attribute

---

## Priority Fix List

### 🔴 CRITICAL (Before AdSense Review)
1. AS-3.2: Disable Adsterra adapter
2. AS-1.1: Retire `content/pathways.njk`
3. AS-3.3: Fix `admob-loader.js` data-ad-slot attribute
4. AS-1.2: Add noindex to thin pathways

### 🟡 HIGH
5. AS-1.6: Render FAQs visibly
6. AS-1.3: Convert category archives to SSR
7. AS-3.2: Remove Monetag SW

### 🟢 MEDIUM
8. AS-1.5: De-boilerplate countries
9. AS-1.7: Enrich tool pages
10. AS-1.6: Expand short blog posts

---

## Recommended Next Actions

**Immediate (Day 1):**
1. Disable Adsterra in `adsterra-adapter.js`
2. Fix admob-loader data-ad-slot bug
3. Add noindex to thin pathways

**Before AdSense Review (Day 2-3):**
4. Render FAQs visibly in blog-post.njk
5. Retire duplicate pathways.njk
6. Convert category archives to SSR

**Quality Polish (Day 4-5):**
7. Enrich short blog posts
8. De-boilerplate country pages
9. Remove Monetag SW

---

**Next step:** Execute critical fixes concurrently
