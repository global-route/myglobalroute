> **Historical snapshot — not the active sprint tracker.**  
> Current release status is in [docs/current/SPRINT.md](../current/SPRINT.md).  
> Current cross-phase tasks are in [PRODUCT_TRUST_TASKS.md](PRODUCT_TRUST_TASKS.md); traffic tasks in [../current/GROWTH_BACKLOG.md](../current/GROWTH_BACKLOG.md); owner actions in [../current/OWNER_BACKLOG.md](../current/OWNER_BACKLOG.md).  
> This file is retained as historical planning context. Its old task lists and dates must not be used to infer current status.  
>  
> ---

# Active Sprint

## Adsterra setup

Adsterra native and SocialBar code is included in deployed commit `e967f26` through the consent-aware [adsterra-adapter.js](../../src/js/adsterra-adapter.js). It loads only after advertising consent is granted. Native and SocialBar require live placement verification.

The Adsterra Smartlink is not activated automatically. It should be placed only as an explicit, labeled user-facing link; automatic navigation or a hidden redirect is not configured.

**Status:** Awaiting live verification

**Updated:** 2026-12-22

## Next task

**UP NEXT — Adsterra live verification**

After analytics/Sabilytics verification: live-verify Adsterra native/SocialBar placements load only after advertising consent is granted. Versioned source deployed in `e967f26`.

1. Fresh/incognito: verify native and SocialBar adapters do NOT load before advertising consent.
2. Grant advertising consent and verify adapters inject and render.
3. Verify Smartlink remains manual (no auto-redirect).

## Recently completed

- [x] Analytics consent/Sabilytics live verification (2026-12-22): Two-tier policy documented. Sabilytics page-view tracking (always-on) vs. custom event contract (consent-gated). Browser verification confirmed 4 Sabilytics `/e` requests fire before consent modal. CSP permits Sabilytics. Policy documented in MEASUREMENT_IMPLEMENTATION.md.

## Latest production deployment

The latest cache-busting commit is `161aa71` (`Add explicit zeroing and box-sizing to fi-grid image and card`). Homepage UI/UX transformation deployed: 5-card featured intelligence grid, 3 click-to-load video facades, enhanced hero, section reordering. GitHub Deploy and Browser Smoke runs passed. Live versioned assets and `mp2g-v4` service worker deployed.

The live homepage no longer contains eager YouTube iframes (lazy-load facades only) or 30-slide carousel (5-card static grid). Navigation streamlined to core links. Consent-aware Adsterra adapter versioned in `e967f26`.

Focused consent/performance tests passed locally, and live versioned analytics/homepage assets return HTTP 200.

**Updated:** 2026-12-22

## Current platform snapshot

| Measure | Production source |
|---|---:|
| Countries | 35 |
| Pathway records | 75 |
| Evidence records | 226 |
| Overdue evidence records | 80 |
| Occupation-demand records | 106 |
| Markdown articles | 183 |
| Verified agents | 3 |

Blog metadata reconciled and content cleaned: 183 Markdown articles and 183 `src/data/blog-posts.json` records. 20 redundant posts removed (7 success-stories corridor posts, 6 language-strategy guides, 7 temp docs). No missing metadata, missing files, or duplicate slugs.

**Updated:** 2026-12-22

## Open work

- Live-verify Adsterra native/SocialBar placements after advertising consent grant.
- Live-verify CTA mobile layout (44-48px touch targets) and named analytics event delivery.
- Complete owner-dependent partner, eligibility, evidence, source-review, accessibility, legal, newsletter, and Search Console actions in [Owner Actions](../current/OWNER_BACKLOG.md).
- See [COUNTRY_COVERAGE_PHASES.md](COUNTRY_COVERAGE_PHASES.md) for open agent corridor work.

## Recently completed

- **Homepage UI/UX transformation (2026-12-22):** 5-card featured intelligence grid replaces 30-slide carousel; 3 lightweight click-to-load video facades replace 9 eager YouTube iframes; hero metric strip enhanced; section reordering prioritizes conversion tools above the fold; navigation streamlined to core links. Deployed commits `fb3d6e7` through `161aa71`.
- **Content cleanup (2026-12-22):** 20 redundant blog posts removed (7 success-stories corridor posts, 6 mobility language-strategy guides, 7 temp docs) - reconciled to 183 published articles matching blog-posts.json.
- **Analytics consent/Sabilytics live verification (2026-12-22):** Two-tier policy documented. Sabilytics page-view tracking (always-on) vs. custom event contract (consent-gated). Browser verification confirmed 4 Sabilytics `/e` requests fire before consent modal. CSP permits Sabilytics. Policy documented in MEASUREMENT_IMPLEMENTATION.md.
- Visa Wizard navigation is live across deployed pages.
- Sweden and Switzerland professional guides are deployed and return HTTP 200.

