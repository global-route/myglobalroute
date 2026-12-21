# Active Sprint

**Updated:** 2026-12-20

**Production target:** Cloudflare Workers

**Status basis:** Current source inspection and local and production checks run on 2026-12-20.

Checklist key: `[x]` complete and verified; `[~]` code is present but its behavior is not fully tested; `[ ]` open; `[!]` check failed.

## Platform snapshot

| Measure | Current |
|---|---:|
| Countries | 35 |
| Pathway records | 75 |
| Evidence records | 226 |
| Overdue evidence records | 80, per 2026-12-20 UTC freshness report |
| Occupation-demand records | 63 |
| Generated Markdown article pages | 183 |
| Verified agents | 3 |

The agent registry contains 3 verified agents and 1 pending template. All three verified agents have empty notification-channel fields.

`src/data/blog-posts.json` now contains 189 metadata records mapped to 183 unique content paths, matching the 183 generated Markdown article pages. Six duplicate-path groups remain; no content paths are missing. Thirty-four duplicate pairs were consolidated, preserving video IDs and richer metadata; six groups still need editorial resolution because their titles, update dates, or legacy IDs differ.

## Work checklist

### Platform and data

- [x] **Related-content loading:** Related content now loads after first interaction on article, Find MyPathway, and Work Abroad pages; rendering waits for loading to finish. Focused regression tests pass. Production performance impact is not measured.
- [x] **Fuse.js loading:** Blog search loads Fuse.js on focus or pointer-down with a basic-search fallback. Focused regression tests pass; production network behavior is not measured.
- [x] **Blog hero preload:** The article template emits a conditional image preload, covered by a focused test. Performance impact is not measured.
- [~] **Blog metadata reconciliation:** Repeated-path groups reduced from 40 to 6; focused data tests and validation pass. Resolve the remaining content/title/update-date conflicts and verify legacy references before removing any records.
- [x] **Canonical counts:** Homepage, FAQ, 404, Find MyPathway, About, and the country directory now use registry-derived counts; focused tests cover canonical outputs.
- [x] **Unknown cost versus zero:** Calculator logic excludes unverified/non-positive totals and preserves missing cost components as `null`; `tests/calculator.test.js` covers missing values and explicit zero.
- [x] **Country directory fallback:** The server-rendered fallback is generated from the canonical country registry; the full build-integrity check passes with the fix.

### Agent coverage

- [ ] **New verified corridors:** P1-AG-01 through P1-AG-08 remain open, dependent on owner vetting. Current verified coverage is NG→DE, NG→CA, and NG→GB healthcare.
- [~] **Lead notification code:** Slack, Telegram, and email-fallback dispatch have automated Worker tests. Actual notification channels are not configured for the 3 verified agents; credentials/channel details remain an owner action.

## Data-preserving release candidate

- The release candidate includes the blog image-ratio fix, article tag/back-to-top fixes, lazy Fuse.js loading, and blog CSS cache busting.
- It excludes blog Markdown, blog metadata, and public image changes; no live article or image data is removed or replaced.
- Clean-worktree `npm run verify` passed: 26 suites / 260 tests, build integrity, SEO/accessibility across 419 HTML files, and lint with 0 errors / 21 warnings.

See the [detailed coverage and platform task checklist](COUNTRY_COVERAGE_PHASES.md). Owner-controlled actions, including Resend confirmation, agent vetting, evidence/source review, and external accessibility/legal/monetization reviews, remain in [Owner Actions](../OWNER_ACTIONS.md).

## Local verification — 2026-12-20

- [x] `npm run verify` passed end-to-end after the latest sprint changes: data/registry/readiness checks, all automated tests, build, build integrity, SEO/accessibility, and lint.
- [x] Data validation: 35 countries, 75 pathways, 226 evidence records.
- [x] Tests: 25 Jest suites and 259 tests passed.
- [x] Build integrity passed, including country/pathway detail pages, SEO/source-trail checks, and core internal deep links; this confirms the registry-driven country fallback fix.
- [x] SEO/accessibility check passed: 399 generated HTML files checked.
- [x] Lint completed with 0 errors and 25 warnings.
- [x] Production smoke check passed against `https://mypathway2global.org.uk`: 125 routes checked; deployed country and pathway registries match source (35 countries, 75 pathways).

Automated local verification and the recorded production smoke check pass. Remaining work includes resolving the six editorial metadata conflicts, measuring production performance, completing owner-controlled actions, and deciding whether to address the existing lint warnings.

## Release status

- [x] Sprint implementation and checklist updates committed locally as `89f781a`.
- [ ] Push to `origin/main` after GitHub profile authentication is available; the session could not open a credential prompt.
