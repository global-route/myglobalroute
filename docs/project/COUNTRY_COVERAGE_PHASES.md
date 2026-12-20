# Remaining Coverage and Platform Tasks

**Updated:** 2026-12-20

This is the detailed development task checklist. The [active sprint](ACTIVE_SPRINT.md) summarizes status; owner-controlled actions are in [Owner Actions](../OWNER_ACTIONS.md).

Checklist key: `[x]` complete and verified; `[~]` implemented but not fully tested; `[ ]` open; `[!]` check failed.

## Phase 1 — Agent corridors

Three agents are verified for NG→DE, NG→CA, and healthcare on NG→GB. Do not add agents until owner vetting and agreement are complete.

| ID | Checklist | Dependency/status |
|---|---|---|
| P1-AG-01 | [ ] Add a verified NG→AU partner for approved occupations | Owner vetting |
| P1-AG-02 | [ ] Add a verified NG→IE partner for approved occupations | Owner vetting |
| P1-AG-03 | [ ] Add a verified NG→AE partner for approved occupations | Owner vetting |
| P1-AG-04 | [ ] Add a verified NG→QA partner for approved occupations | Owner vetting |
| P1-AG-05 | [ ] Add a verified NG→SA partner for approved occupations | Owner vetting |
| P1-AG-06 | [ ] Add a verified NG→OM partner for approved occupations | Owner vetting |
| P1-AG-07 | [ ] Add a verified NG→SG partner for approved occupations | Owner vetting |
| P1-AG-08 | [ ] Expand NG→GB coverage beyond healthcare | Owner vetting |
| P1-AG-09 | [ ] Configure a notification channel for each verified agent | Current channel fields are empty; owner credentials/configuration needed |

## Phase 2 — Platform checklist

| ID | Checklist | Evidence or remaining work |
|---|---|---|
| P2-PERF-01 | [x] Defer `related-content.js` until first interaction | Implemented on article, Find MyPathway, and Work Abroad pages. Loader/render sequencing has focused regression tests. Production performance impact is unmeasured. |
| P2-PERF-02 | [x] Load Fuse.js only when search is focused | Focus and pointer-down lazy-load behavior and fallback have focused regression tests. Production network behavior is unmeasured. |
| P2-PERF-03 | [x] Preload the blog-post hero image | Conditional template preload has a focused regression test. Performance impact is unmeasured. |
| P2-DATA-01 | [~] Reconcile blog metadata and rendered articles | Reduced 40 repeated-path groups to 6; 189 metadata records, 183 unique paths, 0 missing. Six groups retain conflicting titles, excerpts, update dates, or legacy IDs and need editorial/reference review. |
| P2-COUNT-01 | [x] Derive comparable product counts from canonical registries | Homepage, FAQ, 404, Find MyPathway, About, and country-directory headings use canonical counts; focused tests cover canonical outputs. |
| P2-CALC-01 | [x] Distinguish missing calculator costs from verified zero | `tests/calculator.test.js` covers null and zero; full Jest run passed. |
| P2-COUNTRY-01 | [x] Provide a complete server-visible country-directory fallback | The fallback is generated from the canonical country registry; full build-integrity verification passes. |

## Verification run — 2026-12-20

- `npm run verify` passed end-to-end after the latest changes, including data/registry/readiness checks, automated tests, build, build integrity, SEO/accessibility, and lint.
- `npm test -- --runInBand`: 25 suites and 259 tests passed.
- `npm run build:verify`: passed, including country/pathway detail pages, SEO/source-trail checks, and core internal deep links; the prior NL/ZA fallback-link failure is resolved.
- `npm run seo:a11y:verify`: passed; 399 generated HTML files checked.
- `npm run lint`: exited successfully with 0 errors and 25 warnings.
- Blog metadata validation passed; 6 duplicate-path groups remain unresolved pending editorial/reference review.
- The production smoke check passed against `https://mypathway2global.org.uk`: 125 routes checked and deployed registries matched source (35 countries, 75 pathways).
