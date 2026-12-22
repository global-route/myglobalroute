# Revenue Measurement Implementation Contract

**Status:** Central event contract implemented; provider activation is a separate consent and deployment decision.

## Source of truth

The runtime measurement contract lives in:

- `src/js/analytics.js`
- `tests/analytics.test.js`

Application code must use `GlobalRoute.Analytics.track()`; it must not call a provider directly.

## Event taxonomy

The central contract currently permits:

- `route_search_started`
- `route_recommendation_generated`
- `pathway_viewed`
- `calculator_started`
- `calculator_completed`
- `official_source_clicked`
- `ad_impression`
- `partner_impression`
- `partner_clicked`
- `lead_started`
- `lead_submitted`
- `subscription_started`
- `subscription_cancelled`

Provider-specific advertising events remain gated until the provider and consent architecture are approved.

## Allowed dimensions

Only non-sensitive dimensions are accepted:

- `page_type`
- `country_id`
- `pathway_id`
- `placement_id`
- `partner_id`
- `acquisition_source`
- `device_class`
- `experiment_id`
- `consent_state`
- `source_id`
- `revenue_source_id`

Unknown dimensions are rejected rather than silently forwarded.

## Privacy contract

The measurement layer rejects payloads containing fields associated with:

- identity or passport information;
- documents;
- contact information;
- birth/date information;
- nationality;
- salary, income, expenses or savings;
- tokens, cookies or IP addresses.

The contract does not use reversible encoding or pseudo-hashing as a substitute for privacy. In particular, raw email data must never be converted into a client-side "hash" and sent to analytics.

## Consent behavior

**Two-tier analytics policy:**

### Tier 1: Sabilytics Page-View Tracking (Always-On)
Sabilytics script tags are embedded in all source templates and load immediately on page load. Page-view tracking, session measurement, and referrer data collection occur **before** the consent UI appears. This eager tracking provides baseline traffic measurement and bot-versus-human separation.

**Status:** Always active. No consent gate.

**Scope:** Page views, referrer data, session metrics, device/browser metadata.

**Integration:** 356 hard-coded `<script async src="https://www.sabilytics.com/script.js">` tags across source templates (index.html, page templates, .njk templates).

**Rationale:** Baseline traffic measurement is required to distinguish human visitors from bot traffic, measure referring sources, and track funnel drop-offs before users interact with the site. Sabilytics pageview data fires before custom event instrumentation becomes available.

### Tier 2: Custom Event Contract (Consent-Gated)
The `GlobalRoute.Analytics.track()` API enforces explicit consent. Default state: `unknown`.

Custom application events are not emitted until consent is explicitly `granted`. Denied or withdrawn consent prevents emission.

The contract exposes a provider adapter boundary. A provider must not be activated by adding an ID or granting consent implicitly. Sabilytics page tags (Tier 1) operate independently of this event contract (Tier 2).

## Commercial firewall

Analytics dimensions identify product/revenue context but never influence:

- evidence status;
- pathway eligibility;
- route ranking;
- official-source authority;
- country/pathway publication status.

Partner or revenue attribution must remain downstream of route truth.

## Acceptance status

- [x] Central event naming/schema implemented.
- [x] Shared event dispatch replaces direct application-level provider calls.
- [x] Route/pathway/placement identifiers use explicit non-sensitive dimensions.
- [x] Partner attribution has deterministic identifiers.
- [x] Consent is an explicit prerequisite for custom event emission (Tier 2).
- [x] Sensitive/unapproved payload validation is covered by tests.
- [x] Two-tier analytics policy documented: Sabilytics page-view tracking (always-on) vs. custom event contract (consent-gated).
- [x] Browser verification completed: Sabilytics fires 4 `/e` requests before consent modal interaction (2026-12-22).
- [ ] Revenue reconciliation with external platform reports — requires a configured production provider.

## Next

Current implementation priorities are listed in the [active sprint](../project/ACTIVE_SPRINT.md). Do not use this document as a task tracker.
