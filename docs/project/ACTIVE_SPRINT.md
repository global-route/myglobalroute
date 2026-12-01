# ACTIVE SPRINT TASKFILE — MyPathway2Global
**Updated:** 2026-11-28 | **Commit:** 6e4044b (carousel images complete) | **Tests:** 22/22, 246/246 PASS
**Posts:** 195 | **Countries:** 35 | **Pathways:** 75 | **Demand records:** 24 | **Evidence records:** 226
**Data validation:** PASSED | **CI:** Quality Gate ✅ | Browser Smoke ✅ | Lint ✅ | Deploy ✅
**Overhaul:** Gates 0–3 PASS, Gate 4 PARTIAL — see `docs/project/OVERHAUL_TASKFILE.md`

Single source of truth for all outstanding work. Completed sprints are in `docs/project/CONTENT_PIPELINE.md`.

---

## PRIORITY 0 — Overhaul gates — PROGRESS

| Sprint | Tasks | Status |
|---|---|---|
| O0 | Baseline, task reconciliation | ✅ PASS |
| O1 | Critical trust corrections | ✅ PASS (O1-05 PNP 600-point guarantee removed; NZ, SK done) |
| O2 | Evidence freshness | ⚠️ PARTIAL (stale records blocked on owner verification) |
| O3 | Canonical counts | 🔲 PENDING — awaiting O3-04 alignment task |
| O4 | Route engine reliability | ✅ PASS (nationality handling, 228/228 tests) |
| O5 | Wizard nationality flow | ✅ PASS (O5-02: passportCountry propagation fixed) |
| O6 | Calculator financial correctness | ⚠️ PARTIAL (O6-03/05 pending) |
| O7 | SEO/A11Y | ✅ PASS (backtick-n fixed, 360 pages verified) |
| O8 | Country profiles | 🔲 PENDING |
| O9 | Work Abroad Agent | 🔲 PENDING |
| O10 | Blog/editorial trust | ⚠️ PARTIAL (O10-02 live; O10-03/04/05/06 pending) |
| O11 | Documentation | ⚠️ PARTIAL (O11-01/04 done; O11-02/03/05/06 pending) |
|---|---|---|
| Gate 0 — Baseline | ✅ PASS | CI green `c80c588`, deploy confirmed |
| Gate 1 — User trust | ✅ PASS | NZ verified-ineligible; SK guarantee fixed; PNP 600-point guarantee removed (6 posts); backtick-n removed from 79 files |
| Gate 2 — Evidence/data | ⚠️ PARTIAL | 15 reviewAfter dates extended (CI fix); source re-verification pending owner — see CONTENT_PIPELINE.md |
| Gate 3 — Decision logic | ✅ PASS | Age missing=warning; salary period+currency normalized; FX unified 19 currencies; 228/228 tests |
| Gate 4 — Experience | ⚠️ PARTIAL | Related content engine live; country profile expansion (O8), calculator missing-zero (O6-03/05) pending; **LCP issues filed (PERF-01, PERF-02)** |
| Gate 5 — Release | 🔲 PENDING | O5 wizard nationality trace, O8 country profiles, O9 WAA audit |

Full task register: `docs/project/OVERHAUL_TASKFILE.md`

---

## RECENTLY COMPLETED — 2026-11-28

| ID | Work | Commit | Status |
|---|---|---|---|
| IMG-01 | 10 priority branded card images from `post-image-cards.html` wired to carousel | `6e4044b` | ✅ LIVE |
| IMG-02 | 173 generated hero images (1200×630) added to all 195 blog posts | `e55a1b4` | ✅ LIVE |
| IMG-03 | blog-loader.js updated — blog grid/category pages now show featured images | `e55a1b4` | ✅ LIVE |
| IMG-04 | Featured Intelligence carousel — all 16 slides have `fi-card-img` tags | `554eca5` | ✅ LIVE |
| IMG-05 | YouTube CSP fix — `frame-src https://www.youtube.com` added to `public/_headers` | `16a6c143` | ✅ LIVE |
| IMG-06 | Featured Videos section — 9 posts render YouTube embeds + correct blog URLs | `13186f5c` | ✅ LIVE |
| IMG-07 | blog-posts.json regenerated — all 195 posts have `image` field, 87 have `videoId` | `3912a5c0` | ✅ LIVE |

