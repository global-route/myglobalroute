# AdSense Eligibility & Low-Value Content Remediation Tasks

**Created:** 2026-12-28  
**Updated:** 2026-12-29 EOD (canonical status reconciled against repository, content, and owner work)

**Baseline status:** worktree at nested-repository HEAD `944ec38`, with active remediation changes in progress

**Fresh build verified:** `2026-12-29 EOD` | `npm run build` → **400 HTML files** in `dist/` (12s) | `npm run validate:page-quality` → **1 error (404.html), 318 warnings** | `npm run sitemap:check` → **PASSED (299 URLs, 0 404s)**

**Publisher / Author Attribution:** **Julius Oghenesuvwe** on behalf of **MyPathway2Global Org**  
**Overall status:** `PARTIALLY COMPLETE / NOT READY` — Repository code, editorial/source work, owner/account actions, live verification and Google review remain separate gates.

> **Status rule:** `DONE` means the implementation and a reproducible code/build check confirm the task. `PARTIAL` means implementation exists but an acceptance criterion or a factual/runtime prerequisite remains open. `OPEN` means no sufficient implementation or verification evidence exists. Google approval is never inferred from passing local checks.
>
> The detailed `Verified Evidence` paragraphs below preserve the historical pre-remediation baseline. They are not current implementation claims. The task-level status line and “Current Remediation Status” matrix above control present-state reporting.

## Current Remediation Status

| Task | Status | Verified Current Evidence | Remaining Work |
|---|---|---|---|
| AS-1.1 — Duplicate `/pathways/<id>/` pages | **DONE** | Legacy duplicate template is `noindex,follow` with a canonical to `/pages/pathways/<id>/`; evidence is filtered by `pathway.id` with `filterByPathway`; live production verification passed for all 75 legacy 301 redirects and all canonical `/pages/pathways/<id>/` destinations. | None. |
| AS-1.2 — Thin canonical pathway pages | **PARTIAL** | Research-required pages emit `noindex,follow`; publishable pages render overview, requirements, filtered evidence, and official-source links. | Verify and enrich every indexed publishable pathway beyond boilerplate. Do not report the task as done based only on word-count scripts or template presence. |
| AS-1.3 — Category archives and duplicate blog index | **PARTIAL** | Category and `/pages/blog.html` pages are `noindex,follow`; `/blog/` is indexable and shows a dynamic collection count. | Category pages remain JS-rendered shells and have not been converted to server-rendered `.njk` archives. |
| AS-1.4 — Route-cluster HTML shells | **PARTIAL** | Valid `<head>`/`<body>` structure and canonical metadata now exist for funded-study and regional-skilled pages. | Both pages still start with “Loading pathways…” and depend on `/data/pathways.json`; add meaningful static editorial/route content or intentionally noindex/consolidate them. |
| AS-1.5 — Country page boilerplate | **PARTIAL** | Countries with no publishable pathway emit `noindex,follow`, and country-specific summary blocks remain server-rendered. | Remove or replace residual repeated boilerplate and verify that every indexed country has accurate, substantial country-specific data and sources. |
| AS-1.6 — Short posts and visible FAQs | **PARTIAL** | Blog template renders matching frontmatter FAQs visibly in `<details>` and emits matching FAQ JSON-LD. | Review/enrich short posts and 3 missing cover-image assets; add and verify accurate read-time data. |
| AS-1.7 — Sparse interactive/tool pages | **PARTIAL** | Static tool pages and explanatory sections exist; the calculator still needs a consent-safe ad review. | Remove the ad-slot/AdSense/Monetag loader from workflow/form steps where ads are not allowed; complete static fallback content for every tool. |
| AS-2.1 — Robots `/data/` crawlability | **DONE** | [public/robots.txt](/C:/github/mypathway/myglobalroute/public/robots.txt) allows `/` and contains no `/data/` disallow. | None. |
| AS-2.2 — Sitemap integrity | **DONE** | Sitemap generator derives entries from `dist/`; validator checks duplicates and every `<loc>` target in `dist/`; current check passes 299 URLs. | Keep sitemap regeneration as a required release step; verify the final deployed origin separately. |
| AS-3.1 — Consent and page blocking | **DONE** | Advertising/analytics consent both start `unknown`; initial page content is not inert; a Reject option persists denial; page-blocking/force-grant code is absent. | Add a Google-certified CMP before personalized ads in EEA/UK/CH if the final implementation cannot satisfy local requirements. |
| AS-3.2 — Monetag/Adsterra/push ads | **PARTIAL** | Monetag adapter is now a no-op; root `sw.js` no longer installs push-ad behavior; `ads.txt` contains only the Google entry. | Remove remaining AdSense-unsafe references/loaders from production templates and confirm no Adsterra, push, popunder, vignette, or social-bar scripts execute on the live origin. |
| AS-3.3 — AdSense loader, units, and CSP | **PARTIAL** | CSP includes AdSense/Google required hosts; the consent-aware loader is mounted on blog posts and Article Top/Mid/End now use the owner-supplied numeric IDs `7764467887`, `5666642958`, and `1667688191`. Unmapped country/pathway/calculator/home placements remain hidden. | Verify consented browser loading/CSP/live rendering, confirm no competing ad scripts execute, and complete dashboard/account/site review evidence. |
| AS-4.1 — Privacy and legal disclosures | **PARTIAL** | Privacy policy now discloses Google AdSense, cookies, Sabilytics, opt-out settings, and privacy controls; terms/disclaimer/about were expanded. | Complete runtime-to-disclosure reconciliation, retention details, and owner/legal review; remove generic “no live advertising should be assumed” language if AdSense is active. |
| AS-4.2 — Authorship and agency registry | **PARTIAL** | Named Person/Organization authorship is visible in the article template and organization context is added to About/index surfaces. | Remove or reverify the placeholder and “verified” agency registry entries; a sequential licence-looking format does not prove their validity. |

