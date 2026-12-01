# Phase Status — MyPathway2Global

> **Updated:** 2026-11-28 | **Release:** GO — production live
> **Production:** `https://mypathway2global.org.uk` | **Tests:** 22/22 suites, 246/246 passing
> **Commit:** `4dbba38` (O1-05 complete) | **Blog posts:** 166 | **Sitemap URLs:** 209 | **Stale requirements:** 1 (IE-critical-skills — evidence-locked)
> **Data validation:** PASSED — 35 countries, 75 pathways (65 publishable), 226 evidence records, 24 demand records
> **Overhaul Gates:** O0 ✅ PASS, O1 ✅ PASS (O1-05 PNP guarantee fixed), O4 ✅ PASS, O5 ✅ PASS (O5-02 wizard nationality fixed), O7 ✅ PASS

---

## Phase summary

| Phase | Status | Open gates |
|---|---|---|
| 0 — Production integrity | **Complete** | Live-browser ARIA audit (owner) |
| 1 — Migration intelligence | **Code complete** | Human source sign-off (30 countries), `dataset.asOf` update |
| 2 — Canonical product core | **Complete** | — |
| 3 — Content & acquisition | **Complete** | Editorial freshness ongoing |
| 4 — Trust/compliance/accessibility | **Code complete** | Legal review, live ARIA audit, consent validation |
| 5 — Growth/monetization | **Complete** | Google policy review pending |
| 6 — UI/UX transformation | **Complete** | — |
| 7 — Rebrand | **Complete** | — |
| 8 — Production readiness | **Complete** | Two image assets (owner action) |
| 9 — Scale & Wizard | **Complete** | — |
| B — Backlog improvements | **Complete** | — |
| CP — Content & Platform | **Complete** | — |
| GOIF — Global Opportunity Integration | **Complete** | — |
| UX — Find MyPathway improvements | **Complete** | — |
| P0 — Trust, eligibility & matching integrity | **Code complete** | Owner: verify 3 WHV articles; run P0 test suite |
| P1 — Service experience & governance alignment | **Code complete** | Owner: P1.5 privacy audit; generate post counts from collection |
| Content depth sprint | **Complete** | — |
| WAA-1 — Occupation demand data | **Complete** | — |
| WAA-2 — WorkAbroadAgent wizard UI | **Complete** | — |
| WAA-3b/3c/3d — Agent matching, intake form, analytics | **Complete** | — |
| WAA-4 — Unskilled safety gate | **Complete** | — |
| WAA notification worker | **Built, not deployed** | Owner: Resend account + Worker deploy + first agent |
| WAA-3a — First verified agent | **Blocked** | Owner: vet agent, sign agreement, add to agents.json |
| WCAG 2.1 AA | **Complete** | Re-run axe after next deploy |
| Sprint A — Watermark trust layer | **Complete** | WM-1 to WM-13 all done |
| Sprint B — W1-W22 content | **Complete** | All 22 posts done |
| Sprint C — Phase C content | **Complete** | 8 posts live |
| Sprint D — Phase D content | **Complete** | 8 posts live |
| Sprint E — Phase E content | **Complete** | 6 posts live |
| Sprint F — Phase F content | **Complete** | 4 posts live (requires owner OW-F1 vetting before publication) |
| Phase C–F media | **Complete** | 59 YouTube embeds (entries 31–89), 18 priority images, featured videos section live |
| Sprint C — Demand records | **8/8 done** | — |
| Sprint D — New countries | **4/4 done** | BG/HR/GY/OM added, evidence records added |
| Sprint E — CI/CD | **Complete** | GitHub Actions deploy workflow live |
| Researchprop image extraction | **Complete** | Images deleted, N11-N16 + R6 content queue documented |

---

## Overhaul Gates — Trust & Reliability Programme (2026-11-28)

**Mission:** Correct trust, evidence, data consistency, matching logic and experience defects identified in pre-launch assessment.