## Sitemap and SEO recovery (2026-12-21)

Google Search Console's **Sitemaps** report is for `https://mypathway2global.org.uk/public/sitemap.xml`, which is the wrong public URL. The repository source is [public/sitemap.xml](../../public/sitemap.xml), but Eleventy maps `public/` to the site root, so the published sitemap should be `https://mypathway2global.org.uk/sitemap.xml`. Live checks confirm:

- `/sitemap.xml` — HTTP 200, XML
- `/public/sitemap.xml` — HTTP 404
- `/robots.txt` — HTTP 200 and declares `Sitemap: https://mypathway2global.org.uk/sitemap.xml`

Owner action: in Google Search Console, remove `/public/sitemap.xml` from Sitemaps and submit `https://mypathway2global.org.uk/sitemap.xml` (or submit `sitemap.xml` in the property-level Sitemaps input). Request a refresh/re-fetch, then verify the general HTTP error clears and Search Console reports discovered URLs. Do not create a public `/public/` sitemap copy; the source-to-root passthrough is intentional.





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



Here is a ready-to-copy Markdown task document covering every issue spotted and the brief upgrade plan:

# MyPathway2Global — Homepage UI/UX Cleanup & Upgrade Task Doc

**Date:** December 22, 2026

**Scope:** Homepage (`/`) + Global Header & Footer

**Goal:** Improve visual hierarchy, strengthen primary-source credibility, reduce vertical scroll depth, and speed up page load—especially for mobile visitors on slower/metered networks—while keeping the calm, document-style aesthetic.

---

## Brief Upgrade Summary

The current navy/white/gold palette, typography, and **Two ways to find your path** cards already look clean and trustworthy. The upgrade focuses on four targeted fixes rather than a full redesign:

1. **Speed & Credibility:** Replace the heavy 9-video YouTube iframe grid with lightweight click-to-load cards and honest copy.
2. **Clutter Removal:** Eliminate the ~30-dot carousel, duplicate card title, overlapping `Privacy settings` button, and extra navbar items.
3. **Better Above-the-Fold Flow:** Balance the desktop hero, make the scale metrics readable, and move **Two ways to find your path** higher up the page.
4. **Copy & Trust Consistency:** Align pathway counts (`65` vs `75`) and rename `Work Abroad Agent` so it matches the site's anti-agent positioning.

---

## Prioritized Task Backlog

### P0 — High Priority (Fix First)

#### 1. Rebuild `Featured Videos & Media` Section ✅ Done

* **Issues spotted:**
* 3×3 grid of **9 live YouTube iframes** creates heavy visual noise (giant play buttons, watch/share overlays over loud text) and slows page load significantly on mobile.
* Subtitle claims *"official government sources"*, while the thumbnails show third-party YouTube channels with clickbait-style headlines (*"GET PAID TO STUDY"*, *"SECOND PASSPORT"*), clashing with the anti-hype brand.


* **Tasks:**
* [x] Reduce the homepage display from **9 videos to 1 row of 3 curated videos** + add a `View all videos →` link.
* [x] Replace live YouTube `<iframe>` embeds on initial load with **static thumbnail facade cards** (load the iframe only when clicked).
* [x] Either restrict this row to actual **official government channels** (IRCC, Make it in Germany, Campus France, etc.) **or** change the subtitle to `"Curated video explainers — verify requirements in the linked guides."`


* **Done when:** Initial homepage load fires 0 YouTube iframes, only 3 cards appear, and the subtitle accurately reflects the source of the videos.

#### 2. Simplify `Featured intelligence` Block ✅ Done

* **Issues spotted:**
* Carousel has **~30 pagination dots**, which overwhelms users.
* The card repeats the exact same title twice (once inside the large navy banner, again directly beneath it).
* `Privacy settings` button floats awkwardly over the top-right corner of the card.
* Footer line has a double colon: `Verified: Official source: DSU Toscana / INPS`.


