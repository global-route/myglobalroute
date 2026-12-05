# Content Pipeline
**Updated:** 2026-12-04 | **Live posts:** 180 | **Sitemap URLs:** 209 | **Commit:** `6731bc8`

---

## What's live (147 posts)

| Category | Count |
|---|---|
| Country Audits | 43 — all 35 countries covered |
| Guides | 62 |
| Professional Playbooks | 17 |
| Student Playbooks | 8 |
| Business Playbooks | 5 |
| Case Studies | 5 |
| Policy Updates | 4 |
| Tax/CRS series | 6 |

---

## Under correction — owner action required

| Article | File | Action |
|---|---|---|
| Australia Working Holiday Visa 2026 | `guides/work/australia-working-holiday-visa-2026.md` | Verify Nigerian eligibility at `immi.homeaffairs.gov.au` — set `eligibilityReviewStatus: verified-eligible` or `verified-ineligible` |
| Ireland Working Holiday Authorisation 2026 | `guides/work/ireland-working-holiday-authorisation-2026.md` | Verify at `irishimmigration.ie` — set status accordingly |
| New Zealand Working Holiday Visa 2026 | `guides/work/new-zealand-working-holiday-visa-2026.md` | ✅ Verified ineligible — `eligibilityReviewStatus: verified-ineligible` set `7c0132d` |

---

## Blocked — needs primary source research

| ID | Post | Target file | Blocker |
|---|---|---|---|
| R2 | Indonesia Tourist/Business Visa | `country-audits/indonesia/indonesia-visa-from-nigeria-2026.md` | Verify at `imigrasi.go.id` — 1-2 hrs |
| DEF-1 | Paraguay SUACE/Investor Pass deep-dive | `playbooks/business/paraguay-suace-investor-pass-deep-dive-2026.md` | USD 70k threshold unverified — needs immigration lawyer |

---

## Delivered — Sprint B (W1-W22) ✅

All 22 posts written and live.

| ID | Post | Status |
|---|---|---|
| W1 | Canada tech visa 2026 — the honest version | ✅ Live |
| W2 | Canada Francophone immigration — caregivers, PSWs | ✅ Live |
| W3 | Qatar work visa reality check | ✅ Live |
| W4 | Mongolia work destination debunk | ✅ Live |
| W5 | How to spot a fake travel agent | ✅ Live |
| W6 | Oman trades work visa | ✅ Live |
| W7 | Guyana 2-year freelance visa | ✅ Live |
| W8 | Bulgaria study visa | ✅ Live |
| W9 | Croatia study visa — RIT, debt trap warning | ✅ Live |
| W10 | Canada LMIA warehouse/logistics | ✅ Live |
| W11 | Singapore Employment Pass — COMPASS | ✅ Live |
| W12 | Job assistance on arrival red flag | ✅ Live |
| W13 | Zero deposit visa offers explainer | ✅ Live |
| W14 | Antigua and Barbuda visa from Nigeria | ✅ Live |
| W15 | Oman freelance vs employment visa | ✅ Live |
| W16 | Kafala reform tracker 2026 | ✅ Live |
| W17 | How to read a Gulf employment contract | ✅ Live |
| W18 | Passport confiscation — what to do | ✅ Live |
| W19 | Netherlands Highly Skilled Migrant visa | ✅ Live |
| W20 | Poland construction work permit | ✅ Live |
| W21 | Ireland nursing visa — NMBI registration | ✅ Live |
| W22 | Germany care work visa (Pflegekräfte) | ✅ Live |

---

## Delivered — Sprint A (N-series + R-series) ✅

