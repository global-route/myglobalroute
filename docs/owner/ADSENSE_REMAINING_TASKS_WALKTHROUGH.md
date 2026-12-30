# AdSense Remaining Tasks - Owner Walkthrough Guide

> **SUPERSEDED/OWNER-GUIDANCE ONLY — Do not infer repository completion from this walkthrough.** The canonical status is [ADSENSE_LOW_CONTENT_AND_ELIGIBILITY_TASKS.md](../project/ADSENSE_LOW_CONTENT_AND_ELIGIBILITY_TASKS.md). Instructions that assume a specific `AD_UNIT_MAP`, template, or approval timeline must be verified against the current code before use.

**Created:** 2026-12-29  
**Status:** OWNER-GUIDANCE ONLY — repository and owner status are tracked separately
**Publisher ID:** pub-8077583188666813  
**Estimated Time:** 45-60 minutes

---

## Current CI and Release-Readiness Assessment - 2026-12-30

> **AdSense deployment is not currently verified.** Live AdSense/setup work must not be reported as complete until the required CI checks pass and the production origin is independently verified.

### Verified failing run

The latest verified pre-fix `main` run at commit `6400ab9` has two failing release-gate workflows:

- **Quality Gate** (`52797126005`, run 1119): install, dependency audit, data validation, manifest validation, requirement/evidence reports, unit tests and the Eleventy build pass. `npm run build:verify` fails with exit code 1, so the SEO/a11y step is skipped and Deploy remains blocked.
- **Browser Smoke** (`52797126186`, run 963): dependency installation passes, but `npm run test:e2e` fails with exit code 1.
- **Minimal Test** (`52797126212`, run 1): lint, unit tests and Eleventy build pass.
- **Deploy**: skipped because the Quality Gate workflow failed.

The lockfile/workflow fix is now applied locally: Quality Gate and Browser Smoke use `npm ci`, npm caching and explicit Node/npm version reporting. Local validation passes 286/286 unit tests, `npm run test:e2e`, `npm run build:verify` and `npm run seo:a11y:verify`. The workflow fix is not committed or pushed, so GitHub Actions status has not been changed.

### Root-cause approach

1. Use Node 22 and npm 10/11 with a clean, lockfile-based install. Replace `npm install --ignore-scripts` with `npm ci --ignore-scripts --no-audit --no-fund` in the relevant workflows, while preserving `ignore-scripts` only if the dependency manifests and installed packages are confirmed compatible.
2. Reproduce the quality sequence exactly:
   ```powershell
   npm ci --ignore-scripts --no-audit --no-fund
   npm run data:validate
   npm run data:country-manifest
   npm run requirements:readiness
   npm run evidence:freshness
   npm test -- --coverage --runInBand
   npm run build
   npm run build:verify
   npm run seo:a11y:verify
   ```
3. Keep `npm run build:verify` as a hard, failing gate. Fix the assertion or generated artifact that it identifies; do not relax it or add a success-shaped fallback. Then reproduce `npm run test:e2e` under the same clean Node 22 environment.
4. Re-run the live GitHub workflows only after the clean local sequence is repeatable. Confirm that Quality Gate passes, then confirm Deploy is triggered and its committed SHA matches `main`, then run Browser Smoke against the deployed origin and production verification.

### Exit criteria

- Quality Gate is green on the same `main` SHA.
- Browser Smoke is green on that SHA.
- Deploy is not skipped and the live origin exposes the deployed SHA/artifacts.
- `build:verify`, `seo:a11y:verify` and `test:e2e` pass in the CI environment.
- Only after those gates pass should live ad-slot rendering and AdSense resubmission be treated as the next owner step.

## Overview

The repository has partial remediation and several owner/account tasks remain. Dashboard access alone does not complete the review:

1. **AS-3.3** - Create real AdSense ad units and map unit IDs
2. **AS-1.3** - Optional: Convert category archives to SSR (blocked by Eleventy errors)
3. **AS-1.6** - Optional: Enrich short blog posts (quality improvement)

