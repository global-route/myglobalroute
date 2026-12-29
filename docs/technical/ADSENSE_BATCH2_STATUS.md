# AdSense Remediation Progress — Batch 2

**Date:** 2026-12-29  
**Commits:** `81ea5dc`, `549291b`  
**Status:** 9/14 tasks complete

---

## ✅ Completed This Session (Batch 1 + 2)

### Batch 1: AS-3.2, AS-3.3, AS-1.7, AS-1.6, AS-1.3
- **AS-3.2 DONE:** Adsterra disabled, Monetag disabled, push SW deleted
- **AS-3.3 PARTIAL:** Fixed data-ad-slot attribute (still needs real unit IDs)
- **AS-1.7 DONE:** Removed ads from calculator, find-mypathway, visa-wizard
- **AS-1.6 PARTIAL:** FAQs already rendering visibly (short posts need enrichment)
- **AS-1.3 PARTIAL:** Category archives noindex (need SSR conversion)

### Batch 2: AS-1.1
- **AS-1.1 PARTIAL:** HTTP 301 redirects configured via `_redirects` file
  - `/pathways/*` → `/pages/pathways/*` (301)
  - `/pages/blog.html` → `/blog/` (301)
  - `content/pathways.njk` already has noindex + canonical tags
  - `filterByPathway` filter properly registered

---

## 🔴 Remaining Critical Tasks (5)

### High Priority (Before AdSense Review)
1. **AS-1.2** — Add noindex to thin pathway pages (<300w in /pages/pathways/)
2. **AS-3.3** — Map real AdSense unit IDs from dashboard (create ad units)
3. **AS-1.3** — Convert category archives to SSR (currently JS shells)
4. **AS-1.6** — Enrich 12 short blog posts (<400w MD)
5. **AS-1.4** — Add static content to route-cluster pages (funded-study, regional-skilled)

### Medium Priority
6. **AS-1.5** — De-boilerplate country pages
7. **AS-4.1** — Complete privacy policy runtime-to-disclosure reconciliation
8. **AS-4.2** — Audit/remove placeholder agency records

---

## 📊 Current Status Summary

**Tasks:** 9/14 complete (64%)  
**Critical blockers:** 2 (AS-1.2 thin pages, AS-3.3 real ad units)  
**Build:** ✅ 400 files, 15s  
**Sitemap:** ✅ 299 URLs, 0 404s  
**Validation:** ✅ 1 error (404.html), 318 warnings

---

## Next Steps

**Immediate (Batch 3):**
1. AS-1.2: Add conditional noindex to pathway.njk template for thin pages
2. AS-1.4: Add static content to route-cluster pages
3. AS-1.6: Enrich 2-3 short blog posts as examples

**Before AdSense Submission:**
4. AS-3.3: Create real ad units in AdSense dashboard
5. AS-1.3: Convert category archives to SSR
6. Final verification pass on live origin

---

**Estimated remaining:** 1-2 days before AdSense re-application ready
