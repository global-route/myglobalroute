# Remaining Tasks Brief — Sprint G + O-Gates
**Updated:** 2026-12-04 | **Status:** Ready to execute

---

## 📊 Summary

| Area | Tasks | Effort | Status |
|---|---|---|---|
| **Sprint G Posts** | 25 posts | 51-77 hrs | ✅ Ready |
| **O-Gates** | 5 gates | 9-14 hrs | ✅ Ready |
| **Quarterly Audit** | 1 routine | 1-2 hrs/quarter | ✅ Ready |
| **Blocked Posts** | 4 posts | 3-5 hrs | ⏳ Owner action |
| **Owner Actions** | 8 actions | 4-8 hrs | ⏳ Owner action |
| **TOTAL READY** | **31 items** | **61-93 hrs** | **✅ Ready** |

---

## ✅ READY TO EXECUTE NOW (61-93 hrs)

### 1. Sprint G — 25 Blog Posts (51-77 hrs)

#### G-L — Language Opportunity (7 posts, 14-21 hrs)
**Visa levers:** Chancenkarte, Canada CRS, Engineer visa, E-7, D3, nomad, salary premium

- G-L1 German Language Strategy (2-3 hrs) ← **START HERE**
- G-L2 French Language as Visa Strategy (2-3 hrs)
- G-L3 Japanese Language for Nigerians (2-3 hrs)
- G-L4 Korean Language for Nigerians (2-3 hrs)
- G-L5 Portuguese Language for Professionals (2-3 hrs)
- G-L6 Spanish Language for Nomads (2-3 hrs)
- G-L7 Arabic Language for Gulf Work (2-3 hrs)

**Task file:** `docs/engineering/SPRINT_G_LANGUAGE_TASK.md`

---

#### G-H — Work Abroad History (7 posts, 14-21 hrs)
**Corridors:** UK (NHS/care), Gulf (construction/domestic), Germany (care/Ausbildung), France (Francophone), East Africa (domestic), China (CSC), Canada (tech/healthcare)

- G-H1 Nigeria to UK: NHS & Care Corridor (2-3 hrs)
- G-H2 Nigeria to Gulf: Construction & Domestic (2-3 hrs)
- G-H3 Nigeria to Germany: Care & Ausbildung (2-3 hrs)
- G-H4 West Africa to France: Francophone Corridor (2-3 hrs)
- G-H5 East Africa to Gulf: Domestic Workers (2-3 hrs)
- G-H6 Africa to China: CSC Pipeline (2-3 hrs)
- G-H7 Nigeria to Canada: Tech & Healthcare (2-3 hrs)

**Task file:** `docs/engineering/SPRINT_G_HISTORY_TASK.md`

---

#### G-D — Country Depth Gaps (11 posts, 22-33 hrs)
**Countries:** Austria, Czechia, Hungary, Bulgaria, Iceland, Sweden, Luxembourg, Malta, Lithuania, Serbia, Guyana

- G-D1 Austria Red-White-Red Card (2-3 hrs)
- G-D2 Czechia Employee Card (2-3 hrs)
- G-D3 Hungary Stipendium Hungaricum (2-3 hrs)
- G-D4 Bulgaria Study Visa (2-3 hrs)
- G-D5 Iceland Work Permit (2-3 hrs)
- G-D6 Sweden Work Permit (2-3 hrs)
- G-D7 Luxembourg Work Authorisation (2-3 hrs)
- G-D8 Malta Single Permit (2-3 hrs)
- G-D9 Lithuania EU Blue Card (2-3 hrs)
- G-D10 Serbia Work Visa (Full Audit) (2-3 hrs)
- G-D11 Guyana Work Visa (2-3 hrs)

**Task file:** `docs/engineering/SPRINT_G_DEPTH_TASK.md`

---

#### G-Data — Platform Enrichment (0 posts, 1-2 hrs)
**Add to all 35 countries:** languageOpportunity, workAbroadHistory, policyTimeline

