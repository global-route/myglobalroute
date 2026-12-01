# Documentation Cleanup Checklist

**Date:** 2026-11-28  
**Phase:** F Complete (166 posts live, 35 countries, 75 pathways)  
**Task:** Clean up docs root; archive obsolete sprint/task files

---

## Files to Archive (Move to `docs/archive/`)

### YouTube/Video Task Files (Completed in Phase F)
- [ ] `docs/YOUTUBE_EMBEDS_NEEDED.md` — 33–38 video search queries; now embedded in Phase F posts
- [ ] `docs/YOUTUBE_EMBEDS_TO_ADD.md` — Duplicate video list; phase F complete
- [ ] `docs/OWNER_ACTIONS_YOUTUBE.md` — Video owner actions; phase F deployed
- [ ] `docs/OWNER_ACTIONS_YOUTUBE_B.md` — Video owner actions batch B; phase F deployed
- [ ] `docs/REMAINING_19_YOUTUBE_URLS.md` — Last batch of video URLs; phase F complete

### Blog/UI Task Files (Completed, Stale References)
- [ ] `docs/BLOG_IMPROVEMENT_TASKS.md` — References 7 posts, old paths, Jan 2026 state; has ARCHIVED notice
- [ ] `docs/UI_POLISHING_TASKS.md` — References 40+ posts, pre-rebrand names, Jan 2026 state; has ARCHIVED notice

**Subtotal: 7 files to archive**

---

## Files to Audit Before Action

### OWNER_ACTIONS - Potential Duplicate
- [ ] `docs/OWNER_ACTIONS.md` — Check if this is active instructions vs. duplicate of `docs/project/ACTIVE_SPRINT.md` owner action table
  - If **duplicate:** Merge content into ACTIVE_SPRINT, then archive
  - If **reference guide:** Keep with updated date, link from INDEX.md
  - **Current status:** Unknown — requires audit

**Decision needed: Keep or archive?**

---

## Files to Verify (Should Stay, Currently Active)

### Project Planning (Single Source of Truth)
- [x] `docs/project/ACTIVE_SPRINT.md` — ✅ Current (2026-11-28), all phases C–F marked complete
- [x] `docs/project/PHASE_STATUS.md` — ✅ Current (2026-11-25), 166 posts documented
- [x] `docs/project/CONTENT_PIPELINE.md` — ✅ Current, Phase F complete, Phase F next queue
- [x] `docs/project/OVERHAUL_TASKFILE.md` — ✅ Current (2026-11-23), gates 0–3 PASS
- [x] `docs/project/BLOG_CONTENT_INVENTORY.md` — ✅ Auto-generated from collection
- [x] `docs/project/MEDIA_REQUIREMENTS.md` — ✅ Updated by deployment pipeline

### Documentation Navigation
- [x] `docs/INDEX.md` — ✅ Current (2026-11-25), all links up-to-date
- [x] `docs/README.md` — ✅ Current (2026-11-08), folder structure accurate

### Product & Engineering
- [x] `docs/product/UI_UX_AUDIT_AND_CLASSIC_DESIGN_ROADMAP.md` — ✅ Current specifications
- [x] `docs/product/MYPATHWAY2GLOBAL_PRODUCT_IMPROVEMENT_IMPLEMENTATION_BLUEPRINT.md` — ✅ Current
- [x] `docs/overhaul.md` — ✅ Current (2026-11-23), consolidated findings
- [x] `docs/implementation/OVERHAUL_IMPLEMENTATION_WALKTHROUGH.md` — ✅ Current

### Reference & Specifications
- [x] `docs/reference/ARCHITECTURE.md` — ✅ Current specifications
- [x] `docs/reference/EVIDENCE_SCHEMA.md` — ✅ Current data model
- [x] `docs/reference/DATA_TRUST_STANDARD.md` — ✅ Current governance
- [x] `docs/reference/DESIGN_BLUEPRINT.md` — ✅ Current UI patterns
- [x] `docs/reference/DEPLOYMENT.md` — ✅ Current (Cloudflare Workers)

### Guides (Evergreen)
- [x] `docs/guides/QUICK_START.md` — ✅ Setup instructions current
- [x] `docs/guides/CONTRIBUTING.md` — ✅ Contribution workflow current
- [x] `docs/guides/BLUEPRINT_IMPLEMENTATION.md` — ✅ Feature pattern current
- [x] `docs/guides/CONTENT_STRATEGY.md` — ✅ Editorial guidelines current

### Monetization (Live Governance)
- [x] `docs/monetization/MONETIZATION_REGISTRY.md` — ✅ Live (AdSense ca-pub-8077583188666813)
- [x] `docs/monetization/*.md` (all 10 files) — ✅ Current strategy/implementation

### Root Files
- [x] `README.md` — ✅ Project README (counts, tech stack, build, deploy)
- [x] `CHANGELOG.md` — ✅ Complete delivery record (2026-11-28 latest)

**Subtotal: 40+ files verified as current**

---

## Execution Steps

### Step 1: Backup (Optional but Safe)
```bash
cd /Users/machine/My\ Drive/Github\ Projects/mypathway2global.org.uk
git status  # Confirm clean working directory
```

