# Country Coverage Completion — Phased Task Plan
**Created:** 2026-12-15
**Basis:** Full audit of occupation-demand.json (49 records), blog-posts.json (155+ posts),
agents.json (3 verified), and nomad route coverage across all 35 registry countries.

**Goal:** Every country with active job openings or nomad routes is fully covered —
demand records, blog content, and a verified agent where the route is employer-mediated.

---

## Coverage Definition

A country is **fully covered** when:
- **Jobs route:** demand record exists + blog post/playbook exists + verified agent on corridor
- **Nomad/self-sponsored route:** blog post/playbook exists (no agent needed — user applies direct)
- **Study route:** blog post/playbook exists (no agent needed — user applies direct)

---

## Current State Summary

| Country | Demand records | Blog posts | Agent | Jobs covered | Nomad covered |
|---|---|---|---|---|---|
| Germany | 7 | 12 | ✅ NG-DE | ✅ | n/a |
| Canada | 5 | 11 | ✅ NG-CA | ✅ | n/a |
| UK | 5 | 7 | ✅ NG-GB (healthcare only) | ⚠️ partial | n/a |
| Australia | 5 | 6 | ❌ | ❌ no agent | n/a |
| Ireland | 4 | 6 | ❌ | ❌ no agent | n/a |
| UAE | 4 | 6 | ❌ | ❌ no agent | ✅ Golden Visa post |
| Qatar | 3 | 3 | ❌ | ❌ no agent | n/a |
| Saudi Arabia | 2 | 2 | ❌ | ❌ no agent | n/a |
| Oman | 3 | 3 | ❌ | ❌ no agent | n/a |
| New Zealand | 4 | 4 | ❌ | ❌ no agent + missing playbook | n/a |
| Singapore | 2 | 2 | ❌ | ❌ no agent + thin content | n/a |
| Netherlands | 3 | 2 | ❌ | ❌ no agent + thin content | n/a |
| Portugal | 2 | 2 | ❌ | ❌ no agent | ⚠️ D7 post missing |
| Spain | 0 | 1 | ❌ | n/a | ⚠️ standalone playbook missing |
| Mauritius | 0 | 5 | n/a | n/a | ✅ |
| Cape Verde | 0 | 2 | n/a | n/a | ✅ |
| Namibia | 0 | 2 | n/a | n/a | ✅ |
| France | 0 | 2 | n/a | n/a | ⚠️ Talent Passport playbook missing |
| Switzerland | 0 | 1 | n/a | n/a | ⚠️ work permit playbook missing |
| Finland/Sweden/Norway | 0 | 3 audits | n/a | n/a | ⚠️ work permit playbooks missing |

---

## Phases

### Phase 1 — Agent corridors: high-volume employer routes
**Owner action required for vetting. Dev executes agents.json update once vetted.**
**Concurrent with Phase 2 and 3.**

These 6 corridors have demand records, blog content, and WAA wizard matching — but no
verified agent. Every matched user currently hits "coming soon" or the mailto fallback.

| ID | Task | Corridor | Occupations in data | Priority |
|---|---|---|---|---|
| P1-AG-01 | Vet + add NG-AU agent to `agents.json` | NG → AU | trades, healthcare, engineering, software_it | 🔴 High |
| P1-AG-02 | Vet + add NG-IE agent (general, not just healthcare) | NG → IE | software_it, healthcare, engineering, trades | 🔴 High |
| P1-AG-03 | Vet + add NG-AE agent | NG → AE | hospitality, construction, software_it, healthcare | 🔴 High |
| P1-AG-04 | Vet + add NG-QA agent | NG → QA | domestic_worker, trades, engineering | 🔴 High |
| P1-AG-05 | Vet + add NG-SA agent | NG → SA | domestic_worker, software_it | 🔴 High |
| P1-AG-06 | Vet + add NG-OM agent | NG → OM | trades, healthcare | 🔴 High |
| P1-AG-07 | Vet + add NG-SG agent | NG → SG | software_it, healthcare | 🔴 High |
| P1-AG-08 | Expand NG-GB agent to cover IT + trades (not just healthcare) | NG → GB | software_it, trades, care_work, logistics | 🟡 Medium |
| P1-AG-09 | Wire Slack/Telegram/WhatsApp on existing 3 agents | all | — | 🟡 Medium |