- Priority 1 (10 countries): Germany, Canada, UK, Ireland, UAE, Australia, France, Italy, Portugal, Netherlands
- Priority 2 (10 countries): Spain, Japan, South Korea, Singapore, Saudi Arabia, Qatar, USA, New Zealand, Switzerland, Norway
- Priority 3 (15 countries): Austria, Poland, Czechia, Hungary, Bulgaria, Croatia, Romania, Lithuania, Luxembourg, Malta, Finland, Sweden, Iceland, Serbia, China

**Task file:** `docs/engineering/SPRINT_G_DATA_TASK.md`

---

### 2. Overhaul Programme — 5 O-Gates (9-14 hrs)

**Execute in order:**

- **O3** Canonical Counts (2-3 hrs)
  - Generate counts from Eleventy collection
  - Update README.md and PHASE_STATUS.md

- **O10** Article Metadata (1-2 hrs)
  - Standardize source display in watermark
  - Standardize review/source metadata

- **O8** Country Profiles (3-4 hrs)
  - Audit country routes (35 countries)
  - Redesign country profile template
  - Test on 5 countries

- **O9** Work Abroad Agent (2-3 hrs)
  - Audit demand records (classify as demand/vacancy/sponsorship)
  - Update demand schema
  - Update wizard and agent matching logic

- **O11** Documentation & Release (1-2 hrs)
  - Update docs index with current status
  - Create release verification checklist
  - Complete post-deploy verification

**Task file:** `docs/engineering/OVERHAUL_O_GATES_TASKFILE.md`

---

### 3. Quarterly Audit Routine (1-2 hrs per quarter)

**Next audit due:** 2027-03-01

**Records to re-verify:** 15 (DE, FR, NO, LU, PT, ES)

**Scripts:**
- `npm run evidence:freshness`
- `node scripts/check-stale-pathways.js`

**Task file:** `docs/engineering/QUARTERLY_FRESHNESS_AUDIT_ROUTINE.md`

---

## ⏳ BLOCKED (Owner Action Required)

### 4 Blocked Posts (3-5 hrs)

| Post | Blocker | Action |
|---|---|---|
| G-B1 Indonesia Visa | No primary source | Verify at imigrasi.go.id (1-2 hrs) |
| G-B2 Paraguay SUACE | USD 70k unverified | Immigration lawyer confirmation (1-2 hrs) |
| G-B3 Australia Working Holiday | Nigerian eligibility unverified | Verify at immi.homeaffairs.gov.au (30 min) |
| G-B4 Ireland Working Holiday | Nigerian eligibility unverified | Verify at irishimmigration.ie (30 min) |

---

### 8 Owner Actions (4-8 hrs)

| # | Action | Effort | Status |
|---|---|---|---|
| 1 | Deploy site | 5 min | ✅ DONE |
| 2 | OG image | 20 min | ✅ DONE |
| 3 | WAA: Resend + Worker | 20 min | ⏳ Pending |
| 4 | WAA: First agent | 1-2 hrs | ⏳ Pending |
| 5 | Working-holiday verification | 1 hr | ⏳ Pending |
| 6 | ARIA audit | 30 min | ⏳ Pending |
| 7 | Mailchimp URL | 10 min | ⏳ Pending |
| 8 | Country source sign-off | 1-2 hrs | ⏳ Pending |
| 9 | Legal review | Solicitor | ⏳ Pending |
| 10 | AdSense baseline | 5 min | ⏳ Pending |

**See:** `docs/project/OWNER_ACTIONS.md` for step-by-step instructions

---