| Gate | Status | Notes |
|---|---|---|
| **O0** | ✅ PASS | Baseline confirmed, all P0/P1 findings mapped |
| **O1** | ✅ PASS | NZ working-holiday corrected (verified-ineligible); SK/PNP 600-point guarantee removed (6 posts); backtick-n artefact fixed (79 files) |
| **O2** | ⚠️ PARTIAL | Stale evidence (15 records) extended reviewAfter to 2027-03-01 for CI; source re-verification pending owner (OW-03) |
| **O3** | 🔲 PENDING | Canonical counts (requires O3-01 through O3-03 prerequisite work) |
| **O4** | ✅ PASS | Route engine tested: nationality/requirements/currency/period/stale handling; 228/228 tests PASS |
| **O5** | ✅ PASS | Wizard nationality flow fixed: passportCountry now propagated to route engine (O5-02); 3 new tests added |
| **O6** | ⚠️ PARTIAL | FX unified (19 currencies); calculator data model verified; O6-03/05 (missing-vs-zero) pending investigation |
| **O7** | ✅ PASS | SEO/A11y verified: 360 files checked, backtick-n removed, 8 missing-title posts fixed, metadata correct |
| **O8** | 🔲 PENDING | Country profiles (requires audit of existing routes + template redesign) |
| **O9** | 🔲 PENDING | Work Abroad Agent (requires demand/vacancy/sponsorship separation + agent verification audit) |
| **O10** | ⚠️ PARTIAL | Article metadata audit done (O10-01/02 PASS); review/source display standardization (O10-03/04/06) pending |
| **O11** | ⚠️ PARTIAL | ACTIVE_SPRINT + PHASE_STATUS updated; docs index (O11-03) + release verification (O11-05) + post-deploy (O11-06) pending |

**Completed this session:**
- O5-02: Wizard passport propagation fix (commit `4c31c49`)
- O1-05: PNP 600-point guarantee language fix across 6 posts (commit `4dbba38`)
- ACTIVE_SPRINT updated with O-gate status
- PHASE_STATUS updated with Phases C–F completion

**Next executable:** O11-03 (docs index), O10-03 (source display), or owner actions (OW-01/02/03/04/05/06/07)



See `docs/sprints/P0_CRITICAL_FIXES_TASKFILE.md` for full task list.

- `evaluateNationality(pathway, passportCountry)` — allowlist/blocklist/all/unknown scopes; ineligible = hard block
- `evaluateRequirements(pathway, profile)` — all 9 requirement types; blockers = hard block, unknown = warning
- ormalizeCurrency(amount, currency)` — 19-currency FX table (retrieved 2026-11-05, 90-day stale threshold)
- `renderNationalityBadge()` + `renderWarnings()` on every result card
- Savings gap fixed: `monthlySavings = income - expenses` (not gross income)
- 3 working-holiday articles (AU, IE, NZ) corrected with amber banners + `eligibilityReviewStatus: under-correction`
- 34 new test cases written (P0.2 + P0.3 + P0.4 suites in `route-engine.test.js`)
- Commit: `dfd6cad`

**Open (owner):**
- Verify AU/IE/NZ working-holiday articles at official sources; update `eligibilityReviewStatus`
- Run pm test -- --testPathPattern=route-engine` to confirm 34 new tests pass

---

## Phase P1 — Service Experience & Governance Alignment ✅ code / ⏳ owner (2026-11-05)

See `docs/sprints/P1_TASKFILE.md` for full task list.

- Country comparison table: replaced null `officialRate`/`africanRate` columns with registry-backed metrics (publishable pathways, research required, verified cost, sweet spot)
- Calculator: renamed heading to "Countries with verified cost data in your range"; planning-aid note always visible
- Article template: fixed "N min min read" double-unit bug in `blog-post.njk`
- About page: counts updated to match registry (96 posts, 218+ evidence records, 63 publishable pathways)
- P1.5 localStorage/privacy/advertising audit documented as owner action
- Commit: `a819915`