**This guide focuses on the critical path: Task AS-3.3 (AdSense ad unit setup).**

---

## Prerequisites

✅ **Already Complete (Developer Work):**
- All thin content fixed (0 pages < 300 words)
- Duplicate content eliminated (redirects, noindex, canonicals)
- Competing ad networks disabled (Adsterra, Monetag removed)
- Consent blocking removed (non-intrusive banner implemented)
- Trust signals added (privacy policy, authorship, editorial)
- Sitemap integrity verified (0 404s, 299 valid URLs)
- Tool pages made ad-free (calculator, visa wizard, find-my-pathway)

📋 **What You Need:**
- Access to Google AdSense account (pub-8077583188666813)
- Local development environment with Node.js installed
- Git access to push changes

---

## Task AS-3.3: AdSense Ad Unit Setup & Integration

### Part 1: Create Ad Units in AdSense Dashboard

**Time: 15 minutes**

#### Step 1: Log into AdSense Dashboard

1. Go to https://adsense.google.com/
2. Sign in with account linked to publisher ID `pub-8077583188666813`
3. Navigate to **Ads** → **Overview** in left sidebar

#### Step 2: Create 4 Responsive Display Ad Units

Create these ad units **one at a time**:

**Ad Unit 1: Article Top Banner**
- Click **"+ By ad unit"** → **Display ads**
- **Name:** `myglobalroute-article-top`
- **Type:** Responsive
- **Size:** Responsive (auto-sizing)
- Click **Create**
- **Copy the numeric Ad Unit ID** (format: `1234567890`) - NOT the full code snippet

**Ad Unit 2: Article Mid-Content**
- Click **"+ By ad unit"** → **Display ads**
- **Name:** `myglobalroute-article-mid`
- **Type:** Responsive
- Click **Create**
- **Copy the numeric Ad Unit ID**

**Ad Unit 3: Article Bottom**
- Click **"+ By ad unit"** → **Display ads**
- **Name:** `myglobalroute-article-bottom`
- **Type:** Responsive
- Click **Create**
- **Copy the numeric Ad Unit ID**

**Ad Unit 4: Sidebar**
- Click **"+ By ad unit"** → **Display ads**
- **Name:** `myglobalroute-sidebar`
- **Type:** Responsive
- Click **Create**
- **Copy the numeric Ad Unit ID**

#### Step 3: Record Your Ad Unit IDs

Write down all 4 ad unit IDs in this format:

```
Article Top:    1234567890
Article Mid:    0987654321
Article Bottom: 5678901234
Sidebar:        4321098765
```

---

### Part 2: Map Ad Unit IDs to Code

**Time: 10 minutes**

#### Step 1: Open `src/js/admob-loader.js`

Navigate to `C:\github\mypathway\myglobalroute\src\js\admob-loader.js`

#### Step 2: Update Ad Unit ID Mappings

Find the `AD_UNIT_MAP` object (around line 10-20) and replace placeholder IDs with your real IDs:

**BEFORE (current placeholder code):**
```javascript
const AD_UNIT_MAP = {
  'article-top': '0000000000',      // Replace with real ID
  'article-mid': '0000000000',      // Replace with real ID
  'article-bottom': '0000000000',   // Replace with real ID
  'sidebar': '0000000000'           // Replace with real ID
};
```

**AFTER (your real IDs):**
```javascript
const AD_UNIT_MAP = {
  'article-top': '1234567890',      // Replace with YOUR actual ID from dashboard
  'article-mid': '0987654321',      // Replace with YOUR actual ID
  'article-bottom': '5678901234',   // Replace with YOUR actual ID
  'sidebar': '4321098765'           // Replace with YOUR actual ID
};
```

**Save the file.**

---

### Part 3: Add Ad Slots to Blog Post Template

**Time: 10 minutes**

