# Growth Backlog

**Last reconciled:** 2026-12-25

This is the canonical checklist for traffic acquisition, SEO operations, content refresh, distribution and search-platform actions. Each task has a stable G-ID. Product and engineering dependencies are linked to the [Unified Phase Execution Register](../project/PRODUCT_TRUST_TASKS.md); owner-only steps are linked to [OWNER_BACKLOG.md](OWNER_BACKLOG.md).

Do not duplicate PT engineering tasks or OA owner actions here. Update the relevant G task with evidence and link the PT/OA dependency.

## G-01 — Record Search Console baseline
**Status: OPEN**
- [ ] Export 30–90 days of Pages data.
- [ ] Export 30–90 days of Queries data.
- [ ] Record Top 15 pages: clicks, impressions and average position.
- [ ] Record striking-distance queries at positions 8–20.
- [ ] Save baseline snapshot and date; include the four priority pages: Mauritius all-visas nomad, Canada PNP tech, Japan visa from Nigeria, Europe work visas for Africans.
**Owner dependency:** account access and exports supplied by owner.

## G-02 — Analyse bot traffic and crawler policy
**Status: OPEN**
- [ ] Audit Cloudflare AI Crawl Control.
- [ ] Identify the 2026-12-09–17 US desktop request spike.
- [ ] Distinguish legitimate search/AI crawlers from abusive scraping.
- [ ] Record and apply an approved allow/throttle policy.
**Acceptance:** policy and evidence recorded; do not use edge request totals as human sessions.

## G-03 — Complete Mauritius content cluster
**Status: PARTIALLY COMPLETE**
- [x] Separate global remote-work/residency intent from Nigerian-passport entry intent.
- [x] Add bidirectional contextual links.
- [ ] Draft and publish at least one distinct comparison post (e.g. Mauritius vs Cape Verde/Namibia) only if official-source research supports a genuinely useful comparison.

## G-04 — Complete hub-to-spoke funnels
**Status: COMPLETE — recorded 2026-12-21**
- [x] Europe hub links to five spoke guides.
- [x] Europe spokes link back to hub.
- [x] Middle East hub links to three spoke guides.
- [x] Middle East spokes link back to hub.
- [x] Anti-scam guidance linked from high-risk guides.
- [x] Internal links were recorded HTTP 200 verified on 2026-12-21.
**Evidence:** existing growth task history; recheck only if target URLs change.

## G-05 — Verify tool CTA performance
**Status: PARTIAL — CTA tracking wired 2026-12-25; dashboard verification PENDING**
- [x] Budget Calculator CTAs added to four cost-heavy guides.
- [x] Visa Wizard CTAs added to three hub/nomad guides.
- [x] 44–48px touch-target styling implemented in source.
- [x] **CTA click tracking implemented (2026-12-25):** `trackCTA()` function in `blog-post.njk` fires `partner_clicked` events with `partner_id: 'budget_calculator'` or `'visa_wizard'`. See `docs/project/TRAFFIC_GROWTH_FIXES_2026-12-25.md`.
- [ ] **PENDING: Test live mobile layouts** at 375–412px and confirm no overlap/overflow.
- [ ] **PENDING: Verify CTA placement and fold position** on homepage and blog posts.
- [ ] **PENDING: Verify event delivery in analytics dashboard** after consent grant (requires dashboard access - owner action).
**Engineering dependencies:** PT-6.6 (mobile/accessibility) and PT-5.5 (named event wiring - complete). Dashboard verification requires owner access to Sabilytics/analytics.

## G-06 — Refresh top migration content for 2027
**Status: OPEN**
- [ ] Cross-check high-traffic claims against primary sources; prioritise the 80 overdue evidence records through OA-04.
- [ ] Verify fees, salary floors, living-cost thresholds, eligibility and effective dates for the Top 10 target posts.
- [ ] Update title/H1/meta description and lastFactChecked only where the underlying facts were rechecked.
- [ ] Add a concise “2027 status / what changed” note where useful.
- [ ] Preserve existing URLs; any slug change requires a verified single-hop permanent redirect.
**Target pages:** Mauritius nomad; Canada PNP tech; Japan visa from Nigeria; Europe work visas; Middle East work visas; Mauritius Nigeria audit; Ireland critical skills; Ireland nursing/NMBI; Germany Chancenkarte; fake travel-agent guidance.