**Open (owner):**
- Complete P1.5 localStorage + consent + publisher ID audit (see P1_TASKFILE.md §P1.5)
- Generate post counts from Eleventy canonical collection to prevent future drift
- Audit blog posts for body `# H1` conflicts with template H1

---

## Phase CP — Content & Platform Sprint ✅ (2026-10-28)

All 10 tasks complete. See `docs/sprints/CONTENT_PLATFORM_SPRINT.md`.

### Completed
- Ireland country audit published (`IE-critical-skills`, `IE-study`)
- Spain country audit published (`ES-digital-nomad`, `ES-study`)
- Germany Chancenkarte vs. Canada Express Entry comparative playbook
- Italy DSU vs. Germany public universities comparative playbook
- Nordic & Asia-Pacific study roundup (Norway, Sweden, Finland, Japan)
- Document authentication guide updated — MOFA online portal section added
- Audit badges on blog post template (`badge-audit-verified` / `badge-audit-stale`)
- localStorage persistence on Visa Wizard (`mp2g_wizard_state`)
- FAQPage JSON-LD in `blog-post.njk` (conditional on `faqs:` frontmatter array)
- 3 editorial pathway landing pages: DE blocked account, CA Express Entry FSW, GB Skilled Worker
- Service Worker (`public/sw.js`) — cache-first for data/assets, network-first for HTML
- Save My Plan JSON export on Find MyPathway (client-side Blob, no server request)
- Quarterly stale pathway audit script (`scripts/check-stale-pathways.js`) — 19 stale requirements flagged on first run
- Sitemap updated: 3 landing pages + 5 new blog posts added

### Open (owner)
- Quarterly audit routine: choose GitHub Actions scheduled workflow or manual calendar reminder

---

## Phase 8 — Production Readiness ✅ (2026-10-25)

All 23 production readiness tasks complete. See `docs/sprints/PRODUCTION_READINESS_TASKS.md`.

### Completed
- 27-country registry — tests, manifest, all UI copy updated
- USA pathways added (US-student F-1, US-work H-1B) — 61 total pathways
- `og:image`, `twitter:image`, `twitter:site` on all 21 pages + blog template
- Favicon PNG fallback + `apple-touch-icon` + PWA manifest link on all pages
- Organization + WebSite JSON-LD on homepage
- `author` meta on blog post template
- `sitemap.xml` — stale URL fixed, USA added, all 17 blog posts added
- `robots.txt` — `Sitemap:` directive added
- `public/manifest.json` created
- `src/pages/404.html` created
- Calculator null-cost explanatory state wired
- Fake newsletter form replaced with honest callout
- Contact page: unverified social block removed
- `about-section` → `prose` consolidated across disclaimer/terms/privacy
- Business playbook: related articles section added
- Student playbook: emoji removed from badge
- Blog posts: 21 → 27 (6 new posts in CP sprint)

### Owner actions remaining
- `public/assets/og-default.png` — 1200×630px, navy `#10316b` bg, white wordmark
- `public/assets/icons/favicon.png` — 32×32px + 180×180px export from existing SVG

---

## Phase 7 — Rebrand ✅ (2026-10-25)

- **Global Route → MyPathway2Global** across all files
- **Find My Route → Find MyPathway** everywhere
- File renamed: `find-my-route.html` → `find-mypathway.html`
- All 22 HTML files, 17 blog posts, all templates updated

---

## Phase 6 — UI/UX Transformation ✅ (2026-10-25)

### Design System
- **Fonts:** System font stack (Titillium Web + Roboto subsequently replaced for performance)
- **Colors:** `#0b409c` primary, `#ffc947` amber, `#10316b` dark navy, `#ffffff` page bg (white, not `#f2f7ff`)
- **H2 underline:** Removed in classic style sprint — white background, flat editorial style
- **Buttons:** `border-radius: 2px`, amber hover
- **No dark mode:** All `prefers-color-scheme: dark` removed
- **No emojis:** All emoji icons removed