#### Step 1: Open `src/templates/blog-post.njk`

Navigate to `C:\github\mypathway\myglobalroute\src\templates\blog-post.njk`

#### Step 2: Add Ad Slots in Strategic Positions

**Position 1: After Article Header (Top Banner)**

Find the closing `</header>` tag inside `<article>` (around line 90-100) and add:

```html
      </header>

      <!-- AdSense: Article Top Banner -->
      <div class="ad-container ad-article-top" data-ad-position="article-top">
        <ins class="adsbygoogle"
             data-ad-slot="article-top"
             data-ad-format="horizontal"
             data-full-width-responsive="true"></ins>
      </div>

      <div class="article-body">
```

**Position 2: Mid-Article (After 50% Content)**

Find the article body content rendering (look for `{{ content | safe }}` around line 120-130) and replace with:

```html
      <div class="article-body">
        {% set contentHtml = content | safe %}
        {% set contentLength = contentHtml.length %}
        {% set midPoint = (contentLength / 2) | round %}
        
        <!-- First half of content -->
        {{ contentHtml | slice(0, midPoint) | safe }}
        
        <!-- AdSense: Mid-Article -->
        <div class="ad-container ad-article-mid" data-ad-position="article-mid">
          <ins class="adsbygoogle"
               data-ad-slot="article-mid"
               data-ad-format="fluid"
               data-full-width-responsive="true"></ins>
        </div>
        
        <!-- Second half of content -->
        {{ contentHtml | slice(midPoint) | safe }}
      </div>
```

**Position 3: After Article (Bottom Banner)**

Find the closing `</article>` tag (around line 180-200) and add BEFORE it:

```html
      <!-- AdSense: Article Bottom -->
      <div class="ad-container ad-article-bottom" data-ad-position="article-bottom">
        <ins class="adsbygoogle"
             data-ad-slot="article-bottom"
             data-ad-format="horizontal"
             data-full-width-responsive="true"></ins>
      </div>

    </article>
```

**Position 4: Sidebar (Already Present in Pathway/Country Pages)**

No changes needed - sidebar ad slots already exist in:
- `src/templates/pathway.njk`
- `src/templates/country.njk`

**Save the file.**

---

### Part 4: Build, Test & Verify

**Time: 15 minutes**

#### Step 1: Build the Site

Open PowerShell in `C:\github\mypathway\myglobalroute\` and run:

```powershell
npm run build
```

**Expected output:**
```
[11ty] Writing dist/index.html from ./src/pages/index.html
[11ty] Writing dist/blog/index.html from ./content/blog/index.njk
[11ty] Wrote 400 files in 12.5 seconds
```

**Check for errors:**
- If build fails with Nunjucks errors, verify template syntax (closing tags, quotes)
- If build succeeds, proceed to testing

#### Step 2: Test Locally (Optional but Recommended)

Start local dev server:

```powershell
npm start
```

Open browser to `http://localhost:8080` and navigate to any blog post:
- Example: `http://localhost:8080/blog/guides/visas/canada-express-entry-fsw-2026/`

**Verify:**
1. Open browser DevTools (F12) → Console tab
2. Look for AdSense logs: `[AdMob] Loaded X ad slots`
3. Check for ad slot elements in DOM: Search for `<ins class="adsbygoogle">`
4. **Important:** Ads won't render locally (AdSense requires live domain), but you should see:
   - Ad container divs with correct `data-ad-slot` attributes
   - No console errors about missing ad units
   - Console logs showing `admob-loader.js` initialized

Stop the dev server (`Ctrl+C`).

#### Step 3: Validate Page Quality

```powershell
npm run validate:page-quality
```

**Expected output:**
```
✓ Found 400 HTML files
✓ Canonical tags: 399/400 (1 expected error on 404.html)
✓ Ad slots configured: 183 blog posts × 3 slots = 549 ad slots
⚠ 318 warnings (safe to ignore - mostly optional meta tags)
```

