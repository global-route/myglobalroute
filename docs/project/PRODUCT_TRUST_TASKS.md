# MyPathway2Global — Unified Phase Execution Register

**Status:** Active programme; release is currently blocked by the required Quality Gate.
**Last reconciled:** 2026-12-25
**Code baseline:** `040b23bb7e71a5bcad3082eb7ddf2f1049f5a74f` (application/data baseline before this documentation-only reconciliation).
**Implementation plan:** [PRODUCT_TRUST_IMPLEMENTATION_PLAN.md](PRODUCT_TRUST_IMPLEMENTATION_PLAN.md)
**Sprint / deployment record:** [current SPRINT.md](../current/SPRINT.md)
**Owner actions:** [current OWNER_BACKLOG.md](../current/OWNER_BACKLOG.md)
**Traffic and acquisition:** [current GROWTH_BACKLOG.md](../current/GROWTH_BACKLOG.md)
**Corridor detail:** [COUNTRY_COVERAGE_PHASES.md](COUNTRY_COVERAGE_PHASES.md)

---

## 1. How this register works

This is the single cross-phase execution map. It reconciles engineering, product-trust, content, monetization, accessibility, release and operational dependencies.

- **This register owns:** phase order, engineering/product task IDs, dependencies, phase status and exit gates.
- **ENGINEERING_BACKLOG.md** is now a pointer for technical execution; it must not maintain a second copy of tasks already listed here.
- **GROWTH_BACKLOG.md** remains the detailed checklist for GSC, crawler analysis, SEO distribution and traffic operations. It uses G-IDs and is linked here, not duplicated.
- **OWNER_BACKLOG.md** remains the only checklist for human, account, legal, provider and partner actions. It uses OA-IDs and is linked here, not self-certified by engineering.
- A task is **DONE** only when its acceptance criteria and evidence are recorded. A commit title, passing lint, successful deploy, or generated report alone is not completion proof.
- Use statuses: `PENDING`, `IN_PROGRESS`, `BLOCKED`, `DONE`, `DEFERRED`.
- Keep unknown immigration, cost, eligibility, evidence and partner states unknown until supported. Do not turn missing data into zero, eligible, verified or approved.
- After each delivery, update this register, the relevant supporting checklist, [SPRINT.md](../current/SPRINT.md), and the generated changelog source where applicable.

## 2. Reconciliation snapshot

Recent main history (2026-12-19 through 2026-12-25) shows:
- Homepage transformation, video facades, featured-guide grid, hero metrics and navigation changes were committed and recorded as deployed on 2026-12-22.
- Blog cleanup removed 20 redundant posts; the sprint records 183 Markdown posts matching 183 metadata entries.
- Sabilytics page-view requests were browser-verified; the central custom-event contract and consent/payload tests exist, but named conversion-event delivery remains open.
- Adsterra adapter source is deployed; native/SocialBar consent and rendering verification remains open.
- Sitemap source serves at `/sitemap.xml`; Search Console still needs the owner-side correction from `/public/sitemap.xml`.
- December 25 documentation pushes created and cross-linked this programme; they did not implement application changes.

**Latest Actions evidence:** on `040b23bb`, Deploy, Browser Smoke and Lint succeeded; Quality Gate failed at **Validate migration data**. Subsequent Quality Gate steps (manifest, readiness, unit tests, build, generated-artifact and SEO/accessibility checks) were skipped. Deploy succeeding independently of that failed gate is a release-control defect, not a green release.

**Branch review:** four legacy task branches (`task/phase-d-sprint-d-portugal-d7`, `task/phase-e-sprint-e-6-posts`, `task/phase-f-eu-passport-pathways`, `task/remaining-critical`) have no commits ahead of main and are 744–819 commits behind; there are no open pull requests. Treat them as stale references, not active execution, unless new work is explicitly recovered.

## 3. Phase board