**Dev task (executes after each agent is vetted):**
Add agent object to `src/data/agents.json` with correct corridors, occupationCategories,
skillLevels, contactEmail, verificationStatus: "verified". One deploy per agent added.

---

### Phase 2 — Missing content: job route playbooks
**Dev executes. Concurrent with Phase 1 and 3.**

Countries with demand records but no standalone work playbook — users land on a country
audit but there is no deep-dive on the specific visa route the WAA wizard is matching them to.

| ID | Post to write | Country | Demand records it supports | Type |
|---|---|---|---|---|
| P2-C-01 | New Zealand AEWV Employer-Sponsored Work Visa 2026 | NZ | trades, software_it, healthcare | Professional Playbook |
| P2-C-02 | Singapore Employment Pass & S Pass 2026 — Complete Guide for African Professionals | SG | software_it, healthcare | Professional Playbook |
| P2-C-03 | Netherlands Highly Skilled Migrant & Kennismigrant 2026 — Complete Guide | NL | software_it, healthcare, trades | Professional Playbook |
| P2-C-04 | Portugal Work Visa 2026 — D3 Highly Qualified and Employer-Sponsored Routes | PT | software_it, trades | Professional Playbook |
| P2-C-05 | Ireland Critical Skills Permit 2026 — Software, Engineering and Trades Deep Dive | IE | software_it, engineering, trades | Professional Playbook |
| P2-C-06 | Australia Skilled Migration 2026 — DAMA, 189, 190 and 491 Complete Playbook | AU | trades, healthcare, engineering, software_it | Professional Playbook |

**Each post must include:**
- Exact visa route name, official source URL, salary/points threshold
- Which WAA occupation categories it covers (maps to demand record)
- Step-by-step process from Nigeria
- "Find a verified agent →" CTA (already in template)

---

### Phase 3 — Missing content: nomad/self-sponsored playbooks
**Dev executes. Concurrent with Phase 1 and 2.**

Countries with nomad/remote routes that have no standalone playbook — users searching
"Spain digital nomad visa" or "Portugal D7 visa" land on a country audit, not a playbook.

| ID | Post to write | Country | Route | Type |
|---|---|---|---|---|
| P3-N-01 | Portugal D7 Passive Income Visa 2026 — Complete Guide for African Remote Workers | PT | D7 passive income | Professional Playbook |
| P3-N-02 | Spain Digital Nomad Visa 2026 — Beckham Law, Income Threshold and Application Guide | ES | International Teleworker | Professional Playbook |
| P3-N-03 | France Talent Passport 2026 — All 10 Tracks, Salary Thresholds and Application Process | FR | Talent Passport | Professional Playbook |
| P3-N-04 | Switzerland Work Permit 2026 — Permit B, Priority Check and What Africans Need to Know | CH | Permit B | Professional Playbook |
| P3-N-05 | Finland Work Permit 2026 — Specialist and Employee Routes for African Professionals | FI | Specialist permit | Professional Playbook |
| P3-N-06 | Sweden Work Permit 2026 — Salary Threshold, Process and PR Timeline | SE | Standard work permit | Professional Playbook |
| P3-N-07 | Norway Skilled Worker Permit 2026 — Job Offer, Salary and the 3-Year PR Path | NO | Skilled worker | Professional Playbook |

---

### Phase 4 — Demand record gaps: countries with content but no WAA data
**Dev executes. Concurrent with Phase 3.**

These countries have blog posts and visa routes but zero demand records — the WAA wizard
returns no results for them even though real job openings exist.

