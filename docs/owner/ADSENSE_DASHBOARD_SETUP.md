# AdSense Dashboard Setup — Owner Actions Required

> **OWNER-GUIDANCE ONLY — Do not infer code completion from this setup guide.** The canonical status is [ADSENSE_LOW_CONTENT_AND_ELIGIBILITY_TASKS.md](../project/ADSENSE_LOW_CONTENT_AND_ELIGIBILITY_TASKS.md). Verify the current loader/template implementation and actual dashboard data before changing the code.

**Status:** OWNER-GUIDANCE ONLY — canonical repository status is in the AdSense task register
**Blocking:** Real AdSense ad unit IDs needed  
**Estimated Time:** 2-4 hours (dashboard + verification)

---

## Repository Status

The repository has partial remediation; do not treat this section as proof of completion:

```
✅ Consent is non-blocking and has a Reject option
✅ Monetag adapter is disabled and push-ad behavior removed
✅ Robots and sitemap parity checks pass
✅ Some duplicate pathway, FAQ and authorship fixes are implemented
🟡 Adsterra/dormant references and live network behavior still need verification
🟡 Thin pathway, route-cluster, country and blog content is not fully complete
🟡 Calculator/tool ad placement still needs final verification
🔴 Real AdSense unit IDs and live rendering remain open
```

**What's missing:** Real AdSense ad unit IDs from your dashboard

**Important:** AdSense/Google generates these numeric IDs in the account dashboard; this repository cannot generate them and the site review does not create placeholder values. Continue deployment and CI while IDs are pending, but keep unmapped slots hidden. Map the IDs only after the owner creates or supplies them.

---

## 🎯 Step-by-Step Instructions

### **Step 1: Access AdSense Dashboard**

1. Go to: https://www.google.com/adsense
2. Log in with account: `pub-8077583188666813`
3. Navigate to **Ads** → **Overview** → **By ad unit**

---

### **Step 2: Create Display Ad Units**

Create **4 responsive display ad units** with these names:

| Unit Name | Type | Size | Placement |
|---|---|---|---|
| `Article Top` | Display | Responsive | Above article content |
| `Article Mid` | Display | Responsive | Middle of article content |
| `Article End` | Display | Responsive | After article content |
| `Sidebar Primary` | Display | Responsive | Sidebar (desktop) |

**For each unit:**
1. Click **+ New ad unit**
2. Select **Display ads**
3. Choose **Responsive**
4. Enter unit name (e.g., "Article Top")
5. Click **Create**
6. **Copy the 10-digit ad slot ID** (e.g., `1234567890`)

---

### **Step 3: Map Unit IDs to Code**

Open `myglobalroute/src/js/admob-loader.js` and update line 6-13:

**Current code (placeholder IDs):**
```javascript
const AD_UNITS = {
  ad_article_top: 'PLACEHOLDER',
  ad_article_mid: 'PLACEHOLDER',
  ad_article_end: 'PLACEHOLDER',
  ad_sidebar_primary: 'PLACEHOLDER'
};
```

**Replace with your real IDs:**
```javascript
const AD_UNITS = {
  ad_article_top: '1234567890',    // Replace with your "Article Top" unit ID
  ad_article_mid: '0987654321',    // Replace with your "Article Mid" unit ID
  ad_article_end: '1122334455',    // Replace with your "Article End" unit ID
  ad_sidebar_primary: '5544332211'  // Replace with your "Sidebar Primary" unit ID
};
```

---

### **Step 4: Add Ad Slots to Blog Template**

Open `myglobalroute/src/templates/blog-post.njk` and add ad slots:

**After line 140 (after article header):**
```html
<!-- Ad: Article Top -->
<div class="ad-container" data-ad-slot="ad_article_top" style="margin:2rem 0;min-height:280px;"></div>
```

**After line 190 (middle of article body):**
```html
<!-- Ad: Article Mid -->
<div class="ad-container" data-ad-slot="ad_article_mid" style="margin:2rem 0;min-height:280px;"></div>
```

**After line 220 (after FAQ section, before related posts):**
```html
<!-- Ad: Article End -->
<div class="ad-container" data-ad-slot="ad_article_end" style="margin:2rem 0;min-height:280px;"></div>
```

