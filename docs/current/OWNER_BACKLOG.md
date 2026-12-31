# Active Owner Actions

**Last reconciled:** 2026-12-25

This is the only checklist for work requiring the owner, a human reviewer, a provider account, or legal/partner authority. Engineering must not self-certify these actions. Keep credentials and private partner details out of this repository.

The cross-phase impact map is in the [Unified Phase Execution Register](../project/PRODUCT_TRUST_TASKS.md).

## OA-01 — Production newsletter verification
**Status: OPEN** · Supports PT-6 and lead operations.
- [ ] Confirm `RESEND_NEWSLETTER_SEGMENT_ID` exists for the `globalroute-leads` production Worker; do not recreate the existing segment.
- [ ] Submit one consent-true test using an address you control.
- [ ] Confirm the API returns `ok: true` and the contact appears in the existing **MyPathway2Global Blog** Resend segment.
- [ ] Record date and non-sensitive verification result. The production blog form still uses the legacy provider; API verification is separate from the form migration.

## OA-02 — Partner due diligence and corridor approval
**Status: OPEN / BLOCKING** · Blocks PT-4.4–PT-4.6.
- [ ] For each proposed partner, confirm registration, references, licences where required, service scope, signed terms, fees/disclosures and claims policy.
- [ ] Confirm no approval, job-placement or processing-time guarantees.
- [ ] Send approved public details and scope to development; share credentials only through an approved private channel.
- [ ] Use [COUNTRY_COVERAGE_PHASES.md](../project/COUNTRY_COVERAGE_PHASES.md) for corridor IDs.

## OA-03 — Official nationality eligibility confirmation
**Status: OPEN** · Supports PT-1.6/PT-2 and related content.
- [ ] Confirm Nigerian passport eligibility for Australia's subclass 462 using the official Home Affairs passport-country list.
- [ ] Confirm Nigerian passport eligibility for Ireland's Working Holiday Authorisation using the official Irish Immigration Service country rules.
- [ ] Send official source URL, exact scope, retrieval date and conclusion. Do not infer eligibility from third-party articles.

## OA-04 — Human review of overdue evidence
**Status: OPEN / BLOCKING** · Blocks PT-1.6 and material claim sign-off.
- [ ] Run `npm run evidence:freshness` on the current baseline.
- [ ] Review the 80 overdue evidence records against their official source and jurisdiction/route scope.
- [ ] Return per-record outcomes and review dates for recording.
- [ ] Do not extend review dates without a real source check.

## OA-05 — Country-source manifest sign-off
**Status: OPEN / BLOCKING** · Blocks PT-1.5–PT-1.7.
- [ ] Human-review the 35 country-source reviews in [country-source-review-manifest.json](../data/country-source-review-manifest.json).
- [ ] Supply reviewer, source URL, scope, outcome and date for each reviewed record.
- [ ] Do not change manifest status/date until the human review has occurred. This does not automatically verify pathway-specific eligibility, costs or timelines.

## OA-06 — Production accessibility audit
**Status: OPEN** · Supports PT-6.6.
- [ ] Run axe DevTools against the production homepage, Find MyPathway, Visa Wizard and Calculator.
- [ ] Record each issue with URL, severity, WCAG criterion and reproducible steps.
- [ ] Include mobile viewport and keyboard-only findings where relevant.

## OA-07 — Legal review
**Status: OPEN / BLOCKING for commercial activation** · Blocks PT-4.5/PT-6.3/PT-6.5.
- [ ] Have a qualified solicitor review the privacy policy, disclaimer, terms and partner framework.
- [ ] Return required amendments and written outcome.
- [ ] Keep paid referrals and commercial partner activation disabled until review is complete.

## OA-08 — Search Console sitemap correction
**Status: OPEN** · Supports PT-5.4 and G-10.
- [ ] Remove `/public/sitemap.xml` from the Search Console Sitemaps report.
- [ ] Submit `https://mypathway2global.org.uk/sitemap.xml` (or `sitemap.xml` in the property-level input).
- [ ] Request a refresh/re-fetch.
- [ ] Confirm the general HTTP error clears and discovered URLs are reported; record date and result.

## OA-09 — Monetization provider/account confirmation
**Status: OPEN / BLOCKING** · Supports PT-6.5 and AdSense AS-3.3 re-review.
- [ ] Review the AdSense policy/account status in the publisher dashboard.
- [ ] Confirm the site/domain and publisher ID belong to the active approved account.
- [x] **Repository mapping delivered 2026-12-31:** Created/mapped Article Top (`7764467887`), Article Mid (`5666642958`) and Article End (`1667688191`) units in `src/js/admob-loader.js`.
- [ ] Confirm which ad formats and placements are approved for production; keep automatic, popunder, vignette, push, social-bar and other intrusive formats disabled unless explicitly approved.
- [ ] Complete a live incognito-origin audit for consent, CSP, ads.txt, ad rendering and competing ad-network requests.
- [ ] Record non-sensitive account status and approval evidence. Never commit credentials or private account identifiers.

**Repository work that OA-09 unblocks:** map supplied numeric IDs in `src/js/admob-loader.js`, add or remove placement hosts, and verify the generated pages.

**AdSense unit-ID rule:** Ad unit IDs are created and issued only by the AdSense account/dashboard for the verified publisher and site. Site submission/review does not generate the repository mapping by itself. The owner must create/approve the display units, copy the numeric slot IDs, and provide them for `AD_UNIT_MAP`; placeholders must not be committed.

**Not owner-complete until:** Google account/domain status is documented and the live-origin audit is recorded.

