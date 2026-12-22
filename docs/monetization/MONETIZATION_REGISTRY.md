# Monetization Registry Contract

**Status:** Consent- and page-type-gated ad adapters are implemented; paid partner destinations remain disabled.  
**Updated:** 2026-12-19

## Runtime source

`src/js/monetization.js` is the single configuration registry for monetization inventory and page policy. Provider adapters are implemented separately in `src/js/admob-loader.js` and `src/js/monetag-adapter.js`.

It defines:

- display-ad slots;
- contextual partner slots;
- allowed page types;
- restricted page/workflow types;
- consent requirement for display ads.

An adapter can mount only after advertising consent is granted and the page/slot policy permits it. The registry does not itself fetch provider scripts.

## Display-ad guardrails

Display ads require explicit analytics/ad consent and are excluded from:

- Find My Route;
- search;
- forms;
- account;
- checkout;
- legal;
- error surfaces.

Configured display slots:

- `ad_article_top`
- `ad_article_mid`
- `ad_article_end`
- `ad_country_mid`
- `ad_pathway_after_core`
- `ad_calculator_result`
- `ad_homepage_secondary`

## Partner slots

Partner inventory is contextual and identified independently from route ranking.

Configured slots (not currently populated with paid partner destinations):

- `partner_route_next_step`
- `partner_insurance`
- `partner_education`
- `partner_accommodation`
- `partner_relocation`

A partner cannot become eligible merely because it pays more.

## Commercial firewall

This layer must never be imported into evidence validation, pathway eligibility or route ranking as a decision signal.

The correct flow is:

**Evidence → eligibility → route recommendation → contextual commercial opportunity**

not:

**Payout → route recommendation.**

## Current implementation state

- Page-type contracts are wired for home, blog, calculator, country, pathway, and Find MyPathway surfaces.
- AdSense and Monetag adapters are consent-aware; actual provider behavior is defined in their source modules.
- Unit coverage protects slot/page-type boundaries.
- Find MyPathway and search remain excluded from display advertising.
- Partner slots remain empty until legal review, due diligence, and disclosure requirements are complete.
- The production Resend newsletter endpoint is separate from ad and partner monetization.