---

## AdSense Rejection Mirror (From Screenshots)

> **Historical baseline:** The screenshot requirements and “Where Our Codebase Fails” cells below document the findings that initiated remediation. They are not a fresh pass on the current worktree.

| Screenshot / Google Policy Source | Exact Requirement Flagged by Google | Where Our Codebase Fails | Mapped Task(s) |
|---|---|---|---|
| **AdSense Sites Page** (*"Needs attention" — **Low value content***) | Ownership ✅ **Verified**. Must provide *(1) authentic, high-quality information, tools, or services*, *(2) ongoing curation and structural maintenance*, *(3) genuine user interest*. | 75 broken duplicate pathway pages + 66/75 thin stubs; 129/368 sitemap 404s; stale `102 Posts` badge; missing `</head>`/`<body>` on 2 pages; generic org authorship. | `AS-1.1`–`AS-1.7`, `AS-2.2`, `AS-4.2` |
| **AdSense Content & UX Guide** (*Provide enough unique content*) | Avoid doorway pages, pages with little/no content, and thin keyword pages. Keep content fresh & original. | 66/75 `/pages/pathways/*/` < 100w (avg 67w); 10 `research_required` stubs indexed; 7 category archives at 18w; 13 blog posts < 500w; `pathways-regional-skilled.html` (44w) & `pathways-funded-study.html` (57w). | `AS-1.2`, `AS-1.3`, `AS-1.4`, `AS-1.6` |
| **AdSense Content & UX Guide** (*No duplicate content & embedded media*) | Do not duplicate content across pages; consolidate similar pages; minimize repeated long boilerplate; add substantial value around embedded videos. | `content/pathways.njk` dumps **all 226 evidence records** (~15,494w) onto all 75 `/pathways/*/` pages; duplicates `/pages/pathways/*/`; duplicate `/pages/blog.html` vs `/blog/`; identical boilerplate across 35 country pages; short posts (e.g. Malta 190w) embed YouTube iframes with minimal surrounding analysis. | `AS-1.1`, `AS-1.3`, `AS-1.5`, `AS-1.6` |
| **AdSense Content & UX Guide** (*Good UX & navigation*) | Clear, working navigation; no links to missing pages (404s); consistent layout across browsers; content reachable without obstruction. | `content/pathways.njk` links to 404 `/content/blog/`; 129/368 sitemap URLs missing; `robots.txt` blocks `/data/`; full-page `inert` consent wall blocks crawlers & users; missing `</head>`/`<body>` on 2 pages. | `AS-1.1`, `AS-1.4`, `AS-2.1`, `AS-2.2`, `AS-3.1` |
| **Search Console Manual Actions** (*Thin content / Spam policies*) | Avoid thin content with little/no added value, doorway pages, **structured data issues**, and hidden text/cloaking. | `blog-post.njk` emits `FAQPage` JSON-LD **without visible FAQ HTML**; `inert` modal obscures page content; stub pathway pages act like doorway pages. | `AS-1.2`, `AS-1.6`, `AS-3.1` |

---

## Stub Remediation Strategy (Enrich vs. Consolidate vs. `noindex`)

> **Historical strategy table:** Counts and “current state” entries below were captured during the baseline audit. Cross-check against the task-level status matrix and rerun build/content measurements before using them as live facts.