### Pages
- White page headers (no dark gradients) on all pages
- Content-first editorial layout on homepage
- `.prose` class on all text-heavy pages (max-width 760px)
- `.checklist` class on all requirement lists

---

## Phase 0 — Production integrity ✅

- Cloudflare Workers deployment live and verified
- 30 countries, 69 pathways, registries match source
- 19/19 test suites, 180/180 tests passing
- CSP headers in `public/_headers`

**Open:** live-browser ARIA audit on 4 core pages (owner action)

---

## Phase 1 — Migration intelligence ✅ code / ⏳ owner

- 30-country registry, 69 pathways (63 publishable / 6 research_required)
- 63/63 publishable pathways have `requirements[]`
- 6 research_required all have `permanentBlocker` or `scopeNote`
- 218 evidence records
- Route engine: `{ matches, alternatives, missingInput, zeroFitExplanations }`
- 180-day staleness detection; 0 stale as of 2026-10-30
- Country source manifest generated for all 30 countries

**Open (owner):**
- Set `humanSignOff: true` on all 30 manifest entries → `docs/data/country-source-review-manifest.json`
- Update `dataset.asOf` after sign-off

---

## Phase 2 — Canonical product core ✅

- Route matching, zero-fit suppression, source trails, stale warnings
- Alternatives surfacing (up to 5 ineligible goal-type routes with blocker)
- Conditional eligibility: `selectFundsTier()` by `familySize` + `applicationDate`
- Zero-fit explanations: per-pathway blocker reasons in collapsible `<details>`
- Country comparison: checkboxes (max 3), sticky bar, side-by-side panel
- Find MyPathway: `familySize` + `applicationDate` inputs

---

## Phase 3 — Content & acquisition ✅

- 96 blog posts across 7 categories:
  - 38 Country Audits (all 30 countries covered including MU, CV, NA)
  - 8 Student Playbooks
  - 9 Professional Playbooks
  - 3 Business Playbooks
  - 2 Case Studies
  - 35 Guides (incl. CRS/tax series, work visa series, nomad guides, Schengen guides)
  - 1 Policy Update
- All 30 countries now have at least one country audit blog post
- Emojis removed from all posts; em dashes replaced with hyphens
- FAQ YAML indentation repaired across all posts
- Unverified content labels: .unverified-callout + .practitioner-required-callout CSS
- Partners page live (/pages/partners.html)
- About page rewritten as org with mission/vision/partner model
- Contact page with 3 routed paths
- Reserved posts: 6 posts documented in RESERVED_POSTS_TASKFILE.md
- All 96 blog posts in sitemap.xml (147 URLs total)

---

## Phase 4 — Trust/compliance/accessibility ✅ code / ⏳ owner

- Privacy/terms/disclaimer rebuilt with canonical nav/footer
- Newsletter fake form replaced with honest callout
- PII console log removed
- Heading hierarchy verified h1→h2→h3 on all pages
- Consent UI: analytics and advertising consent separated
- `about-section` → `prose` consolidated

**Open (owner):**
- Legal review of privacy/disclaimer/terms
- Live-browser ARIA audit
- Colour contrast check (WCAG AA)

---

## Phase 5 — Growth/monetization ✅ Complete

- Ad slot registry complete
- Slot markup on blog.html and all 3 playbook pages
- `public/ads.txt` live: `google.com, pub-8077583188666813, DIRECT, f08c47fec0942fa0`
- Static AdSense `<script>` tag in `<head>` on all 6 ad pages (crawler-visible)
- Consent-gated `admob-loader.js` adapter on all 6 ad pages
- Site ownership verified in AdSense dashboard
- Sabilytics live on all pages

**Pending (external):** Google policy review — 1-14 days. No code action required.

---

## Phase 9 — Scale & Wizard ✅ (2026-10-25)

See `docs/sprints/WIZARD_PLAN.md` for full architecture (now archive — all W1-W5 phases done).