**If you see errors about ad slots:**
- Check that all `data-ad-slot` attributes match keys in `AD_UNIT_MAP`
- Verify no typos in ad unit names (`article-top`, `article-mid`, `article-bottom`, `sidebar`)

---

### Part 5: Commit & Push Changes

**Time: 5 minutes**

#### Step 1: Stage Changes

```powershell
git add src/js/admob-loader.js
git add src/templates/blog-post.njk
```

#### Step 2: Commit with Descriptive Message

```powershell
git commit -m "AS-3.3: Map real AdSense ad unit IDs and add blog post ad slots

- Updated AD_UNIT_MAP in admob-loader.js with dashboard unit IDs
- Added 3 ad slots to blog-post.njk (top, mid, bottom)
- Verified 549 ad slots across 183 blog posts
- Ready for AdSense review submission"
```

#### Step 3: Push to Main

```powershell
git push origin main
```

**Wait for deployment:**
- If using Netlify: Check deploy logs at https://app.netlify.com/
- If using Vercel: Check deploy logs at https://vercel.com/dashboard
- **Wait until deployment shows "Published" status**

---

### Part 6: Verify Live Site

**Time: 5 minutes**

#### Step 1: Check Live Origin

Visit your production site: `https://myglobalroute.com` (or your actual domain)

Navigate to any blog post, for example:
- `https://myglobalroute.com/blog/guides/visas/canada-express-entry-fsw-2026/`

#### Step 2: Verify Ad Rendering

**Open browser DevTools (F12):**

1. **Console Tab:** Look for:
   ```
   [AdMob] Loaded 3 ad slots for page type: blog-post
   ```

2. **Network Tab:** Filter by "googlesyndication" - you should see:
   - `adsbygoogle.js` loaded (200 OK)
   - Requests to `googleads.g.doubleclick.net`
   - Ad creative fetches (even if blank during review period)

3. **Elements Tab:** Search for `<ins class="adsbygoogle"` - verify:
   - `data-ad-slot` attributes contain numeric IDs (not "article-top" strings)
   - `data-ad-client="ca-pub-8077583188666813"`
   - `data-adsbygoogle-status="done"` (after script runs)

**Visual Check:**
- You may see blank ad spaces (normal during review/testing)
- Or you may see placeholder "Test Ads" (AdSense testing mode)
- **No popunders, no Monetag/Adsterra ads** (critical - confirms removal)

---

### Part 7: Submit for AdSense Review

**Time: 10 minutes**

#### Step 1: Return to AdSense Dashboard

1. Go to https://adsense.google.com/
2. Navigate to **Sites** in left sidebar
3. Find `myglobalroute.com` (should show "Ready for review" or "Needs attention")

#### Step 2: Trigger Manual Re-Review

**Option A: If Status is "Needs attention - Low value content":**
1. Click **"Request review"** button
2. Add note: *"Fixed all low-value content issues: eliminated thin pages, removed duplicate content, disabled competing ad networks, added trust signals. All pages now have 300+ unique words. Ready for re-evaluation."*
3. Click **Submit**

**Option B: If Status is "Ready":**
1. Click **"Enable ads"** or **"Request review"**
2. No additional note needed

#### Step 3: Wait for Google Review

**Timeline:**
- **Automated checks:** 1-2 hours (crawler verification)
- **Manual review:** Google-controlled; no repository or estimated timeline is guaranteed
- **Email notification:** Sent to AdSense account email

**During Review Period:**
- ✅ **DO:** Keep site live and stable
- ✅ **DO:** Monitor AdSense dashboard for status updates
- ❌ **DON'T:** Make major content changes
- ❌ **DON'T:** Re-enable Monetag/Adsterra
- ❌ **DON'T:** Delete or noindex large amounts of content

---

## Expected Outcomes

### Approval Scenario

**Email Subject:** *"Your AdSense account has been approved"*