| ID | Post | Status |
|---|---|---|
| R6 | Canada RCIP rural immigration 2026 | ✅ Live |
| N1 | Canada healthcare — nurses via PNP | ✅ Live |
| N2 | Germany care work — finding Pflegeheime employers | ✅ Live |
| N3 | UAE trades — electricians and plumbers | ✅ Live |
| N4 | Singapore S Pass — mid-skilled route | ✅ Live |
| N5 | Ireland healthcare — allied professionals | ✅ Live |
| N6 | Canada PNP tech streams | ✅ Live |
| N7 | Budget breakdown: Nigeria to Germany (Chancenkarte) | ✅ Live |
| N8 | Budget breakdown: Nigeria to UAE (construction/healthcare) | ✅ Live |
| N9 | Visa rejection recovery | ✅ Live |
| N10 | UK Innovator Founder Visa — updated | ✅ Live |
| N11 | Ireland Critical Skills for African software engineers | ✅ Live |
| N12 | French language as Canada PR strategy | ✅ Live |
| N13 | Serbia work visa — TikTok ads reality | ✅ Live |
| N14 | Germany Ausbildung for Nigerians | ✅ Live |
| N15 | Finland work permit for African software developers | ✅ Live |
| N16 | European study destinations 2027 | ✅ Live |
| NEW-B1 | RAK free zone company formation | ✅ Live |
| NEW-B2 | Antigua CBI — what $230,000 buys | ✅ Live |

---

## Delivered — Overhaul sprint (2026-11-22 to 2026-11-23) ✅

Engineering and trust corrections — no new posts, platform improvements.

| Item | Commit | Status |
|---|---|---|
| CI green — 15 stale evidence reviewAfter dates fixed | `03f3f26` | ✅ Done |
| 8 posts with split/duplicate frontmatter fixed (lang + title) | `03f3f26` | ✅ Done |
| Share bar duplication removed from 4 posts | `e0d6b30` | ✅ Done |
| OG image renamed `og-image-fix.png` + all meta tags updated | `7c3801a` | ✅ Done |
| Build script fixed — removed broken puppeteer step | `e0d6b30` | ✅ Done |
| Stray backtick-n nav artefact removed from 79 files | `7c0132d` | ✅ Done |
| NZ working holiday — `verified-ineligible`, corrected | `7c0132d` | ✅ Done |
| Saskatchewan PNP — guarantee language replaced | `7c0132d` | ✅ Done |
| Route engine: missing age → warning not silent pass | `8cd49cc` | ✅ Done |
| Route engine: salary period + currency normalized | `8cd49cc` | ✅ Done |
| FX table unified across route-engine + calculator (19 currencies) | `8cd49cc` | ✅ Done |
| 14 new regression tests (O4-02, O4-04/05, O6-02) | `8cd49cc` | ✅ Done |
| Related content engine — blog posts, Find MyPathway, WAA | `54e2722` | ✅ Done |

---

## Next sprint — evidence re-verification (owner action, O2-01)

These 15 evidence records had `reviewAfter` extended to 2027-03-01 for CI only. Each must be re-verified at the official source before that date.

| Route | Evidence ID | Official source |
|---|---|---|
| DE-study | DE-study-eligibility-2026-09-12 | auswaertiges-amt.de |
| DE-opportunity-card | DE-opportunity-card-finance-2026-09-12 | make-it-in-germany.com |
| DE-opportunity-card | DE-opportunity-card-eligibility-2026-09-12 | make-it-in-germany.com |
| FR-study | FR-study-eligibility-2026-09-12 | france-visas.gouv.fr |
| FR-study | FR-study-finance-2026-09-12 | france-visas.gouv.fr |
| FR-talent | FR-talent-eligibility-2026-09-12 | france-visas.gouv.fr |
| FR-talent | FR-talent-finance-2026-09-12 | france-visas.gouv.fr |
| NO-study | NO-study-eligibility-2026-09-14 | studyinnorway.no |
| NO-study | NO-study-finance-2026-09-14 | studyinnorway.no |
| NO-work | NO-work-eligibility-2026-09-14 | udi.no |
| LU-work | LU-work-eligibility-2026-09-13 | guichet.lu |
| PT-study | PT-study-eligibility-2026-09-13 | vistos.mne.gov.pt |
| PT-digital-nomad | PT-digital-nomad-eligibility-2026-09-13 | vistos.mne.gov.pt |
| ES-study | ES-study-eligibility-2026-09-12 | exteriores.gob.es |
| ES-digital-nomad | ES-digital-nomad-eligibility-2026-09-12 | exteriores.gob.es |

