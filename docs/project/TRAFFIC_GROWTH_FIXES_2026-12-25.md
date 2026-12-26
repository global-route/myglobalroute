# Traffic Growth Fixes — 2026-12-25

## Summary

Three vital live issues identified from TRAFFIC_GROWTH_TASKS.md have been resolved:

1. ✅ **Five Dec-19 professional articles now discoverable** — populated missing metadata (keywords, images) and added to sitemap
2. ✅ **Advertising consent event now dispatches** — monetization adapters will activate when consent changes within a session
3. ✅ **CTA click events now tracked** — Budget Calculator and Visa Wizard inline CTAs fire `partner_clicked` analytics events

---

## Fix 1: Populate Missing Metadata for 5 Dec-19 Professional Articles

### Problem
Five professional playbook articles published 2026-12-19 had blank `keywords` and `image` fields in `blog-posts.json`, causing them to be invisible in the sitemap and potentially filtered out of listings.

### Articles Fixed
- `norway-skilled-worker-permit-salary-pr-2026`
- `sweden-standard-work-permit-salary-pr-2026`
- `finland-specialist-and-employed-work-permit-2026`
- `switzerland-work-permit-b-priority-check-2026`
- `portugal-d7-passive-income-nhr-2026`

### Changes Made
**File: `src/data/blog-posts.json`**

Added SEO keywords and OG image paths for each article:
- Norway: `keywords: "norway work permit 2026, norway skilled worker visa, udi skilled worker permit, norway permanent residence, norway work visa nigeria"`, `image: "/assets/blog/norway-skilled-worker-permit-2026.jpg"`
- Sweden: `keywords: "sweden work permit 2026, sweden salary threshold, migrationsverket work permit, sweden permanent residence, sweden work visa nigeria"`, `image: "/assets/blog/sweden-standard-work-permit-2026.jpg"`
- Finland: `keywords: "finland work permit 2026, finland specialist permit, migri ttol, finland work visa nigeria, finland employment residence permit"`, `image: "/assets/blog/finland-specialist-and-employed-work-permit-2026.jpg"`
- Switzerland: `keywords: "switzerland work permit 2026, switzerland permit b, sem work permit, switzerland priority check, switzerland work visa nigeria"`, `image: "/assets/blog/switzerland-work-permit-2026--permit-b-priority-ch.jpg"`
- Portugal: `keywords: "portugal d7 visa 2026, portugal passive income visa, portugal nhr tax, portugal remote work visa nigeria, portugal d7 requirements"`, `image: "/assets/blog/portugal-d7-passive-income-visa--nhr-tax-regime-20.jpg"`

**File: `public/sitemap.xml`**

Added five new URL entries (before closing `</urlset>` tag):
```xml
<url>
  <loc>https://mypathway2global.org.uk/blog/playbooks/professional/finland-specialist-and-employed-work-permit-2026/</loc>
  <lastmod>2026-12-19</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.8</priority>
</url>
```
(+ 4 more for Norway, Portugal D7, Sweden, Switzerland)

### Impact
- Google Search Console will now discover these URLs when the corrected sitemap is submitted
- Articles are now fully publishable and will appear in category listings
- SEO keywords improve discoverability

---

## Fix 2: Dispatch `gr:consent:advertising:granted` Event

### Problem
`analytics.js` updated the `advertisingConsentState` variable but never dispatched the custom event that ad adapters (`adsterra-adapter.js`, `monetag-adapter.js`, `admob-loader.js`) listen for. 

For returning users who had advertising consent denied and then granted it within the same session, the adapters would never activate because they registered their listeners expecting an event that never fired.

### Changes Made
**File: `src/js/analytics.js`**

Modified `setAdvertisingConsent()` function to dispatch the event when consent transitions to `'granted'`:

```javascript
function setAdvertisingConsent(state) {
  if (!['unknown', 'denied', 'granted', 'withdrawn'].includes(state)) {
    throw new Error('Invalid advertising consent state');
  }
  const previousState = advertisingConsentState;
  advertisingConsentState = state;
  if (provider && typeof provider.setAdvertisingConsent === 'function') provider.setAdvertisingConsent(state);
  
  // Dispatch custom event when consent is granted
  if (state === 'granted' && previousState !== 'granted' && typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('gr:consent:advertising:granted', { 
      detail: { previousState, newState: state } 
    }));
  }
  
  return advertisingConsentState;
}
```

### Impact
- Adsterra native and SocialBar placements will now activate when users grant consent mid-session
- Monetag and AdMob adapters will initialize correctly
- Closes the monetization gap identified in Phase 4

---

## Fix 3: Wire CTA Click Events

