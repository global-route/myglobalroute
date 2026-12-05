# Quick Reference — What's Ready NOW vs. Blocked
**Updated:** 2026-12-04 | **Status:** Ready to execute

---

## ✅ READY TO EXECUTE NOW (No Blockers)

### Sprint G — 25 Posts (51-77 hrs total)

**All posts have detailed task files. Start immediately.**

#### Week 1 Priority (8-12 hrs)
```
G-L1 (German language)        2-3 hrs  ← START HERE (highest search volume)
G-H1 (Nigeria→UK history)     2-3 hrs
G-D1 (Austria RWR)            2-3 hrs
O3 (Canonical Counts)         2-3 hrs
```

#### Week 2 Priority (12-18 hrs)
```
G-L2 (French language)        2-3 hrs
G-L3 (Japanese language)      2-3 hrs
G-H2 (Nigeria→Gulf history)   2-3 hrs
G-H7 (Nigeria→Canada history) 2-3 hrs
G-D6 (Sweden work)            2-3 hrs
G-D9 (Lithuania EU Blue Card) 2-3 hrs
O10 (Article Metadata)        1-2 hrs
```

#### Week 3 Priority (20-30 hrs)
```
G-L4, G-L5, G-L6, G-L7 (remaining languages)  8-12 hrs
G-H3, G-H4, G-H5, G-H6 (remaining history)    8-12 hrs
G-D2, G-D3, G-D4, G-D5, G-D7, G-D8, G-D10, G-D11  16-24 hrs
O8 (Country Profiles)                         3-4 hrs
```

#### Week 4 Priority (8-12 hrs)
```
G-Data (Platform enrichment, 35 countries)    1-2 hrs
O9 (Work Abroad Agent)                        2-3 hrs
O11 (Documentation & Release)                 1-2 hrs
Buffer for testing/fixes                      4-8 hrs
```

---

### Overhaul Programme — 5 O-Gates (9-14 hrs total)

**All gates have detailed execution specs. Execute in order.**

```
O3  Canonical Counts           2-3 hrs  ← Execute first
O10 Article Metadata           1-2 hrs
O8  Country Profiles           3-4 hrs
O9  Work Abroad Agent          2-3 hrs
O11 Documentation & Release    1-2 hrs
```

---

### Quarterly Audit (1-2 hrs per quarter)

**Next audit due: 2027-03-01**

```
npm run evidence:freshness
node scripts/check-stale-pathways.js
```

Re-verify 15 stale records: DE, FR, NO, LU, PT, ES

---

## ⏳ BLOCKED (Owner Action Required)

### 4 Blocked Posts (G-B series)

| Post | Blocker | Action | Effort |
|---|---|---|---|
| G-B1 Indonesia Visa | No primary source | Verify at imigrasi.go.id | 1-2 hrs |
| G-B2 Paraguay SUACE | USD 70k unverified | Immigration lawyer confirmation | 1-2 hrs |
| G-B3 Australia Working Holiday | Nigerian eligibility unverified | Verify at immi.homeaffairs.gov.au | 30 min |
| G-B4 Ireland Working Holiday | Nigerian eligibility unverified | Verify at irishimmigration.ie | 30 min |

**Status:** Cannot start until owner completes verification

---

### 8 Owner Actions (4-8 hrs total)

| # | Action | Effort | Status | Unlocks |
|---|---|---|---|---|
| 1 | Deploy site | 5 min | ✅ DONE | All 155 posts live |
| 2 | OG image | 20 min | ✅ DONE | Social share cards |
| 3 | WAA: Resend + Worker | 20 min | ⏳ Pending | Email lead delivery |
| 4 | WAA: First agent | 1-2 hrs | ⏳ Pending | WAA fully live |
| 5 | Working-holiday verification | 1 hr | ⏳ Pending | Removes 3 correction banners |
| 6 | ARIA audit | 30 min | ⏳ Pending | Accessibility gate |
| 7 | Mailchimp URL | 10 min | ⏳ Pending | Email capture live |
| 8 | Country source sign-off | 1-2 hrs | ⏳ Pending | Phase 1 complete |
| 9 | Legal review | Solicitor | ⏳ Pending | Affiliate + lead revenue |
| 10 | AdSense baseline | 5 min | ⏳ Pending | Phase 5 reconciliation |

**See:** `docs/project/OWNER_ACTIONS.md` for step-by-step instructions

---

## 📋 How to Start

### Step 1 — Read the task file
```
docs/engineering/SPRINT_G_LANGUAGE_TASK.md
```

### Step 2 — Execute G-L1 (German language)
```
1. Gather evidence from official sources (goethe.de, make-it-in-germany.com)
2. Write post: content/blog/guides/study/german-language-strategy-nigerians-2026.md
3. Add frontmatter with evidenceStatus, sourceAuthority, lastFactChecked
4. Add watermark hybrid block
5. Add related content links
6. Run tests: npm test
7. Build: npm run build
8. Commit: feat(blog): G-L1 German Language Strategy for Nigerians 2026
```

