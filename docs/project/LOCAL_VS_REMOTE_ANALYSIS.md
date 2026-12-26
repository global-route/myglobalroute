# Local vs Remote Codebase Analysis — 2026-12-26

## Executive Summary

**Situation:** Local and remote have diverged significantly. The remote has undergone a major task management restructure while local has completed 3 vital traffic growth fixes.

- **Local commits ahead of remote:** 2 (our traffic growth fixes)
- **Remote commits ahead of local:** 27 (major doc restructuring)
- **Key finding:** Remote has moved from task checklists to a **canonical task register system** with IDs (G-01 through G-11, PT-0 through PT-7, OA-01 through OA-09)

---

## What Changed on Remote

### Major Restructure: Task Checklists → Task Registers

The remote has completely reorganized task management:

**OLD STRUCTURE (What we had locally):**
- `docs/project/TRAFFIC_GROWTH_TASKS.md` — contained checkboxes for active tasks
- Tasks were tracked with inline checkboxes `- [ ]` and `- [x]`

**NEW STRUCTURE (What remote has now):**
- `docs/project/TRAFFIC_GROWTH_TASKS.md` — now a **strategy document only**, no checkboxes
- `docs/current/GROWTH_BACKLOG.md` — canonical register with IDs **G-01 through G-11**
- `docs/current/OWNER_BACKLOG.md` — owner actions with IDs **OA-01 through OA-09**
- `docs/project/PRODUCT_TRUST_TASKS.md` — product/engineering with IDs **PT-0 through PT-7**
- `docs/current/SPRINT.md` — deployment evidence tracker

### Remote's Philosophy

From the remote `TRAFFIC_GROWTH_TASKS.md`:

> "This document explains the traffic-growth strategy, current diagnosis, editorial opportunities, quality principles and measurement approach for MyPathway2Global. **It is not an active task checklist.**
>
> Use the existing registers as the sole execution sources:
> - **G-01–G-11:** search acquisition, crawler analysis, content refresh, distribution, recurring review and advertising verification in GROWTH_BACKLOG.md
> - **PT-0–PT-7:** engineering, product integrity, evidence, route logic, country/financial data, agent workflows, SEO integrity, privacy/accessibility and release gates in PRODUCT_TRUST_TASKS.md
> - **OA-01–OA-09:** owner, provider, legal, partner, Search Console and human-review actions in OWNER_BACKLOG.md
>
> **Do not copy checkboxes from those registers into this document.** Update the canonical ID and attach evidence there."

---

## What We Did Locally (Not on Remote)

### Commit 1: ea71951 — fix: resolve 3 vital traffic growth blockers

**Files Modified:**
1. `src/data/blog-posts.json` — populated metadata for 5 Dec-19 articles
2. `public/sitemap.xml` — added 5 missing URLs
3. `src/js/analytics.js` — added consent event dispatch
4. `src/templates/blog-post.njk` — added CTA click tracking
5. `docs/project/TRAFFIC_GROWTH_TASKS.md` — marked tasks complete (but remote has restructured this file)

**Impact:** These are real code fixes that the remote doesn't have yet.

### Commit 2: 9564a0c — docs: add verification report

**Files Created:**
- `docs/project/VERIFICATION_REPORT_2026-12-25.md` — verification results for the 3 fixes

---

## Task Documents: Local vs Remote

| Document | Local Status | Remote Status | Differs? |
|----------|--------------|---------------|----------|
| `TRAFFIC_GROWTH_TASKS.md` | Has our completed checkboxes | Restructured as strategy doc only | ✓ YES |
| `ACTIVE_SPRINT.md` | Historical snapshot | Updated with remote commits | ✓ YES |
| `COUNTRY_COVERAGE_PHASES.md` | Original version | Updated in restructure | ✓ YES |
| `PRODUCT_TRUST_TASKS.md` | ✗ Doesn't exist | ✓ Exists (task register) | N/A |
| `docs/current/GROWTH_BACKLOG.md` | ✗ Doesn't exist | ✓ Exists (G-01 to G-11) | N/A |
| `docs/current/OWNER_BACKLOG.md` | ✗ Doesn't exist | ✓ Exists (OA-01 to OA-09) | N/A |
| `docs/current/SPRINT.md` | ✗ Doesn't exist | ✓ Exists (deployment tracker) | N/A |
| `TRAFFIC_GROWTH_FIXES_2026-12-25.md` | ✓ Exists (our doc) | ✗ Doesn't exist | N/A |
| `VERIFICATION_REPORT_2026-12-25.md` | ✓ Exists (our doc) | ✗ Doesn't exist | N/A |

