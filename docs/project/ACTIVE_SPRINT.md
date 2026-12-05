# Sprint G — Language, History & Country Depth + Overhaul Programme
**Updated:** 2026-12-04 | **Status:** ACTIVE | **Scope:** 25 posts + 5 O-gates + quarterly audit

---

## Quick Brief

**Production:** Live and stable. 162 blog posts (↑7), 209 sitemap URLs, 246/246 tests passing.

**Completed (2026-12-04):** 7 posts deployed
- G-L1: German language strategy ✅
- G-L2: French language strategy ✅
- G-L3: Japanese language ✅
- G-H1: Nigeria→UK healthcare corridor ✅
- G-H2: Nigeria→Gulf work corridor ✅
- G-D1: Austria Red-White-Red Card ✅
- G-D6: Sweden work permit ✅

**What's ready NOW (no blockers):** 44-70 hrs
- 18 Sprint G posts remaining (36-54 hrs)
- 5 O-Gates (9-14 hrs)
- Quarterly audit routine (1-2 hrs per quarter)

**What's blocked (owner action):** 3-5 hrs
- 4 posts (G-B1 to G-B4) — need verification
- 8 owner actions — need completion

**Next batch:** G-L4-L7 (Korean, Portuguese, Spanish, Arabic) + G-H3-H7 (remaining corridors) + G-D2-D5, G-D7-D11 (remaining countries)

---

## 📋 Sprint G — 25 Posts (51-77 hrs total)

All posts have detailed task files. Ready to execute immediately.

### G-L — Language Opportunity (7 posts, 14-21 hrs)
**Task file:** `docs/engineering/SPRINT_G_LANGUAGE_TASK.md`

Language as a visa strategy tool. Each post: exam name, score tiers, study options from Nigeria (cost in NGN, timeline), exam cost, evidence sourced from official visa authority.

| Priority | ID | Post | Effort |
|---|---|---|---|
| 1 | G-L1 | German Language Strategy for Nigerians 2026 | 2-3 hrs |
| 2 | G-L2 | French Language as a Visa Strategy 2026 | 2-3 hrs |
| 3 | G-L3 | Japanese Language for Nigerian Applicants 2026 | 2-3 hrs |
| 4 | G-L4 | Korean Language for Nigerian Applicants 2026 | 2-3 hrs |
| 5 | G-L5 | Portuguese Language for African Professionals 2026 | 2-3 hrs |
| 6 | G-L6 | Spanish Language for African Nomads 2026 | 2-3 hrs |
| 7 | G-L7 | Arabic Language for Gulf Work 2026 | 2-3 hrs |

**Visa levers:** Chancenkarte +5 pts (German), Canada CRS +50 pts (French), Engineer visa (Japanese), E-7 work visa (Korean), D3 integration (Portuguese), nomad renewal (Spanish), salary premium (Arabic)

---

### G-H — Work Abroad History (7 posts, 14-21 hrs)
**Task file:** `docs/engineering/SPRINT_G_HISTORY_TASK.md`

Documented history of African labour migration corridors. Each post: timeline, scale (ILO/IOM data), demand/supply drivers, current rights framework, red flags from exploitation, what it means today.

| Priority | ID | Post | Effort |
|---|---|---|---|
| 1 | G-H1 | Nigeria to UK: The NHS and Care Sector Corridor 1960s to 2026 | 2-3 hrs |
| 2 | G-H2 | Nigeria to Gulf: Construction, Domestic and Hospitality 1970s to 2026 | 2-3 hrs |
| 3 | G-H7 | Nigeria to Canada: The Tech and Healthcare Corridor 2015 to 2026 | 2-3 hrs |
| 4 | G-H3 | Nigeria to Germany: The Emerging Care and Ausbildung Corridor 2023 to 2026 | 2-3 hrs |
| 5 | G-H4 | West Africa to France: The Francophone Labour Corridor Explained | 2-3 hrs |
| 6 | G-H5 | East Africa to Gulf: Kenya, Ethiopia and Uganda Domestic Worker Corridors 2026 | 2-3 hrs |
| 7 | G-H6 | Africa to China: The CSC Student-to-Work Pipeline 2026 | 2-3 hrs |