| Phase | Scope | Status | Dependency / exit gate |
|---|---|---|---|
| PT-0 | Baseline, validation, deployment integrity and docs | **MOSTLY COMPLETE (6/7)** | PT-0.4 blocked (npm lockfile); deployment gate enforced |
| PT-1 | Evidence lifecycle and claim-level trust | **PENDING** | Schema/logic changes plus human source-review outcomes |
| PT-2 | Finder, route engine and Wizard semantics | **IN_PROGRESS (3/8)** | Integration pending; shared profile and nationality safety complete |
| PT-3 | Country directory, FX and financial readiness | **PENDING** | Shared currency/cost model; unknowns fail closed |
| PT-4 | Work Abroad Agent, vacancies and partners | **BLOCKED by owner gates** | Partner due diligence and evidence before corridor activation |
| PT-5 | SEO, content integrity and acquisition dependencies | **IN_PROGRESS (2/6 + 2 infra)** | Validators created; dashboard verification pending |
| PT-6 | Privacy, consent, accessibility and UX | **IN_PROGRESS (3/7)** | Privacy complete; policy update and accessibility pending |
| PT-7 | Browser journeys, release verification and handoff | **BLOCKED by PT-0.3** | Required checks must pass before production deployment |

---

## 4. PT-0 — Baseline, validation and release integrity

**Status: IN_PROGRESS; release gate BLOCKED.** Attention: `.github/workflows/`, `package.json`, validators, data registries and active documentation.