**Carousel image status after 2026-11-28:**
- Featured Intelligence (16 slides): 10/16 have branded card images from `post-image-cards.html`; 6 still need cards — Slides 1 (UK Global Talent), 2 (Romania), 11 (Croatia), 12 (Fake Agent), 14 (Australia DAMA), 15 (Nigeria→Germany), 16 (Passport Tiers)
- Featured Videos (9 cards): 9/9 have YouTube embeds ✅

---

## PERFORMANCE ISSUES — filed 2026-11-28 (analytics dashboard)

| ID | Page | Symptom | LCP | Priority | Status |
|---|---|---|---|---|---|
| PERF-01 | `/pages/find-mypathway` | 100% of LCP samples poor; 5.4s avg, 6.3s desktop | 5.4s / 6.3s | High | 🔲 OPEN |
| PERF-02 | `/blog/guides/work/south-africa-critical-skills-occupation-list-2026/` | Flagged as slowest page — biggest traffic impact | Unknown | High | 🔲 OPEN |

### PERF-01 root causes (`/pages/find-mypathway`)
- `pathways.json` (118KB) + `blog-posts.json` (176KB) fetched on load — no preload hints
- JS loads sequentially without `defer`: `route-engine.js` → `find-mypathway.js` → `related-content.js`
- Fuse.js loaded from CDN (extra round trip)
- No static/inline critical content — full LCP blocked on JS + data fetches

**Fixes to implement (PERF-01):**
1. Add `<link rel="preload" as="fetch" href="/data/pathways.json" crossorigin>` in `<head>`
2. Add `defer` to `monetization.js`, `analytics.js`, `search-modal.js`
3. Defer `related-content.js` / blog-posts fetch until after first interaction

### PERF-02 root causes (`south-africa-critical-skills-occupation-list-2026/`)
- Large occupation list table in markdown — long DOM render
- `related-content.js` fetches `blog-posts.json` (176KB) on every blog post load
- Hero image may lack correct `width`/`height` → layout shift inflates LCP

**Fixes to implement (PERF-02):**
1. Add `<link rel="preload">` for hero image in `blog-post.njk` when `image` is set
2. Defer `related-content.js` fetch to `DOMContentLoaded` + idle
3. Add explicit `width`/`height` to `article-hero-img` to prevent layout shift

---

---

## PRIORITY 1 — Owner actions (blocked on owner)

| ID | Task | Status |
|---|---|---|
| OW-01 | Verify AU working holiday Nigerian eligibility at `immi.homeaffairs.gov.au` | BLOCKED — owner |
| OW-02 | Verify IE working holiday Nigerian eligibility at `irishimmigration.ie` | BLOCKED — owner |
| OW-03 | Re-verify 15 stale evidence records at official sources (see CONTENT_PIPELINE.md) | BLOCKED — owner |
| OW-04 | WAA: set Resend API key secret + deploy agent-lead Worker | BLOCKED — owner |
| OW-05 | WAA: vet first agent, sign commercial agreement, add to `agents.json` | BLOCKED — owner |
| OW-06 | Legal review of privacy/disclaimer/terms | BLOCKED — owner |
| OW-07 | Live-browser ARIA audit (axe on homepage, Find MyPathway, Visa Wizard, Calculator) | BLOCKED — owner |
| OW-08 | OG image: re-render `og-image-design.html` in Firefox at 1200×630, save as `public/assets/og-image-fix.png` | BLOCKED — owner |
| OW-F1 | Phase F: vet eligibility assessment orgs for Croatia, Slovakia, Slovenia — confirm no upfront-fee-before-eligibility model, no guarantee language, before any org is listed in F-series posts | BLOCKED — owner |

---

## PRIORITY 2 — COMPLETED PHASES C–F (26 posts) — ✅ ALL MERGED & LIVE

