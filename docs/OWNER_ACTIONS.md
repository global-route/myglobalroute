# Owner Actions

**Updated:** 2026-12-20

Only actions requiring owner access, judgment, or external review are listed here.

## Push the verified sprint commit

The sprint implementation and completed verification checklist are committed locally as `89f781a`. Push remains pending because GitHub authentication could not open in the current session.

1. Authenticate the GitHub profile through VS Code or Git Credential Manager.
2. From the repository, run `git push origin main`.
3. Do not send credentials or tokens through chat or commit them to the repository.

## Confirm exposed Resend key rotation

The [security follow-up](security/SECURITY_FOLLOW_UP.md) states that a Resend API key was exposed and required revocation; the report does not record owner confirmation that rotation was completed.

1. In Resend, confirm the exposed key is revoked.
2. Confirm the production `RESEND_API_KEY` belongs to the replacement key and works for the deployed Worker.
3. Do not paste API keys into source files, this repository, or chat.
4. Send confirmation to development so the security follow-up can be closed.

## Verify the newsletter signup

The Resend segment and its Cloudflare variable were already created. Do not recreate them. The production consent-false check has already confirmed that the handler rejects non-consenting requests.

1. In **Cloudflare Dashboard → Workers & Pages → globalroute-leads → Settings → Variables and Secrets → Production**, confirm `RESEND_NEWSLETTER_SEGMENT_ID` is still present after deployment.
2. Submit a consent-true signup using an address you control:
   ```powershell
   Invoke-RestMethod -Method Post -Uri "https://mypathway2global.org.uk/api/newsletter" -ContentType "application/json" -Body '{"email":"you@example.com","newsletter_consent":true}'
   ```
3. Confirm the response reports `ok: true` and the contact appears in the existing **MyPathway2Global Blog** segment in the [Resend dashboard](https://resend.com).
4. If the variable is missing, restore the existing segment ID. If Resend rejects the request, use a Worker API key permitted to manage contacts.

## Vet additional agent partners

Open corridors are listed in the [active sprint](project/ACTIVE_SPRINT.md). Three agents are currently verified.

For each prospective agency:
1. Verify business registration, operating address, references, and any required licence.
2. Confirm it provides the advertised service and does not make approval or processing-time guarantees.
3. Obtain a signed agreement, contact email, corridor/occupation coverage, and a notification channel.
4. Send verified details to development for registry entry and testing. Share credentials only through an approved private channel.

## Verify Australian and Irish working-holiday eligibility

Check Nigerian passport eligibility at the official sources, then send the result and date checked to development:

- Australia: [subclass 462 Work and Holiday visa](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/work-holiday-462).
- Ireland: [Working Holiday Authorisation](https://www.irishimmigration.ie/coming-to-work-in-ireland/what-are-my-work-visa-options/working-holiday-authorisation/).

Do not infer eligibility from general programme information; confirm the participating-country/passport rules.

## Review overdue evidence

The evidence-freshness report run on **2026-12-20 UTC** found 80 overdue records.

1. Run `npm run evidence:freshness` for the current list.
2. Open each evidence record and its official source; decide whether it remains supported, needs replacement, or must be marked unresolved.
3. Send reviewed outcomes to development for recording in the evidence data.
4. Do not extend review dates without rechecking the source.

## Sign off country sources

The [source-review manifest](data/country-source-review-manifest.json) contains 35 countries.

1. Open each `registeredUrl` and confirm it is an official, relevant source for that country's immigration information.
2. Report unavailable, ambiguous, or replaced sources as such; a failed page load alone does not invalidate a source.
3. Send the reviewed outcomes, reviewer name, and date to development for recording in the manifest.
4. This source sign-off does not verify pathway-specific eligibility, costs, funds, or timelines.

## Complete the remaining external reviews

### Accessibility
Run axe DevTools on the production [homepage](https://mypathway2global.org.uk/), [Find MyPathway](https://mypathway2global.org.uk/pages/find-mypathway.html), [Visa Wizard](https://mypathway2global.org.uk/pages/visa-wizard.html), and [Calculator](https://mypathway2global.org.uk/pages/calculator.html). Send the violations with page URL and severity to development.

### Legal
Ask a solicitor to review the [privacy policy](../src/pages/privacy.html), [disclaimer](../src/pages/disclaimer.html), [terms](../src/pages/terms.html), and [partner framework](monetization/PARTNER_FRAMEWORK.md). Keep paid referrals and commercial partner activation blocked until review is complete.

### AdSense
In Google Search Console, confirm the sitemap and key pages are available for indexing. In AdSense **Policy center**, check the open issue and submit/follow up on review. Record the date and response.

### Revenue baseline
After placements have run for 30 days, record the exact reporting period, impressions, clicks, RPM, and revenue in [Revenue Metrics](monetization/REVENUE_METRICS.md). Use reported values only; mark unavailable metrics unavailable.
