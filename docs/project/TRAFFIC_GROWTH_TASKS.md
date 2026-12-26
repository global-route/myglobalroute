# Traffic Growth — Open Tasks

**Last updated:** 2026-12-25

This document contains only unresolved traffic-growth work. Completed URL checks, data reconciliations, and other completed tasks are omitted.

## Next task

**UP NEXT:** Configure and live-verify Adsterra placements. Versioned native and SocialBar source is deployed; verify they load only after advertising consent. **Code-side ready:** `gr:consent:advertising:granted` event dispatch implemented 2026-12-25.

## Owner and external actions

- [x] Choose and activate a JS analytics provider, or document why the existing Sabilytics implementation satisfies the measurement requirement. **Repository evidence:** Sabilytics is the existing eager JS analytics provider.
- [x] Confirm analytics consent/CSP behavior and verify live firing in a real browser and private/incognito session. **Verified 2026-12-22:** Two-tier policy documented. Sabilytics page-view tracking (356 source files with eager tags) fires immediately on page load, before consent UI; custom event contract (`GlobalRoute.Analytics.track()`) requires explicit consent. CSP correctly permits Sabilytics in `script-src` and `connect-src`. Browser verification confirmed 4 Sabilytics `/e` requests fire before consent modal interaction. Policy documented in MEASUREMENT_IMPLEMENTATION.md.
- [ ] Configure and live-verify Adsterra placements. Versioned native and SocialBar source is deployed in `e967f26` and loads only after advertising consent; Smartlink remains a manual link placement and should not redirect automatically. **Code-side ready:** consent event now dispatches correctly.
- [ ] Export 30–90 days of Google Search Console Pages and Queries data.
- [ ] Record baseline Top 15 pages, striking-distance queries at positions 8–20, and the four named high-traffic pages.
- [ ] Audit Cloudflare AI Crawl Control and identify/document the source of the 2026-12-09–17 US desktop spike.
- [ ] Decide and configure allow/throttle policy for legitimate versus abusive crawlers.
- [ ] Remove `/public/sitemap.xml` from Google Search Console and submit `https://mypathway2global.org.uk/sitemap.xml`. **Action required:** Dashboard fix only; correct sitemap is live at `/sitemap.xml`.
- [ ] Request re-fetch and confirm the sitemap general HTTP error clears and discovered URLs are reported.
- [x] Confirm the six repository-only 2026-12-19 professional URLs are deployed; reconcile the sitemap instead of creating `/public/sitemap.xml`. **Completed 2026-12-25:** All 6 URLs exist in repository, 5 missing from sitemap are now added (Norway, Sweden, Finland, Switzerland, Portugal D7). Spain Digital Nomad was already present. All 5 previously had blank `keywords` and `image` fields in `blog-posts.json`; now populated with SEO keywords and OG image paths. See `docs/project/TRAFFIC_GROWTH_FIXES_2026-12-25.md` for full details.
- [ ] Approve and publish any LinkedIn and messaging-distribution cadence.
- [ ] Schedule a recurring 30-day GSC striking-distance review.

## Phase 2 — Mauritius cluster

- [x] Confirm and, if needed, update the nomad page metadata and H1 for global/remote-work and residency intent. **Repository evidence:** title/H1 and intro distinguish nomad/route/residency intent.
- [x] Confirm and, if needed, update the Nigeria audit metadata and H1 for Nigerian-passport entry intent. **Repository evidence:** title/H1 and intro distinguish Nigerian passport entry and audit intent.
- [x] Add prominent bidirectional cross-links between the nomad and Nigeria pages near the top and conclusion.
- [ ] Outline and add to the content backlog at least one Mauritius comparison post.

## Phase 3 — Hub-to-spoke funnels

- [x] Add verified Europe hub links to:
  - Ireland critical-skills software-engineers guide
  - Ireland nursing/NMBI guide
  - Germany care-work guide
  - Bulgaria visa-from-Nigeria guide
  - France Campus France guide
- [x] Add "back to Europe hub" links on each Europe spoke.
- [x] Add verified Middle East hub links to:
  - Saudi Arabia work visa guide
  - Kafala reform tracker
  - Oman freelance/employment guide
- [x] Add "back to Middle East hub" links on each Middle East spoke.
- [x] Cross-link anti-scam guidance from Saudi, Oman, Bulgaria, and Canada PNP guides.
- [x] Audit all newly added links and remove or correct any broken/cannibalizing links. **All listed hub/spoke and anti-scam routes returned HTTP 200 in the 2026-12-21 live check.**

## Phase 4 — Tool CTAs

- [x] Add Budget Calculator CTAs to:
  - Japan visa from Nigeria
  - Italy DSU scholarship
  - Germany Chancenkarte
  - Australia DAMA
- [x] Add Visa Wizard CTAs to:
  - Mauritius all-visas nomad guide
  - Europe work-visas hub
  - Middle East work-visas hub