* **Tasks:**
* [x] Replace the ~30-slide carousel with a clean **3-column grid of 3–5 curated featured guides** + a `Browse all guides →` link. *(If keeping a carousel, cap it at 5 slides max.)*
* [x] Remove the duplicate title repetition between the graphic banner and the card body.
* [x] Move the `Privacy settings` button into the **footer** (under `Trust` links) or a subtle bottom-edge pill.
* [x] Clean up the label to: `Official source: DSU Toscana / INPS · Verified`.


* **Done when:** No element overlaps the featured card, no titles repeat back-to-back, and users see at most 3–5 featured items.

---

### P1 — Medium Priority (Layout & Navigation Polish)

#### 3. Balance Hero Section & Strengthen Metric Strip ✅ Done

* **Issues spotted:**
* Right half of the hero is empty white space on desktop.
* Stats line (`35 countries  75 pathways  226 evidence records  205 articles`) is too small and faded, hiding your strongest proof of scale.
* `75 pathways` in the hero doesn't clearly reconcile with `65 publishable/published pathways, 10 research-required` shown further down.


* **Tasks:**
* [x] Restyle the stats line into a crisp horizontal **metric strip** (bold navy numbers, muted small labels).
* [x] Clarify the pathway label (e.g., `65 verified pathways (+10 under review)` or add a small tooltip/note).
* [x] Add a calm right-side panel on desktop (e.g., a quick **"Search or filter by goal"** box or a compact **Recent Policy Updates** list).


* **Done when:** Hero fills desktop viewports cleanly without clutter, and all stats match lower sections 100%.

#### 4. Streamline Top Navigation Bar ✅ Done

* **Issues spotted:**
* 10 interactive items crowded on one row (logo, yellow house icon, 7 links, search bar).
* Yellow house icon is redundant (logo already links to `/`).
* Yellow `Visa Wizard` nav button visually competes with the blue `Find MyPathway` hero CTA.


* **Tasks:**
* [x] Remove the yellow house icon.
* [x] Trim top-level nav to core links: `Countries` · `Find MyPathway` · `Calculator` · `Blog` · `About` + `Search ⌘K` + `Visa Wizard`.
* [x] Unify button highlight styling so one clear primary CTA hierarchy stands out per viewport.


* **Done when:** Desktop header feels uncrowded on 1280px screens and collapses cleanly on mobile.

#### 5. Tighten Vertical Homepage Flow ✅ Done

* **Issues spotted:**
* Strongest conversion section (**Two ways to find your path**) sits too far down—below the hero, huge carousel, and 3×3 video grid.
* **Why this exists** and **How it works** stack vertically as separate wide blocks.


* **Tasks:**
* [x] Reorder homepage sections to:
1. Lean Navbar
2. 2-Column Hero + Metric Strip
3. **Two ways to find your path**
4. **Featured intelligence** (3-card grid)
5. **Why this exists** + **How it works** (side-by-side 2-column grid on desktop)
6. **Featured Videos & Media** (3 lite click-to-load cards)
7. **Start here** + Bottom CTA + Disclaimer + Footer




* **Done when:** First-time visitors can see and click **Find MyPathway** or **Visa Wizard** immediately after scrolling past the hero.

---

### P2 — Minor Polish & Naming Consistency

#### 6. Fix Conflicting Labels & Footer Duplicates ✅ Done

* **Issues spotted:**
* `Work Abroad Agent` (in `Start here` and footer) conflicts with your brand's anti-agent positioning.
* Footer `Explore` column lists both `Work Abroad` and `Work Abroad Agent`.


* **Tasks:**
* [x] Rename `Work Abroad Agent` to **`Work Abroad Matcher`** or **`Job Route Matcher`**.
* [x] Merge or clearly differentiate `Work Abroad` and `Work Abroad Agent` in the footer `Explore` list.


* **Done when:** Every nav, body, and footer label uses consistent, anti-agent terminology.

---

## Verification Checklist (Before Closing)

* [x] No YouTube iframes load until a user clicks play (verified in DevTools Network tab).
* [x] `Privacy settings` link is accessible in the footer and does not overlap any card on desktop or mobile.
* [x] Featured intelligence displays 3–5 curated items with zero duplicate titles.
* [x] Pathway counts match across Hero, **Two ways to find your path**, and **Start here**.
* [ ] Tested on mobile viewport (`375px–412px`) for tap spacing, readability, and scroll length.