# ACTIVE SPRINT TASKFILE — MyPathway2Global
**Updated:** 2026-12-15
**Commit:** `e826562` (reach-out exposure fixes deployed)
**Tests:** 22/22 suites, 246/246 PASS
**Posts:** 155+ | **Countries:** 35 | **Pathways:** 75 | **Demand records:** 49 | **Evidence records:** 226
**Workers:** `globalroute` v`24bb2c92` + `globalroute-leads` v`f18bdf3d` — both LIVE
**Resend:** Configured and tested working
**Ads:** Monetag wired, verified, zones active — serving after advertising consent

Full phased coverage plan: `docs/project/COUNTRY_COVERAGE_PHASES.md`

---

## COMPLETED THIS SESSION — 2026-12-15

| ID | Work | Status |
|---|---|---|
| MON-01 | Monetag verification meta + adapter wired to all pages | ✅ LIVE |
| MON-02 | CSP updated with Monetag CDN domains in `public/_headers` | ✅ LIVE |
| MON-03 | `ads.txt` updated with monetag.com entry | ✅ LIVE |
| MON-04 | Monetag SW files added for push notifications | ✅ LIVE |
| EM-01 | Em dashes restored across all pages | ✅ LIVE |
| TEST-01 | `commercial-redirect.test.js` stale expiry date fixed | ✅ LIVE |
| REACH-01–08 | WAA CTAs wired to all high-intent pages | ✅ LIVE |
| DEPLOY-01–03 | Build + wrangler deploy (main site + leads Worker) | ✅ DONE |

---

## ACTIVE PHASES — all concurrent

See `docs/project/COUNTRY_COVERAGE_PHASES.md` for full task register.

### Phase 1 — Agent corridors (9 tasks)
**Owner vets, dev deploys each agent as vetted.**

| ID | Corridor | Occupations | Status |
|---|---|---|---|
| P1-AG-01 | NG → AU | trades, healthcare, engineering, software_it | 🔴 Owner vetting |
| P1-AG-02 | NG → IE (general) | software_it, healthcare, engineering, trades | 🔴 Owner vetting |
| P1-AG-03 | NG → AE | hospitality, construction, software_it, healthcare | 🔴 Owner vetting |
| P1-AG-04 | NG → QA | domestic_worker, trades, engineering | 🔴 Owner vetting |
| P1-AG-05 | NG → SA | domestic_worker, software_it | 🔴 Owner vetting |
| P1-AG-06 | NG → OM | trades, healthcare | 🔴 Owner vetting |
| P1-AG-07 | NG → SG | software_it, healthcare | 🔴 Owner vetting |
| P1-AG-08 | NG → GB (expand to IT + trades) | software_it, trades, care_work, logistics | 🟡 Medium |
| P1-AG-09 | Wire Slack/TG/WA on existing 3 agents | — | 🔴 Agent provides credentials |

### Phase 2 — Job route playbooks (6 posts)
**Dev writes. Start with NZ and Singapore — highest search volume.**

| ID | Post | Status |
|---|---|---|
| P2-C-01 | New Zealand AEWV Employer-Sponsored Work Visa 2026 | 🔲 PENDING |
| P2-C-02 | Singapore Employment Pass & S Pass 2026 | 🔲 PENDING |
| P2-C-03 | Netherlands Highly Skilled Migrant 2026 | 🔲 PENDING |
| P2-C-04 | Portugal Work Visa 2026 — D3 and Employer-Sponsored | 🔲 PENDING |
| P2-C-05 | Ireland Critical Skills 2026 — Software, Engineering, Trades | 🔲 PENDING |
| P2-C-06 | Australia Skilled Migration 2026 — DAMA, 189, 190, 491 | 🔲 PENDING |

### Phase 3 — Nomad/remote playbooks (7 posts)
**Dev writes. Start with Portugal D7 and Spain — most searched.**

| ID | Post | Status |
|---|---|---|
| P3-N-01 | Portugal D7 Passive Income Visa 2026 | 🔲 PENDING |
| P3-N-02 | Spain Digital Nomad Visa 2026 — Beckham Law | 🔲 PENDING |
| P3-N-03 | France Talent Passport 2026 — All 10 Tracks | 🔲 PENDING |
| P3-N-04 | Switzerland Work Permit 2026 — Permit B | 🔲 PENDING |
| P3-N-05 | Finland Work Permit 2026 | 🔲 PENDING |
| P3-N-06 | Sweden Work Permit 2026 | 🔲 PENDING |
| P3-N-07 | Norway Skilled Worker Permit 2026 | 🔲 PENDING |

### Phase 4 — Demand records (14 new records)
**Dev adds to `occupation-demand.json`. One commit, no risk.**

Countries: France (2), Switzerland (1), Sweden (2), Norway (2), Finland (1),
Spain (1), Japan (2), South Korea (1), South Africa (2)

| Status |
|---|
| 🔲 PENDING — all 14 in one commit |

### Phase 5 — Platform fixes (7 tasks)
**Dev executes. Start with PERF-01 + Mailchimp.**

| ID | Task | Status |
|---|---|---|
| P5-PERF-01 | Defer `related-content.js` until after first interaction | 🔲 PENDING |
| P5-PERF-02 | Lazy-load Fuse.js until search focused | 🔲 PENDING |
| P5-PERF-03 | Blog post hero image preload | 🔲 PENDING |
| P5-O3 | Align counts across homepage/About/FMP/directory | 🔲 PENDING |
| P5-O6 | Fix calculator missing-vs-zero cost display | 🔲 PENDING |
| P5-O8 | Server-visible fallback on country directory | 🔲 PENDING |
| P5-MC | Replace Mailchimp stub URL in blog sidebar | 🔴 BLOCKED — owner |

---

## Phase totals

| Phase | Tasks | Owner needed | Dev only |
|---|---|---|---|
| 1 — Agents | 9 | ✅ Yes (vetting) | Deploy after vetting |
| 2 — Job playbooks | 6 | ❌ | ✅ |
| 3 — Nomad playbooks | 7 | ❌ | ✅ |
| 4 — Demand records | 14 | ❌ | ✅ |
| 5 — Platform fixes | 7 | 1 (Mailchimp URL) | 6 ✅ |
| **Total** | **43** | | |

---

## Quality gates (run before every deploy)

| Gate | Command | Status |
|---|---|---|
| Tests | `npm test` | 22/22, 246/246 PASS ✅ |
| Data validation | `npm run data:validate` | PASS ✅ |
| Agent registry | `npm run agents:validate` | PASS (3 verified agents) ✅ |
| Commercial registry | `npm run commercial:validate` | PASS ✅ |
| Build integrity | `npm run build:verify` | PASS ✅ |
| Build | `npm run build` | PASS — 362 files ✅ |

---

## Platform state — 2026-12-15

| Metric | Now | After all phases |
|---|---|---|
| Verified agents | 3 | 11 |
| Agent corridors | 3 | 11 |
| Job playbooks | partial | complete for all 13 demand countries |
| Nomad playbooks | partial | complete for all nomad routes |
| Demand records | 49 | 63 |
| WAA "coming soon" corridors | 8 | 0 |