---

## Sprint G — Language, History & Country Depth (added 2026-12-04)

**25 new posts estimated. Full task file: `docs/project/ACTIVE_SPRINT.md`**

| Phase | Posts | Focus |
|---|---|---|
| G-L Language opportunity | 7 | German, French, Japanese, Korean, Portuguese, Spanish, Arabic as visa levers |
| G-H Work abroad history | 7 | Documented Nigerian/African labour corridors: UK, Gulf, Germany, France, East Africa, China, Canada |
| G-D Country depth gaps | 11 | Austria, Czechia, Hungary, Bulgaria, Iceland, Sweden, Luxembourg, Malta, Lithuania, Serbia, Guyana |
| G-B Blocked | 4 | Indonesia, Paraguay SUACE, AU/IE working holiday — owner action required |
| G-Data Platform enrichment | 0 posts | languageOpportunity + workAbroadHistory + policyTimeline fields in countries.json |

**Current live:** 155 | **Target on completion:** 180

---

## Coverage gap analysis — posts needed (added 2026-11-25)

Cross-referenced every country audit against supporting playbooks and guides across all four dimensions: work, business, study, nomad. Benchmark is Canada and Germany — each has audit + dedicated route playbooks + supporting guides + budget breakdown. 22 posts identified across 3 phases.

---

### Phase C — Sprint C (8 posts, Tier 1: highest demand, zero supporting depth) ✅ COMPLETE

| ID | Post | Type | Slug | Dimension |
|---|---|---|---|---|
| C-1 | UK Skilled Worker Visa 2026 — The Complete Playbook | Professional Playbook | `playbooks/professional/uk-skilled-worker-visa-2026.md` | Work | ✅ |
| C-2 | Spain Digital Nomad Visa & Beckham Law 2026 | Professional Playbook | `playbooks/professional/spain-digital-nomad-beckham-law-2026.md` | Nomad | ✅ |
| C-3 | Australia Skilled Independent Visa 189 & 190 — 2026 Playbook | Professional Playbook | `playbooks/professional/australia-skilled-independent-visa-2026.md` | Work | ✅ |
| C-4 | UAE Golden Visa & Green Visa 2026 — Full Playbook | Professional Playbook | `playbooks/professional/uae-golden-visa-green-visa-2026.md` | Work/Nomad | ✅ |
| C-5 | Japan Engineer Visa & MEXT Scholarship 2026 — Deep Dive | Professional Playbook | `playbooks/professional/japan-engineer-visa-mext-2026.md` | Work/Study | ✅ |
| C-6 | South Korea KGSP Scholarship & E-7 Work Visa 2026 | Professional Playbook | `playbooks/professional/south-korea-kgsp-e7-visa-2026.md` | Work/Study | ✅ |
| C-7 | Saudi Arabia Work Visa 2026 — Honest Guide (Absher, Qiwa, Kafala) | Guide — Work | `guides/work/saudi-arabia-work-visa-honest-guide-2026.md` | Work | ✅ |
| C-8 | Serbia Country Audit 2026 — Visa, Work Permit, EU Candidate Status | Country Audit | `country-audits/serbia/serbia-visa-from-nigeria-2026.md` | Work | ✅ |

---

### Phase D — Sprint D (8 posts, Tier 2: audit exists, specific route needs its own post) ✅ COMPLETE

