# Product Trust & Platform Improvement — Implementation Plan

**Status:** Proposed; no application implementation has been performed by this document.
**Baseline reviewed:** \`main\` at \`edaac568f27e239f920a61b5ae33352b11fdd0fa\` (2026-12-25)
**Companion task register:** [PRODUCT_TRUST_TASKS.md](PRODUCT_TRUST_TASKS.md)
**Related growth work:** [Growth Backlog](../current/GROWTH_BACKLOG.md) · [Traffic Growth Tasks](TRAFFIC_GROWTH_TASKS.md)

---

## 1. Purpose and intended outcome

This plan converts the latest repository and public-site assessment into an executable programme. The goal is not a redesign or a technology migration. It is to make MyPathway2Global's existing product promise dependable:

> Evidence-led mobility discovery for African applicants, with clear route conditions, transparent uncertainty, useful financial planning and responsible next steps.

The work should improve five measurable outcomes:

1. **Trust:** every material immigration claim has traceable, current evidence and an honest status.
2. **Decision quality:** tools distinguish discovery signals from confirmed eligibility, job availability and affordability.
3. **Product coherence:** the homepage, Finder, Wizard, Directory, Calculator, Work Abroad Agent and editorial pages describe the same capabilities.
4. **Acquisition quality:** search traffic reaches useful, evidence-backed pages and converts into meaningful tool journeys without thin or misleading SEO.
5. **Release confidence:** failed data or quality checks cannot silently reach production.

This is a documentation and implementation plan. It does not authorise changing production immigration claims, inventing data, activating advertising, contacting partners, or changing the deployment platform.

## 2. Baseline and evidence to reconfirm

The following observations were taken from the repository at the baseline commit above. They are a starting snapshot, not permanent product facts. Phase 0 must regenerate them before implementation.

| Area | Repository observation | Required treatment |
|---|---|---|
| Countries | \`src/data/countries.json\` contains 35 records; dataset \`asOf\` is 2026-10-25 | Reconcile record freshness and published count |
| Pathways | \`src/data/pathways.json\` contains 75 records: 45 work and 30 study | Current registry has no business or visitor pathway type |
| Agents | \`src/data/agents.json\` contains 4 records, 3 marked verified | Verify the live registry and corridor-level evidence |
| Occupation demand | \`src/data/occupation-demand.json\` contains 63 records | Do not describe these records as live vacancies |
| Blog metadata | \`src/data/blog-posts.json\` contains 183 entries | Compare against 175 Markdown files and rendered blog badge, which currently says 102 |
| Country metrics | Current country records have null true-cost, timeline and rate fields | Preserve unknowns; do not replace with zero or fabricated estimates |
| Owner review debt | \`docs/current/OWNER_BACKLOG.md\` records 80 overdue evidence records and 35 country-source reviews awaiting human sign-off | Re-run freshness and manifest reports; do not extend review dates without review |
| Build reproducibility | Root tree has no npm lockfile | Add and use a reviewed lockfile |
| Release controls | Latest observed Quality Gate failed at migration-data validation while deployment ran independently | Re-run current workflows; make production deployment depend on required quality checks |
| Browser verification | \`npm run test:e2e\` runs build, build verification and SEO/accessibility checks; it does not itself exercise user journeys in a real browser | Add true browser-driven journey coverage and name workflows accurately |

### Baseline commands

Run from a clean checkout of \`main\` after installing dependencies:

\`\`\`bash
npm run data:validate
npm run data:country-manifest
npm run requirements:readiness
npm run evidence:freshness
npm run commercial:validate
npm run agents:validate
npm run evidence:candidates
npm test -- --runInBand
npm run build
npm run build:verify
npm run seo:a11y:verify
npm run lint
npm run images:audit
\`\`\`

Record the commit SHA, command, exit code, generated report and any owner-side dependency. A passing build is not proof that a legal claim is correct.

## 3. Product and engineering principles

- **Primary sources first:** use government, immigration authority, regulator, university or other authoritative sources for legal and institutional claims.
- **Unknown is a valid state:** null, missing, stale, disputed and research-required must not be rendered as zero, free, eligible or verified.
- **Separate dates:** legal effective date, source retrieval date, human verification date and next review date are different facts.
- **Separate concepts:** pathway existence is not personal eligibility; labour demand is not a vacancy; an agent listing is not an endorsement; proof of funds is not expenditure; estimated cost is not an official fee.
- **One canonical record:** UI labels, recommendation logic, page counts and SEO metadata should consume the same canonical data rather than maintain parallel values.
- **No unsupported expansion:** do not add country/pathway pages or commercial claims merely to increase indexed URL count.
- **Keep the stack proportionate:** retain Eleventy, structured JSON and the existing deterministic engine unless a measured requirement demonstrates that a change is necessary.
- **Privacy by design:** avoid collecting or retaining profile data that the user journey does not need; document local persistence and provide a clear reset path.
- **No duplicate trackers:** product implementation tasks live in the companion task register; traffic/SEO tasks remain in the existing Growth Backlog. This plan links to those tasks but does not copy them.

## 4. Phased implementation

### Phase 0 — Baseline, release integrity and source-of-truth reconciliation

**Attention required:** GitHub Actions, deployment workflow, package management, validation scripts, current data counts, current documentation.

**Primary files and locations**
- \`.github/workflows/*\`
- \`package.json\` and npm lockfile
- \`scripts/validate-data.js\` (or the actual validator identified by workflow)
- \`scripts/verify-build.js\`
- \`scripts/verify-seo-a11y.js\`
- \`src/data/*.json\`
- \`content/blog/index.njk\`
- \`docs/current/SPRINT.md\`, \`ENGINEERING_BACKLOG.md\`, \`GROWTH_BACKLOG.md\`, \`OWNER_BACKLOG.md\`
- \`docs/INDEX.md\`

**Implementation sequence**
1. Re-fetch current \`main\`, record SHA and workflow status; do not rely on the prior assessment's status if a newer run exists.
2. Reproduce the migration-data validation failure and identify the exact schema, record or migration that fails. Do not weaken the validator to obtain a green check.
3. Map every deploy workflow to the required validation jobs. Production deployment must wait for the required quality gate, unit tests, build verification and static SEO/accessibility checks.
4. Add a committed npm lockfile and use \`npm ci\` in CI. Keep dependency upgrades separate from this correction.
5. Replace hard-coded public counts with a generated canonical count source or build-time data. Reconcile the 175 Markdown files, 183 blog metadata records and 102-post blog badge before choosing the published number.
6. Generate a single baseline report for country, pathway, evidence, occupation-demand, agent and blog records. Link the report from sprint documentation.
7. Correct stale documentation links and remove contradictory deployment/test claims. Keep one active source of truth per task category.

**Acceptance**
- The current validation failure has a documented root cause and a passing regression test.
- A failed required quality gate blocks production deployment.
- Clean install and build are reproducible from the lockfile.
- Public counts are generated from one agreed definition and match built output.
- Backlogs distinguish current status from historical results.
- No application feature is marked complete solely because documentation was updated.

**Exit gate:** Phase 0 is complete only after the validation failure is fixed and the release dependency is demonstrated in Actions.

### Phase 1 — Evidence lifecycle and claim-level trust

**Attention required:** evidence schema, route freshness, pathway badges, article verification labels and country-source review.

**Primary files and locations**
- \`src/data/evidence/\`
- \`src/data/pathways.json\` and requirement records
- \`src/js/route-engine.js\`
- \`src/js/find-mypathway.js\`
- country/pathway templates and blog templates
- \`scripts/report-evidence-freshness.js\`
- \`scripts/report-requirement-readiness.js\`
- \`docs/architecture/DATA_TRUST_STANDARD.md\`
- \`docs/architecture/EVIDENCE_SCHEMA.md\`
- \`docs/current/OWNER_BACKLOG.md\`

**Implementation sequence**
1. Define distinct fields for \`effectiveDate\` (when a rule applies), \`retrievedAt\` (when the source was accessed), \`verifiedAt\` (when a human checked the claim), \`reviewAfter\` (next review due date), source URL, jurisdiction, claim scope and evidence status.
2. Migrate existing records without inventing missing dates. Keep unknown verification dates unknown.
3. Change freshness logic to use the source verification/retrieval lifecycle and review deadline, not legal effective date.
4. Ensure UI badges are derived from the same claim-level evidence state used by validation. A recent article audit date alone must not produce a Verified badge.
5. Define how one source supports a specific claim and how the claim's jurisdiction, nationality, route and applicant scope are represented.
6. Review the highest-impact public claims first: passport eligibility, work rights, salary thresholds, proof-of-funds, application fees, qualification rules and partner claims.
7. Preserve historical evidence and review outcomes. Do not silently overwrite a source or extend all \`reviewAfter\` dates.
8. Add regression cases for missing, stale, disputed, superseded and recently verified evidence.

**Acceptance**
- No pathway is promoted or labelled verified solely because a date exists.
- Effective dates do not determine evidence freshness.
- Unknown or overdue claims cannot render as current/verified.
- Each promoted route has traceable primary evidence for its critical requirements.
- Evidence changes are auditable and reproducible.

**Owner dependency:** human source review and sign-off remain owner tasks in \`OWNER_BACKLOG.md\`; engineering must not mark these complete on the owner's behalf.

### Phase 2 — Route engine, applicant profile and Visa Wizard semantics

**Attention required:** nationality handling, qualification matching, salary/currency normalisation, nomad/visitor semantics and continuity between form steps and results.

**Primary files and locations**
- \`src/js/route-engine.js\`
- \`src/js/find-mypathway.js\`
- \`src/js/wizard-engine.js\`
- \`src/pages/find-mypathway.html\`
- \`src/pages/visa-wizard.html\`
- \`src/data/pathways.json\`
- route-engine unit tests and wizard browser tests

**Implementation sequence**
1. Define a typed/validated applicant profile contract shared by Finder and Wizard.
2. Preserve passport country, destination, purpose, current status, budget, family size and relevant profile fields from form entry through recommendation and result rendering.
3. Treat missing or unknown nationality as an unresolved eligibility dimension, not a positive eligibility result.
4. Match qualification requirements by level, subject/occupation, awarding jurisdiction and formal recognition where the pathway requires it. If equivalency cannot be established, show the exact missing verification.
5. Normalise salary and financial requirements by currency, period and gross/net basis before comparison. Reject comparisons where units or conversion freshness are unknown.
6. Separate discovery suitability from legal eligibility. Results must show passed, failed, unknown and not-applicable conditions rather than a single misleading score.
7. For \`nomad\`, require a route explicitly tagged and evidenced for remote work/digital nomad. Do not silently fall back to ordinary employment pathways.
8. Do not expose tourist/visitor or business-migration recommendations until matching route types and evidence exist. Either narrow the public promise or implement those route categories through the evidence gate.
9. Add tests for missing passport, restricted nationality, dual nationality where supported, unknown qualification equivalency, stale FX, salary period mismatch, family size, purpose mismatch and no-match explanations.

**Acceptance**
- Finder and Wizard return consistent results for the same profile.
- Every result explains its conditions and unknowns.
- No unsupported visitor, nomad or business route is recommended.
- Qualification and salary matching cannot pass on presence-only or unit-mismatched data.
- Profile state survives intended navigation and can be cleared.

### Phase 3 — Country Directory, currency and financial readiness

**Attention required:** cost data model, FX service, country comparison and the distinction between required funds and real spending.

**Primary files and locations**
- \`src/data/countries.json\`
- pathway-specific requirement and cost records
- \`src/js/calculator.js\`
- \`src/js/route-engine.js\`
- country directory templates and calculator page
- currency-related tests

**Implementation sequence**
1. Define a shared currency conversion service with source, timestamp, base currency, supported currencies and a maximum age. Fail closed when rates are missing or stale.
2. Remove duplicate FX tables and use the same normalisation rules in Finder, Wizard and Calculator.
3. Separate pathway proof-of-funds from estimated relocation expenditure.
4. Model costs as named categories: application/visa fees, tuition, required funds, accommodation, living expenses, insurance, travel, document authentication, relocation and contingency.
5. Store amount, currency, period, source, retrieval/verification date, geographic scope, assumptions and confidence for every published cost.
6. Keep missing categories null. Never coerce null to zero or sort unknown costs as cheapest.
7. Until comparable verified cost coverage exists, present the Calculator as a savings/readiness planner rather than a country-affordability ranking.
8. Country pages should show source coverage and research gaps alongside any verified metric.

**Acceptance**
- A stale or missing FX rate cannot produce a confident converted value.
- Proof-of-funds is never added to actual expenditure as if both were costs.
- Unknown cost fields remain visibly unknown.
- Affordability comparisons appear only when the compared records are sufficiently complete and comparable.
- Country counts and metrics are generated from canonical records.

### Phase 4 — Work Abroad Agent, labour signals and partner operations

**Attention required:** occupation-demand semantics, employer/vacancy data, agent verification, lead consent and partner governance.

**Primary files and locations**
- \`src/data/occupation-demand.json\`
- \`src/data/agents.json\`
- \`src/js/work-abroad-agent.js\`
- \`workers/\` and Worker configuration
- \`scripts/validate-agent-registry.js\`
- \`docs/current/ENGINEERING_BACKLOG.md\`
- \`docs/current/OWNER_BACKLOG.md\`
- \`docs/monetization/PARTNER_FRAMEWORK.md\`

**Implementation sequence**
1. Label labour-market shortage/demand records as demand signals, with source, period, occupation taxonomy and geography. Do not call them vacancies.
2. Introduce a separate verified-vacancy record only if a current employer, job URL, posting date, closing date, location, sponsorship statement and verification date can be maintained.
3. Keep employer verification, vacancy verification, sponsorship availability, agent verification and applicant immigration eligibility as separate statuses.
4. Match agents only on approved corridors, service scope, occupation, language and applicant fit; never imply that a verified agent guarantees a job or visa.
5. Make partner profile completeness and evidence expiry part of registry validation.
6. Confirm lead form consent, purpose limitation, recipient disclosure, retention, deletion and secure transport before expanding referrals.
7. Require owner-side registration/licence/reference checks and signed commercial terms before adding or activating a partner.
8. Test lead routing, failure handling, duplicate submission prevention and delivery confirmation without exposing private partner credentials in Git.

**Acceptance**
- Demand signals are not rendered as live vacancies.
- Each verified vacancy has current employer and posting evidence.
- Agent verification and immigration eligibility remain distinct.
- No unvetted partner can receive leads.
- Lead data is shared only for the disclosed purpose and with the required consent.

### Phase 5 — SEO, content integrity and traffic acquisition

**Attention required:** canonical content counts, indexable page quality, crawlability, internal linking, Search Console, bot traffic and conversion measurement.

**Primary files and locations**
- \`content/blog/\` and \`src/data/blog-posts.json\`
- \`content/\` and Eleventy templates
- \`src/pages/\`
- \`src/data/\`
- \`scripts/verify-seo-a11y.js\`
- \`docs/architecture/SEO_ARCHITECTURE.md\`
- \`docs/current/GROWTH_BACKLOG.md\`
- \`docs/project/TRAFFIC_GROWTH_TASKS.md\`

**Implementation sequence**
1. Resolve the current blog count mismatch (175 Markdown files, 183 metadata entries, 102 displayed in the blog index) by defining the published-post contract and validating file/metadata/URL parity.
2. Generate the blog badge, homepage content metric, sitemap and related-post links from the same published-post collection.
3. Audit indexable pages for unique title, description, H1, canonical URL, visible content, source context, internal links, structured data accuracy and mobile rendering.
4. Ensure pages generated from country/pathway data are substantive. Keep research placeholders and thin duplicates out of the index.
5. Test that meaningful page content is available to crawlers and users without relying on inaccessible client-side-only rendering for core content.
6. Validate sitemap and robots declarations; keep only canonical, indexable URLs in the sitemap. Complete the existing Search Console correction through the owner account.
7. Use the existing Growth Backlog for GSC exports, Top 15 baseline, striking-distance queries, bot analysis, crawl controls, social/messaging distribution and recurring 30-day reviews. Do not duplicate those tasks here.
8. Add consent-aware funnel events for meaningful actions (Finder start/completion, Wizard start/completion, calculator use, official-source clicks, qualified CTA clicks). Document event names, allowed properties and consent behavior.
9. Separate human engagement from crawler activity using Search Console, server/CDN logs and consent-compliant analytics. Do not optimise for bot traffic or raw page views.
10. Refresh high-traffic immigration content only after official-source verification. Preserve URLs; use a single-hop redirect only when a URL migration is necessary.

**Acceptance**
- One canonical published-post count is used across page, metadata, sitemap and homepage.
- No indexed page is a thin research placeholder or duplicate.
- Search Console baseline and bot/human traffic analysis are recorded in the existing Growth Backlog.
- CTA events are tested against consent rules and do not include passport, income, savings or other profile values.
- Search performance is measured by qualified human journeys, not impressions alone.

### Phase 6 — Privacy, accessibility and user experience

**Attention required:** local browser persistence, consent behavior, forms, keyboard/screen-reader operation and mobile interaction.

**Primary files and locations**
- \`src/pages/privacy.html\`, \`terms.html\`, \`disclaimer.html\`
- \`src/js/find-mypathway.js\`
- \`src/js/wizard-engine.js\`
- \`src/js/work-abroad-agent.js\`
- consent and analytics modules
- shared navigation/footer templates
- \`scripts/verify-seo-a11y.js\`
- \`docs/current/OWNER_BACKLOG.md\`

**Implementation sequence**
1. Inventory every localStorage/sessionStorage key, the fields stored, purpose, expiry, reset behavior and whether the data is profile-sensitive.
2. Minimise stored profile fields; set a documented retention period and provide a visible clear/reset action. Do not persist lead form details beyond the documented workflow.
3. Align the privacy policy with actual behavior, including analytics page views, custom events, advertising consent, newsletter and partner lead data flows.
4. Keep analytics event payloads allowlisted and coarse. Never send passport country, budget, income, savings, email or identity data as analytics properties.
5. Test consent withdrawal and storage-unavailable scenarios.
6. Run automated accessibility checks and manual keyboard/screen-reader checks on homepage, Finder, Wizard, Directory, Calculator, Work Abroad Agent and blog article pages.
7. Check landmarks, language, page titles, H1 hierarchy, accessible names, labels, error states, focus visibility, contrast, touch target size and mobile overflow.
8. Fix shared components at their source rather than applying page-specific patches.

**Acceptance**
- Every stored field has a documented purpose and retention/reset behavior.
- Consent choices are respected on initial load, later changes and withdrawal.
- No sensitive profile field enters analytics.
- Critical journeys are keyboard operable and have accessible labels/errors.
- Mobile layouts are tested on real devices or representative browser automation.

### Phase 7 — Production verification, monitoring and operational handoff

**Attention required:** deployment gates, browser journeys, post-deploy checks, evidence monitoring and backlog ownership.

**Primary files and locations**
- \`.github/workflows/\`
- \`package.json\`
- \`tests/\`
- \`scripts/verify-deployed-site.js\`
- \`docs/current/SPRINT.md\`
- \`docs/current/ENGINEERING_BACKLOG.md\`
- \`docs/current/OWNER_BACKLOG.md\`
- \`CHANGELOG_DATA/\`

**Implementation sequence**
1. Add real browser tests for the main user journeys: Finder, Wizard, Calculator, Country Directory and Work Abroad Agent.
2. Test both positive and negative states: no matching route, stale evidence, unknown nationality, invalid input, storage blocked, API/lead delivery failure and consent denied.
3. Separate static build checks from browser E2E checks and name workflows accordingly.
4. Make production deployment depend on the required quality gate. Keep deployment verification as a post-deploy step, not a substitute for pre-deploy validation.
5. Add a production smoke suite for HTTP status, canonical URLs, sitemap, robots, core page rendering, critical JavaScript assets and service-worker version.
6. Define rollback criteria for broken route results, unsupported public claims, failed consent gating or corrupted data.
7. Update the sprint/backlogs only after the acceptance evidence exists. Record commit, workflow run and production verification result.
8. Re-run evidence freshness and source review reports on a recurring schedule; route owner-dependent reviews to the owner backlog.

**Acceptance**
- A failed required check blocks production deployment.
- Browser tests exercise actual user interactions and assert meaningful outcomes.
- Production smoke checks run after deployment.
- Rollback triggers and responsible owner are documented.
- Every completed task has a linked commit and verification evidence.

## 5. Release gates and non-negotiable safeguards

A release touching route logic, evidence, costs, commercial partners or privacy must satisfy the relevant gates below.

| Gate | Required evidence |
|---|---|
| Data integrity | Data validator, schema checks, manifest checks and no unexplained count drift |
| Evidence integrity | Critical claims have scoped primary evidence and valid review state |
| Matching integrity | Unit tests for nationality, qualification, currency, route purpose and unknown states |
| Financial integrity | No null-to-zero conversion, stale FX use or proof-of-funds/expenditure conflation |
| Commercial integrity | Partner/vacancy verification and consent/lead-routing checks |
| SEO integrity | Canonicals, sitemap, metadata, no thin/duplicate indexable pages |
| Privacy/accessibility | Consent tests, storage review, keyboard/accessibility checks |
| Release integrity | Required CI green, browser journeys pass, post-deploy smoke passes |

No release may convert an unknown fact into a verified fact merely to satisfy a completeness target.

## 6. Delivery order and dependencies

Recommended order:

1. **Phase 0** — establish a reliable baseline and prevent invalid deployments.
2. **Phase 1** — correct evidence lifecycle before changing public trust labels.
3. **Phase 2** — correct route semantics using the trusted evidence model.
4. **Phase 3** — correct cost/currency semantics using the same source discipline.
5. **Phase 4** — tighten labour and partner claims before increasing lead volume.
6. **Phase 5** — improve search acquisition after canonical content and claims are reliable.
7. **Phase 6** — complete privacy/accessibility controls across the journeys.
8. **Phase 7** — demonstrate production readiness and establish recurring operations.

Phases may overlap only where dependencies are clear. Do not start SEO expansion that depends on unverified pathway content. Do not activate new partner corridors before owner vetting. Do not use an incomplete country-cost dataset to create affordability rankings.

## 7. Relationship to existing traffic work

The existing traffic and acquisition tasks remain in:
- [Growth Backlog](../current/GROWTH_BACKLOG.md) — active growth/SEO/distribution task source.
- [Traffic Growth Tasks](TRAFFIC_GROWTH_TASKS.md) — related project-specific traffic work and historical context.
- [SEO Architecture](../architecture/SEO_ARCHITECTURE.md) — indexing and trust-aware SEO rules.
- [AdSense Strategy](../monetization/ADSENSE_STRATEGY.md) — monetization placement and consent principles.

This plan owns product integrity and engineering dependencies that affect acquisition quality: canonical content counts, evidence accuracy, indexability, accessible tool journeys, consent-safe conversion measurement and release integrity. It does not copy the existing GSC export, crawler policy, distribution or Adsterra tasks into a second tracker.

## 8. Definition of programme completion

The programme is complete when:

- Evidence freshness and public verification labels use the same auditable lifecycle.
- Finder and Wizard distinguish unknown, failed and satisfied conditions correctly.
- Visitor, nomad and business promises match actual evidence-backed route coverage.
- Calculator and Directory never imply unsupported costs or affordability.
- Work Abroad Agent separates demand, vacancy, employer, agent and eligibility states.
- Published content counts and SEO metadata are canonical and consistent.
- User data persistence and consent behavior are documented and tested.
- CI prevents invalid deployments and real browser tests cover core journeys.
- Owner-side source, partner, legal and Search Console dependencies are either completed with evidence or explicitly remain blocked.
- Backlogs and changelog accurately reflect delivered work.

**Current status:** all implementation phases remain pending baseline confirmation. This document itself changes no application code, route data, public content or production configuration.