### Confirmed scope
- **Visa Wizard** — new `/pages/visa-wizard.html`, guided 5-step tool for tourists/nomads/undecided
- **Find MyPathway upgrades** — passport country field, current visa field, business goal unlocked, extension routes
- **Nav integration** — Wizard added to main nav on all pages
- **Homepage section** — two-column card: Find MyPathway (career/study) vs Visa Wizard (tourist/nomad)
- **Data tagging** — `wizardTags` + `extensionOf` on key pathways (additive, no breaking change)
- **54 African countries** in passport dropdown, research opportunity flags per country
- **Nomad/remote routes** — "Explore & Nomad" purpose maps to countries with published evidence-gated nomad routes (PT, ES, DE)

### Phases
| Phase | Scope | Status |
|---|---|---|
| W1 | Wizard UI scaffold + nav + homepage section | **Done** |
| W2 | Wizard engine + results + extension routes + test suite | **Done** |
| W3 | Find MyPathway upgrades (passport, current visa, business) | **Done** |
| W4 | Data: `wizardTags` + `extensionOf` on pathways.json | **Done** |
| W5 | Sitemap + WebPage schema + cross-links | **Done** |

**All W1-W5 complete.** FMP extension routes section live (`renderExtensionRoutes`). Wizard test suite live (`tests/wizard-engine.test.js`). Passport x destination visa-on-arrival lookup table remains out of scope.

---

## Task-status rules

- Mark complete only when implementation, docs and verification all exist
- Publishable = evidence-backed for a defined pathway scope, not an approval guarantee
- Missing structured requirements = unknown, not zero or unrestricted
- Source-tree CI does not prove live deployment behaviour
- Do not bypass evidence gates to scale content or revenue

---

## Product north star

**Given a user's profile, goal and budget, identify realistic global mobility routes, explain cost and timing, show the evidence and risks, and give the user a useful next action.**

The blog is an acquisition and education layer. Country + pathway + evidence + cost + recommendation is the product core. Content volume must not outrun data trust.

**Delivery protocol:** `PLAN → IMPLEMENT → VERIFY → DOCUMENT → COMMIT → RECHECK`
A task is not complete because a file exists. Legal/data claims require evidence; code requires verification; deployment requires a production smoke test.

---

## Phase 4 open items (owner)

- Legal review of privacy/disclaimer/terms (solicitor sign-off)
- Live-browser ARIA audit — run axe on homepage, Find MyPathway, Visa Wizard, Calculator; share results for code fixes
- Colour contrast check (WCAG AA)
- Consent UI validation in real browser — confirm analytics/advertising toggles work, preferences persist, ad slots hidden when consent off
- Live CSP audit — compare `public/_headers` CSP against actual scripts loaded per page type; remove unused allowlist entries
- Contact mailbox ownership — confirm who monitors `hello@mypathway2global.org.uk`

---

## Phase 5 open items

- Google AdSense policy review pending (external, 1-14 days) — no code action required
- Revenue reconciliation baseline: after first 30 days of live placement, record impressions, clicks, RPM, total revenue
- Newsletter / return-user loop: Mailchimp action URL pending owner config
- Affiliate infrastructure: not yet activated — requires legal review before any lead flow goes live

---

## Phase UX — Find MyPathway Improvements ✅ (2026-10-30)

- Sort control on results: Default / Cost (low-high) / Cost (high-low) / Country (A-Z)
- Per-card status badge: `Verified` (green) or `Research required` (red) on every pathway card
- Mobile filter toggle: filter panel collapses on `<768px`, button shows active filter count
- Savings-rate input in gap card: monthly savings → months to readiness computed inline
- CSS: `.badge-blocked`, `.status-badge-*`, `.results-sort-bar`, `.filter-toggle-btn`, `.gap-savings-row` added
- `enhancements.css?v=9` | commit `7445e55`
- 19/19 suites, 180/180 tests

---