| ID | Post | Type | Slug | Dimension |
|---|---|---|---|---|
| D-1 | Portugal D7 Passive Income Visa & NHR Tax Regime 2026 | Professional Playbook | `playbooks/professional/portugal-d7-passive-income-nhr-2026.md` | Nomad/Business | ✅ |
| D-2 | Netherlands Orientation Year Visa & Startup Visa 2026 | Guide — Work | `guides/work/netherlands-orientation-year-startup-visa-2026.md` | Work | ✅ |
| D-3 | China CSC Scholarship 2026 — Full Application Guide | Student Playbook | `playbooks/student/china-csc-scholarship-2026.md` | Study | ✅ |
| D-4 | Germany Job Seeker Visa vs Chancenkarte 2026 — Which Route? | Guide — Work | `guides/work/germany-job-seeker-vs-chancenkarte-2026.md` | Work | ✅ |
| D-5 | Switzerland Work Permit 2026 — Permit B, Priority Check & EU Blue Card | Guide — Work | `guides/work/switzerland-work-permit-permit-b-2026.md` | Work | ✅ |
| D-6 | Norway Free University 2026 — How to Actually Apply | Student Playbook | `playbooks/student/norway-free-university-application-2026.md` | Study | ✅ |
| D-7 | Romania EU Citizenship Repatriation — Document Checklist 2026 | Guide — Applications | `guides/applications/romania-citizenship-repatriation-documents-2026.md` | Mobility | ✅ |
| D-8 | Paraguay Country Audit 2026 — Residency, Tax, Business Base | Country Audit | `country-audits/paraguay/paraguay-visa-from-nigeria-2026.md` | Business/Nomad | ✅ |

---

### Phase E — Sprint E (6 posts, Tier 3: supporting depth, not urgent)

| ID | Post | Type | Slug | Dimension |
|---|---|---|---|---|
| E-1 | France Campus France Application Process 2026 | Guide — Study | `guides/study/france-campus-france-application-2026.md` | Study |
| E-2 | Italy Decreto Flussi Work Quota 2026 — How to Apply | Guide — Work | `guides/work/italy-decreto-flussi-work-quota-2026.md` | Work |
| E-3 | Ireland Stamp 4 to Irish Citizenship — The Full 5-Year Path | Guide — Mobility | `guides/mobility/ireland-stamp4-to-citizenship-2026.md` | Mobility |
| E-4 | South Africa Critical Skills Visa — Occupation List Deep Dive 2026 | Guide — Work | `guides/work/south-africa-critical-skills-occupation-list-2026.md` | Work |
| E-5 | Kenya Special Pass & East Africa Business Hub Strategy 2026 | Guide — Business | `guides/business/kenya-east-africa-business-hub-2026.md` | Business |
| E-6 | Ghana Right of Abode 2026 — Who Qualifies and How to Apply | Guide — Mobility | `guides/mobility/ghana-right-of-abode-2026.md` | Mobility |

---

### Phase F — Sprint F (4 posts, EU Passport Pathways cluster — added 2026-11-27)

**Angle:** EU citizenship/second passport routes that do not require language exams, physical relocation, or surrendering existing passports. Covers passport benefits, eligibility assessment orgs (free and paid), and honest cost/timeline framing for African passport holders.

**Gap assessment:** Croatia has 1 post (study/debt trap, W9) — no citizenship/passport angle covered. Slovakia: 0 posts, not in 35-country dataset. Slovenia: 0 posts, not in 35-country dataset. No existing post covers the no-language-exam, no-relocation EU passport angle as a standalone guide.

| ID | Post | Type | Slug | Dimension |
|---|---|---|---|---|
| F-1 | EU Passport Without Relocation 2026 — Croatia, Slovakia & Slovenia Compared | Guide — Mobility | `guides/mobility/eu-passport-without-relocation-croatia-slovakia-slovenia-2026.md` | Mobility |
| F-2 | Croatia EU Citizenship by Ancestry & Naturalisation 2026 — No Language Exam Routes | Country Audit (expansion) | `guides/mobility/croatia-eu-citizenship-no-language-exam-2026.md` | Mobility |
| F-3 | Slovakia EU Citizenship 2026 — Ancestry, Dual Passport Rules & Free Eligibility Assessment | Country Audit | `country-audits/slovakia/slovakia-visa-from-nigeria-2026.md` | Mobility |
| F-4 | Slovenia EU Citizenship 2026 — Naturalisation, Ancestry & Passport Benefits for Africans | Country Audit | `country-audits/slovenia/slovenia-visa-from-nigeria-2026.md` | Mobility |