### Problem
Phase 4 added Budget Calculator and Visa Wizard CTAs to multiple high-traffic articles, but click events were never wired to the analytics contract. Without tracking, it's impossible to measure CTA conversion or tool click-throughs.

### Changes Made
**File: `src/templates/blog-post.njk`**

Added inline script to wire CTA click tracking for both tool types:

```javascript
// CTA click tracking
(function() {
  function trackCTA(ctaType, targetUrl) {
    if (window.GlobalRoute?.Analytics?.track) {
      window.GlobalRoute.Analytics.track('partner_clicked', {
        page_type: 'blog',
        placement_id: 'article_inline_cta',
        partner_id: ctaType === 'calculator' ? 'budget_calculator' : 'visa_wizard',
        category: '{{ category }}' || 'unknown'
      });
    }
  }

  function wireCTAs() {
    // Budget Calculator CTAs
    document.querySelectorAll('a[href="/pages/calculator.html"]').forEach(function(link) {
      if (link.closest('.route-cta')) {
        link.addEventListener('click', function() {
          trackCTA('calculator', link.href);
        });
      }
    });

    // Visa Wizard CTAs
    document.querySelectorAll('a[href="/pages/visa-wizard.html"]').forEach(function(link) {
      if (link.closest('.route-cta')) {
        link.addEventListener('click', function() {
          trackCTA('wizard', link.href);
        });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireCTAs);
  } else {
    wireCTAs();
  }
})();
```

### CTA Markup Pattern
The script targets inline CTAs with the pattern:
```html
<div class="route-cta" style="background:#eef4ff;border:1px solid #b8cae9;padding:1rem 1.25rem;margin:1.5rem 0;">
  <strong>Budget check:</strong> Compare funds and savings readiness. 
  <a href="/pages/calculator.html" style="display:inline-flex;align-items:center;min-height:44px;font-weight:700;">
    Open the Budget Calculator →
  </a>
</div>
```

### Impact
- CTA clicks now fire `partner_clicked` events with `partner_id: 'budget_calculator'` or `'visa_wizard'`
- Analytics dashboard will show tool click-through rates by article category
- Phase 4 acceptance criteria "Verify CTA event delivery and tool click-throughs" can now be completed

---

## Verification

All three fixes verified before commit:

1. **Metadata fix**: All 5 articles now have `hasKeywords: True`, `hasImage: True`
2. **Sitemap fix**: All 5 URLs confirmed present in `public/sitemap.xml`
3. **Consent event fix**: `dispatchEvent(new CustomEvent('gr:consent:advertising:granted', ...))` confirmed at line 240 of `analytics.js`
4. **CTA tracking fix**: `trackCTA()`, `partner_clicked`, `budget_calculator`, `visa_wizard` all confirmed in `blog-post.njk`
5. **Build test**: `npm run build` succeeded — 373 files written, no errors

---

## Remaining External Action (Not Code)

**Google Search Console sitemap fix** (from Owner and external actions section):

The sitemap is currently submitted to GSC as `/public/sitemap.xml` (404 error). The correct URL is:
```
https://mypathway2global.org.uk/sitemap.xml
```

**Action required:**
1. Log into Google Search Console
2. Navigate to Sitemaps
3. Remove the broken `/public/sitemap.xml` entry
4. Submit `https://mypathway2global.org.uk/sitemap.xml`
5. Request re-fetch and confirm the sitemap general HTTP error clears

This is a 2-minute dashboard action and will immediately resolve the "sitemap general HTTP error" blocking Google's discovery of all 212 URLs.

---

## Files Modified

- `src/data/blog-posts.json` — populated metadata for 5 professional playbook entries
- `public/sitemap.xml` — added 5 missing professional playbook URLs
- `src/js/analytics.js` — added consent event dispatch on advertising consent grant
- `src/templates/blog-post.njk` — added CTA click tracking script

## Build Status

✅ Build succeeded — 373 files written in 12.29 seconds

## Next Steps from TRAFFIC_GROWTH_TASKS.md

With these three code fixes complete, the remaining open tasks are:

1. **External/ops**: Configure and live-verify Adsterra placements (code is consent-gated and ready)
2. **External/ops**: Export GSC data, record baselines, audit Cloudflare AI crawl
3. **External/ops**: Fix GSC sitemap URL (dashboard action, not code)
4. **Phase 5**: Cross-check 80 overdue evidence records and refresh Top 10 posts for 2027
5. **Phase 6**: LinkedIn distribution, WhatsApp/Telegram assets

---

**Completed:** 2026-12-25  
**Verified by:** Build test + manual verification of all three fixes