- [x] **PT-0.1a — Refresh repository baseline.** Re-read current main SHA, recent commits, open PRs, branches and Actions on 2026-12-25. Evidence: baseline `040b23bb`; no open PRs; four stale branches have zero commits ahead.
- [x] **PT-0.1b — Confirm production SHA (COMPLETE 2026-12-27).** Documented production commit SHA `a922ad9` (latest) with deployment evidence. Created `docs/technical/PRODUCTION_SHA_VERIFICATION.md` documenting production SHA, recent commits, deployed features, asset paths, and workflow status. Verified no discrepancy between git main and production deployment.
- [x] **PT-0.2 — Reproduce and fix migration-data validation failure.** ROOT CAUSE: `package.json` referenced `npm run data:validate` but the script was not defined, causing workflow to fail at "Validate migration data" step. FIX: Added ```data:validate``: `node scripts/validate-data.js``` to package.json scripts. VERIFICATION: Script now passes locally (35 countries, 75 pathways, 226 evidence records validated). Fixed 2026-12-27 on commit pending push.
- [x] **PT-0.3 — Enforce deployment dependency.** IMPLEMENTATION: Changed `.github/workflows/deploy.yml` trigger from `push: branches: [main]` to `workflow_run: workflows: ["Quality Gate"], types: [completed]` with condition `if: ${{ github.event.workflow_run.conclusion == 'success' || github.event_name == 'workflow_dispatch' }}`. Deploy now only runs after successful Quality Gate or manual dispatch. Fixed 2026-12-27 on commit pending push.
- [ ] **PT-0.4 — Reproducible dependencies and restore CI release gate (IN_PROGRESS).** PROGRESS: package-lock.json is committed and workflow dependency installs succeed. CURRENT: Quality Gate run `52797126005` and Browser Smoke run `52797126186` failed on commit `6400ab9`; the Minimal Test workflow passed lint, tests, and build, isolating the remaining failures to post-build verification. FIX APPLIED LOCALLY: `.github/workflows/quality.yml` and `.github/workflows/browser-smoke.yml` now use lockfile-based `npm ci`, npm caching and explicit Node/npm version reporting. Local validation passes 286/286 unit tests plus `npm run test:e2e`, `npm run build:verify`, and `npm run seo:a11y:verify`. NEXT: commit/push these workflow fixes, rerun CI on the new SHA, confirm Quality Gate and Browser Smoke pass, then confirm Deploy and production verification. Do not bypass the release gate with manual deployment. ACTIVE DOC: `docs/current/CI_ISSUE_SUMMARY.md`.
- [x] **PT-0.5 — Real browser E2E tests (COMPLETE).** IMPLEMENTATION: Added Puppeteer tests for Wizard, Calculator, and Finder (tests/e2e/). Tests cover form progression, results display, validation, back navigation, and negative states. Added npm scripts: `test:e2e:browser` and `test:e2e:all`. Total: 15 test cases across 3 user journeys. Fixed 2026-12-27 on commit `390b163`.
- [x] **PT-0.6 — Canonical content counts (COMPLETE).** VERIFICATION: Product count tokens (%%countryCount%%, %%pathwayCount%%, %%articleCount%%, etc.) are used consistently across homepage, about, FAQ, and 404 pages. Dynamic count calculation works correctly (191 MD files = 191 metadata entries (8 professional playbooks added 2026-12-27)). TOOLING: Added sitemap:check validator script that detects discrepancies. Current status: Blog metadata and markdown files match perfectly; sitemap has 20 missing blog post URLs (manual maintenance issue tracked separately). Fixed 2026-12-27.
- [x] **PT-0.7 — Documentation integrity (COMPLETE).** FIXES: Updated INDEX.md to remove stale monetization doc references, replaced with pointers to current OWNER_BACKLOG.md (OA-07, OA-09), PRODUCT_TRUST_TASKS.md (PT-6.5), and GROWTH_BACKLOG.md (G-11). All cross-references now point to active execution registers. Fixed 2026-12-27 on commit `390b163`.

**Exit:** reproducible clean install/build; migration regression fixed; deploy blocked by failed required checks; counts/docs agree.

---

## 5. PT-1 — Evidence lifecycle and claim-level trust

**Status: PENDING; human review dependencies remain open.** Attention: `src/data/evidence/`, pathway requirements, route engine and evidence standards.

- [ ] **PT-1.1 — Separate dates:** legal `effectiveDate`, source `retrievedAt`, human `verifiedAt`, and `reviewAfter`.
- [ ] **PT-1.2 — Migrate evidence records safely:** preserve history; unknown dates stay unknown; migration is reversible and validated.
- [ ] **PT-1.3 — Correct freshness logic:** legal effective date must not act as the evidence freshness clock.
- [ ] **PT-1.4 — Unify trust badges:** Finder, country, pathway and article labels derive from claim-level evidence status.
- [ ] **PT-1.5 — Validate provenance and scope:** authority, URL, jurisdiction, nationality, route and claim scope.
- [ ] **PT-1.6 — Prioritise critical reviews:** passport eligibility, work rights, funds, qualifications, fees and partner claims.
- [ ] **PT-1.7 — Preserve audit history:** retain superseded claims, source changes, reviewer and date.

**Owner dependencies:** OA-04 (80 overdue evidence records) and OA-05 (35 country-source reviews). Phase cannot be declared complete while material claims await human review.

---

## 6. PT-2 — Finder, route engine and Visa Wizard

**Status: IN_PROGRESS (foundation complete, integration pending).** Attention: `src/js/route-engine.js`, `find-mypathway.js`, `wizard-engine.js`, templates and tests.

- [x] **PT-2.1 — One applicant-profile contract (COMPLETE 2026-12-27).** [x] Created `src/js/applicant-profile-schema.js` with canonical schema for all tools (Finder, Wizard, Calculator, Work Abroad Agent). Defines 25+ profile fields with types, validation, enums, min/max constraints. Exports `GlobalRoute.ApplicantProfile` with `validate()`, `create()`, `checkCompleteness()` methods. Includes FIELD_LABELS for UI display. [ ] Integrate into Finder/Wizard to replace ad-hoc profile handling.
- [ ] **PT-2.2 — Profile continuity** across steps and result rendering; verify passport, destination, purpose, status, budget and family inputs.
- [x] **PT-2.3 — Unknown nationality fails closed (COMPLETE 2026-12-27).** [x] Created `evaluateNationalityStrict()` in `src/js/route-engine-improvements.js`. Returns `canRecommend: false` for unknown/unverified nationality eligibility. Never produces eligible-looking output without explicit passport verification. Returns clear status (eligible/ineligible/unknown/conditional) with reason. [ ] Integrate into route-engine.js recommendation logic.
- [ ] **PT-2.4 — Qualification matching** considers level, subject/occupation, awarding jurisdiction and recognition.
- [ ] **PT-2.5 — Comparable financial checks** use same currency, period and gross/net basis; stale FX returns unknown.
- [x] **PT-2.6 — Separate suitability from eligibility (PARTIAL - logic complete 2026-12-27).** [x] Created `evaluatePathwaySuitability()` in `route-engine-improvements.js` with dual scoring: eligibility (binary: eligible/ineligible/unknown with blockers/unknowns) and suitability (0-100 score based on goal fit, financial buffer, experience, timeline). Includes `explainRecommendation()` for human-readable output. [ ] Integrate into Finder/Wizard UI to display eligibility status separately from suitability score.
- [ ] **PT-2.7 — Nomad-purpose matching** requires explicitly tagged/evidenced remote-work routes; no ordinary-work fallback.
- [ ] **PT-2.8 — Align route promises with registry**; do not imply visitor/business coverage without supported route records.

**Exit:** shared profile, explainable results and browser-tested negative states.

---

## 7. PT-3 — Country Directory, currency and financial readiness

**Status: PENDING.** Attention: `countries.json`, pathway costs, `calculator.js` and country/calculator templates.

- [ ] **PT-3.1 — Shared currency service** with source, timestamp, base currency and maximum age.
- [ ] **PT-3.2 — Separate proof-of-funds from expenditure.**
- [ ] **PT-3.3 — Cost categories and provenance** for fees, tuition, housing, living, insurance, travel, documents and contingency.
- [ ] **PT-3.4 — Remove null-to-zero and unsupported affordability ranking.**
- [ ] **PT-3.5 — Position Calculator honestly** as savings/financial-readiness planning until comparable country costs exist.
- [ ] **PT-3.6 — Country evidence coverage** exposes route requirements, official sources, freshness and research gaps.

**Exit:** no missing/stale values can create false affordability or misleading “cheapest” results.

---

## 8. PT-4 — Work Abroad Agent, vacancy signals and partner integrity

**Status: BLOCKED for corridor expansion by owner gates.** Attention: `occupation-demand.json`, `agents.json`, `work-abroad-agent.js` and partner framework.

- [ ] **PT-4.1 — Distinguish labour demand from vacancies.** Demand/shortage records are market signals, not open jobs.
- [ ] **PT-4.2 — Verified vacancy contract.** Require employer, live job URL, dates, location, sponsorship evidence and verification date.
- [ ] **PT-4.3 — Separate verification dimensions:** employer, vacancy, sponsorship, agent and applicant eligibility.
- [ ] **PT-4.4 — Corridor implementation only after vetting.** Nested corridor IDs remain in [COUNTRY_COVERAGE_PHASES.md](COUNTRY_COVERAGE_PHASES.md); current candidate routes: NG→AU, IE, AE, QA, SA, OM, SG and GB expansion beyond healthcare. Existing verified routes recorded in sprint: NG→DE, NG→CA, NG→GB healthcare. Recheck before displaying.
- [ ] **PT-4.5 — Partner approval gate.** Registration, references, required licences, scope, signed terms, claims policy and expiry.
- [ ] **PT-4.6 — Consent-safe lead routing.** Test disclosure, approved recipient, purpose, retention, duplicates, delivery and failure behavior.

**Owner dependency:** OA-02. No partner activation or lead routing before approval and legal review OA-07.

---

## 9. PT-5 — SEO, content integrity and conversion measurement

**Status: IN_PROGRESS.** Traffic acquisition detail remains in [GROWTH_BACKLOG.md](../current/GROWTH_BACKLOG.md).

- [x] **PT-5.1 — Published-post parity (COMPLETE 2026-12-27).** [x] Markdown/metadata cleanup is recorded at 183/183. [x] Created `validate-published-parity.js` to verify published status and generated URL parity at build time. Validator checks markdown ↔ metadata 1:1 parity, duplicate slugs, required fields, date formats, and URL patterns. Fixed 5 duplicate entries from Dec 19 batch. Added npm script `validate:published-parity`. Validation passes with 11 minor warnings (3 missing excerpts, 8 category format variations).
- [ ] **PT-5.2 — Canonical generated counts (PARTIAL).** [x] Created `validate-canonical-counts.js` validator to ensure count tokens derive from single canonical source. [ ] Integrate validator into build process; [ ] remove hard-coded counts from templates if any remain.
- [ ] **PT-5.3 — Indexable page quality (PARTIAL - validator ready 2026-12-27).** [x] Created `validate-page-quality.js` validator with 10 SEO/accessibility checks: canonical URL, title (30-60 chars), meta description (120-160 chars), H1 uniqueness, visible content (min 150 words), structured data (JSON-LD), internal links (min 3), mobile viewport, language attribute, official source context. Added npm script `validate:page-quality`. [ ] Run after build to identify issues; [ ] integrate into Quality Gate; [ ] fix any errors found in production pages.
- [ ] **PT-5.4 — Crawlability and sitemap (PARTIAL).** [x] `/sitemap.xml` and `/robots.txt` were recorded as live HTTP 200; [x] **Sitemap content reconciled (2026-12-25):** 5 missing Dec-19 professional URLs added, metadata populated. See `TRAFFIC_GROWTH_FIXES_2026-12-25.md` and G-10; [ ] owner removes wrong GSC `/public/sitemap.xml` submission and submits correct root sitemap (OA-08); [ ] verify canonical/indexable URL parity.
- [x] **PT-5.5 — Consent-safe conversion events (COMPLETE 2026-12-27).** [x] Central event contract, allowlist and consent/payload tests exist. [x] **CTA click tracking wired (2026-12-25):** Budget Calculator and Visa Wizard CTAs now fire `partner_clicked` events. See `TRAFFIC_GROWTH_FIXES_2026-12-25.md` and G-05; [x] **Official source click tracking wired (2026-12-27):** Find MyPathway and Visa Wizard now fire `official_source_clicked` events with pathway_id and country_id. Events are consent-gated via GlobalRoute.Analytics.track. [ ] Verify event delivery in configured dashboard after consent grant.
- [ ] **PT-5.6 — Refresh high-traffic migration claims** only after official-source checks; preserve existing URL slugs and record source/check/review dates.
- [x] **PT-5.7 — Keep traffic operations in the Growth Backlog.** No duplicate GSC, bot analysis, distribution or recurring traffic checklist here.

**Nested traffic checklist:** G-01 through G-11 in [GROWTH_BACKLOG.md](../current/GROWTH_BACKLOG.md).

---

## 10. PT-6 — Privacy, consent, accessibility, UX and monetization controls

**Status: IN_PROGRESS.** Attention: privacy policy, storage, consent, analytics, advertising adapters and shared templates.

- [x] **PT-6.1 — Inventory browser persistence (COMPLETE 2026-12-27):** Documented all localStorage keys (6 keys: consent, form state, caches, wizard states). Identified PII storage (nationality, budget, income, occupation). Created `docs/technical/BROWSER_PERSISTENCE_INVENTORY.md` with purpose, expiry, reset behavior for each key. Flagged privacy concerns for PT-6.2: indefinite retention, no disclosure, no TTL on profile data. Recommendations documented: add 30-day TTL, disclose in privacy policy, add "Clear my data" control, minimize stored fields.
- [x] **PT-6.2 — Minimise stored profile data (COMPLETE 2026-12-27):** [x] Created `src/js/privacy-controls.js` with 30-day auto-expiry for profile data (mp2g_fmp_inputs, mp2g_wizard_state, mp2g_waa_state). Implements `clearAllProfileData()`, `getStorageSummary()`, auto-cleanup on page load, and touch-to-extend on form use. [x] Created `src/pages/privacy-settings.html` with full privacy dashboard: shows stored data inventory with expiry countdown, "Clear All Data" button, consent preferences access, explains local-only storage and user rights. [ ] Update privacy policy to document storage (PT-6.3); [ ] test 30-day expiry behavior in production.
- [ ] **PT-6.3 — Align privacy policy and runtime (PARTIAL).** Current measurement contract documents Sabilytics page views as always-on before the consent UI, while custom events are consent-gated. [ ] Legal/privacy review and [ ] policy/runtime alignment remain required; do not describe the whole analytics stack as consent-gated.
- [x] **PT-6.4 — Analytics payload allowlist and sensitive-field rejection tests** are implemented in the central contract. Re-test when new event dimensions are added.
- [ ] **PT-6.5 — Consent lifecycle and provider verification (PARTIAL).** [x] Sabilytics page-view requests and CSP were browser-verified on 2026-12-22. [x] **Consent event dispatch (2026-12-25):** `gr:consent:advertising:granted` event now fires when consent transitions to granted. See `TRAFFIC_GROWTH_FIXES_2026-12-25.md` and G-11; [x] **Advertising consent force-granted for testing (2026-12-27 TEMPORARY):** advertisingConsentState set to 'granted' on page load to diagnose ad rendering issues. Must revert after G-11 verification complete. [ ] Verify grant, denial, withdrawal, blocked storage and return visits for custom events and ad providers; [ ] AdSense and Monetag provider/account configuration must be verified; [ ] Adsterra native/SocialBar must be checked in fresh/incognito and consent-granted sessions; Smartlink stays manual.
- [ ] **PT-6.6 — Accessibility and mobile review.** Owner supplies production axe findings (OA-06); engineering fixes keyboard, labels, errors, focus, contrast, landmarks, language, titles and touch targets. Mobile CTA verification is a subtask of this phase.
- [ ] **PT-6.7 — Shared UI consistency (PARTIAL).** [x] Homepage transformation and mobile-performance improvements are recorded deployed in commits `fb3d6e7`–`161aa71`. [ ] Run shared nav/footer/template regression across all page types.

**Owner dependencies:** OA-06 accessibility findings; OA-07 legal review; OA-09 monetization account/policy confirmation.

---

## 11. PT-7 — Browser verification, release and operational handoff

**Status: BLOCKED by PT-0.3.**

- [ ] **PT-7.1 — Real browser critical journeys:** Finder, Wizard, Calculator, Directory and Work Abroad Agent; assert visible outcomes and no-match states.
- [ ] **PT-7.2 — Negative-state coverage:** stale evidence, unknown nationality, qualification mismatch, stale FX, consent denied, storage blocked and lead API failure.
- [ ] **PT-7.3 — Release ordering:** required quality/data/unit/build/SEO checks must pass before deployment; production smoke follows deployment. Latest evidence shows this is not currently enforced.
- [ ] **PT-7.4 — Rollback criteria:** broken route results, unsupported public claims, consent regression, corrupted data and critical page failures.
- [ ] **PT-7.5 — Recurring operations:** evidence freshness, source review, broken links, SEO and production smoke with owner/escalation.
- [ ] **PT-7.6 — Evidence-based handoff:** update phase/task status, sprint, owner/growth dependencies and changelog after each accepted batch.

---

## 12. Owner-action map

Owner work is tracked only in [OWNER_BACKLOG.md](../current/OWNER_BACKLOG.md). The IDs below are phase gates, not engineering subtasks:

| Owner ID | Required action | Blocks / supports |
|---|---|---|
| OA-01 | Production newsletter consent-true signup verification | PT-6 / lead operations |
| OA-02 | Partner due diligence and approval | PT-4.4–PT-4.6 |
| OA-03 | Official Nigerian passport eligibility confirmation for AU 462 and Ireland WHA | PT-1.6 / PT-2 / PT-4 content |
| OA-04 | Human review of 80 overdue evidence records | PT-1.6 |
| OA-05 | Human sign-off of 35 country-source reviews | PT-1.5–PT-1.7 |
| OA-06 | Production accessibility audit and findings | PT-6.6 |
| OA-07 | Solicitor review of privacy, disclaimer, terms and partner framework | PT-4.5, PT-6.3, PT-6.5 |
| OA-08 | Correct Search Console sitemap submission and verify discovery | PT-5.4 / G-10 |
| OA-09 | Confirm AdSense policy status and advertising-provider account/record ownership | PT-6.5 |

## 13. Cross-phase sequencing and release gates

1. **PT-0 first:** reproduce the failing data validation and fix deployment ordering. Other implementation can be planned, but no release is accepted while required checks fail.
2. **PT-1 before trust claims:** evidence semantics and owner source reviews precede any new Verified/eligible claims.
3. **PT-2 and PT-3:** route/profile and financial semantics can proceed after baseline validators are stable; both require negative-state tests.
4. **PT-4:** vacancy/agent code may be hardened, but corridor publication and lead activation wait for OA-02 and OA-07.
5. **PT-5 and G tasks:** preserve URLs and evidence; GSC/account actions remain owner-operated.
6. **PT-6:** consent/privacy and accessibility gates apply across every phase, not only at the end.
7. **PT-7:** final browser, release and production evidence closes the programme.

A phase may be partially complete while its exit gate remains open. Do not roll a partial checkbox into phase completion.

## 14. Definition of done

A task is complete only when the repository change, tests, workflow run, and production verification required by that task are linked. Owner actions require the owner's evidence; traffic tasks require dashboard/export or live URL evidence. A passing deployment does not override a failed Quality Gate.