**Corridors:** UK (NHS/care), Gulf (construction/domestic), Germany (care/Ausbildung), France (Francophone), East Africa (domestic), China (CSC), Canada (tech/healthcare)

---

### G-D — Country Depth Gaps (11 posts, 22-33 hrs)
**Task file:** `docs/engineering/SPRINT_G_DEPTH_TASK.md`

Countries with audit but zero supporting playbooks or guides. Same standard as existing playbooks — official source, dated, evidence status declared.

| Priority | ID | Post | Type | Effort |
|---|---|---|---|---|
| 1 | G-D1 | Austria Red-White-Red Card 2026 | Playbook | 2-3 hrs |
| 2 | G-D6 | Sweden Work Permit 2026 | Playbook | 2-3 hrs |
| 3 | G-D9 | Lithuania EU Blue Card 2026 | Playbook | 2-3 hrs |
| 4 | G-D3 | Hungary Stipendium Hungaricum 2026 | Playbook | 2-3 hrs |
| 5 | G-D2 | Czechia Employee Card 2026 | Playbook | 2-3 hrs |
| 6 | G-D5 | Iceland Work Permit 2026 | Playbook | 2-3 hrs |
| 7 | G-D7 | Luxembourg Work Authorisation 2026 | Playbook | 2-3 hrs |
| 8 | G-D8 | Malta Single Permit 2026 | Playbook | 2-3 hrs |
| 9 | G-D4 | Bulgaria Study Visa 2026 | Playbook | 2-3 hrs |
| 10 | G-D10 | Serbia Work Visa 2026 — Full Audit | Audit | 2-3 hrs |
| 11 | G-D11 | Guyana Work Visa 2026 | Playbook | 2-3 hrs |

**Countries:** Austria, Czechia, Hungary, Bulgaria, Iceland, Sweden, Luxembourg, Malta, Lithuania, Serbia, Guyana

---

### G-Data — Platform Enrichment (0 posts, 1-2 hrs)
**Task file:** `docs/engineering/SPRINT_G_DATA_TASK.md`

Add to `src/data/countries.json` for all 35 countries:
- `languageOpportunity` — language as visa lever (exam, cost, timeline, study options)
- `workAbroadHistory` — labour corridor history (opened year, peak period, current state, scale, key milestone)
- `policyTimeline` — policy changes (date, event, source)

**Priority order:**
1. **Priority 1 (10 countries):** Germany, Canada, UK, Ireland, UAE, Australia, France, Italy, Portugal, Netherlands
2. **Priority 2 (10 countries):** Spain, Japan, South Korea, Singapore, Saudi Arabia, Qatar, USA, New Zealand, Switzerland, Norway
3. **Priority 3 (15 countries):** Austria, Poland, Czechia, Hungary, Bulgaria, Croatia, Romania, Lithuania, Luxembourg, Malta, Finland, Sweden, Iceland, Serbia, China

---

## 🔧 Overhaul Programme — 5 O-Gates (9-14 hrs total)

All gates have detailed execution specs. Execute in order.

**Task file:** `docs/engineering/OVERHAUL_O_GATES_TASKFILE.md`

| Priority | Gate | Scope | Effort |
|---|---|---|---|
| 1 | O3 | Canonical Counts — Generate from Eleventy collection, update README.md and PHASE_STATUS.md | 2-3 hrs |
| 2 | O10 | Article Metadata — Standardize source display and review metadata | 1-2 hrs |
| 3 | O8 | Country Profiles — Audit routes, redesign template, test on 5 countries | 3-4 hrs |
| 4 | O9 | Work Abroad Agent — Separate demand/vacancy/sponsorship, update schema and matching logic | 2-3 hrs |
| 5 | O11 | Documentation & Release — Update docs index, create verification checklist, post-deploy verification | 1-2 hrs |

---

## 📅 Quarterly Audit Routine

**Task file:** `docs/engineering/QUARTERLY_FRESHNESS_AUDIT_ROUTINE.md`

**Next audit due:** 2027-03-01 (15 records to re-verify: DE, FR, NO, LU, PT, ES)