## 📅 Execution Timeline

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
G-L4, G-L5, G-L6, G-L7 (remaining)  8-12 hrs
G-H3, G-H4, G-H5, G-H6 (remaining)  8-12 hrs
G-D2-D5, G-D7-D8, G-D10-D11         16-24 hrs
O8 Country Profiles                 3-4 hrs
```

### Week 4 (2026-12-25 to 2026-12-31) — 8-12 hrs
```
G-Data Platform enrichment          1-2 hrs
O9 Work Abroad Agent                2-3 hrs
O11 Documentation & Release         1-2 hrs
Buffer for testing/fixes            4-8 hrs
```

**Total effort:** ~48-72 hrs

---

## 🎯 Areas Covered

### Content Areas (25 posts)

**Language & Visa Strategy (7 posts)**
- German, French, Japanese, Korean, Portuguese, Spanish, Arabic
- Focus: Exam requirements, cost, timeline, visa levers

**Labour Migration History (7 posts)**
- UK (NHS/care), Gulf (construction/domestic), Germany (care/Ausbildung), France (Francophone), East Africa (domestic), China (CSC), Canada (tech/healthcare)
- Focus: Timeline, scale, drivers, current state, red flags

**Country Work/Study Depth (11 posts)**
- Austria, Czechia, Hungary, Bulgaria, Iceland, Sweden, Luxembourg, Malta, Lithuania, Serbia, Guyana
- Focus: Visa routes, requirements, cost, timeline, red flags

**Platform Data (35 countries)**
- Language opportunity, work abroad history, policy timeline
- Focus: Structured data for country profiles

### Technical Areas (5 O-gates)

**Data & Metadata (O3, O10)**
- Canonical counts from Eleventy collection
- Source display and review metadata standardization

**User Experience (O8, O9, O11)**
- Country profile redesign with new data sections
- Work Abroad Agent demand/vacancy/sponsorship separation
- Documentation and release verification

---

## 📋 Quick Checklist

### To Start Immediately
- [ ] Read `docs/QUICK_REFERENCE_READY_NOW_VS_BLOCKED.md` (5 min)
- [ ] Read `docs/engineering/SPRINT_G_LANGUAGE_TASK.md` (10 min)
- [ ] Start G-L1 (German language) (2-3 hrs)

### Week 1 Completion
- [ ] G-L1 German language (2-3 hrs)
- [ ] G-H1 Nigeria→UK history (2-3 hrs)
- [ ] G-D1 Austria RWR (2-3 hrs)
- [ ] O3 Canonical Counts (2-3 hrs)

### Week 2 Completion
- [ ] G-L2, G-L3 (4-6 hrs)
- [ ] G-H2, G-H7 (4-6 hrs)
- [ ] G-D6, G-D9 (4-6 hrs)
- [ ] O10 Article Metadata (1-2 hrs)

### Week 3 Completion
- [ ] G-L4, G-L5, G-L6, G-L7 (8-12 hrs)
- [ ] G-H3, G-H4, G-H5, G-H6 (8-12 hrs)
- [ ] G-D2-D5, G-D7-D8, G-D10-D11 (16-24 hrs)
- [ ] O8 Country Profiles (3-4 hrs)

### Week 4 Completion
- [ ] G-Data Platform enrichment (1-2 hrs)
- [ ] O9 Work Abroad Agent (2-3 hrs)
- [ ] O11 Documentation & Release (1-2 hrs)
- [ ] Testing and fixes (4-8 hrs)

---

## 📊 Key Metrics

| Metric | Value |
|---|---|
| Blog posts live | 155 |
| Blog posts queued | 25 |
| Countries | 35 |
| Pathways | 75 |
| Evidence records | 226+ |
| Tests passing | 228/228 |
| Ready to execute NOW | 61-93 hrs |
| Blocked | 3-5 hrs |
| Total effort | ~48-72 hrs |

---

## 🔗 Documentation

**Task Files (Detailed Specs):**
- `docs/engineering/SPRINT_G_LANGUAGE_TASK.md`
- `docs/engineering/SPRINT_G_HISTORY_TASK.md`
- `docs/engineering/SPRINT_G_DEPTH_TASK.md`
- `docs/engineering/SPRINT_G_DATA_TASK.md`
- `docs/engineering/OVERHAUL_O_GATES_TASKFILE.md`
- `docs/engineering/QUARTERLY_FRESHNESS_AUDIT_ROUTINE.md`

**Quick Reference:**
- `docs/QUICK_REFERENCE_READY_NOW_VS_BLOCKED.md`

**Context:**
- `docs/project/ACTIVE_SPRINT.md` (this file)
- `docs/project/OWNER_ACTIONS.md`
- `docs/project/PHASE_STATUS.md`

---

**Status:** ✅ Ready to execute  
**Start with:** G-L1 (German language)  
**Next review:** 2026-12-11 (after Week 1)