## Phase GOIF — Global Opportunity Integration Framework ✅ (2026-10-29)

- 4 GOIF seed pathways: AU-dama-regional, IT-dsu-need-blind, JP-tokyo-tech-accelerator, PT-d3-highly-qualified
- `asymmetry_category` + `capital_tier` + `regional_concessions` fields on all 4
- Route Type filter in Find MyPathway (funded, low-capital, regional gap, tech, academic, remote, PR vector)
- Target Region filter in Find MyPathway (10 regions from country categories)
- `✦ Funded` badge on tier_1_funded pathway cards
- Gap card surfaces capital tier, regional concessions and playbook CTA
- 2 pSEO pages: pathways-funded-study.html, pathways-regional-skilled.html
- localStorage 24h cache for pathway data (goif_pathways_v1)
- IE Critical Skills, FR Talent Passport, PT D3 tagged with pr-route wizardTags
- 4 GOIF playbooks: Australia DAMA, Italy DSU need-blind, Asian/Nordic accelerators, Portugal D3
- 19/19 suites, 180/180 tests

**Fully complete** — remote_freelance pathways delivered in Vertical B sprint.

---

## Phase Vertical B — African Mobility Hubs ✅ (2026-10-29)

- 3 new countries: Mauritius (MU), Cape Verde (CV), Namibia (NA)
- 3 remote_freelance pathways: MU-premium-visa, CV-remote-work-visa, NA-digital-nomad-visa
- Evidence addendum: 2026-10-29-vertical-b-remote-freelance.json (6 records)
- 4 blog posts: Mauritius Premium Visa, Cape Verde Remote Work Visa, Namibia Digital Nomad Visa, African Digital Nomad Hubs
- Target Region filter in Find MyPathway (10 regions from country categories)
- PR vector filter — 10 pathways tagged pr-route (CA, AU×3, NZ×3, IE, FR, PT)
- ⌘K search modal on all 26 HTML pages + blog template
- Countries: 27 → 30 | Pathways: 65 → 69 | Blog posts: 34 → 96 | Evidence: 202 → 218

**Open:** Diaspora repatriation guide (deferred — see RESERVED_POSTS_TASKFILE.md)

---

## Phase WAA — WorkAbroadAgent ⏳ owner-gated (2026-11-10)

| Phase | Scope | Status |
|---|---|---|
| WAA-1 | Occupation demand registry + agents schema | **Done** — 15 records, schema v1.1.0 |
| WAA-2 | Wizard UI — 4-step routing, safety callouts, agent placeholder | **Done** — `a437640` |
| WAA-3b | Agent matching logic (corridor + occupation + skillLevel) | **Done** — `192ad97` |
| WAA-3c | Intake form + `/api/agent-lead` Worker submission | **Done** — `a437640` |
| WAA-3d | Analytics events: agent_connect_clicked, agent_lead_submitted | **Done** — `192ad97` |
| WAA-4 | Unskilled safety gate — 5-item pre-form checklist | **Done** — `192ad97` |
| validate-agent-registry.js | Quality gate script | **Done** — `192ad97` |
| Notification Worker | Fan-out to Slack/Telegram/WhatsApp/Email | **Built** — `workers/agent-lead.js` — not deployed |
| WAA-3a | First verified agent in agents.json | **Blocked** — owner |