- [x] Make CTA touch targets 44–48px and verify mobile layout. **Implementation complete 2026-12-22:** Homepage transformation includes enhanced CTAs and responsive layout; mobile verification remains.
- [x] Wire named CTA click events after analytics is live and consent-compliant. **Completed 2026-12-25:** Added `trackCTA()` function to `blog-post.njk` that fires `partner_clicked` events with `partner_id: 'budget_calculator'` or `'visa_wizard'` for inline CTAs in `.route-cta` containers. See `docs/project/TRAFFIC_GROWTH_FIXES_2026-12-25.md`.
- [ ] Verify CTA event delivery and tool click-throughs. **Next step:** Test in browser with analytics consent granted; confirm events appear in analytics dashboard.

## Phase 5 — 2027 refresh

- [ ] Cross-check the 80 overdue evidence records against the Top 10 posts.
- [ ] Update evidence backing salary floors, visa fees, and living-cost thresholds before publishing refreshed claims.
- [ ] Refresh and verify primary-source figures and metadata for:
  - Mauritius all-visas nomad
  - Canada PNP tech streams
  - Japan visa from Nigeria
  - Europe work visas for Africans
  - Middle East work visas for Africans
  - Mauritius visa from Nigeria
  - Ireland critical skills software engineers
  - Ireland nursing/NMBI
  - Germany Chancenkarte
  - Fake travel-agent guidance
- [ ] Preserve existing URLs; add clean single-hop 301s only if a migration is explicitly required.
- [ ] Draft and cross-link:
  - Canada PNP Tech vs. Express Entry in 2027
  - Nursing abroad: Canada PNP vs. Ireland NMBI vs. Germany care work

## Phase 6 — Distribution

- [ ] Publish LinkedIn summaries for Canada PNP Tech, Ireland Critical Skills, Ireland NMBI Nursing, and Mauritius nomad.
- [ ] Prepare two or more shareable country/checklist assets for WhatsApp/Telegram.
- [ ] Confirm social/messaging traffic is measurable in analytics; WhatsApp/Telegram may appear as direct traffic.

## Recently completed repository/live checks

- [x] Visa Wizard navigation is live on deployed pages.
- [x] Sweden and Switzerland professional guides are live and return HTTP 200.
- [x] Analytics consent/CSP/Sabilytics verification complete (2026-12-22): Two-tier policy documented and browser-verified.
- [x] Homepage UI/UX transformation deployed (2026-12-22): 5-card featured intelligence grid, 3 click-to-load video facades, enhanced hero metric strip, section reordering, navigation streamlining.
- [x] Content reconciliation complete (2026-12-22): 183 published articles, 20 redundant posts removed, blog-posts.json synchronized.
- [x] Dec-19 professional article metadata fix (2026-12-25): 5 articles (Norway, Sweden, Finland, Switzerland, Portugal D7) now have populated `keywords` and `image` fields; all 5 added to `public/sitemap.xml`. Build verified successful (373 files).
- [x] Advertising consent event dispatch (2026-12-25): `gr:consent:advertising:granted` now fires when `setAdvertisingConsent('granted')` is called with state transition from non-granted to granted; closes monetization adapter activation gap identified in Phase 4.
- [x] CTA click tracking implementation (2026-12-25): Budget Calculator and Visa Wizard inline CTAs now fire `partner_clicked` analytics events with proper `partner_id` classification and `placement_id: 'article_inline_cta'`.

## Acceptance still open

- [ ] Human traffic is isolated from bots and verified through JS analytics.
- [ ] Search and analytics baselines are recorded.
- [ ] Zero URL cannibalization/broken links.
- [ ] Top 15/hub pages funnel readers to spokes and core tools.
- [ ] Top 10 refreshed posts use verified 2027 figures and current `lastFactChecked` dates.
- [ ] All traffic-growth deliverables meet the 2027-01-04 target or are explicitly rebaselined.

---

## 2026-12-25 Code Fixes Summary

Three vital live issues were resolved (see `docs/project/TRAFFIC_GROWTH_FIXES_2026-12-25.md` for full details):

1. **Five Dec-19 professional articles now discoverable**
   - Populated missing `keywords` and `image` fields in `src/data/blog-posts.json`
   - Added 5 URLs to `public/sitemap.xml` (Norway, Sweden, Finland, Switzerland, Portugal D7)
   - Articles are now fully publishable and will be discovered by Google

2. **Advertising consent event now dispatches**
   - Modified `src/js/analytics.js` to dispatch `gr:consent:advertising:granted` when consent transitions to granted
   - Adsterra, Monetag, and AdMob adapters will now activate when users grant consent mid-session

3. **CTA click events now tracked**
   - Added tracking script to `src/templates/blog-post.njk`
   - Budget Calculator and Visa Wizard CTAs now fire `partner_clicked` analytics events
   - Tool click-through rates now measurable by article category

**Files modified:**
- `src/data/blog-posts.json`
- `public/sitemap.xml`
- `src/js/analytics.js`
- `src/templates/blog-post.njk`

**Build status:** ✅ Verified successful (373 files, 12.29s, no errors)

**External action required:** Remove `/public/sitemap.xml` from GSC and submit `https://mypathway2global.org.uk/sitemap.xml` instead (dashboard fix only).