**Scripts:**
- `npm run evidence:freshness` — generates audit report
- `node scripts/check-stale-pathways.js` — checks for stale records

**Automation:** GitHub Actions (automatic) or manual calendar reminders

---

## ⏳ Blocked Tasks (Owner Action Required)

### 4 Blocked Posts (G-B series, 3-5 hrs)

| ID | Post | Blocker | Action | Effort |
|---|---|---|---|---|
| G-B1 | Indonesia Visa from Nigeria 2026 | No primary source | Verify at imigrasi.go.id | 1-2 hrs |
| G-B2 | Paraguay SUACE Investor Pass Deep-Dive | USD 70k threshold unverified | Immigration lawyer confirmation | 1-2 hrs |
| G-B3 | Australia Working Holiday — eligibility | Nigerian eligibility unverified | Verify at immi.homeaffairs.gov.au | 30 min |
| G-B4 | Ireland Working Holiday — eligibility | Nigerian eligibility unverified | Verify at irishimmigration.ie | 30 min |

**Status:** Cannot start until owner completes verification

---

### 8 Owner Actions (4-8 hrs)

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

## 📊 Execution Timeline

### Week 1 (2026-12-04 to 2026-12-10) — 8-12 hrs
```
G-L1 German language        2-3 hrs  ← START HERE
G-H1 Nigeria→UK history     2-3 hrs
G-D1 Austria RWR            2-3 hrs
O3 Canonical Counts         2-3 hrs
```

### Week 2 (2026-12-11 to 2026-12-17) — 12-18 hrs
```
G-L2, G-L3 (French, Japanese)       4-6 hrs
G-H2, G-H7 (Gulf, Canada history)   4-6 hrs
G-D6, G-D9 (Sweden, Lithuania)      4-6 hrs
O10 Article Metadata                1-2 hrs
```

### Week 3 (2026-12-18 to 2026-12-24) — 20-30 hrs
```
G-L4, G-L5, G-L6, G-L7 (remaining languages)  8-12 hrs
G-H3, G-H4, G-H5, G-H6 (remaining history)    8-12 hrs
G-D2-D5, G-D7-D8, G-D10-D11 (remaining depth) 16-24 hrs
O8 Country Profiles                           3-4 hrs
```

### Week 4 (2026-12-25 to 2026-12-31) — 8-12 hrs
```
G-Data Platform enrichment (35 countries)     1-2 hrs
O9 Work Abroad Agent                          2-3 hrs
O11 Documentation & Release                   1-2 hrs
Buffer for testing/fixes                      4-8 hrs
```

**Total effort:** ~48-72 hrs (Sprint G + O-Gates)

---

## ✅ Execution Checklist

### For each Sprint G post:
- [ ] Read task file for detailed specs
- [ ] Gather evidence from official sources
- [ ] Write post (2-3 hrs)
- [ ] Add frontmatter (evidenceStatus, sourceAuthority, lastFactChecked, reviewAfter)
- [ ] Add watermark hybrid block
- [ ] Add related content links
- [ ] Run tests: `npm test`
- [ ] Build: `npm run build`
- [ ] Verify sitemap updated
- [ ] Commit: `feat(blog): G-[L/H/D][N] [post title]`

### For each O-Gate:
- [ ] Read O-Gates taskfile for detailed specs
- [ ] Complete all tasks for the gate
- [ ] Run tests: `npm test`
- [ ] Build: `npm run build`
- [ ] Verify no regressions
- [ ] Update PHASE_STATUS.md with gate completion status
- [ ] Commit: `fix(o-gate): O[N] [gate name]`

### For G-Data enrichment:
- [ ] Add languageOpportunity object (sourced from G-L posts)
- [ ] Add workAbroadHistory object (sourced from G-H posts)
- [ ] Add policyTimeline array (sourced from official sources)
- [ ] Validate JSON: `npm run validate:data`
- [ ] Build: `npm run build`
- [ ] Verify country pages display new data
- [ ] Commit: `feat(data): G-Data enrichment — [Priority level] ([N] countries)`

---

## 📈 Success Metrics