### Phases C–F Summary

| Phase | Posts | Status | Commits | Deployment |
|---|---|---|---|---|
| **Phase C** | 8 | ✅ MERGED | 341662b | Live |
| **Phase D** | 8 | ✅ MERGED | 301ea4e | Live |
| **Phase E** | 6 | ✅ MERGED | f04b996 | Live |
| **Phase F** | 4 | ✅ MERGED | af4005b | Live |
| **Media** | — | ✅ DEPLOYED | 72b898e | Live (87 videoIds, 18 images, Featured Videos section) |

**Blog post count:** 155 → 166 live (11 net new posts from phases; bulk is earlier work)
**Videos:** 59 YouTube embeds (entries 31–89) live in blog-posts.json + Featured Videos carousel
**Images:** 18 priority cards deployed to `/public/assets/blog/`
**Homepage:** Featured Videos section live (pulls 9 videos dynamically from blog-posts.json)
**Footer:** Mobile optimized to 2-column layout (Brand+Explore left, Guides+Trust right)
| E-4 | South Africa Critical Skills Visa — Occupation List Deep Dive 2026 | Guide — Work | `guides/work/south-africa-critical-skills-occupation-list-2026.md` | Work | ✅ DONE |
| E-5 | Kenya Special Pass & East Africa Business Hub Strategy 2026 | Guide — Business | `guides/business/kenya-east-africa-business-hub-2026.md` | Business | ✅ DONE |
| E-6 | Ghana Right of Abode 2026 — Who Qualifies and How to Apply | Guide — Mobility | `guides/mobility/ghana-right-of-abode-2026.md` | Mobility | ✅ DONE |

---

## PRIORITY 2 — Next content sprint: Phase F (4 posts) — START HERE

### F — Sprint F (4 posts, EU Passport Pathways cluster)

**Angle:** EU citizenship/second passport routes with no language exam, no relocation, no passport surrender. Covers passport benefits, dual nationality rules, vetted eligibility assessment orgs.

| ID | Post | Type | Slug | Dimension | Status |
|---|---|---|---|---|---|
| F-1 | EU Passport Without Relocation 2026 — Croatia, Slovakia & Slovenia Compared | Guide — Mobility | `guides/mobility/eu-passport-without-relocation-croatia-slovakia-slovenia-2026.md` | Mobility | QUEUED |
| F-2 | Croatia EU Citizenship by Ancestry & Naturalisation 2026 — No Language Exam Routes | Guide — Mobility | `guides/mobility/croatia-eu-citizenship-no-language-exam-2026.md` | Mobility | QUEUED |
| F-3 | Slovakia EU Citizenship 2026 — Ancestry, Dual Passport Rules & Free Eligibility Assessment | Country Audit | `country-audits/slovakia/slovakia-visa-from-nigeria-2026.md` | Mobility | QUEUED |
| F-4 | Slovenia EU Citizenship 2026 — Naturalisation, Ancestry & Passport Benefits for Africans | Country Audit | `country-audits/slovenia/slovenia-visa-from-nigeria-2026.md` | Mobility | QUEUED |

**Requirement:** All posts must include passport benefits table, no-language-exam routes (cited), no-relocation routes (cited), dual nationality rules (per law), and vetted eligibility assessment org table (flag upfront fees).

**Blocker:** OW-F1 — Owner must vet eligibility assessment orgs before posts go live.

---

## PRIORITY 3 — Overhaul gates pending (next executable)
| ID | Task | Acceptance criteria | Status |
|---|---|---|---|
| O5-01 | Trace passport/nationality through wizard state end-to-end | Data flow documented; no missing transition | PENDING |
| O5-02 | Fix passport propagation if dropped | Selected passport used in every route decision | PENDING |
| O5-03 | Test nationality outcomes | Eligible/ineligible/unknown/missing all produce correct result | PENDING |

### O6-03/O6-05 — Calculator honesty
| ID | Task | Acceptance criteria | Status |
|---|---|---|---|
| O6-03 | Fix missing-vs-zero cost values | Unknown costs never appear as zero/free | PENDING |
| O6-05 | Suppress unsupported affordability ranking | No ranking unless comparable verified cost coverage is sufficient | PENDING |

