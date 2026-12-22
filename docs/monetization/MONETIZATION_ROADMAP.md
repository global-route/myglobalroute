# Monetization Roadmap

**Status:** Active controls and owner gates  
**Updated:** 2026-12-19

Production is hosted on Cloudflare Workers. Consent-aware AdSense and Monetag adapters are present; the Google AdSense policy review remains an owner task. The current runtime rules are in the [Monetization Registry](MONETIZATION_REGISTRY.md), and current placements are in the [Ad Placement Map](AD_PLACEMENT_MAP.md).

## Current

- Maintain advertising consent and page-type exclusions.
- Complete the outstanding Google AdSense policy review and record the result.
- Capture a 30-day revenue baseline only after placements have run for that period.
- Keep paid partner referrals disabled until legal review, due diligence, and disclosures are complete.
- Complete the newsletter's positive end-to-end test separately; it is not an advertising or paid-partner feature.

## Next, subject to owner approval

1. Reconcile platform reports against the privacy-safe event contract in [Measurement Implementation](MEASUREMENT_IMPLEMENTATION.md).
2. Pilot one qualified affiliate or partner placement only after legal review and explicit disclosure.
3. Validate commercial demand before building partner subscriptions, premium products, or API/data offerings.

## Guardrails

- Evidence, eligibility, and route ranking must never depend on revenue or partner payment.
- Keep commercial modules out of sensitive form and decision workflows.
- Report actual revenue and platform metrics; do not turn estimates into forecasts or guarantees.
- Measure accessibility, page performance, route completion, complaints, and consent errors alongside revenue.