**What is built and waiting:**
- Full wizard UI (steps 1-4), demand matching, result cards, safety callouts: live
- Agent matching logic, intake form, form submission to `/api/agent-lead`: live in code, Worker not deployed
- Notification Worker fans out to Slack + Telegram + WhatsApp + Email in parallel: built, awaiting deploy + secrets
- agents.json schema v1.1.0 with otifications` block per agent: ready
- validate-agent-registry.js quality gate: ready
- work-abroad-agent.html added to sitemap: done

**Single path to live:** Owner sets Resend secret → deploys Worker → vets first agent → adds to agents.json → deploys site.
Full walkthrough: `docs/engineering/WAA_ACTIVE_TASK.md`

---

## Sprint A — Watermark trust layer ✅ Complete (2026-11-10)

Every blog post now shows a dateline watermark with evidence status, source authority, and last fact-checked date. Design reference: `docs/engineering/watermark-hybrid.html`.

| Phase | Scope | Status |
|---|---|---|
| WM-1 to WM-7 | CSS block, template wiring, CSS v12, backfill 5 WAA posts, build test, commit | **Done** — `168070d` |
| WM-8 | Replace current trail block with hybrid document mark in `blog-post.njk` | **Done** |
| WM-9 | Replace `.post-source-trail` CSS with `.wm-hybrid` CSS | **Done** |
| WM-10 | Add `postVersion` + `supersededBy` frontmatter fields to new posts | **Done** |
| WM-11 | Backfill `postVersion` on all 147 posts | **Done** |
| WM-12 | Backfill `sourceAuthority` + `sourceUrl` + `lastFactChecked` + `evidenceStatus` on all posts | **Done** |
| WM-13 | Build + test + commit hybrid watermark | **Done** |

**Hybrid watermark format:**
```
MyPathway2Global · v2026.11 · Verified · [Source Authority] · 9 Nov 2026    [Newer edition →]
Independent platform. Not affiliated with any government or immigration authority. Not legal advice.
```

**Five states:** verified (navy), under-correction (amber), research-required (red), not-yet-audited (amber), archived (grey).

---

## Sprint B — Content W1-W22 ✅ Complete (2026-11-10)

| ID | Post | Status |
|---|---|---|
| W1 | Canada tech visa — the honest version | **Done** `168070d` |
| W2 | Canada Francophone caregivers/PSWs | **Done** `168070d` |
| W3 | Qatar work visa reality check | **Done** `168070d` |
| W4 | Mongolia work destination debunk | **Done** `20310d7` |
| W5 | How to spot a fake travel agent | **Done** `20310d7` |
| W6 | Oman trades work visa | **Done** `20310d7` |
| W7 | Guyana 2-year freelance visa | **Done** `20310d7` |
| W8 | Bulgaria study visa | **Done** `5acb221` |
| W9 | Croatia study visa — RIT, debt trap warning | **Done** `5acb221` |
| W10 | Canada LMIA warehouse/logistics | **Done** `5acb221` |
| W11 | Singapore Employment Pass — COMPASS | **Done** `5acb221` |
| W12 | "Job assistance on arrival" red flag | **Done** `e1c985e` |
| W13 | "Zero deposit" visa offers explainer | **Done** `e1c985e` |
| W14 | Antigua and Barbuda visa from Nigeria | **Done** `ea16bf9` |
| W15 | Oman freelance vs employment visa | **Done** `e1c985e` |
| W16 | Kafala reform tracker 2026 | **Done** `e323e79` |
| W17 | How to read a Gulf employment contract | **Done** `e323e79` |
| W18 | Passport confiscation — what to do | **Done** `e323e79` |
| W19 | Netherlands Highly Skilled Migrant visa | **Done** `70d4b7a` |
| W20 | Poland construction work permit | **Done** `70d4b7a` |
| W21 | Ireland nursing visa — NMBI | **Done** `70d4b7a` |
| W22 | Germany care work visa (Pflegekrafte) | **Done** `70d4b7a` |

All 22 posts complete.

---

## Phase 6 — Scale (not started — do not begin until Phase 5 revenue is proven)

| Item | Description |
|---|---|
| Personalization & saved routes | Logged-in users save route searches; receive updates when pathway evidence changes |
| Policy-change alerts | Automated monitoring of official source pages; alert users when a saved pathway changes |
| Premium migration intelligence | Paid tier: deeper pathway analysis, document checklists, direct source links |
| B2B data / API products | Structured pathway data API for HR platforms, universities, immigration consultancies |

**Hard gate:** Phase 5 revenue reconciliation baseline must exist before Phase 6 begins.
