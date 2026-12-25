# Product Trust & Platform Improvement — Official Task Register

**Status:** All tasks pending baseline confirmation.
**Created:** 2026-12-25
**Baseline commit:** \`edaac568f27e239f920a61b5ae33352b11fdd0fa\`
**Implementation guide:** [PRODUCT_TRUST_IMPLEMENTATION_PLAN.md](PRODUCT_TRUST_IMPLEMENTATION_PLAN.md)
**Active engineering backlog:** [../current/ENGINEERING_BACKLOG.md](../current/ENGINEERING_BACKLOG.md)
**Owner dependencies:** [../current/OWNER_BACKLOG.md](../current/OWNER_BACKLOG.md)
**Traffic/SEO backlog:** [../current/GROWTH_BACKLOG.md](../current/GROWTH_BACKLOG.md)

---

## How to use this register

- This is the single task register for the cross-cutting product-trust programme described in the implementation plan.
- Keep task statuses honest: \`PENDING\`, \`IN_PROGRESS\`, \`BLOCKED\`, \`DONE\`, or \`DEFERRED\`.
- A task is \`DONE\` only when its acceptance criteria are met and the commit/test/production evidence is recorded.
- Owner actions must remain in \`OWNER_BACKLOG.md\`; engineers must not self-certify source reviews, partner vetting or legal sign-off.
- Existing traffic acquisition tasks remain in \`GROWTH_BACKLOG.md\`. Do not duplicate GSC exports, crawler policy, social distribution, Adsterra or recurring traffic-review tasks here.
- Update this register after each implementation batch and link the corresponding commit and verification evidence.

## Programme status

| Phase | Focus | Status | Exit gate |
|---|---|---|---|
| PT-0 | Baseline and release integrity | PENDING | Reproducible validation; deploy blocked by failed required checks |
| PT-1 | Evidence lifecycle and claim trust | PENDING | Freshness and UI trust labels share an auditable evidence model |
| PT-2 | Route engine and Wizard semantics | PENDING | Applicant profile and route results are consistent and explainable |
| PT-3 | Country, currency and financial readiness | PENDING | Unknown costs and stale FX cannot produce false affordability |
| PT-4 | Work Abroad Agent and partner integrity | PENDING | Demand, vacancy, employer, agent and eligibility are separate |
| PT-5 | SEO, content integrity and acquisition dependencies | PENDING | Canonical content and evidence-backed indexability |
| PT-6 | Privacy, accessibility and UX | PENDING | Storage, consent and critical journeys pass review |
| PT-7 | Production verification and handoff | PENDING | Browser journeys, release gates and production smoke pass |

---

## PT-0 — Baseline, release integrity and source-of-truth reconciliation

**Attention:** \`.github/workflows/\`, \`package.json\`, validation scripts, data registries, blog metadata and current docs.

- [ ] **PT-0.1 — Reconfirm main baseline.** Record current main SHA, open PRs, recent workflow conclusions and production deployment SHA. Do not use the 2026-12-25 snapshot if newer commits exist.
  - Acceptance: dated baseline report links to the exact SHA and workflow runs.
- [ ] **PT-0.2 — Reproduce migration-data validation failure.** Identify the exact record/schema/migration and retain the failing fixture as a regression test.
  - Acceptance: root cause documented; validator remains strict; regression test fails before the fix and passes after it.
- [ ] **PT-0.3 — Gate production deployment.** Make deployment depend on the required quality job(s), data validation, unit tests, build verification and SEO/accessibility checks.
  - Acceptance: a deliberately failed required check prevents production deployment; successful path is demonstrated in Actions.
- [ ] **PT-0.4 — Add reproducible dependency installation.** Commit the appropriate npm lockfile, use \`npm ci\` in CI and document the supported Node/npm versions.
  - Acceptance: clean checkout installs and builds without dependency drift.
- [ ] **PT-0.5 — Separate real browser E2E from static verification.** Rename workflows/scripts accurately and add a real browser runner for interactive journeys.
  - Acceptance: browser job launches a browser and asserts user-visible outcomes; static build/SEO checks remain separate.
- [ ] **PT-0.6 — Canonicalise public counts.** Reconcile 175 Markdown files, 183 blog metadata records and the blog index's hard-coded 102 badge; generate public counts from the canonical published collection.
  - Acceptance: file, metadata, rendered count, homepage count and sitemap agree under a repeatable validator.
- [ ] **PT-0.7 — Reconcile active documentation.** Fix broken links and stale workflow/count statements in current docs; retain one source of truth per task type.
  - Acceptance: all index links resolve and active docs reflect the current baseline.

## PT-1 — Evidence lifecycle and claim-level trust

**Attention:** \`src/data/evidence/\`, pathway requirement records, \`src/js/route-engine.js\`, \`src/js/find-mypathway.js\`, trust standards and evidence reports.

- [ ] **PT-1.1 — Define evidence date semantics.** Separate legal \`effectiveDate\`, source \`retrievedAt\`, human \`verifiedAt\` and \`reviewAfter\`.
  - Acceptance: schema and documentation define each field; no field is inferred from another.
- [ ] **PT-1.2 — Migrate evidence records safely.** Add required fields where known and leave unavailable verification dates unknown; preserve historical source details.
  - Acceptance: migration is reversible/auditable and validator rejects fabricated or malformed dates.
- [ ] **PT-1.3 — Correct route freshness logic.** Stop using legal effective date as the evidence freshness clock.
  - Acceptance: tests cover recent source retrieval with old effective date, stale source with recent effective date, missing date and overdue review.
- [ ] **PT-1.4 — Unify public trust badges.** Derive Finder, country, pathway and article labels from claim-level evidence status.
  - Acceptance: a page cannot show Verified from an audit date alone; unknown/stale/disputed states render accurately.
- [ ] **PT-1.5 — Add claim scope and provenance checks.** Validate source authority, URL, jurisdiction, nationality/route scope and supported claim.
  - Acceptance: a source for one nationality or route cannot silently verify another.
- [ ] **PT-1.6 — Prioritise high-impact source review.** Review passport eligibility, work rights, salary/funds, qualification, fees and partner claims first.
  - Acceptance: owner-reviewed outcomes are recorded; unresolved claims remain research-required or blocked.
- [ ] **PT-1.7 — Preserve evidence history.** Retain superseded claims, source changes, review outcomes and reviewer/date.
  - Acceptance: a changed requirement has an auditable before/after record.

**Owner gate:** the 80 overdue evidence records and 35 country-source reviews in \`OWNER_BACKLOG.md\` require human source review. Do not mark this phase complete merely because a report was generated.

## PT-2 — Route engine, applicant profile and Visa Wizard

**Attention:** \`src/js/route-engine.js\`, \`src/js/find-mypathway.js\`, \`src/js/wizard-engine.js\`, Finder/Wizard templates and route tests.

- [ ] **PT-2.1 — Define one applicant-profile contract.** Specify required, optional and unknown fields shared by Finder and Wizard.
  - Acceptance: both tools pass the same validated profile shape to the route engine.
- [ ] **PT-2.2 — Verify profile continuity.** Ensure passport, destination, purpose, current status, budget, family size and relevant answers survive steps and reach results.
  - Acceptance: browser tests verify selected values affect results and reset works.
- [ ] **PT-2.3 — Make unknown nationality non-positive.** Unknown or unsupported passport eligibility must not produce an eligible-looking result.
  - Acceptance: result is explicitly unknown/research-required and directs users to the official rule.
- [ ] **PT-2.4 — Implement qualification matching.** Evaluate level, subject/occupation, awarding jurisdiction and formal recognition where required.
  - Acceptance: a generic “qualification present” flag cannot satisfy a specific equivalency requirement.
- [ ] **PT-2.5 — Normalise financial comparisons.** Compare like currencies, time periods and gross/net salary bases; reject stale/missing conversion rates.
  - Acceptance: unit mismatch or stale FX returns unknown rather than a pass.
- [ ] **PT-2.6 — Separate suitability from eligibility.** Expose passed, failed, unknown and not-applicable conditions with explanations.
  - Acceptance: no opaque score or discovery label implies legal approval.
- [ ] **PT-2.7 — Enforce nomad-purpose matching.** Nomad results must require explicitly tagged and evidenced remote-work/digital-nomad pathways.
  - Acceptance: no fallback to ordinary work routes when no nomad route exists.
- [ ] **PT-2.8 — Align visitor/business promises with data.** Either narrow public claims or add evidence-gated route types and complete test coverage.
  - Acceptance: no tourist, visitor or business route is implied as supported when registry records do not exist.

## PT-3 — Country Directory, currency and financial readiness

**Attention:** \`src/data/countries.json\`, pathway costs/requirements, \`src/js/calculator.js\`, route engine and country/calculator templates.

- [ ] **PT-3.1 — Create shared currency service.** Consolidate conversion logic and store rate source, timestamp, base currency and maximum age.
  - Acceptance: Finder, Wizard and Calculator use the same service and fail closed on stale rates.
- [ ] **PT-3.2 — Separate proof-of-funds from expenditure.** Model required funds independently from fees and actual living/relocation costs.
  - Acceptance: totals never add proof-of-funds to expenditure as if both were spent.
- [ ] **PT-3.3 — Add cost categories and provenance.** Model fees, tuition, accommodation, living, insurance, travel, documents, relocation and contingency with currency, period, source and review date.
  - Acceptance: each published amount has scope and evidence; unknown categories remain null.
- [ ] **PT-3.4 — Remove null-to-zero and unsupported ranking behavior.** Prevent missing costs from appearing free or cheapest.
  - Acceptance: no affordability ranking without sufficiently complete comparable data.
- [ ] **PT-3.5 — Align Calculator positioning.** Until comparable country costs exist, describe the tool as savings/financial-readiness planning rather than verified country affordability.
  - Acceptance: labels, disclaimers and outputs match the actual data available.
- [ ] **PT-3.6 — Improve country profile evidence coverage.** Show route-level requirements, official sources, freshness and research gaps.
  - Acceptance: country pages distinguish verified facts from missing information.

## PT-4 — Work Abroad Agent, labour signals and partners

**Attention:** \`src/data/occupation-demand.json\`, \`src/data/agents.json\`, \`src/js/work-abroad-agent.js\`, Worker lead routes and partner governance docs.

- [ ] **PT-4.1 — Distinguish labour demand from vacancies.** Label shortage/occupation records as market signals with geography, period, source and taxonomy.
  - Acceptance: demand records are never presented as open jobs.
- [ ] **PT-4.2 — Define verified vacancy contract.** Add employer, live job URL, posting/closing dates, location, sponsorship evidence and verification date before showing a vacancy.
  - Acceptance: incomplete or expired vacancy records are hidden or marked unverified.
- [ ] **PT-4.3 — Separate verification dimensions.** Track employer, vacancy, sponsorship, agent and applicant eligibility independently.
  - Acceptance: one verified status cannot imply the others.
- [ ] **PT-4.4 — Harden agent matching.** Match only approved corridors and relevant occupation/service scope.
  - Acceptance: unverified, expired or out-of-scope agents are excluded.
- [ ] **PT-4.5 — Complete owner partner checks.** Confirm registration, references, licences where required, service scope, signed terms and claims policy.
  - Acceptance: owner supplies evidence before a partner is activated.
- [ ] **PT-4.6 — Verify consent and lead routing.** Test disclosure, recipient, purpose, retention, duplicate handling, delivery and failure behavior.
  - Acceptance: no lead is routed without required consent and approved partner status.

## PT-5 — SEO, content integrity and traffic dependencies

**Attention:** blog content/metadata, Eleventy templates, sitemap, SEO verification, Growth Backlog and Traffic Growth Tasks.

- [ ] **PT-5.1 — Enforce published-post parity.** Validate Markdown, metadata, publication status and generated URL as one published-post contract.
  - Acceptance: 175/183/102 discrepancy is resolved by generated canonical counts; no hand-maintained badge remains.
- [ ] **PT-5.2 — Generate all content counts from canonical data.** Use the same published collection for homepage, blog badge, related links and sitemap.
  - Acceptance: build validation fails on count drift or missing post metadata.
- [ ] **PT-5.3 — Audit indexable page quality.** Check canonical, title, description, H1, source context, visible content, links, structured data and mobile output.
  - Acceptance: no duplicate/thin/research-placeholder page is indexable.
- [ ] **PT-5.4 — Verify crawlability and sitemap parity.** Ensure key content is discoverable and only canonical indexable URLs are in sitemap.
  - Acceptance: sitemap URLs resolve and canonicalise to themselves; owner completes Search Console changes.
- [ ] **PT-5.5 — Implement consent-safe conversion events.** Add allowlisted funnel events without profile values.
  - Acceptance: event tests prove consent behavior and prohibit passport, income, savings, budget and identity fields.
- [ ] **PT-5.6 — Re-verify high-traffic migration claims.** Refresh top pages only after official-source checks and preserve URL equity.
  - Acceptance: each updated claim has source, check date and review date.
- [ ] **PT-5.7 — Keep traffic operations in the existing Growth Backlog.** Complete GSC baseline, bot analysis, crawl policy, distribution, Adsterra verification and recurring reviews there.
  - Acceptance: no duplicate growth tasks are introduced in this register; existing backlog is updated with evidence.

**Existing traffic tasks are not duplicated here:** GSC exports/Top 15 baseline, Cloudflare AI Crawl Control and bot-spike analysis, sitemap submission, distribution cadence, Adsterra live checks and recurring 30-day review remain in \`docs/current/GROWTH_BACKLOG.md\` and related owner tasks.

## PT-6 — Privacy, accessibility and UX

**Attention:** privacy policy, browser storage, consent modules, shared components and critical page templates.

- [ ] **PT-6.1 — Inventory browser persistence.** Record each localStorage/sessionStorage key, stored fields, purpose, expiry and reset behavior.
  - Acceptance: no undocumented profile or lead data is persisted.
- [ ] **PT-6.2 — Minimise and control stored profile data.** Reduce stored fields, define retention and expose a clear reset action.
  - Acceptance: users can clear saved state and storage failure does not break the journey.
- [ ] **PT-6.3 — Align privacy policy with runtime behavior.** Cover page-view analytics, custom events, advertising consent, newsletter and partner leads.
  - Acceptance: policy and implementation agree; legal review remains an owner gate.
- [ ] **PT-6.4 — Enforce analytics payload allowlist.** Exclude passport, income, savings, budget, email and identity fields.
  - Acceptance: tests inspect payloads and fail on disallowed fields.
- [ ] **PT-6.5 — Verify consent lifecycle.** Test initial choice, denial, grant, withdrawal, storage blocked and returning visit.
  - Acceptance: providers and events follow the documented choice.
- [ ] **PT-6.6 — Run accessibility review across core pages.** Cover homepage, Finder, Wizard, Directory, Calculator, Work Abroad Agent and blog article.
  - Acceptance: keyboard, labels, error states, focus, contrast, landmarks, language, titles and touch targets are verified; owner findings are tracked.
- [ ] **PT-6.7 — Fix shared UI at source.** Correct shared nav/footer/template defects rather than adding isolated page overrides.
  - Acceptance: regression checks cover all affected templates.

## PT-7 — Production verification and operational handoff

**Attention:** GitHub Actions, browser tests, production smoke, sprint/backlogs and changelog.

- [ ] **PT-7.1 — Add browser-driven critical journeys.** Exercise Finder, Wizard, Calculator, Directory and Work Abroad Agent.
  - Acceptance: tests assert real user-visible outcomes and cover no-match/error states.
- [ ] **PT-7.2 — Add negative-state coverage.** Test stale evidence, unknown nationality, qualification mismatch, stale FX, consent denied, storage blocked and lead API failure.
  - Acceptance: unsafe/unknown states fail closed and display actionable explanations.
- [ ] **PT-7.3 — Separate pre-deploy and post-deploy checks.** Required quality gate runs before deployment; production smoke runs after deployment.
  - Acceptance: release ordering is visible in Actions and deployment cannot bypass required checks.
- [ ] **PT-7.4 — Define rollback criteria.** Document triggers for broken route results, unsupported public claims, consent regression, corrupted data and critical page failure.
  - Acceptance: owner, rollback method and verification are documented.
- [ ] **PT-7.5 — Establish recurring evidence operations.** Schedule evidence freshness, source review, broken-link, SEO and production smoke checks.
  - Acceptance: cadence, owner and escalation path are recorded.
- [ ] **PT-7.6 — Close with evidence-based handoff.** Update sprint/backlogs and changelog after completed work.
  - Acceptance: every completed task links commit, test/workflow run and production verification where applicable.

---

## Cross-phase owner dependencies

These are not engineering tasks and remain in \`docs/current/OWNER_BACKLOG.md\`:

- Human review of 80 overdue evidence records.
- Human sign-off on 35 country-source reviews.
- Official confirmation of Nigerian passport eligibility for Australia subclass 462 and Ireland Working Holiday Authorisation.
- Partner registration, references, licensing, service-scope and contract checks.
- Legal review of privacy, disclaimer, terms and partner framework.
- Accessibility findings from production audits.
- Search Console sitemap correction and data exports from the owner account.

A phase that depends on an owner action must remain \`BLOCKED\` or partially complete until the required evidence is supplied.

## Definition of done

The programme is not complete because all checkboxes are marked. It is complete only when the implementation plan's release gates pass, owner dependencies are evidenced or explicitly documented as blocked, and the live site reflects the verified repository state.

**No code, pathway data, public content or production configuration was changed by creating this task register.**