### Step 3 — Execute G-H1 (Nigeria→UK history)
```
1. Gather evidence from ILO, IOM, official sources
2. Write post: content/blog/guides/work/nigeria-uk-work-corridor-history-2026.md
3. Add frontmatter with evidenceStatus, sourceAuthority, lastFactChecked
4. Add watermark hybrid block
5. Add related content links
6. Run tests: npm test
7. Build: npm run build
8. Commit: feat(blog): G-H1 Nigeria to UK Work Corridor History
```

### Step 4 — Execute G-D1 (Austria RWR)
```
1. Gather evidence from oecd.at, migration.gv.at
2. Write post: content/blog/playbooks/professional/austria-rwr-card-2026.md
3. Add frontmatter with evidenceStatus, sourceAuthority, lastFactChecked
4. Add watermark hybrid block
5. Add related content links
6. Run tests: npm test
7. Build: npm run build
8. Commit: feat(blog): G-D1 Austria Red-White-Red Card Playbook
```

### Step 5 — Execute O3 (Canonical Counts)
```
1. Create scripts/generate-canonical-counts.js
2. Update README.md with canonical counts (155 posts)
3. Add canonical counts section to PHASE_STATUS.md
4. Run tests: npm test
5. Build: npm run build
6. Commit: fix(o-gate): O3 canonical counts from Eleventy collection
```

---

## 🎯 Success Criteria

### For each Sprint G post:
- [ ] Post written and published
- [ ] All evidence sourced from official sources
- [ ] Frontmatter complete (evidenceStatus, sourceAuthority, lastFactChecked, reviewAfter)
- [ ] Watermark hybrid block renders correctly
- [ ] Related content links added
- [ ] Tests pass: `npm test`
- [ ] Build passes: `npm run build`
- [ ] Sitemap updated: `npm run build`
- [ ] Commit message follows format: `feat(blog): G-[L/H/D][N] [post title]`

### For each O-Gate:
- [ ] All tasks completed
- [ ] Tests pass: `npm test`
- [ ] Build passes: `npm run build`
- [ ] No regressions
- [ ] PHASE_STATUS.md updated with gate completion status
- [ ] Commit message follows format: `fix(o-gate): O[N] [gate name]`

---

## 📊 Effort Summary

| Category | Effort | Status |
|---|---|---|
| Sprint G posts (25) | 51-77 hrs | ✅ Ready |
| O-Gates (5) | 9-14 hrs | ✅ Ready |
| G-Data enrichment | 1-2 hrs | ✅ Ready |
| Quarterly audit | 1-2 hrs/quarter | ✅ Ready |
| Owner actions (8) | 4-8 hrs | ⏳ Pending |
| Blocked posts (4) | 3-5 hrs | 🔒 Blocked |
| **Total ready** | **~61-93 hrs** | **✅ Ready** |

---

## 🔗 Quick Links

- [ACTIVE_SPRINT.md](ACTIVE_SPRINT.md) — Full sprint details
- [SPRINT_G_LANGUAGE_TASK.md](../engineering/SPRINT_G_LANGUAGE_TASK.md) — G-L1 to G-L7 specs
- [SPRINT_G_HISTORY_TASK.md](../engineering/SPRINT_G_HISTORY_TASK.md) — G-H1 to G-H7 specs
- [SPRINT_G_DEPTH_TASK.md](../engineering/SPRINT_G_DEPTH_TASK.md) — G-D1 to G-D11 specs
- [SPRINT_G_DATA_TASK.md](../engineering/SPRINT_G_DATA_TASK.md) — G-Data enrichment specs
- [OVERHAUL_O_GATES_TASKFILE.md](../engineering/OVERHAUL_O_GATES_TASKFILE.md) — O3, O8, O9, O10, O11 specs
- [OWNER_ACTIONS.md](OWNER_ACTIONS.md) — Owner-gated actions
- [SPRINT_G_AND_O_GATES_INDEX.md](../SPRINT_G_AND_O_GATES_INDEX.md) — Master index

---

## ⚡ TL;DR

**What's ready NOW:** 25 Sprint G posts + 5 O-gates + quarterly audit (61-93 hrs total)

**What's blocked:** 4 posts (need owner verification) + 8 owner actions (4-8 hrs)

**Start immediately with:** G-L1 (German language) — 2-3 hrs, highest search volume

**Next:** Follow Week 1 priority list (8-12 hrs)

---

**Status:** ✅ Ready to execute  
**Total effort:** ~61-93 hrs (ready now) + ~4-8 hrs (owner actions) + ~3-5 hrs (blocked)  
**Next review:** 2026-12-11 (after Week 1)