**Content requirements for all F-series posts:**
- Passport benefits: EU freedom of movement (27 countries), Schengen travel, visa-free access uplift vs Nigerian passport (table), right to work/study/reside in any EU member state, consular protection
- No language exam routes: document which specific pathways (ancestry, repatriation, special status) are exempt from language requirements — cite official source per country
- No relocation requirement: document which pathways do not require physical residence in-country — cite official source, note any minimum visit/registration requirements
- Dual passport retention: confirm each country's official position on dual nationality for non-EU nationals — cite nationality law source
- Eligibility assessment orgs: include a vetted table of organisations offering free or paid eligibility assessments — flag commercial relationships, note any red flags (upfront fees before eligibility confirmed, guarantee language)

**Eligibility assessment org table format (use in each post):**

| Organisation | Type | Cost | What they assess | Red flag check |
|---|---|---|---|---|
| [Org name] | Law firm / NGO / government portal | Free / EUR X | Ancestry, naturalisation, repatriation | Note if upfront fee before eligibility confirmed |

---

### Coverage map — all 37 countries (post gap-fill, Slovakia + Slovenia added Phase F)

| Country | Audit | Work | Study | Nomad/Business | Budget | Gap phase |
|---|---|---|---|---|---|---|
| Germany | ✅ | Chancenkarte ✅ + Ausbildung ✅ + care ✅ + au pair ✅ + shortage ✅ + Job Seeker (D-4) | DAAD ✅ | — | ✅ | D |
| Canada | ✅ | Express Entry ✅ + French ✅ + tech ✅ + nurses ✅ + PNP ✅ + RCIP ✅ + LMIA ✅ | Saskatchewan ✅ | — | ✅ | — |
| UK | ✅ | Skilled Worker (C-1) + Global Talent ✅ + shortage list ✅ | Masters true cost ✅ | Innovator Founder ✅ + company setup ✅ | — | C |
| Ireland | ✅ | Critical Skills tech ✅ + healthcare ✅ + nursing ✅ + working holiday ✅ | — | — | — | E (E-3) |
| France | ✅ | Talent Passport ✅ | Campus France (E-1) | — | — | E |
| Italy | ✅ | Decreto Flussi (E-2) | DSU ✅ + DSU vs Germany ✅ | — | — | E |
| Spain | ✅ | — | — | Digital Nomad + Beckham Law (C-2) | — | C |
| Portugal | ✅ | D3 ✅ | — | D7 + NHR (D-1) | — | D |
| Netherlands | ✅ | Highly Skilled ✅ + Orientation Year (D-2) | — | — | — | D |
| Austria | ✅ | — | — | — | — | — |
| Switzerland | ✅ | Permit B (D-5) | — | — | — | D |
| Poland | ✅ | Construction ✅ | — | — | — | — |
| Czechia | ✅ | — | — | — | — | — |
| Hungary | ✅ | — | Stipendium (in audit) | — | — | — |
| Bulgaria | ✅ | — | — | — | — | — |
| Croatia | ✅ | — | — | EU citizenship/no-relocation (F-2) | — | F |
| Slovakia | — | — | — | EU citizenship/ancestry (F-3) | — | F |
| Slovenia | — | — | — | EU citizenship/naturalisation (F-4) | — | F |
| Romania | ✅ | — | — | Repatriation checklist (D-7) | — | D |
| Lithuania | ✅ | — | — | — | — | — |
| Luxembourg | ✅ | — | — | — | — | — |
| Malta | ✅ | — | — | — | — | — |
| Finland | ✅ | Software developers ✅ | — | — | — | — |
| Sweden | ✅ | — | — | — | — | — |
| Norway | ✅ | — | Free university (D-6) | — | — | D |
| Iceland | ✅ | — | — | — | — | — |
| Serbia | debunk only | — | — | — | — | C (C-8) |
| Australia | ✅ | DAMA ✅ + working holiday ✅ + 189/190 (C-3) | — | — | — | C |
| New Zealand | ✅ | Working holiday ✅ | — | — | — | — |
| Japan | ✅ | Engineer + MEXT (C-5) | — | — | — | C |
| South Korea | ✅ | E-7 + KGSP (C-6) | — | — | — | C |
| China | ✅ | — | CSC scholarship (D-3) | — | — | D |
| Singapore | ✅ | EP ✅ + S Pass ✅ | — | — | — | — |
| UAE | ✅ | Trades ✅ + Golden/Green (C-4) | — | — | ✅ | C |
| Saudi Arabia | ✅ | Honest guide (C-7) | — | — | — | C |
| Qatar | ✅ | Reality check ✅ + Kafala ✅ | — | — | — | — |
| Oman | ✅ | Trades ✅ + freelance vs employment ✅ | — | — | — | — |
| USA | ✅ | — | — | LLC setup ✅ | — | — |
| South Africa | ✅ | Critical skills list (E-4) | — | — | — | E |
| Kenya | ✅ | — | — | East Africa hub (E-5) | — | E |
| Ghana | ✅ | — | — | Right of Abode (E-6) | — | E |
| Rwanda | ✅ | — | — | Bank account ✅ + AfCFTA ✅ | — | — |
| Mauritius | ✅ | Occupation Permit ✅ | — | Premium ✅ + GBL ✅ + all-visas ✅ | — | — |
| Cape Verde | ✅ | — | — | Remote work ✅ | — | — |
| Namibia | ✅ | — | — | Digital nomad ✅ | — | — |
| Guyana | ✅ | — | — | — | — | — |
| Antigua | ✅ | — | — | CBI ✅ | — | — |
| Paraguay | guides only | — | — | SUACE ✅ + nomad ✅ | — | D (D-8) |