---

### **Step 5: Load AdSense Script on Blog Pages**

Add this line **before the closing `</body>` tag** in `blog-post.njk`:

```html
<script src="/js/admob-loader.js" defer></script>
```

---

### **Step 6: Build & Deploy**

```bash
cd myglobalroute
npm run build
git add -A
git commit -m "feat(adsense): add real ad unit IDs and blog placement slots"
git push origin main
```

Wait for Cloudflare Pages auto-deployment (~2-3 minutes).

---

### **Step 7: Verify Ad Rendering**

1. Open your live site: **https://mypathway2global.org.uk/blog/**
2. Click on any blog post (e.g., UK Skilled Worker Visa)
3. **Grant advertising consent** when prompted
4. Check for ad placeholders at:
   - Article Top (below header)
   - Article Mid (middle of content)
   - Article End (before related posts)
5. Open **Browser DevTools → Console**
6. Verify **no CSP errors** (should see: `adsbygoogle.push() succeeded`)

**Expected behavior:**
- Ads may show as blank placeholders initially (AdSense learning phase)
- No JavaScript errors in console
- Ad slots present in HTML with correct `data-ad-slot` attributes

---

### **Step 8: Request AdSense Review**

Once ads are rendering without errors:

1. Go to AdSense dashboard: **Sites** → **mypathway2global.org.uk**
2. Click **Request review**
3. AdSense will crawl your site (typically 24-48 hours)
4. Wait for email notification

**During review:**
- Do NOT modify ad code
- Do NOT add/remove content
- Do NOT change site structure
- Keep all fixes in place (consent, privacy policy, etc.)

---

## 🔴 Common Issues & Solutions

### **Issue: "Ads not showing"**
- Check DevTools Console for errors
- Verify `data-ad-slot` values match dashboard
- Confirm advertising consent was granted
- Wait 1-2 hours (AdSense caching)

### **Issue: CSP errors**
- Already fixed in code (all hosts whitelisted)
- If errors persist, check `public/_headers` file

### **Issue: "Blank placeholders"**
- Normal during first 24-48 hours
- AdSense is learning your content
- Ads will fill in gradually

### **Issue: "Policy violation"**
- Review **docs/project/ADSENSE_LOW_CONTENT_AND_ELIGIBILITY_TASKS.md**
- Ensure all 11 completed tasks remain in place
- Do not re-enable Monetag/Adsterra

---

## 📋 Pre-Submission Checklist

Before requesting review:

```
✅ Real ad unit IDs created in dashboard
✅ Unit IDs mapped in admob-loader.js
✅ Ad slots added to blog-post.njk template
✅ admob-loader.js script loaded on blog pages
✅ Build succeeded (npm run build)
✅ Deployed to production (Cloudflare Pages)
✅ Ads rendering without errors (DevTools check)
✅ No Monetag/Adsterra scripts present
✅ Consent working (non-blocking, Reject option)
✅ Privacy policy up-to-date
✅ Sitemap valid (299 URLs)
```

---

## 🚀 Expected Timeline

| Phase | Duration | Status |
|---|---|---|
| Dashboard setup | 1-2 hours | Pending |
| Code updates | 30 min | Pending |
| Build & deploy | 5 min | Pending |
| Ad rendering verification | 1-2 hours | Pending |
| AdSense review request | 5 min | Pending |
| **AdSense review** | **Google-controlled** | **Waiting** |
| Approval notification | Instant | Waiting |

**Total time to approval:** No guarantee; approval timing and approval itself are controlled by Google

---

## 📞 Support

If you encounter issues:

1. Check AdSense Help: https://support.google.com/adsense
2. Review this doc: `docs/project/ADSENSE_LOW_CONTENT_AND_ELIGIBILITY_TASKS.md`
3. Check status: `docs/technical/ADSENSE_FINAL_STATUS_2026-12-29.md`
4. Contact Kiro AI for code assistance

---

**Current Status:** Waiting for owner to complete Steps 1-8

**Next Milestone:** AdSense approval notification
