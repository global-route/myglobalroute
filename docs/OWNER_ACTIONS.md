# Active Owner Blockers

**Updated:** 2026-12-21

Only open owner-side actions that block a named security, engineering, evidence, accessibility, or commercial task belong here. Remove an item once its evidence is supplied. Keep implementation steps in the engineering checklist. Never put credentials or private partner details in this repository or chat.

## Security and email

- [ ] Verify one consent-true newsletter signup in production. The segment and `RESEND_NEWSLETTER_SEGMENT_ID` were already created; do not recreate them.
  1. In Cloudflare, confirm `RESEND_NEWSLETTER_SEGMENT_ID` is present for the `globalroute-leads` production Worker.
  2. Submit with an address you control:
     ```powershell
     Invoke-RestMethod -Method Post -Uri "https://mypathway2global.org.uk/api/newsletter" -ContentType "application/json" -Body '{"email":"you@example.com","newsletter_consent":true}'
     ```
  3. Confirm `ok: true` and that the contact appears in the existing **MyPathway2Global Blog** segment in the [Resend dashboard](https://resend.com).
  4. The current production blog form still uses the legacy provider; verify the API directly until the separate form change is released.

## Partners and eligibility

- [ ] Vet and approve prospective partners for the corridors in the [development checklist](project/COUNTRY_COVERAGE_PHASES.md). Confirm registration, references, licences where required, service scope, signed terms, and no approval or processing-time guarantees. Send verified details to development; share credentials only through an approved private channel.
- [ ] Confirm Nigerian passport eligibility for Australia's [subclass 462 visa](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/work-holiday-462) and Ireland's [Working Holiday Authorisation](https://www.irishimmigration.ie/coming-to-work-in-ireland/what-are-my-work-visa-options/working-holiday-authorisation/). Use official passport-country rules and send the source and check date to development.

## Evidence and source review

- [ ] Review the 80 overdue evidence records. Run `npm run evidence:freshness`, check each official source, and send outcomes for recording. Do not extend review dates without rechecking.
- [ ] Human-sign off the 35 country-source reviews in the [source-review manifest](data/country-source-review-manifest.json). The manifest is machine-readable evidence; do not change review status or dates until a human has completed and reported each review. This does not verify pathway-specific eligibility, funds, costs, or timelines.

## Accessibility and legal review

- [ ] Run axe DevTools on the production [homepage](https://mypathway2global.org.uk/), [Find MyPathway](https://mypathway2global.org.uk/pages/find-mypathway.html), [Visa Wizard](https://mypathway2global.org.uk/pages/visa-wizard.html), and [Calculator](https://mypathway2global.org.uk/pages/calculator.html). Send each finding with its page and severity.
- [ ] Ask a solicitor to review the [privacy policy](../src/pages/privacy.html), [disclaimer](../src/pages/disclaimer.html), [terms](../src/pages/terms.html), and [partner framework](monetization/PARTNER_FRAMEWORK.md). Keep paid referrals and commercial partner activation blocked until review is complete.

## Search and indexing

- [ ] In Google Search Console, remove the `/public/sitemap.xml` submission and submit `https://mypathway2global.org.uk/sitemap.xml`. Request a refresh/re-fetch and confirm the general HTTP error clears and discovered URLs are reported.
