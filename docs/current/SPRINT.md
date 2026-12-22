# Sprint Status

**Last updated:** 2026-12-22

This document tracks deployment state and recently completed work only. For open work, see the backlogs.

---

## Latest Deployment

**Commit:** `161aa71` (Add explicit zeroing and box-sizing to fi-grid image and card)  
**Service Worker:** `mp2g-v4`  
**Deployed:** 2026-12-22

### What's Live

- **Homepage:** 5-card featured intelligence grid, 3 click-to-load video facades, enhanced hero metric strip, streamlined navigation
- **Analytics:** Two-tier policy (Sabilytics page-view always-on + custom event contract consent-gated)
- **Adsterra:** Consent-aware adapter deployed (`e967f26`), awaiting live verification
- **Blog:** 183 published articles, fully reconciled with blog-posts.json
- **Service Worker:** Cache-first assets, network-first HTML
- **GitHub Actions:** 4 workflows passing (deploy, quality gate, browser smoke, lint)

### Deployment Notes

- Homepage UI/UX transformation deployed commits `fb3d6e7` → `161aa71`
- 20 redundant blog posts removed (7 corridor stories, 6 language guides, 7 temp docs)
- Consent-aware AdSense and Adsterra adapters load only after consent granted
- CSP correctly permits Sabilytics in `script-src` and `connect-src`

---

## Platform Snapshot

| Metric | Count |
|--------|------:|
| Countries | 35 |
| Pathway records | 75 |
| Evidence records | 226 |
| Overdue evidence | 80 |
| Occupation-demand records | 106 |
| Blog articles | 183 |
| Verified agents | 3 |

Blog metadata reconciled: 183 Markdown files = 183 blog-posts.json entries. No missing metadata, files, or duplicate slugs.

---

## Recently Completed

**Homepage UI/UX transformation (2026-12-22)**
- 5-card featured intelligence grid replaces 30-slide carousel
- 3 lightweight click-to-load video facades replace 9 eager YouTube iframes
- Hero metric strip enhanced
- Section reordering prioritizes conversion tools above fold
- Navigation streamlined to core links
- Commits: `fb3d6e7` → `161aa71`

**Content cleanup (2026-12-22)**
- 20 redundant blog posts removed:
  - 7 success-stories corridor posts
  - 6 mobility language-strategy guides
  - 7 temp documentation files
- Reconciled to 183 published articles matching blog-posts.json

**Analytics consent/Sabilytics verification (2026-12-22)**
- Two-tier policy documented in MEASUREMENT_IMPLEMENTATION.md
- Tier 1: Sabilytics page-view tracking (always-on, 356 source files)
- Tier 2: Custom event contract (consent-gated via GlobalRoute.Analytics.track())
- Browser verification: 4 Sabilytics `/e` requests fire before consent modal
- CSP permits Sabilytics
- Decision: Path A (accept and document reality)

**Visa Wizard navigation (2026-12-21)**
- Navigation links deployed across all pages

**Professional guides (2026-12-19)**
- Sweden work permit guide published
- Switzerland work permit guide published
- Spain Digital Nomad (Beckham Law) published
- France Talent Passport published
- Australia Skilled Migration (189/190/491/DAMA) published

---

## Sitemap & SEO

Google Search Console is configured for incorrect sitemap URL.

**Current state:**
- `/sitemap.xml` → HTTP 200 ✅
- `/public/sitemap.xml` → HTTP 404 ❌ (but GSC is looking here)
- `/robots.txt` → HTTP 200, declares correct URL ✅

**Owner action required:** Remove `/public/sitemap.xml` from GSC, submit `https://mypathway2global.org.uk/sitemap.xml`, request re-fetch.

---

## Next Up

See [backlogs](.) for open work:
- [Engineering backlog](ENGINEERING_BACKLOG.md) — technical tasks
- [Growth backlog](GROWTH_BACKLOG.md) — traffic, SEO, content
- [Owner actions](OWNER_BACKLOG.md) — external dependencies