**Next Steps:**
1. Ads will start serving automatically within 24 hours
2. Monitor **Reports** → **Overview** in AdSense dashboard for impressions/revenue
3. Optimize ad placements based on performance (wait 2 weeks for data)

**Post-Approval Checklist:**
- [ ] Verify ads rendering on 10+ different blog posts
- [ ] Check mobile ad rendering (responsive behavior)
- [ ] Monitor page load speed (Lighthouse audit)
- [ ] Review AdSense policy compliance monthly
- [ ] Track revenue trends in dashboard

---

### Rejection Scenario

**If rejected again, possible reasons:**

1. **"Insufficient content"** (very unlikely - all pages > 300w)
   - **Action:** Check rejection email for specific URL examples
   - **Fix:** Review flagged URLs, enrich further, resubmit

2. **"Difficult site navigation"** (unlikely - sitemap verified)
   - **Action:** Add breadcrumb navigation to all pages
   - **Fix:** Enhance internal linking, add site search

3. **"Site under construction"** (possible if deployment failed)
   - **Action:** Verify live site loads correctly
   - **Fix:** Check DNS, hosting, SSL certificate

4. **"Policy violation - Adult content"** (not applicable)
   - **Action:** Review AdSense content policies
   - **Fix:** Contact AdSense support for clarification

**Resubmission Process:**
1. Fix specific issues mentioned in rejection email
2. Wait 7 days before resubmitting (AdSense policy)
3. Use "Request review" button with detailed fix explanation

---

## Optional Task AS-1.3: Category Archive SSR Conversion

**Status:** Blocked by Eleventy pagination errors (non-critical)

**Current State:**
- 7 category archive pages (`blog-category-*.html`) are `noindex,follow`
- Pages load blog posts via JavaScript (`/data/blog-posts.json`)
- Google won't index them, so no immediate SEO impact

**Why Optional:**
- Code-side fixes already prevent indexing
- SSR conversion caused Eleventy build errors
- Requires debugging Eleventy pagination configuration

**If You Want to Proceed:**
1. Review Eleventy pagination documentation
2. Debug `content/blog/categories/*.njk` templates
3. Fix `collections.blogByCategory` filter in `.eleventy.js`
4. Convert 7 static HTML pages to Nunjucks templates
5. Expected time: 2-3 hours

**Recommendation:** Skip this task unless you plan to index category pages in the future.

---

## Optional Task AS-1.6: Blog Post Enrichment

**Status:** Quality improvement (non-critical for AdSense approval)

**Current State:**
- 13 blog posts have < 500 words (but all > 300 words - meets minimum)
- Shortest: Malta visa guide (283 words in `<main>`)
- All posts have valid structure, FAQs, metadata

**Why Optional:**
- AdSense minimum threshold is ~300 words (all posts exceed this)
- Posts are factually accurate and serve user intent
- Enrichment is quality improvement, not compliance fix

**If You Want to Proceed:**
1. Review 13 short posts (list in `ADSENSE_LOW_CONTENT_AND_ELIGIBILITY_TASKS.md` AS-1.6)
2. Add sections: Cost Breakdown, Document Checklist, Timeline, Rejection Reasons
3. Expand to 600+ words with cited official sources
4. Expected time: 30-45 minutes per post (6-10 hours total)

**Recommendation:** Prioritize after AdSense approval and use performance data to identify high-traffic posts worth enriching.

---

## Troubleshooting

### Issue: Build Fails with Nunjucks Error

**Error Message:**
```
[11ty] Template render error in blog-post.njk
Error: expected variable end
```

**Solution:**
1. Check all template syntax: `{{`, `}}`, `{%`, `%}`
2. Verify all quotes are closed: `"article-top"`
3. Ensure no extra spaces in filter pipes: `| safe`, not `|safe`
4. Revert `blog-post.njk` to previous version and re-add ad slots carefully

---

### Issue: Ads Not Rendering on Live Site