### Step 2: Archive 7 Files
```bash
mv docs/YOUTUBE_EMBEDS_NEEDED.md docs/archive/
mv docs/YOUTUBE_EMBEDS_TO_ADD.md docs/archive/
mv docs/OWNER_ACTIONS_YOUTUBE.md docs/archive/
mv docs/OWNER_ACTIONS_YOUTUBE_B.md docs/archive/
mv docs/REMAINING_19_YOUTUBE_URLS.md docs/archive/
mv docs/BLOG_IMPROVEMENT_TASKS.md docs/archive/
mv docs/UI_POLISHING_TASKS.md docs/archive/
```

### Step 3: Audit OWNER_ACTIONS.md
```bash
# Compare against docs/project/ACTIVE_SPRINT.md owner action table
grep -A 20 "## PRIORITY 1 — Owner actions" docs/project/ACTIVE_SPRINT.md
head -100 docs/OWNER_ACTIONS.md
```
- **If duplicate:** Delete `docs/OWNER_ACTIONS.md`
- **If reference:** Add update date + link from INDEX.md

### Step 4: Verify Links in INDEX.md
```bash
# Check for any broken links after cleanup
grep -E "\[.*\]\(docs/YOUTUBE_EMBEDS|docs/BLOG_IMPROVEMENT|docs/UI_POLISHING|docs/OWNER_ACTIONS_YOUTUBE" docs/INDEX.md
grep -E "\[.*\]\(docs/YOUTUBE_EMBEDS|docs/BLOG_IMPROVEMENT|docs/UI_POLISHING|docs/OWNER_ACTIONS_YOUTUBE" docs/README.md
```

### Step 5: Update INDEX.md (if needed)
Remove any references to archived files from:
- `docs/INDEX.md` — Remove from "Start here" or other sections
- `docs/README.md` — Verify folder table still accurate

### Step 6: Run Health Checks
```bash
npm test                    # Confirm tests pass
npm run build              # Confirm site builds
npm run lint:markdown      # If available
```

### Step 7: Create Commit
```bash
git add -A
git commit -m "docs: archive obsolete sprint and video task files (Phase F complete)

- Moved YOUTUBE_EMBEDS_NEEDED/TO_ADD, OWNER_ACTIONS_YOUTUBE[_B], REMAINING_19_YOUTUBE_URLS to docs/archive/ (Phase F video embeds now live)
- Moved BLOG_IMPROVEMENT_TASKS, UI_POLISHING_TASKS to docs/archive/ (archived Jan 2026 docs, pre-rebrand)
- All reference current active docs per INDEX.md
- Tests: 19/19, 228/228 passing"
```

---

## Decision Matrix

| File | Status | Action | Rationale |
|------|--------|--------|-----------|
| `docs/YOUTUBE_EMBEDS_NEEDED.md` | Complete | ➜ Archive | Phase F deployed; videos embedded |
| `docs/YOUTUBE_EMBEDS_TO_ADD.md` | Complete | ➜ Archive | Phase F deployed; duplicate list |
| `docs/OWNER_ACTIONS_YOUTUBE.md` | Complete | ➜ Archive | Phase F deployed; owner actions done |
| `docs/OWNER_ACTIONS_YOUTUBE_B.md` | Complete | ➜ Archive | Phase F deployed; owner actions done |
| `docs/REMAINING_19_YOUTUBE_URLS.md` | Complete | ➜ Archive | Phase F deployed; all embedded |
| `docs/BLOG_IMPROVEMENT_TASKS.md` | Stale | ➜ Archive | ARCHIVED notice; 96 posts now, was 7 |
| `docs/UI_POLISHING_TASKS.md` | Stale | ➜ Archive | ARCHIVED notice; pre-rebrand paths |
| `docs/OWNER_ACTIONS.md` | **Unclear** | **⏸ Audit** | Determine if duplicate of ACTIVE_SPRINT |
| All others in root | Current | ✅ Keep | Active sprint, phase status, changelog, README |
| `docs/archive/*` (57 files) | Historical | ✅ Keep | Correctly archived; not blocking work |

---

## Expected Outcome

After cleanup:

**Before:**
- 142 total markdown docs
- 7 obsolete files in root
- Potential duplicate owner action files
- 1 audit file needed

**After:**
- 135 total markdown docs
- 0 obsolete files in root
- Clear single source of truth
- 64 historical docs in archive

**Root docs (active):**
- Project planning: 6 files
- Product & engineering: 4 files
- Reference: 8 files
- Guides: 4 files
- Monetization: 10 files
- Core: 2 files (README, CHANGELOG)
- **Total: ~34 active root docs**

---

## Notes

1. **No code changes required** — documentation cleanup only
2. **No dependencies to update** — docs are standalone markdown
3. **No breaking changes** — INDEX.md and README.md link to active docs
4. **Git safe** — files moved to archive folder (not deleted), recoverable via history
5. **Can be reverted** — if needed, `git revert` the commit

---

## Requires Owner Confirmation Before Proceeding

- [ ] Confirm 7 files should be archived (complete Phase F work)
- [ ] Confirm action on OWNER_ACTIONS.md (keep or archive?)
- [ ] Approve commit message and cleanup strategy

**Ready to execute:** Yes / No

---

**Prepared by:** Kiro | **Status:** Checklist ready for confirmation