## G-07 — Publish comparison content
**Status: OPEN**
- [ ] Draft Canada PNP Tech vs Express Entry in 2027.
- [ ] Draft Nursing abroad: Canada PNP vs Ireland NMBI vs Germany care work.
- [ ] Verify all comparative claims against primary sources.
- [ ] Cross-link from parent guides; avoid thin/overlapping search-intent pages.

## G-08 — Establish distribution loop
**Status: OPEN**
- [ ] Prepare four LinkedIn summaries: Canada PNP Tech, Ireland Critical Skills, Ireland NMBI Nursing and Mauritius nomad.
- [ ] Set a sustainable 1–2 posts/week cadence.
- [ ] Prepare at least two WhatsApp/Telegram shareable assets, including the anti-scam checklist.
- [ ] Check referral/direct traffic measurement without transmitting personal profile data.

## G-09 — Recurring 30-day growth review
**Status: OPEN**
- [ ] Schedule a recurring 30-day GSC striking-distance review.
- [ ] Maintain a Top 15 pages/query snapshot.
- [ ] Refresh the monthly content and internal-link priorities based on observed data.

## G-10 — Correct sitemap submission in Search Console
**Status: PARTIALLY COMPLETE — Code-side done 2026-12-25; GSC action remains OPEN (OA-08)**
- [x] **Sitemap content reconciled (2026-12-25):** 5 missing Dec-19 professional URLs added (Norway, Sweden, Finland, Switzerland, Portugal D7). Blank `keywords` and `image` metadata populated in `blog-posts.json`. Build verified successful. See `docs/project/TRAFFIC_GROWTH_FIXES_2026-12-25.md`.
- [ ] **Owner action (OA-08):** Remove the incorrect `/public/sitemap.xml` entry from Google Search Console.
- [ ] **Owner action (OA-08):** Submit the root `/sitemap.xml` to Google Search Console.
- [ ] Request re-fetch and verify discovered URLs/error state.
**Technical state:** source `public/sitemap.xml` is intentionally published at the site root by Eleventy. Do not create a nested `/public/` URL. Code-side reconciliation complete; GSC dashboard submission is external owner action.

## G-11 — Live-verify ad placements
**Status: PARTIAL — Consent event and three AdSense unit mappings wired; live rendering PENDING**
- [x] **Consent event dispatch (2026-12-25):** Modified `src/js/analytics.js` to dispatch `gr:consent:advertising:granted` event when consent transitions to granted. Closes monetization adapter activation gap. See `docs/project/TRAFFIC_GROWTH_FIXES_2026-12-25.md`.
- [x] **AdSense unit mapping (2026-12-31):** Article Top `7764467887`, Article Mid `5666642958`, and Article End `1667688191` are mapped to the consent-aware blog adapter.
- [ ] **PENDING: In fresh/incognito session**, confirm native and SocialBar scripts do NOT load before advertising consent.
- [ ] **PENDING: Grant advertising consent** and verify approved placements inject and render.
- [ ] **PENDING: Confirm Smartlink** remains a manual, clearly labelled link (does not auto-redirect).
- [ ] **PENDING: Record** browser, date, consent state and placement result.
**Engineering dependency:** PT-6.5 (consent event - complete). **Owner/provider dependency:** OA-07 (legal review) and OA-09 (AdSense policy/account confirmation - AdSense under review, verification blocked).

## Programme acceptance

Traffic growth is not complete until:
- [ ] G-01 baseline and G-02 crawler policy are evidenced.
- [ ] G-03 is complete or comparison angle explicitly deferred.
- [x] G-04 hub-to-spoke links are complete.
- [ ] G-05 mobile and event verification pass.
- [ ] G-06 top content is fact-checked and refreshed.
- [ ] G-07 comparisons are published or explicitly deferred.
- [ ] G-08 distribution loop is operating and measurable.
- [ ] G-09 recurring review is scheduled.
- [ ] G-10 Search Console reports the correct sitemap and discovered URLs.
- [ ] G-11 ad placements pass consent and rendering checks.
