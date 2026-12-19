# ACTIVE SPRINT TASKFILE — MyPathway2Global
**Updated:** 2026-12-15
**Commit:** `e826562` (reach-out exposure fixes deployed)
**Tests:** 22/22 suites, 246/246 PASS
**Posts:** 155+ | **Countries:** 35 | **Pathways:** 75 | **Demand records:** 49 | **Evidence records:** 226
**Workers:** `globalroute` v`24bb2c92` + `globalroute-leads` v`f18bdf3d` — both LIVE
**Resend:** Configured and tested working
**Ads:** Monetag wired, verified, zones active — serving after advertising consent

---

## COMPLETED THIS SESSION — 2026-12-15

| ID | Work | Status |
|---|---|---|
| MON-01 | Monetag verification meta + adapter wired to all pages | ✅ LIVE |
| MON-02 | CSP updated with Monetag CDN domains in `public/_headers` | ✅ LIVE |
| MON-03 | `ads.txt` updated with monetag.com entry | ✅ LIVE |
| MON-04 | Monetag SW files added for push notifications | ✅ LIVE |
| EM-01 | Em dashes restored on find-mypathway, countries, visa-wizard, blog, professional-playbook, student-playbook, index.html | ✅ LIVE |
| TEST-01 | `commercial-redirect.test.js` stale expiry date fixed | ✅ LIVE |
| REACH-01 | WAA agent CTA injected into every work pathway card on Find MyPathway | ✅ LIVE |
| REACH-02 | WAA callout block added to all 155 blog posts via template | ✅ LIVE |
| REACH-03 | WAA callout added to Visa Wizard results section | ✅ LIVE |
| REACH-04 | Agent CTA on all 8 Professional Playbook pathway cards | ✅ LIVE |
| REACH-05 | Agent CTA on Regional Skilled pathway cards | ✅ LIVE |
| REACH-06 | Agent CTA on Funded Study pathway cards | ✅ LIVE |
| REACH-07 | Email fallback on WAA no-match state — leads no longer lost | ✅ LIVE |
| REACH-08 | Em dash fix on contact.html disclaimer bar | ✅ LIVE |
| DEPLOY-01 | `npm run build` — 362 files built clean | ✅ DONE |
| DEPLOY-02 | `wrangler deploy` — main site live | ✅ DONE |
| DEPLOY-03 | `wrangler deploy --config wrangler-leads.jsonc` — leads Worker live | ✅ DONE |

---

## PRIORITY 0 — Active tasks (next to execute)

### Agent corridors — highest revenue impact

| ID | Task | Status |
|---|---|---|
| AG-01 | Add NG-AE (UAE) verified agent to `agents.json` | 🔴 BLOCKED — owner vetting |
| AG-02 | Add NG-QA (Qatar) verified agent to `agents.json` | 🔴 BLOCKED — owner vetting |
| AG-03 | Add NG-AU (Australia) verified agent to `agents.json` | 🔴 BLOCKED — owner vetting |
| AG-04 | Add NG-IE (Ireland) general agent — beyond healthcare | 🔴 BLOCKED — owner vetting |
| AG-05 | Add NG-SA (Saudi Arabia) verified agent | 🔴 BLOCKED — owner vetting |
| AG-06 | Wire Slack/Telegram/WhatsApp on existing 3 agents | 🔴 BLOCKED — agent provides credentials |

### Mailchimp blog signup

| ID | Task | Status |
|---|---|---|
| MC-01 | Replace stub URL in `blog.html` sidebar with real Mailchimp audience signup URL | 🔴 BLOCKED — owner |

---

## PRIORITY 1 — Content gaps (no deep-dive playbook)

| Country | Missing | Priority |
|---|---|---|
| New Zealand | AEWV employer-sponsored playbook | High — 4 posts exist, no work playbook |
| France | Talent Passport standalone playbook | High — country audit only |
| Spain | Digital nomad standalone playbook | Medium |
| Portugal | D7 passive income standalone | Medium |
| Switzerland | Work permit playbook | Medium |
| Finland / Sweden / Norway | Work permit playbooks | Medium |
| Luxembourg | Work authorisation playbook | Low |
| China | Work visa standalone | Low |

---

## PRIORITY 2 — Overhaul gates still open

| Gate | Task | Status |
|---|---|---|
| O2 | Re-verify 15 stale evidence records at official sources | BLOCKED — owner |
| O3-04 | Align homepage/About/directory/FMP counts | PENDING |
| O6-03 | Fix missing-vs-zero cost values in calculator | PENDING |
| O6-05 | Suppress unsupported affordability ranking | PENDING |
| O8-03 | Add server-visible fallback to country directory | PENDING |
| O8-04 | Add pathway/article cross-links to country profiles | PENDING |

---

## PRIORITY 3 — Performance issues (filed)

| ID | Page | Issue | Status |
|---|---|---|---|
| PERF-01 | `/pages/find-mypathway` | LCP 5.4s — pathways.json + blog-posts.json blocking | OPEN |
| PERF-02 | South Africa critical skills post | Slowest blog page — large table, no image preload | OPEN |

**PERF-01 fix (3 changes):**
1. `<link rel="preload" as="fetch" href="/data/pathways.json" crossorigin>` — already done ✅
2. Defer `related-content.js` fetch until after first interaction
3. Lazy-load Fuse.js until search is triggered

---

## PRIORITY 4 — Quality gates (run before every deploy)

| Gate | Command | Status |
|---|---|---|
| Tests | `npm test` | 22/22, 246/246 PASS ✅ |
| Data validation | `npm run data:validate` | PASS ✅ |
| Agent registry | `npm run agents:validate` | PASS (3 verified agents) ✅ |
| Commercial registry | `npm run commercial:validate` | PASS ✅ |
| Build integrity | `npm run build:verify` | PASS ✅ |
| Build | `npm run build` | PASS — 362 files ✅ |

---

## PLATFORM STATE — 2026-12-15

| Metric | Value |
|---|---|
| Blog posts | 155+ |
| Countries | 35 |
| Pathways | 75 |
| Demand records | 49 |
| Evidence records | 226 |
| Verified agents | 3 (NG-DE, NG-CA, NG-GB) |
| Active corridors missing agents | 6 (AE, QA, AU, IE, SA, SG) |
| Cloudflare Workers live | 2 |
| Tests | 246/246 |
| Ads | Monetag wired — serving after consent |
| Email | Resend configured + tested |