| ID | Record to add | Country | Occupation | Skill level | Source to cite |
|---|---|---|---|---|---|
| P4-D-01 | `FR-software-it-skilled-2026` | FR | software_it | skilled | france-visas.gouv.fr / Talent Passport |
| P4-D-02 | `FR-engineering-skilled-2026` | FR | engineering | skilled | france-visas.gouv.fr |
| P4-D-03 | `CH-software-it-skilled-2026` | CH | software_it | skilled | sem.admin.ch |
| P4-D-04 | `SE-software-it-skilled-2026` | SE | software_it | skilled | migrationsverket.se |
| P4-D-05 | `SE-healthcare-skilled-2026` | SE | healthcare | skilled | migrationsverket.se |
| P4-D-06 | `NO-healthcare-skilled-2026` | NO | healthcare | skilled | udi.no |
| P4-D-07 | `NO-engineering-skilled-2026` | NO | engineering | skilled | udi.no |
| P4-D-08 | `FI-software-it-skilled-2026` | FI | software_it | skilled | migri.fi |
| P4-D-09 | `ES-software-it-skilled-2026` | ES | software_it | skilled | exteriores.gob.es |
| P4-D-10 | `JP-engineering-skilled-2026` | JP | engineering | skilled | moj.go.jp |
| P4-D-11 | `JP-software-it-skilled-2026` | JP | software_it | skilled | moj.go.jp |
| P4-D-12 | `KR-software-it-skilled-2026` | KR | software_it | skilled | immigration.go.kr |
| P4-D-13 | `ZA-healthcare-skilled-2026` | ZA | healthcare | skilled | dha.gov.za |
| P4-D-14 | `ZA-software-it-skilled-2026` | ZA | software_it | skilled | dha.gov.za |

---

### Phase 5 — Platform fixes: performance + overhaul gates
**Dev executes. Concurrent with all phases.**

| ID | Task | File | Impact |
|---|---|---|---|
| P5-PERF-01 | Defer `related-content.js` fetch until after first interaction | `src/js/find-mypathway.js` | LCP fix |
| P5-PERF-02 | Lazy-load Fuse.js until search input is focused | `src/pages/find-mypathway.html` | LCP fix |
| P5-PERF-03 | Add `<link rel="preload">` for hero image in blog-post template | `src/templates/blog-post.html` | Blog LCP fix |
| P5-O3 | Align counts — homepage, About, FMP, directory all show same numbers | `src/index.html`, `src/pages/about.html` | Trust |
| P5-O6 | Fix calculator missing-vs-zero cost display | `src/js/calculator.js` | Accuracy |
| P5-O8 | Add server-visible fallback to country directory | `src/pages/countries.html` | Accessibility |
| P5-MC | Replace Mailchimp stub URL in blog sidebar | `src/pages/blog.html` | Email capture |

---

## Phase Summary

| Phase | Focus | Tasks | Owner | Can run concurrent |
|---|---|---|---|---|
| 1 | Agent corridors — 8 new agents | 9 tasks | Owner vets, dev deploys | ✅ Yes |
| 2 | Job route playbooks — 6 posts | 6 posts | Dev writes | ✅ Yes |
| 3 | Nomad/remote playbooks — 7 posts | 7 posts | Dev writes | ✅ Yes |
| 4 | Demand records — 14 new records | 14 records | Dev adds to JSON | ✅ Yes |
| 5 | Platform fixes — perf + overhaul | 7 tasks | Dev | ✅ Yes |
| **Total** | | **43 tasks** | | |

---

## Execution Order

All 5 phases run concurrently. Suggested batching:

**Immediate (dev, no owner needed):**
- Phase 2: write P2-C-01 (NZ AEWV) and P2-C-02 (Singapore) first — highest search volume
- Phase 3: write P3-N-01 (Portugal D7) and P3-N-02 (Spain) first — most searched nomad routes
- Phase 4: add all 14 demand records in one commit — pure JSON, no risk
- Phase 5: PERF-01 + PERF-02 + P5-MC in one commit

**Owner actions (parallel, no dev needed):**
- Phase 1: vet agents for AU, IE, AE, QA, SA, OM, SG — dev adds to agents.json as each is vetted

---

## Definition of Done

All phases complete when:
- [ ] Every country with demand records has a verified agent on its corridor
- [ ] Every country with demand records has a standalone work playbook
- [ ] Every nomad route country has a standalone playbook
- [ ] WAA wizard returns agent connect buttons (not "coming soon") for all 13 demand countries
- [ ] 246/246 tests still passing
- [ ] Build clean, deployed