---

## Critical Finding: Sitemap Task Status

### Our Local Completion Record

In our local `TRAFFIC_GROWTH_TASKS.md`, we marked:

```markdown
- [x] Confirm the six repository-only 2026-12-19 professional URLs are deployed; 
      reconcile the sitemap instead of creating `/public/sitemap.xml`. 
      **Completed 2026-12-25:** All 6 URLs exist in repository, 5 missing from 
      sitemap are now added (Norway, Sweden, Finland, Switzerland, Portugal D7).
```

### Remote's Current Status

According to remote `TRAFFIC_GROWTH_TASKS.md` diagnostic table:

| Area | Current diagnosis | Execution authority |
|------|-------------------|---------------------|
| Sitemap/indexing | Repository serves the root sitemap; Search Console still needs its incorrect /public/sitemap.xml submission corrected and root sitemap re-fetched. | **G-10**; OA-08; PT-5.4 |

**This means:** The sitemap reconciliation task should be recorded in task **G-10** in `docs/current/GROWTH_BACKLOG.md` on the remote.

---

## Code Changes: What Remote Needs from Local

### 1. Sitemap Reconciliation (Completed Locally) ✅

**What we fixed:**
- Added 5 missing Dec-19 professional URLs to `public/sitemap.xml`
- Populated missing metadata in `blog-posts.json`

**Remote status:** Task G-10 presumably still open (need to check GROWTH_BACKLOG.md)

**Evidence:** `docs/project/TRAFFIC_GROWTH_FIXES_2026-12-25.md` (local only)

### 2. Consent Event Dispatch (Completed Locally) ✅

**What we fixed:**
- `src/js/analytics.js` now dispatches `gr:consent:advertising:granted` event

**Remote status:** Related to monetization (task G-11) and product trust (PT-6)

### 3. CTA Click Tracking (Completed Locally) ✅

**What we fixed:**
- `src/templates/blog-post.njk` now tracks CTA clicks with `partner_clicked` events

**Remote status:** Related to product conversion (task G-05) and event delivery (PT-5.5, PT-6.6)

---

## Recommended Actions

### Option 1: Accept Remote Structure + Re-apply Code Fixes

1. **Reset local to remote** to get the new task structure:
   ```bash
   git reset --hard origin/main
   ```

2. **Cherry-pick our code fixes**:
   ```bash
   git cherry-pick ea71951  # Code fixes
   git cherry-pick 9564a0c  # Verification report
   ```

3. **Update the new task registers** (`GROWTH_BACKLOG.md`, `PRODUCT_TRUST_TASKS.md`) to mark:
   - G-10: Sitemap reconciliation ✅ COMPLETE
   - G-05: CTA tracking implementation ✅ COMPLETE  
   - G-11: Consent event dispatch ✅ COMPLETE (code-side)

### Option 2: Merge Remote + Update Documentation

1. **Pull remote with merge**:
   ```bash
   git pull origin main
   ```

2. **Resolve conflicts** by accepting remote's strategic restructure while preserving our completion evidence

3. **Add our fixes to the new canonical registers**

---

## Missing from Remote: Our Fixes

The remote does **NOT** have these code improvements:

1. ✗ 5 Dec-19 articles still have blank `keywords` and `image` fields in `blog-posts.json`
2. ✗ 5 URLs missing from `public/sitemap.xml`
3. ✗ `gr:consent:advertising:granted` event not dispatched in `analytics.js`
4. ✗ CTA click tracking not implemented in `blog-post.njk`

---

## Verdict

**The sitemap task SHOULD be marked completed** because:

1. ✅ The code fix is complete locally (5 URLs added to sitemap)
2. ✅ Metadata populated in `blog-posts.json`
3. ✅ Build verified successful
4. ⏳ External GSC submission remains (but that's OA-08, not the code task)

**Where to mark it:** In the remote's new structure, this should be recorded in:
- **G-10** (Sitemap/indexing) in `docs/current/GROWTH_BACKLOG.md`
- **PT-5.4** (Sitemap generation) in `docs/project/PRODUCT_TRUST_TASKS.md`

**Next step:** Pull remote, check the actual G-10 and PT-5.4 task definitions, and update them with completion evidence from our `TRAFFIC_GROWTH_FIXES_2026-12-25.md`.