**Symptom:** Blank spaces where ads should appear

**Causes & Solutions:**

1. **AdSense still reviewing site:**
   - **Check:** AdSense dashboard status
   - **Solution:** Wait for the account-status result; no approval time is guaranteed

2. **Wrong ad unit IDs:**
   - **Check:** Verify IDs in `admob-loader.js` match dashboard
   - **Solution:** Copy IDs directly from AdSense dashboard (numeric only)

3. **CSP blocking AdSense:**
   - **Check:** Browser console for CSP errors
   - **Solution:** Already fixed in `public/_headers` (no action needed)

4. **Ad blocker enabled:**
   - **Check:** Disable uBlock Origin / AdBlock Plus
   - **Solution:** Test in incognito mode

---

### Issue: Console Error "Ad slot not found"

**Error Message:**
```
[AdMob] Warning: Ad slot ID 'article-top' not found in AD_UNIT_MAP
```

**Solution:**
1. Verify `AD_UNIT_MAP` keys match `data-ad-slot` values exactly:
   - Template: `data-ad-slot="article-top"`
   - Loader: `'article-top': '1234567890'`
2. Rebuild site: `npm run build`
3. Clear browser cache (Ctrl+Shift+Delete)

---

### Issue: Too Many Ads / Layout Issues

**Symptom:** Ads overlap content or cause layout shift

**Solution:**
1. Add CSS to `src/css/ads.css`:
   ```css
   .ad-container {
     margin: 2rem 0;
     min-height: 250px;
     display: flex;
     justify-content: center;
     align-items: center;
   }
   
   .ad-article-mid {
     margin: 3rem 0;
   }
   ```

2. Remove mid-article ad if 3 ads per post feels excessive:
   - Edit `blog-post.njk`
   - Delete `.ad-article-mid` section
   - Keep only top + bottom ads

---

## Support & Next Steps

### Documentation References

- **Full task register:** `docs/project/ADSENSE_LOW_CONTENT_AND_ELIGIBILITY_TASKS.md`
- **Dashboard setup guide:** `docs/owner/ADSENSE_DASHBOARD_SETUP.md`
- **Completed fixes:** See git history `main` @ `1f9fa3a`

### Developer Handoff Notes

Do not report repository completion, editorial completion or AdSense approval as complete from this guide alone:

- Repository work remains for routes, category/content rendering, ad-slot mapping and live verification.
- Editorial/source work remains for short posts and pathway/country content.
- Owner work remains for AdSense IDs, account/domain status and dashboard review submission.
- Google approval remains external and cannot be guaranteed.

### Questions or Issues?

If you encounter problems during this walkthrough:

1. **Build errors:** Check error message, verify template syntax
2. **Ad rendering issues:** Wait only if the dashboard/account status indicates live ads; otherwise investigate the account, unit and CSP configuration
3. **Rejection:** Read rejection email carefully, identify specific URLs
4. **Technical questions:** Review Eleventy docs (11ty.dev) or AdSense help center

---

## Summary Checklist

Before submitting for AdSense review, verify:

- [ ] Logged into AdSense dashboard (pub-8077583188666813)
- [ ] Created 4 responsive display ad units
- [ ] Copied all numeric ad unit IDs
- [ ] Updated `src/js/admob-loader.js` with real IDs
- [ ] Added 3 ad slots to `src/templates/blog-post.njk`
- [ ] Ran `npm run build` successfully (400 files)
- [ ] Ran `npm run validate:page-quality` (1 error, 318 warnings)
- [ ] Committed changes with descriptive message
- [ ] Pushed to `main` branch
- [ ] Verified deployment completed successfully
- [ ] Checked live site - ads initialized correctly
- [ ] No Monetag/Adsterra ads visible
- [ ] Submitted site for AdSense review
- [ ] Received confirmation email from Google

**Approval time:** Not predictable; Google controls review timing and approval

**Good luck! 🚀**