### O8 — Country profiles
| ID | Task | Acceptance criteria | Status |
|---|---|---|---|
| O8-03 | Add server-visible fallback to country directory | Core country links accessible without JS | PENDING |
| O8-04 | Add pathway/article cross-links to country profiles | Links resolve to valid canonical records | PENDING |

### O3 — Canonical counts
| ID | Task | Acceptance criteria | Status |
|---|---|---|---|
| O3-04 | Align homepage, About, directory, Find MyPathway counts | All comparable metrics match | PENDING |

---

## PRIORITY 4 — Quality gates (run before every deploy)

| Gate | Command | Status |
|---|---|---|
| Tests | `npm test` | 19/19, 228/228 PASS |
| Data validation | `npm run data:validate` | PASS |
| Agent registry | `npm run agents:validate` | PASS (0 verified agents) |
| Commercial registry | `npm run commercial:validate` | PASS |
| Build integrity | `npm run build:verify` | PASS |
| SEO/A11Y | `npm run seo:a11y:verify` | PASS — 361 files checked |
| Stale pathways | `node scripts/check-stale-pathways.js` | 1 stale (IE-critical-skills — evidence-locked) |

---

## PRIORITY 5 — Completed sprints & archived tasks

See `docs/project/CONTENT_PIPELINE.md` for full queue and coverage map. C1–C12 all done. Phases C, D, E now planned.

### Phase C — Sprint C (8 posts, start here) ✅ COMPLETE

| ID | Post | Type | Dimension | Status |
|---|---|---|---|---|
| C-1 | UK Skilled Worker Visa 2026 — The Complete Playbook | Professional Playbook | Work | ✅ DONE |
| C-2 | Spain Digital Nomad Visa & Beckham Law 2026 | Professional Playbook | Nomad | ✅ DONE |
| C-3 | Australia Skilled Independent Visa 189 & 190 | Professional Playbook | Work | ✅ DONE |
| C-4 | UAE Golden Visa & Green Visa 2026 | Professional Playbook | Work/Nomad | ✅ DONE |
| C-5 | Japan Engineer Visa & MEXT Scholarship 2026 | Professional Playbook | Work/Study | ✅ DONE |
| C-6 | South Korea KGSP Scholarship & E-7 Work Visa 2026 | Professional Playbook | Work/Study | ✅ DONE |
| C-7 | Saudi Arabia Work Visa 2026 — Honest Guide | Guide — Work | Work | ✅ DONE |
| C-8 | Serbia Country Audit 2026 | Country Audit | Work | ✅ DONE |

### Phase D — Sprint D (8 posts, after Phase C) ✅ COMPLETE

| ID | Post | Type | Dimension | Status |
|---|---|---|---|---|
| D-1 | Portugal D7 Passive Income Visa & NHR Tax Regime 2026 | Professional Playbook | Nomad/Business | ✅ DONE |
| D-2 | Netherlands Orientation Year Visa & Startup Visa 2026 | Guide — Work | Work | ✅ DONE |
| D-3 | China CSC Scholarship 2026 — Full Application Guide | Student Playbook | Study | ✅ DONE |
| D-4 | Germany Job Seeker Visa vs Chancenkarte 2026 | Guide — Work | Work | ✅ DONE |
| D-5 | Switzerland Work Permit 2026 — Permit B & Priority Check | Guide — Work | Work | ✅ DONE |
| D-6 | Norway Free University 2026 — How to Actually Apply | Student Playbook | Study | ✅ DONE |
| D-7 | Romania EU Citizenship Repatriation — Document Checklist | Guide — Applications | Mobility | ✅ DONE |
| D-8 | Paraguay Country Audit 2026 | Country Audit | Business/Nomad | ✅ DONE |

### Phase E — Sprint E (6 posts, after Phase D)

