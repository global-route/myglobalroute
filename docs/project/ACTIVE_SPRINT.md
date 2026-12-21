# Active Sprint

**Updated:** 2026-12-21

## Latest production deployment

The latest production deploy commit is `16e0ac2d2fec4a09e0a4121cf05ff357a80a3e0b` (`Fix consent-aware AdSense loading`). GitHub Actions Deploy run [#170](https://github.com/global-route/myglobalroute/actions/runs/50733218219) completed successfully. Wrangler reports a newer deployment at `2026-12-21T05:11:15Z`, following the successful run. Wrangler's version metadata does not include the Git SHA, so run success and deployment timing are the correlation evidence.

The live homepage, `/blog/`, and calculator no longer contain the direct AdSense script tag; they reference the consent-aware `/js/admob-loader.js`. The live `/pages/blog` route returns HTTP 200 and now references `/js/blog-loader.js?v=2`, while `/css/blog.css?v=4` remains in use.

Targeted local validation passed: 34 monetization/performance tests and the production build. Lint passed for the commit. The GitHub Browser Smoke run for this commit failed because build verification required a publisher ID directly in `calculator.html`; that verifier assumption was incompatible with the consent-aware adapter. It now checks the calculator's adapter reference and the adapter's publisher ID instead, and `npm run test:e2e` passes locally.

## Current platform snapshot

| Measure | Production source |
|---|---:|
| Countries | 35 |
| Pathway records | 75 |
| Evidence records | 226 |
| Overdue evidence records | 80 |
| Occupation-demand records | 106 |
| Markdown articles | 203 |
| Verified agents | 3 |

Blog metadata still needs reconciliation: 189 records cover 183 unique paths, with 6 duplicate path groups, 10 metadata paths whose article files are missing, and 30 Markdown articles without metadata. Preserve all article files until the path and URL review is complete.

## Current blocker

The live page now serves `/js/blog-loader.js?v=2`, and the focused cache-bust regression is covered. Existing service-worker clients still need browser verification because a previously cached unversioned loader may remain. Do not close this task until an existing service-worker client requests the versioned URL and lazy-loads Fuse.js correctly.

### Walkthrough to clear the blocker

1. The versioned URL and regression assertion are now in `main`.
2. Deploy run #170 completed successfully and the live `/pages/blog` HTML serves `?v=2`.
3. In a browser profile that already has the service worker, navigate to `/pages/blog`, reload, and focus or click search. Confirm the page requests `/js/blog-loader.js?v=2`, does not request Fuse.js before interaction, and requests Fuse.js once after interaction. Repeat in a fresh profile.
4. Record the SHA, Wrangler version, browser result, and date in this sprint. Then close P2-PERF-02 in the [engineering checklist](COUNTRY_COVERAGE_PHASES.md); only then run P2-PERF-04's production measurements.

See the [remaining development checklist](COUNTRY_COVERAGE_PHASES.md) for open engineering work and [Owner Actions](../OWNER_ACTIONS.md) for external work. Local, uncommitted changes are not part of the production snapshot.

## Sitemap and SEO recovery (2026-12-21)

Google Search Console's **Sitemaps** report is for `https://mypathway2global.org.uk/public/sitemap.xml`, which is the wrong public URL. The repository source is [public/sitemap.xml](../../public/sitemap.xml), but Eleventy maps `public/` to the site root, so the published sitemap should be `https://mypathway2global.org.uk/sitemap.xml`. Live checks confirm:

- `/sitemap.xml` — HTTP 200, XML
- `/public/sitemap.xml` — HTTP 404
- `/robots.txt` — HTTP 200 and declares `Sitemap: https://mypathway2global.org.uk/sitemap.xml`

Owner action: in Google Search Console, remove `/public/sitemap.xml` from Sitemaps and submit `https://mypathway2global.org.uk/sitemap.xml` (or submit `sitemap.xml` in the property-level Sitemaps input). Request a refresh/re-fetch, then verify the general HTTP error clears and Search Console reports discovered URLs. Do not create a public `/public/` sitemap copy; the source-to-root passthrough is intentional.

Repository/live mirroring should be reconciled before relying on Search Console coverage:

- The repository sitemap previously had 215 URLs and the live sitemap 209; the repository-only URLs were six 2026-12-19 professional posts.
- Confirm whether the six pages and URLs are deployed and then publish a matching sitemap, or remove stale repository entries only after confirming the intended canonical pages.
- The sitemap should be generated from build/page/post data instead of maintained manually.
- Audit all sitemap entries against canonical, indexable, 200-status pages; exclude noindex, duplicate, redirecting, 404, parameterized, or thin pages.
- Include eligible posts missing from the sitemap only after an indexability/content-quality audit. Do not blindly include every metadata record.
- Set `lastmod` to the date of meaningful page content change, reconcile it with source page/post update fields, and add missing `lastmod` values rather than setting every entry to today's date.
- Treat `changefreq` and `priority` as optional cleanup; they are not a strong SEO ranking signal.
- Use a sitemap index only if URL volume or partitioning requirements justify it.
- Validate XML and build output; fail validation for missing, duplicate, redirecting, noncanonical, or non-200 sitemap URLs.
- Keep `robots.txt` aligned and monitor Search Console submitted-versus-indexed/excluded counts and crawl/indexing reports.

The sitemap is not a ranking mechanism by itself. The immediate fix is to submit the root `/sitemap.xml` URL; the longer-term fix is accurate canonical coverage and generated freshness data.





# MyPathway2Global — Traffic Growth & Content Optimization Walkthrough

**Date:** December 21, 2026

**Core Goal (Non-Negotiable Requirement):** Convert early page traction into **stable, compounding human traffic** and deeper tool engagement—verified by real browser analytics rather than bot-inflated edge hits—without breaking existing indexed URLs or compromising primary-source standards.

---

## Core Requirement & Definition of Done

This implementation is **not complete** until all four baseline outcomes are true:

1. **Human traffic is isolated from bots:** Real browser sessions, clicks, and queries are tracked separately from Cloudflare crawler hits.
2. **Zero cannibalization & zero broken SEO equity:** Existing indexed URL slugs remain intact (or use proper 301 redirects), and overlapping pages (e.g., Mauritius) serve distinct search intents.
3. **Every top-traffic hub funnels readers deeper:** Top 15 pages actively route visitors to both niche sub-guides (ranks #42–#50) and core interactive tools (`Find MyPathway`, `Visa Wizard`, `Budget Calculator`).
4. **2027 readiness is live before Q1 peak planning:** High-performing `-2026` guides reflect updated titles, fees, thresholds, and `lastFactChecked` dates.

---

## Step-by-Step Implementation Walkthrough

### Phase 1: Baseline Verification & Bot Filtering (Days 1–2)

**Why:** Cloudflare’s `Visitors` view mixed ~15k+ crawler requests with real human traffic. Decisions must come from human data.

1. **Install JS-based analytics** (Cloudflare Web Analytics, Plausible, or GA4) site-wide so only real browsers executing JavaScript are counted.
2. **Open Google Search Console (GSC)** and export the last 30–90 days of **Pages** and **Queries**.
* Flag your top pages (`mauritius-all-visas-nomad-guide-2026`, `canada-pnp-tech-streams-2026`, `japan-visa-from-nigeria-2026`, `europe-work-visas-africa-2026`, `middle-east-work-visas-africa-2026`) to separate real search impressions/clicks from crawler sweeps.
* Pull any queries sitting in average positions **8–20** ("striking distance").


3. **Audit Cloudflare `AI Crawl Control`:** Confirm which crawlers caused the Dec 9–17 US desktop spike and decide whether to allow legitimate search/AI discovery bots while throttling abusive scrapers.

**Acceptance Criteria:**

* [ ] JS-based analytics is firing and recording real pageviews.
* [ ] GSC baseline snapshot is saved (Clicks, Impressions, Avg. Position for Top 15 pages).
* [ ] Bot/crawler traffic spike source is identified and documented.

---

### Phase 2: Separate & Cross-Link Your Mauritius Cluster (Days 3–5)

**Why:** Mauritius is your strongest blog cluster (`640` + `190` = `830` hits). Two pages on the same country must complement each other rather than compete for the same query.

1. **Assign distinct intent to each page:**
* `/blog/playbooks/professional/mauritius-all-visas-nomad-guide-2026/` → Focus on **global/remote workers, Premium Visa, self-employed/investor permits, and residency comparison**.
* `/blog/country-audits/mauritius/mauritius-visa-from-nigeria-2026/` → Focus on **Nigerian passport entry rules, required documents, proof of funds, flight/arrival prep, and refusal risks**.


2. **Add prominent contextual cross-links** near the top and conclusion of both pages:
* On the Nomad Guide: *"Applying with a Nigerian passport? Read the Nigeria-specific entry & proof-of-funds audit →"*
* On the Nigeria Audit: *"Looking at remote work or long-stay residency options in Mauritius? See the full Nomad & Visa Playbook →"*


3. **Queue 1–2 supporting cluster posts** to lock in topical authority (e.g., *Mauritius Premium Visa vs. Cape Verde & Namibia Remote Work Visas*).

**Acceptance Criteria:**

* [ ] Title tags, H1s, and intro paragraphs clearly differentiate global nomad/residency intent vs. Nigerian passport entry intent.
* [ ] Bidirectional internal links are live above the fold or mid-article on both pages.
* [ ] At least 1 follow-up comparison post is outlined in your backlog.

---

### Phase 3: Build Hub-to-Spoke Internal Link Funnels (Days 5–8)

**Why:** Your two pan-African hub pages (`480` and `420` hits) can push authority and real readers straight down to your high-intent, low-competition guides sitting at ranks #42–#50.

1. **Update `/blog/guides/work/europe-work-visas-africa-2026/`** with structured callout links to:
* `/blog/guides/work/ireland-critical-skills-software-engineers-2026/`
* `/blog/guides/work/ireland-nursing-visa-nmbi-registration-2026/`
* `/blog/guides/work/germany-care-work-finding-employers-2026/`
* `/blog/country-audits/bulgaria/bulgaria-visa-from-nigeria-2026/`
* `/blog/guides/study/france-campus-france-application-2026/` *(in a study-to-work section if relevant)*


2. **Update `/blog/guides/work/middle-east-work-visas-africa-2026/`** with structured callout links to:
* `/blog/guides/work/saudi-arabia-work-visa-honest-guide-2026/`
* `/blog/guides/work/kafala-reform-tracker-2026/`
* `/blog/guides/work/oman-freelance-visa-vs-employment-visa-2026/`


3. **Link spokes back up to their hub** using a short breadcrumb/footer link (*"Back to the full Europe/Middle East Work Visa Hub"*).
4. **Cross-link your anti-scam post** (`how-to-spot-fake-travel-agent-nigeria-2026`, `170` hits) from high-risk work guides (Saudi, Oman, Bulgaria, Canada PNP).

**Acceptance Criteria:**

* [ ] Every spoke guide listed above has **≥ 1 inbound link** from its parent hub page.
* [ ] Every spoke guide links back to its parent hub page.
* [ ] Zero broken links (HTTP 200 verified across all added internal links).

---

### Phase 4: Route Top Blog Readers Into Underused Tools (Days 8–10)

**Why:** `/pages/find-mypathway` (`450` hits) is already #5 overall, while `Visa Wizard` and `Budget Calculator` did not reach the Top 15.

1. **Insert a contextual "Budget Check" CTA block** inside cost-heavy top guides:
* `japan-visa-from-nigeria-2026`
* `italy-dsu-scholarship-complete-guide`
* `germany-chancenkarte-visa-2026`
* `australia-dama-regional-stream-2026`
* *Target URL:* `/pages/calculator.html`


2. **Insert a contextual "Check Your Route" CTA block** inside broad/exploratory top guides:
* `mauritius-all-visas-nomad-guide-2026`
* `europe-work-visas-africa-2026`
* `middle-east-work-visas-africa-2026`
* *Target URL:* `/pages/visa-wizard.html`


3. **Ensure mobile readability:** Because real Nigerian and UK visitors skew heavily mobile, keep CTA blocks compact, clean, and tappable (`min-height: 44px–48px` buttons/links).

**Acceptance Criteria:**

* [ ] At least 4 cost-heavy Top 15 posts link directly to `Budget Calculator`.
* [ ] At least 3 hub/nomad Top 15 posts link directly to `Visa Wizard`.
* [ ] Tool CTA click events are verifiable in JS analytics (e.g., outbound/internal click tracking).

---

### Phase 5: Refresh Top 10 Performers for 2027 (Without Breaking URLs) (Days 10–14)

**Why:** Q1 2027 starts in days and is peak relocation/study planning season. Stale "2026" titles drop click-through rates.

1. **Keep existing `-2026` URL slugs unchanged** (do *not* rename URLs unless you configure permanent `301` redirects from old slug to new slug).
2. **Audit and update content on your Top 10 blog posts:**
* Verify fees, salary floors, and living-cost thresholds against official primary government sources.
* Update **page `<title>`, H1, meta description, and `lastFactChecked` date** to reflect 2027 accuracy where confirmed.
* Add a short **What Changed / 2027 Status** box at the top of each refreshed guide (great for reader trust and AI/search snippets).


3. **Add 2 high-leverage comparison posts** built from your winning PNP cluster (`580` + `180` = `760` hits):
* *Canada PNP Tech vs. Express Entry: Which Route Fits in 2027?*
* *Nursing Abroad for Nigerians: Canada PNP vs. Ireland NMBI vs. Germany Care Work*



**Acceptance Criteria:**

* [ ] Top 10 blog pages have verified figures and updated `lastFactChecked` badges.
* [ ] Existing URLs return HTTP 200 (or clean single-hop 301 if any slug was intentionally migrated).
* [ ] Both comparison posts are drafted and linked into the Canada PNP and Nursing/Healthcare pages.

---

### Phase 6: Establish Repeatable Distribution Loops (Ongoing Weekly)

**Why:** Stable traffic shouldn't depend solely on Google algorithm swings.

1. **LinkedIn (1–2 posts/week):** Repurpose verified figures from `Canada PNP Tech`, `Ireland Critical Skills`, `Ireland NMBI Nursing`, and `Mauritius` into concise summary posts linking to the full guide.
2. **WhatsApp / Telegram Shareable Assets:** Convert `how-to-spot-fake-travel-agent-nigeria-2026` and top country checklists into crisp, text-light summary cards/messages with your site link so readers share them organically in migration communities.
3. **Monthly Review Cadence:** Re-check GSC + JS analytics every 30 days and repeat the refresh/linking loop on whichever pages enter the Top 20 or sit in positions 8–20.

**Acceptance Criteria:**

* [ ] Referral/direct traffic from social and messaging shares is visible in JS analytics.
* [ ] A recurring 30-day audit calendar event is set for GSC striking-distance queries.

---

## Core Goal Verification Matrix (30 / 60 / 90-Day Check)

Use this table to verify objectively whether the core goal (**stable, growing human traffic**) is actually being met:

| Metric | Source | Day 0 (Baseline) | Day 30 Target | Day 60–90 Goal |
| --- | --- | --- | --- | --- |
| **Real Human Pageviews** | JS Analytics | Record on Day 1 | +15% to +25% | Steady MoM growth |
| **Organic Search Clicks** | Google Search Console | Record on Day 1 | +10% to +20% | Consistent upward trend |
| **Pages per Human Visit** | JS Analytics | ~1.40–1.50 (NG/UK proxy) | ≥ 1.60 | ≥ 1.80 |
| **Tool Click-Throughs (`Wizard` / `Calculator`)** | JS Analytics Events | Record on Day 1 | Measurable daily hits | Both tools inside Top 15 paths |
| **Spoke Page Clicks (#42–#50 guides)** | GSC + JS Analytics | Flat ~100 crawler hits | First real organic clicks | Rising non-bot share |
| **URL Health & Accuracy** | Audit / GSC | Unverified `-2026` posts | 0 broken links; Top 10 fresh | Automated quarterly review |

If real human clicks, pages per visit, and tool click-throughs are all moving up while URL errors stay at zero, the core requirement is met.