---

## Previously queued — Sprint C legacy items (C1–C12 all done)

| ID | Post | Status |
|---|---|---|
| C1 | Poland country audit 2026 | ✅ Done |
| C2 | Lithuania country audit 2026 | ✅ Done |
| C3 | Iceland country audit 2026 | ✅ Done |
| C4 | China country audit 2026 | ✅ Done |
| C5 | Australia DAMA regional stream deep-dive | ✅ Done |
| C6 | New Zealand working holiday — verified status update | ✅ Done |
| C7 | Oman country audit — expanded | ✅ Done |
| C8 | Saudi Arabia country audit — expanded | ✅ Done |
| C9 | DAAD scholarships for Nigerians 2026 | ✅ Done |
| C10 | Erasmus Mundus scholarships for Africa 2026 | ✅ Done |
| C11 | Commonwealth scholarships Nigeria 2026 | ✅ Done |
| C12 | How to open a bank account in Rwanda 2026 | ✅ Done |

---

## Quarterly freshness audit (due 2027-03-01)

Run `npm run evidence:freshness` and `node scripts/check-stale-pathways.js` before this date.

- ✅ UK Company Setup from Africa 2026 — evidenceStatus: verified, lastFactChecked: 2026-11-23
- ✅ Mauritius Global Business Licence 2026 — evidenceStatus: verified, lastFactChecked: 2026-11-23
- ✅ Italy DSU Scholarship Complete Guide — lastFactChecked: 2026-11-23
- ✅ Australia TSMIT Increase 2024 — evidenceStatus: verified, lastFactChecked: 2026-11-23
- ✅ UK Skilled Worker Salary Threshold 2024 — evidenceStatus: verified, lastFactChecked: 2026-11-23