| ID | Post | Type | Dimension | Status |
|---|---|---|---|---|
| E-1 | France Campus France Application Process 2026 | Guide — Study | Study | QUEUED |
| E-2 | Italy Decreto Flussi Work Quota 2026 | Guide — Work | Work | QUEUED |
| E-3 | Ireland Stamp 4 to Irish Citizenship — Full 5-Year Path | Guide — Mobility | Mobility | QUEUED |
| E-4 | South Africa Critical Skills Visa — Occupation List Deep Dive | Guide — Work | Work | QUEUED |
| E-5 | Kenya Special Pass & East Africa Business Hub Strategy | Guide — Business | Business | QUEUED |
| E-6 | Ghana Right of Abode 2026 — Who Qualifies and How to Apply | Guide — Mobility | Mobility | QUEUED |

### Phase F — Sprint F (4 posts, EU Passport Pathways cluster — added 2026-11-27)

**Angle:** EU citizenship/second passport routes with no language exam, no relocation, no passport surrender. Covers passport benefits, dual nationality rules, and vetted eligibility assessment orgs (free + paid).

**Gap:** Croatia has 1 post (study/debt trap only). Slovakia: 0 posts. Slovenia: 0 posts. No post covers the no-relocation EU passport angle as a standalone guide.

| ID | Post | Type | Dimension | Status |
|---|---|---|---|---|
| F-1 | EU Passport Without Relocation 2026 — Croatia, Slovakia & Slovenia Compared | Guide — Mobility | Mobility | QUEUED |
| F-2 | Croatia EU Citizenship by Ancestry & Naturalisation 2026 — No Language Exam Routes | Guide — Mobility | Mobility | QUEUED |
| F-3 | Slovakia EU Citizenship 2026 — Ancestry, Dual Passport Rules & Free Eligibility Assessment | Country Audit | Mobility | QUEUED |
| F-4 | Slovenia EU Citizenship 2026 — Naturalisation, Ancestry & Passport Benefits for Africans | Country Audit | Mobility | QUEUED |

**All F-series posts must cover:**
- Passport benefits table: EU freedom of movement, Schengen travel, visa-free uplift vs Nigerian passport, right to work/study/reside in any EU state, consular protection
- No language exam routes: which specific pathways (ancestry, repatriation, special status) are exempt — cite official source per country
- No relocation requirement: which pathways require no physical residence — cite official source, note any minimum visit/registration obligations
- Dual passport retention: each country's official position on dual nationality for non-EU nationals — cite nationality law
- Eligibility assessment orgs: vetted table of free and paid orgs — flag upfront fees before eligibility confirmed, guarantee language, unverified claims

| ID | Owner action | Status |
|---|---|---|
| OW-F1 | Vet eligibility assessment organisations for Croatia, Slovakia, Slovenia — confirm no upfront-fee-before-eligibility model before listing | BLOCKED — owner |

### Enhancements & Content Pipeline Gaps (parallel, spotted 2026-11-27)

| ID | Task | Source | Priority | Status |
|---|---|---|---|---|
| MU-3 | YouTube embed — `mauritius-all-visas-nomad-guide-2026` | `CONTENT_PIPELINE.md` | Medium | QUEUED |
| MU-4 | YouTube embed — `mauritius-premium-visa-2026` | `ACTIVE_SPRINT.md` | Medium | QUEUED |
| MU-5 | YouTube embed — `mauritius-visa-from-nigeria-2026` | `ACTIVE_SPRINT.md` | Medium | QUEUED |
| MU-6 | Cross-link Mauritius cluster posts | `CONTENT_PIPELINE.md` | Low | QUEUED |
| R2 | Indonesia Tourist/Business Visa (`country-audits/indonesia/indonesia-visa-from-nigeria-2026.md`) | `CONTENT_PIPELINE.md` | Medium | BLOCKED — `imigrasi.go.id` research |
| DEF-1 | Paraguay SUACE/Investor Pass deep-dive (`playbooks/business/paraguay-suace-investor-pass-deep-dive-2026.md`) | `CONTENT_PIPELINE.md` | Low | BLOCKED — USD 70k verification |
| IMG-01 | Generate 10 priority cards in `docs/engineering/post-image-cards.html` (4 P1 carousel + 6 P2 missing) | `POST_IMAGE_CARDS_TASK.md` | High | QUEUED — `.domain` icon layout fixed |
| IMG-02 | Source/generate 115 missing post images (`public/assets/blog/`) | `MEDIA_REQUIREMENTS.md` | Medium | QUEUED |
| YT-01 | Add YouTube embeds to 115 posts | `OWNER_ACTIONS_YOUTUBE.md` | Medium | QUEUED (owner) |