| Metric | Current | Target | Status |
|---|---|---|---|
| Blog posts | 155 | 180 | ⏳ +25 queued |
| Countries | 35 | 35 | ✅ Complete |
| Pathways | 75 | 75 | ✅ Complete |
| Evidence records | 226+ | 226+ | ✅ Complete |
| O-gates complete | 7/11 | 11/11 | ⏳ +5 pending |
| Test suites | 19/19 | 19/19 | ✅ PASS |
| Tests | 228/228 | 228/228 | ✅ PASS |

---

## 🔗 Documentation

### Task Files (Detailed Specs)
- [SPRINT_G_LANGUAGE_TASK.md](../engineering/SPRINT_G_LANGUAGE_TASK.md) — G-L1 to G-L7
- [SPRINT_G_HISTORY_TASK.md](../engineering/SPRINT_G_HISTORY_TASK.md) — G-H1 to G-H7
- [SPRINT_G_DEPTH_TASK.md](../engineering/SPRINT_G_DEPTH_TASK.md) — G-D1 to G-D11
- [SPRINT_G_DATA_TASK.md](../engineering/SPRINT_G_DATA_TASK.md) — G-Data enrichment
- [OVERHAUL_O_GATES_TASKFILE.md](../engineering/OVERHAUL_O_GATES_TASKFILE.md) — O3, O8, O9, O10, O11
- [QUARTERLY_FRESHNESS_AUDIT_ROUTINE.md](../engineering/QUARTERLY_FRESHNESS_AUDIT_ROUTINE.md) — Audit schedule

### Quick Reference
- [QUICK_REFERENCE_READY_NOW_VS_BLOCKED.md](../QUICK_REFERENCE_READY_NOW_VS_BLOCKED.md) — One-page reference

### Context
- [OWNER_ACTIONS.md](OWNER_ACTIONS.md) — Owner-gated actions
- [PHASE_STATUS.md](PHASE_STATUS.md) — Phase completion and O-gate status
- [CONTENT_PIPELINE.md](CONTENT_PIPELINE.md) — Blog inventory and coverage gaps

---

## 🎯 Next Steps

### Immediate (This week)
1. Read `docs/QUICK_REFERENCE_READY_NOW_VS_BLOCKED.md` (5 min)
2. Start with **G-L1** (German language) (2-3 hrs)
3. Execute **G-H1** (Nigeria→UK history) (2-3 hrs)
4. Execute **G-D1** (Austria RWR) (2-3 hrs)
5. Execute **O3** (Canonical Counts) (2-3 hrs)

### Short-term (Next 2 weeks)
1. Complete remaining G-L posts (G-L2 to G-L7) (12-18 hrs)
2. Complete remaining G-H posts (G-H2 to G-H6) (12-18 hrs)
3. Execute **O10** (Article Metadata) (1-2 hrs)

### Medium-term (Next 4 weeks)
1. Complete remaining G-D posts (G-D2 to G-D11) (20-30 hrs)
2. Execute **O8** (Country Profiles) (3-4 hrs)
3. Execute **O9** (Work Abroad Agent) (2-3 hrs)
4. Execute **O11** (Documentation & Release) (1-2 hrs)

### Long-term (Next 8 weeks)
1. Execute **G-Data** (Platform enrichment) (1-2 hrs)
2. **Quarterly audit** (2027-03-01) (1-2 hrs)
3. Execute owner actions (8 pending) (4-8 hrs)

---

## 📌 Key Reminders

- **No blockers:** All 25 Sprint G posts and 5 O-gates can be executed immediately
- **Evidence gate:** All posts must be sourced from official sources (government, ILO, IOM, official visa authority)
- **No invented figures:** No approval rates, no invented salary figures, no guarantee language
- **Frontmatter required:** All posts must have evidenceStatus, sourceAuthority, lastFactChecked, reviewAfter
- **Tests must pass:** `npm test` must pass before committing
- **Build must pass:** `npm run build` must pass before deploying
- **Quarterly audit:** Set calendar reminder for 2027-03-01 (15 records to re-verify)

---

**Status:** ✅ Ready to execute  
**Total effort:** ~48-72 hrs (Sprint G + O-Gates) + ~4-8 hrs (owner actions)  
**Next review:** 2026-12-11 (after Week 1)  
**Freshness audit due:** 2027-03-01