| Stub Group | Count | Current State | Fix Strategy |
|---|---|---|---|
| **Duplicate `/pathways/<id>/`** (`content/pathways.njk`) | 75 | Dumps all 226 evidence records (~15.5k w each), no canonical, broken `/content/blog/` link | **Fix Nunjucks filter + canonicalize + `noindex`** (consolidate canonical SEO authority onto `/pages/pathways/<id>/`, fix evidence filter so only that pathway's records render) |
| **Pathway `research_required` stubs** (`/pages/pathways/<id>/`) | 10 | 30–60w blocker note, currently `index,follow` | **`noindex,follow`** until promoted to `publishable` with primary-source evidence and full editorial copy |
| **Pathway `publishable` stubs** (`/pages/pathways/<id>/`) | 65 | Avg 67w in `<main>`, lacks context/evidence trail | **Fix template to include pathway's own filtered `migrationEvidence` trail, structured requirements, related country link & editorial context** (and `noindex,follow` any thin record lacking sufficient content until enriched) |
| **0-pathway Country pages** (`RU`, `BG`, `HR`, `GY`, `OM`) | 5 | Mostly generic boilerplate + blocker | **`noindex,follow`** until >= 1 publishable pathway exists |
| **JS-only category archives** (`blog-category-*.html`) | 7 | 18w static `<main>`, JS blocked by `robots.txt` | **Unblock `/data/` in `robots.txt`** + add **`noindex,follow`** (or convert to SSR `.njk` archive pages) so Google doesn't index 18-word shells |
| **Duplicate blog index** (`pages/blog.html`) | 1 | 50w static shell duplicating `/blog/` | **`noindex,follow` + canonical to `/blog/`**; remove ad scripts from `pages/blog.html` |
| **Broken route-cluster pages** (`pathways-regional-skilled.html`, `pathways-funded-study.html`) | 2 | Missing `</head>`/`<body>`, 44–57w JS shell | **Fix HTML structure (`</head><body>`)** + add static editorial overview/methodology context + unblock `/data/` |
| **Short country-audit & guide MD posts** | 12 | 190–398w MD body (e.g. Malta embeds YouTube iframe with 190w text) | **Enrich** to 600+ words (fees, documents, steps, rejection risks, clickable sources) + render `faqs` visibly via `blog-post.njk` + compute honest `readTime` |
| **Legal stubs** (`terms.html`, `disclaimer.html`, `privacy.html`) | 3 | 82w / 108w / 363w, missing AdSense/Sabilytics disclosures | **Expand** with real AdSense/cookie/Sabilytics/opt-out disclosures, governing terms, liability, accuracy standards, and link to `privacy-settings.html` |

---

## Summary of Verified Findings

> **Historical baseline only:** The findings below describe the pre-remediation audit used to create this task register. Use the “Current Remediation Status” matrix and task-level `DONE/PARTIAL/OPEN` lines above for present status. Do not compare the old numerical baseline with the latest build unless the test is rerun and documented.

| Area | Verified Symptom in Codebase & Fresh Build | Primary AdSense Impact |
|---|---|---|
| **1. Thin & Stub Pages** | 66/75 `/pages/pathways/*/` < 100w (avg 67w); 7 `blog-category-*.html` at 18w; `pathways-regional-skilled.html` (44w) & `pathways-funded-study.html` (57w) missing `</head>`/`<body>`; 8 blog MD files < 300w | **"Low value content"** rejection due to high ratio of thinx/empty indexable pages |
| **2. Duplicate & Broken Pathway Templates** | `content/pathways.njk` uses Jinja2 `selectattr`, dumping all 226 evidence records (~15,494w avg) onto all 75 `/pathways/*/` pages with **no canonical tag** (75 errors in `validate:page-quality`), duplicating `/pages/pathways/*/` | **Massive duplicate boilerplate** across 75 URLs + 3-way overlap with `/pathways/<country>/<slug>/` |
| **3. Crawlability & Sitemap Parity** | `public/robots.txt` blocks `/data/`; **129 of 368** URLs in `public/sitemap.xml` are **404s in `dist/`**; duplicate blog indexes (`/blog/` vs `/pages/blog.html`) | **Empty JS-rendered pages** to crawlers + Google Search Console 404/indexing errors |
| **4. Consent Wall & Force-Grant** | `src/js/analytics.js` blocks the entire page (`inert = true` + backdrop) with no Reject button, while temporarily force-granting `advertisingConsentState = 'granted'` | **Crawler/reviewer obstruction** + non-compliant consent UX / missing certified IAB TCF CMP |
| **5. Competing Aggressive Ad Networks** | Monetag (popunder `al5sm.com`, vignette `n6wxm.com`, in-page push `nap5k.com`, MultiTag `quge5.com`, push SW `sw.js`) + Adsterra (`bauval.org` native & social bar) load concurrently and overwrite `setAdProvider(...)` | **Disruptive ads / Better Ads Standards / unwanted behavior** policy rejection |
| **6. Broken AdSense Tagging & CSP** | `admob-loader.js` sets `data-ad-slot-id` instead of `data-ad-slot`, isn't loaded on 183 blog posts or 35 country pages, and `public/_headers` CSP blocks AdSense iframes & CMP scripts | **Ads cannot render or pass automated AdSense site verification** |
| **7. Trust, Privacy & YMYL E-E-A-T** | `privacy.html` omits AdSense/cookie/Sabilytics disclosures & opt-outs; `terms.html` (82w) & `disclaimer.html` (108w) are stubs; generic org authorship; `faqs` frontmatter hidden from DOM | **Trust / policy compliance & YMYL quality weakness** |

---

## Part 1 — Low-Value Content, Thin Pages & Template Duplication

### Task AS-1.1 — Eliminate Duplicate & Broken `/pathways/<id>/` Dump (`content/pathways.njk`)
* **Status:** `PARTIAL`
* **Verified Evidence:**
  * `content/pathways.njk` (generates 75 pages at `/pathways/<id>/index.html`):
    * Line 62 uses Jinja2 syntax `selectattr("pathwayId", "equalto", pathway.id) | list`, which fails in Nunjucks and dumps **all 226 `migrationEvidence.records`** onto every single pathway page (**15,494 words average, up to 16,126 words**, verified in `dist/pathways/GB-student/index.html` containing 226 `.evidence-item` blocks).
    * Missing `<link rel="canonical">` on all 75 pages → causes **75 of the 76 errors** in `npm run validate:page-quality`.
    * Line 31 links to broken `/content/blog/` (`404`).
    * Loads outdated stylesheets (`/css/styles.css?v=2`, `/css/responsive.css?v=2`).
    * Duplicates the 75 `/pages/pathways/<id>/index.html` pages generated by `content/pathways/pathway.njk` and overlaps with the 3 editorial landing pages (`content/pathways/canada/express-entry-fsw.md`, `germany/student-blocked-account.md`, `uk/skilled-worker-visa.md`).
* **Fix:**
  1. Consolidate to **one canonical pathway URL pattern** (`/pages/pathways/<id>/` or `/pathways/<id>/`), retiring `content/pathways.njk` (or merging its evidence trail into `content/pathways/pathway.njk` using a valid Eleventy/Nunjucks filter registered in `.eleventy.js` that filters `pathwayId === pathway.id`).
  2. Add `<link rel="canonical">` and HTTP `301` redirects in `public/_redirects` for any retired URL pattern so no external/sitemap links break.
  3. Update `scripts/generate-sitemap.js` and `scripts/verify-deployed-site.js` to reference only the single canonical pathway URL pattern.
* **Acceptance Criteria:**
  * Zero duplicate pathway URL pairs; each pathway renders only its own evidence records; `validate:page-quality` has 0 missing canonical errors on pathway pages.

### Task AS-1.2 — Fix or `noindex` 75 Thin `/pages/pathways/<id>/` Stub Pages (`content/pathways/pathway.njk`)
* **Status:** `PARTIAL`
* **Verified Evidence:**
  * All 75 `/pages/pathways/<id>/index.html` pages are marked `<meta name="robots" content="index,follow">`.
  * Fresh `dist/` word counts in `<main>`: **min 30w, max 226w, avg 67w**; **66 of 75 < 100w**; **74 of 75 < 200w**.
  * 10 `research_required` pathways (`AU-skilled`, `NZ-skilled`, `RU-study`, `RU-work`, `US-student`, `US-work`, `BG-study`, `HR-study`, `GY-freelance-work`, `OM-employer-sponsored-trades`) contain ~32–44w in `<main>` (just a blocker note and external link).
* **Fix:**
  1. Set `<meta name="robots" content="noindex,follow">` on all `research_required` pathway pages and exclude them from `sitemap.xml` (already excluded by `generate-sitemap.js`, but currently still indexable via internal links).
  2. Enrich `publishable` pathway pages by rendering: pathway overview, eligibility/suitability summary, attached claim-level `migrationEvidence` records (via fixed Nunjucks filter), step-by-step application context, link to the parent country page, and links to matching blog guides/playbooks so every indexed pathway page exceeds **300+ unique editorial words** (or `noindex` any pathway lacking substantive copy until enriched).
* **Acceptance Criteria:**
  * Zero indexed pages under `/pages/pathways/` with `< 300` unique words in `<main>`.

### Task AS-1.3 — Fix JS-Only Empty Category Archives (`src/pages/blog-category-*.html`) & Duplicate Blog Index
* **Status:** `PARTIAL`
* **Verified Evidence:**
  * All 7 category archive pages (`blog-category-business-playbooks.html`, `blog-category-case-studies.html`, `blog-category-country-audits.html`, `blog-category-guides.html`, `blog-category-policy-updates.html`, `blog-category-professional-playbooks.html`, `blog-category-student-playbooks.html`) have **18 words in `<main>`** statically and fetch `/data/blog-posts.json` via `category-loader.js` (which is blocked by `robots.txt`).
  * `src/pages/blog.html` has **50 words in `<main>`** statically (JS-loaded via `blog-loader.js`), loads `monetag-adapter.js` + `admob-loader.js`, and duplicates `/blog/` (`content/blog/index.njk`, 10,711w server-rendered).
  * `content/blog/index.njk` line 48 hardcodes `<span class="page-header-badge">102 Posts</span>` despite **183** published blog posts, and line 135 loads `admob-loader.js` with no `[data-ad-slot]` elements.
* **Fix:**
  1. Convert the 7 category archive pages into Eleventy `.njk` templates that server-render post titles, excerpts, metadata, and links directly into HTML at build time (no empty JS shell).
  2. Redirect or consolidate `/pages/blog.html` → `/blog/` (or `noindex` `/pages/blog.html` and remove ad scripts from it), and remove `admob-loader.js` from `content/blog/index.njk` (or add a valid slot) while replacing `"102 Posts"` with `%%articleCount%%` / `{{ collections.blog.length }} Posts`.
* **Acceptance Criteria:**
  * All category archives contain full server-rendered post cards (> 250 words) without requiring JS; only one canonical blog index (`/blog/`).

### Task AS-1.4 — Fix Broken HTML & Empty Shells on `pathways-regional-skilled.html` and `pathways-funded-study.html`
* **Status:** `PARTIAL`
* **Verified Evidence:**
  * `src/pages/pathways-regional-skilled.html` (**44w** in `<main>`) and `src/pages/pathways-funded-study.html` (**57w** in `<main>`):
    * Both are **missing `</head>` and `<body>` closing/opening tags** between line 15 (`<script type="application/ld+json">...`) and line 16 (`<a href="#main" class="skip-link">...`).
    * Both display `"Loading pathways..."` until JS fetches `/data/pathways.json`.
* **Fix:**
  1. Add missing `</head>` and `<body data-page-type="pathway">` tags.
  2. Convert both to Eleventy `.njk` templates (or build-time injection) so matching publishable pathways, concession tables, and explanatory editorial intro/FAQ (> 400 words) render directly in HTML at build time.
* **Acceptance Criteria:**
  * Valid HTML structure (`</head><body>`); pathways render statically in `dist/` with > 400 words.

### Task AS-1.5 — De-Boilerplate Country Pages (`content/countries.njk`)
* **Status:** `PARTIAL`
* **Verified Evidence:**
  * All 35 country pages (`/pages/countries/<ID>/`) average **411 words** in `<main>` (345–580w).
  * The *"Common rejection reasons"* (6 generic bullets) and *"Typical application timeline"* (4 generic steps, with only 4 country-specific sentences for DE/CA/GB/AU) are **identical boilerplate across all 35 countries**. Countries with 0 publishable pathways (`RU`, `BG`, `HR`, `GY`, `OM`) consist almost entirely of boilerplate plus a single blocker note.
* **Fix:**
  1. For countries with 0 publishable pathways, add `<meta name="robots" content="noindex,follow">` until at least one publishable pathway exists.
  2. Move country-specific rejection nuances, fee summaries, processing ranges, and links to related country audits/playbooks (currently hardcoded only for 9 countries on lines 211–220) into `src/data/countries.json` or country evidence data so every indexed country page provides distinct, substantive country-specific guidance.
* **Acceptance Criteria:**
  * Zero `0-publishable-pathway` country pages indexed; all remaining country pages have country-specific data and links to matching blog audits/guides.

### Task AS-1.6 — Enrich Short Blog Posts & Render `faqs` Visibly (`content/blog/` & `blog-post.njk`)
* **Status:** `PARTIAL`
* **Verified Evidence:**
  * 13 blog posts in `dist/` have `< 500` words in `<main>`; 8 markdown files have `< 300` words in body:
    * `content/blog/country-audits/malta/malta-visa-from-nigeria-2026.md` (190w MD / 283w `<main>`, claims `readTime: "8 min"`)
    * `content/blog/country-audits/czechia/czechia-visa-from-nigeria-2026.md` (197w MD / 292w `<main>`)
    * `content/blog/country-audits/hungary/hungary-visa-from-nigeria-2026.md` (213w MD / 302w `<main>`)
    * `content/blog/country-audits/finland/finland-visa-from-nigeria-2026.md` (241w MD / 327w `<main>`)
    * `content/blog/country-audits/luxembourg/luxembourg-visa-from-nigeria-2026.md` (242w MD / 329w `<main>`)
    * `content/blog/country-audits/sweden/sweden-visa-from-nigeria-2026.md` (246w MD / 336w `<main>`)
    * `content/blog/country-audits/switzerland/switzerland-visa-from-nigeria-2026.md` (281w MD / 374w `<main>`)
    * `content/blog/country-audits/norway/norway-visa-from-nigeria-2026.md` (299w MD / 395w `<main>`)
    * Plus 4 guides/playbooks 344–376w MD (`new-zealand-working-holiday-visa-2026.md`, `sweden-standard-work-permit-salary-pr-2026.md`, `australia-working-holiday-visa-2026.md`, `ireland-working-holiday-authorisation-2026.md`).
  * `src/templates/blog-post.njk` emits `FAQPage` JSON-LD from frontmatter `faqs` (lines 56–70) **without rendering the FAQ questions/answers visibly in the article DOM**—risking Google structured-data policy violations and wasting substantive Q&A content.
* **Fix:**
  1. Render frontmatter `faqs` visibly inside `src/templates/blog-post.njk` (e.g., an accessible `<section class="article-faqs">` before `related-posts`) so users and Googlebot see the Q&A that matches the `FAQPage` JSON-LD.
  2. Expand the 12 shortest posts (`< 400` MD words) to full country-audit/guide standard (Quick Summary, Eligibility/Documents, Cost Breakdown, Step-by-Step Process, Common Rejection Reasons, Clickable Official Sources), and fix inaccurate `readTime` metadata (compute dynamically or update frontmatter).
* **Acceptance Criteria:**
  * All 183 blog posts have `>= 500` words of visible body content, accurate read times, and visible FAQ sections matching JSON-LD.

### Task AS-1.7 — Handle Sparse Interactive Tool Pages (`countries.html`, `calculator.html`, `work-abroad-agent.html`, `find-mypathway.html`, `visa-wizard.html`)
* **Status:** `PARTIAL`
* **Verified Evidence:**
  * Static `<main>` word counts before JS runs: `pages/countries.html` (201w), `pages/work-abroad-agent.html` (246w), `pages/calculator.html` (251w), `pages/find-mypathway.html` (356w), `pages/visa-wizard.html` (380w).
  * Note: `ADSENSE_STRATEGY.md` explicitly states AdSense should be **OFF** on Find My Route, Calculator inputs, Search, and Forms—yet `calculator.html` loads `admob-loader.js` + `monetag-adapter.js`, and `find-mypathway.html`, `visa-wizard.html`, `countries.html` load `monetag-adapter.js`.
* **Fix:**
  1. Remove ad scripts from interactive workflow/form pages (`find-mypathway.html`, `visa-wizard.html`, `calculator.html`, `countries.html`) during AdSense review.
  2. Add server-rendered explanatory context / methodology / fallback static summary tables on `countries.html` (so the 35 countries render in HTML without JS) and helpful usage guidance on tool pages.
* **Acceptance Criteria:**
  * Interactive tool pages contain useful static HTML content even without JS and serve zero ads on form/workflow steps.

---

## Part 2 — Crawlability, `robots.txt` & Sitemap Integrity

### Task AS-2.1 — Remove `Disallow: /data/` from `public/robots.txt`
* **Status:** `DONE`
* **Verified Evidence:**
  * `public/robots.txt` line 3 blocks `Disallow: /data/`.
  * At least 7 public JS modules (`app.js`, `blog-loader.js`, `category-loader.js`, `featured-videos.js`, `find-mypathway.js`, `search-modal.js`, `wizard-engine.js`, `work-abroad-agent.js`) fetch `/data/*.json` to populate visible page content.
* **Fix:**
  1. Remove `Disallow: /data/` from `public/robots.txt` so Googlebot and `Mediapartners-Google` (AdSense crawler) can fetch JSON payloads required for client-side rendering.
* **Acceptance Criteria:**
  * `public/robots.txt` allows `/data/` (and `/js/`, `/css/`, `/assets/`).

### Task AS-2.2 — Fix 129 Broken/404 URLs in `public/sitemap.xml` & Strengthen `validate-sitemap-parity.js`
* **Status:** `DONE`
* **Verified Evidence:**
  * Checking all 368 `<loc>` entries in `public/sitemap.xml` against fresh `dist/` reveals **129 missing URLs (35% 404 rate!)**:
    * **1** `/pages/privacy-policy` (`scripts/generate-sitemap.js:23` — actual file is `/pages/privacy.html`).
    * **8** `/blog/guides-—-*/...` (UTF-8 em-dash leak from category/tag handling in `generate-sitemap.js`).
    * **68** `/blog/guides/general/...` (actual folders are `applications`, `business`, `documentation`, `financial`, `mobility`, `study`, `tax`, `visas`, `work`).
    * **48** `/blog/country-audits/general/...` (actual folders are country slugs).
    * **4** `/blog/case-studies/success-stories/...` (actual folders are `budget-breakdowns` / `rejection-analysis`).
  * `scripts/validate-sitemap-parity.js` only checks URL counts and duplicates—it never verifies whether `<loc>` targets actually resolve to files in `dist/`.
* **Fix:**
  1. Refactor `scripts/generate-sitemap.js` to derive URLs from **actual built files in `dist/`** (or Eleventy's collection/permalink output) instead of guessing URL paths from `post.tags[0]` / `post.category`, and fix `/pages/privacy-policy` → `/pages/privacy.html`.
  2. Exclude `noindex` pages (`404.html`, `privacy-settings.html`, `research_required` pages, legal stubs if noindexed) from `sitemap.xml`.
  3. Update `scripts/validate-sitemap-parity.js` to assert **0 missing `<loc>` files in `dist/`**, and regenerate `public/sitemap.xml` via `npm run sitemap:generate`.
* **Acceptance Criteria:**
  * `sitemap.xml` has 0 404 `<loc>` entries against `dist/` and `npm run sitemap:check` verifies file existence.

---

## Part 3 — Consent Wall, Competing Ad Networks, AdSense Code & CSP

### Task AS-3.1 — Revert Force-Grant Consent & Remove Full-Page Blocking Modal (`src/js/analytics.js`)
* **Status:** `DONE`
* **Verified Evidence:**
  * Commit `4361b50` (live on `origin/main`) in `src/js/analytics.js`:
    * Line 43: `let advertisingConsentState = 'granted';`
    * Lines 88–96: forces `localStorage` `'globalroute.advertisingConsent'` to `'granted'` and immediately calls `loadAdsterraAdapter()`.
  * Lines 128–187: renders `#analytics-consent-backdrop` + sets `element.inert = true` on all `<body>` children until the user checks *"Allow analytics measurement"* and clicks *"Allow and continue"* (no Reject option).
* **Fix:**
  1. Revert temporary force-grant (`advertisingConsentState = 'unknown'`, remove lines 88–96 auto-grant).
  2. Replace the full-screen `inert = true` blocking wall with a **non-blocking** consent banner/footer bar offering clear **Accept** and **Reject / Necessary only** choices—or adopt **Google's certified CMP (Privacy & Messaging / IAB TCF)** for EEA/UK/CH compliance before serving AdSense.
* **Acceptance Criteria:**
  * Content is 100% visible and interactive (`inert` not set on page content) on initial load; advertising scripts never fire without explicit consent; users can reject without losing site access.

### Task AS-3.2 — Disable Monetag & Adsterra During AdSense Review (`monetag-adapter.js`, `adsterra-adapter.js`, `sw.js`, `ads.txt`)
* **Status:** `PARTIAL`
* **Verified Evidence:**
  * `src/js/monetag-adapter.js` loads MultiTag (`quge5.com`), In-Page Push (`nap5k.com`), Vignette Banner (`n6wxm.com`), and **OnClick Popunder (`al5sm.com`)**.
  * `src/js/adsterra-adapter.js` loads Native + Social Bar (`bauval.org`).
  * `sw.js` (and `public/monetag/sw.js`, `monetag/sw.js`) runs Monetag's push service worker (`5gvci.com` / `3nbf4.com`). Note: root `sw.js` was replaced with Monetag's push SW instead of the PWA cache SW (`public/sw.js`).
  * `monetag-adapter.js` and `admob-loader.js` both call `GlobalRoute.Monetization.setAdProvider(...)` on the same pages, overwriting each other.
* **Fix:**
  1. Remove `monetag-adapter.js`, `adsterra-adapter.js`, and Monetag push SW registrations (`sw.js` / `public/monetag/sw.js` / `meta name="monetag"`) from production templates while applying for and verifying AdSense.
  2. Restore/keep only `public/sw.js` for PWA offline caching if needed (or unregister push SWs).
  3. Clean `public/ads.txt` to list only authorized active sellers (keep `google.com, pub-8077583188666813, DIRECT, f08c47fec0942fa0`).
* **Acceptance Criteria:**
  * Zero popunders, vignettes, social bars, or push-ad service workers load anywhere on the site; no provider conflict on `setAdProvider`.

### Task AS-3.3 — Fix AdSense Loader, Unit IDs, Placement Scope & CSP (`admob-loader.js`, templates, `public/_headers`)
* **Status:** `OPEN`
* **Verified Evidence:**
  * `src/js/admob-loader.js` line 27 uses `ins.dataset.adSlotId = slotId` (invalid attribute; AdSense requires `data-ad-slot="<numeric-id>"`).
  * `adsbygoogle.js` is never in static `<head>` HTML (breaks automated site-verification crawlers if consent blocks JS injection).
  * `src/templates/blog-post.njk` (183 blog posts) and `content/countries.njk` (35 countries) do not load `admob-loader.js` or render any `[data-ad-slot]` elements.
  * `public/_headers` line 6 `Content-Security-Policy` omits AdSense/CMP hosts in `frame-src` (`googleads.g.doubleclick.net`, `tpc.googlesyndication.com`, `pagead2.googlesyndication.com`, `*.adtrafficquality.google`, `fundingchoicesmessages.google.com`) and `script-src`/`connect-src` (`fundingchoicesmessages.google.com`, `ep1.adtrafficquality.google`, `ep2.adtrafficquality.google`, `googleads.g.doubleclick.net`).
* **Fix:**
  1. Create real AdSense responsive display ad units in the AdSense dashboard and map each placement ID (`ad_article_top`, `ad_article_mid`, `ad_article_end`, etc.) to its **real 10-digit numeric `data-ad-slot`**.
  2. Fix `admob-loader.js` to set `ins.dataset.adSlot = numericSlotId` (and skip mounting if unmapped).
  3. Place the standard AdSense verification/Auto-Ads script (or Consent Mode + `adsbygoogle.js` with `non-personalized` / `npa=1` handling until consent) cleanly per Google's instructions, and add `[data-ad-slot]` + `admob-loader.js` to `src/templates/blog-post.njk` (rich editorial pages) while removing ads from thin/tool/legal pages.
  4. Update `public/_headers` CSP `script-src`, `frame-src`, `img-src`, and `connect-src` to allow required Google AdSense, `doubleclick.net`, `googlesyndication.com`, `adtrafficquality.google`, and `fundingchoicesmessages.google.com` hosts.
* **Acceptance Criteria:**
  * Zero CSP violations in browser console when loading AdSense; valid numeric `data-ad-slot` rendered on rich editorial pages; Google site verification detects the code reliably.

---

## Part 4 — Trust, Privacy Policy & YMYL E-E-A-T Signals

### Task AS-4.1 — Update Privacy Policy & Legal Pages (`privacy.html`, `terms.html`, `disclaimer.html`, `privacy-settings.html`)
* **Status:** `PARTIAL`
* **Verified Evidence:**
  * `src/pages/privacy.html` (363w) does **not** disclose Google AdSense, DoubleClick cookies, third-party ad networks, or **Sabilytics** (which loads in `<head>` on every page before consent), lacks required Google Ad Settings / YourAdChoices opt-out links, contains draft disclaimer text on line 61, and does not wire `src/js/privacy-controls.js`.
  * `src/pages/terms.html` (82w) and `src/pages/disclaimer.html` (108w) are minimal stubs (`< 150` words).
* **Fix:**
  1. Update `src/pages/privacy.html` to clearly disclose: Google AdSense and third-party vendor cookies, personalized vs. non-personalized ads, Sabilytics analytics (loaded on page load, what it collects/excludes), local storage keys + 30-day auto-expiry, and direct opt-out links (`https://adssettings.google.com`, `https://www.aboutads.info/choices/`), plus link to `/pages/privacy-settings.html`.
  2. Remove draft wording ("not a substitute for jurisdiction-specific legal review...") once reviewed.
  3. Expand `terms.html` and `disclaimer.html` into complete, clear policy documents (governing law, IP/licensing, limitation of liability, third-party links, accuracy/update policy).
* **Acceptance Criteria:**
  * Privacy policy satisfies AdSense required disclosures and aligns 100% with actual runtime scripts.

### Task AS-4.2 — Strengthen Editorial Authorship, About Page & Agent Registry Hygiene (`blog-post.njk`, `about.html`, `agents.json`)
* **Status:** `PARTIAL`
* **Verified Evidence:**
  * `src/templates/blog-post.njk` lines 40–43 hardcodes `Organization` authorship (`"MyPathway2Global"`) rather than named authors/reviewers.
  * `src/pages/about.html` describes methodology well (668w) but names no editorial team, reviewers, or operating entity/address.
  * `src/data/agents.json` contains a `_template` object alongside 3 `"verified"` entries with sequential placeholder-style licence numbers (`DE-REG-2024-001`, `CA-ONT-2024-567`, `UK-REC-2024-089`).
* **Fix:**
  1. Add editorial/reviewer attribution naming **Julius Oghenesuvwe** (Founder & Editor, on behalf of **MyPathway2Global Org**) in `src/templates/blog-post.njk` (`Person` author + `Organization` publisher JSON-LD and visible byline), `src/pages/about.html`, and `src/index.html` (`Organization` schema with founder).
  2. Audit `src/data/agents.json` and remove or set `verificationStatus: "pending"` on any placeholder/unverified entries (also tracked in `OWNER_BACKLOG.md`).
* **Acceptance Criteria:**
  * No placeholder agency records surfaced in UI; clear editorial provenance and contact/entity transparency across About and Blog templates.

---

## Execution Order & Verification Gates

1. **Immediate (Policy & Crawl Blockers):** `AS-3.1` (consent wall/force-grant) → `AS-3.2` (disable Monetag/Adsterra/push SW) → `AS-2.1` (`robots.txt`) → `AS-3.3` (AdSense loader + CSP).
2. **Low-Value Content & Sitemap Cleanup:** `AS-1.1` (fix `content/pathways.njk` duplicate dump) → `AS-1.2` (`noindex`/enrich pathway stubs) → `AS-1.3` & `AS-1.4` (fix HTML & SSR category/route pages) → `AS-2.2` (fix `generate-sitemap.js` 129 404s) → `AS-1.5` & `AS-1.6` (enrich short posts, render `faqs`, `noindex` 0-pathway countries) → `AS-1.7`.
3. **Trust & E-E-A-T:** `AS-4.1` → `AS-4.2`.
4. **Release Verification Gate (must run before re-requesting AdSense review):**
   * `npm run build` → **PASSED; 400 HTML files generated**
   * `npm run validate:page-quality` → **OPEN; 1 canonical error on `pages/404.html` plus 318 warnings**
   * `npm run sitemap:check` → **PASSED; 299 URLs, zero missing in `dist/`**
   * `npm run verify` → **OPEN; targeted tests and full repository verification still require a clean rerun**
   * Missing cover-image test → **OPEN; `finland-specialist`, `norway-skilled-worker`, and `sweden-standard-work-permit` images are missing**
   * Live-origin browser audit → **OPEN; verify non-blocking consent, zero active third-party ad networks/push requests, zero CSP violations, valid `ads.txt`, consent-gated mounting and live rendering of the mapped numeric units**

## Re-Review Readiness

**NOT READY — IMPLEMENTATION, CONTENT, AND OWNER VERIFICATION REMAIN**

| Responsibility | Status | Work remaining |
|---|---|---|
| Repository code | **PARTIAL** | Route/fallback, category archive, ad-slot, workflow-ad, ad-network, and missing-assets work remains. |
| Editorial/data review | **OPEN** | Short posts and thin pathway/country content require substantive source review and enrichment. |
| Legal/owner review | **OPEN** | Qualified policy review, agency verification, and factual-source sign-off require human approval. |
| AdSense account/dashboard | **PARTIAL** | Three real numeric units are mapped; site/account status, format approval, live rendering, and re-review submission remain open. |
| Live deployment/Search Console | **OPEN** | Deployed redirects, browser/network/CSP audit, GSC sitemap submission, and 404 recovery. |

## Remaining Work by Responsibility

Use this split to prevent repository, editorial, owner, and Google actions from being conflated.

### Engineering work

- **AS-1.1** — Verify deployed 301 behavior for legacy `/pathways/*` and duplicate blog URLs.
- **AS-1.3** — Convert category archives to server-rendered Eleventy pages or keep them intentionally noindex and remove from future index plans.
- **AS-1.4** — Replace route-cluster loading fallbacks with static substantive content or noindex/consolidate.
- **AS-1.6** — Restore missing images and add/fix repository-side read-time or template behavior.
- **AS-1.7** — Remove ad slots/loaders from workflow/form pages and complete static fallback content.
- **AS-3.2** — Remove dormant competing ad-network references and verify no unwanted scripts execute.
- **AS-3.3** — Verify CSP and consent-gated live rendering of mapped IDs `7764467887`, `5666642958`, and `1667688191`.
- **AS-4.1** — Reconcile final runtime script, consent, storage, and disclosure inventory.
- **AS-4.2** — Remove or gate unverified agency data in repository/UI.

### Editorial, data, and legal work

- **AS-1.2** — Enrich or noindex publishable/country pathway content based on real, source-verified guidance.
- **AS-1.5** — Replace repeated boilerplate with reviewed country-specific facts and primary sources.
- **AS-1.6** — Expand short posts and recheck all consequential claims, official sources, and dates.
- **AS-4.1** — Obtain qualified legal review of policy/terms/disclaimer changes.
- **AS-4.2** — Verify agency registration, licence, references and service scope before publication.

### Owner/account and live-deployment work

- Three Article AdSense responsive units are already created and mapped; keep remaining placements unmapped until approved units exist.
- Confirm account/site/format status and complete the live AdSense review request.
- Verify live redirects, consent, ad networks, CSP, ads.txt and ad rendering in an incognito browser.
- Submit the production sitemap in Google Search Console and verify sitemap/discovery errors.
- Complete production accessibility and source/evidence review actions.

No owner/account approval or Google result should be marked `DONE` from a code commit or passing local test.