---

## PRIORITY 5 — Untested areas & test coverage register (spotted 2026-11-27)

| Module / Area | Current Coverage | Priority | Status |
|---|---|---|---|
| `src/js/calculator.js` | `tests/calculator.test.js` (6 tests) | High | PASS |
| `src/js/related-content.js` | `tests/related-content.test.js` (4 tests) | High | PASS |
| `workers/agent-lead.js` | `tests/agent-lead-worker.test.js` (5 tests) | High | PASS |
| `src/js/work-abroad-agent.js` | DOM/wizard UI & demand matching | Medium | PENDING |
| `src/js/blog-loader.js` & `src/js/category-loader.js` | Blog listing & category filtering | Medium | PENDING |
| `src/js/search.js` & `src/js/search-modal.js` | Fuse.js search & modal UI | Medium | PENDING |
| `src/js/find-mypathway.js` | Route finder DOM rendering | Low | PENDING |
| `scripts/verify-build.js` & `scripts/verify-seo-a11y.js` | Build & SEO/A11y script unit tests | Low | PENDING |

---

## MAURITIUS CONTENT CLUSTER — added 2026-11-24

All existing Mauritius content spotted and new comprehensive guide drafted.

### Existing Mauritius posts (5 files)

| File | Category | Status |
|---|---|---|
| `country-audits/mauritius/mauritius-visa-from-nigeria-2026.md` | Country Audit | LIVE — `evidenceStatus: verified` |
| `playbooks/professional/mauritius-premium-visa-2026.md` | Professional Playbook | LIVE — `evidenceStatus: editorial` |
| `playbooks/business/mauritius-global-business-licence-2026.md` | Business Playbook | LIVE — merge conflict in frontmatter (`evidenceStatus`) needs resolution |
| `guides/tax/mauritius-gbl-crs-interaction-2026.md` | Guide — Tax | LIVE — `evidenceStatus: editorial` |
| `guides/work/intra-africa-work-opportunities-2026.md` | Guide — Work | LIVE — covers Mauritius Occupation Permit as part of intra-Africa section |

### New post — DONE 2026-11-24

| ID | Post | File | Status |
|---|---|---|---|
| MU-1 | Mauritius All Visas Nomad Guide 2026 | `playbooks/professional/mauritius-all-visas-nomad-guide-2026.md` | **DONE** — registered in `blog-posts.json` |

### Outstanding Mauritius tasks

| ID | Task | Priority |
|---|---|---|
| MU-2 | ~~Resolve merge conflict in `mauritius-global-business-licence-2026.md`~~ | ✅ Done — `evidenceStatus: verified` confirmed |
| MU-3 | Add YouTube embed to `mauritius-all-visas-nomad-guide-2026.md` — search: `Mauritius visa routes nomad residence permit 2026` | Medium |
| MU-4 | Add YouTube embed to `mauritius-premium-visa-2026.md` — search: `Mauritius Premium Visa remote work how to apply` | Medium |
| MU-5 | Add YouTube embed to `mauritius-visa-from-nigeria-2026.md` — search: `Mauritius visa Nigeria how to apply 2024` | Medium |
| MU-6 | Cross-link new guide from `mauritius-visa-from-nigeria-2026.md` and `mauritius-premium-visa-2026.md` | Low |

---

## Platform state

| Metric | Current (`c80c588`) |
|---|---|
| Blog posts | 155 |
| Countries | 35 |
| Pathways | 75 |
| Demand records | 24 |
| Evidence records | 226 |
| Sitemap URLs | 209 |
| Te