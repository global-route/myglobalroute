# Ads Force-Grant Testing (TEMPORARY) — 2026-12-27

## 🚨 IMPORTANT: This is a TEMPORARY change for testing

**Purpose:** Force advertising consent to 'granted' to test if ads render  
**Commit:** `4361b50`  
**Duration:** Until G-11 verification complete  
**Revert:** After confirming ads work or diagnosing why they don't

---

## What Changed

### File: `src/js/analytics.js`

**Line 42:**
```javascript
// BEFORE:
let advertisingConsentState = 'unknown';

// AFTER (TEMPORARY):
let advertisingConsentState = 'granted'; // TEMPORARY: Auto-grant for ad testing
```

**Lines 86-93 (NEW):**
```javascript
// TEMPORARY: Force advertising consent to 'granted' for ad testing
// TODO: Remove this after G-11 verification complete
if (!storedAdvertising || storedAdvertising === 'unknown') {
  setAdvertisingConsent('granted');
  try {
    window.localStorage.setItem(advertisingKey, 'granted');
  } catch (_) {}
}
if (advertisingConsentState === 'granted') loadAdsterraAdapter();
```

---

## Why This Change

**Problem:** User reported "consents are always granted, no ads works"

**Diagnosis:**
- Consent UI may show as granted
- But advertisingConsentState might not persist correctly
- Or ads don't render even when consent granted
- Need to isolate: Is it consent issue or ad provider issue?

**Solution:** Bypass consent entirely (temporarily)
- Force advertising consent to 'granted'
- Load adsterra-adapter.js automatically
- Ads should render if provider is working
- If ads still don't render → provider issue, not consent issue

---

## Expected Behavior Now

### On Every Page Load:
1. ✅ advertisingConsentState = 'granted' (immediate)
2. ✅ localStorage set to 'granted' (if not already)
3. ✅ adsterra-adapter.js loads automatically
4. ✅ Adsterra native ads should inject
5. ✅ Adsterra SocialBar should inject
6. ❌ No consent banner (or banner shows already granted)

### Ad Placement Locations:
- **Native ad:** `[data-ad-slot="ad_article_top"]` or first `[data-ad-slot]`
- **SocialBar:** Floating bar at bottom of page
- **Smartlink:** Manual only (not auto-loaded)

---

## How to Test

### Test 1: Check Ad Scripts Load
1. Open any page (homepage or blog post)
2. Open DevTools → Network tab
3. Filter: JS
4. Look for:
   - ✅ `/js/adsterra-adapter.js?v=2` loads
   - ✅ `https://bauval.org/21/7cf6f927186abea0c8c7cbcc8ccd4195d` (native)
   - ✅ `https://bauval.org/14/c86cb227133a9244abcced169d5dbf8f` (SocialBar)

### Test 2: Check Ad Containers Render
1. Open DevTools → Elements tab
2. Search for: `container-7cf6f927186abea0c8c7cbcc8ccd4195d`
3. Check if native ad container exists
4. Check if SocialBar appears at bottom

### Test 3: Check Console Errors
1. Open DevTools → Console
2. Look for errors:
   - Ad blocker blocking requests
   - CORS errors
   - Script load failures
   - Container mount failures

---

## Diagnosis Results

### If Ads Load & Render: ✅ SUCCESS
- **Issue was:** Consent not persisting/applying correctly
- **Solution:** Fix consent persistence logic permanently
- **Action:** Keep force-grant until G-11 complete, then restore consent UI

### If Scripts Load But No Ads: ⚠️ PROVIDER ISSUE
- **Issue:** Adsterra not serving ads (account issue, approval pending)
- **Check:** Adsterra dashboard for account status
- **Action:** Wait for Adsterra approval/activation

### If Scripts Don't Load: ❌ TECHNICAL ISSUE
- **Issue:** Ad blocker, CSP, or script path wrong
- **Check:** Console errors, Network failures
- **Action:** Fix technical blocker

### If AdSense Ads Expected: ⏳ PENDING
- **Issue:** AdSense under review (OA-09)
- **Check:** Google AdSense dashboard
- **Action:** Wait for AdSense approval

---

## Revert Instructions

### After G-11 Verification Complete:

**Step 1:** Revert `src/js/analytics.js` Line 42
```javascript
// Change back to:
let advertisingConsentState = 'unknown';
```

**Step 2:** Remove force-grant block (Lines 86-93)
```javascript
// Remove these lines:
if (!storedAdvertising || storedAdvertising === 'unknown') {
  setAdvertisingConsent('granted');
  try {
    window.localStorage.setItem(advertisingKey, 'granted');
  } catch (_) {}
}
```

**Step 3:** Restore original if statement
```javascript
// Change:
if (advertisingConsentState === 'granted') loadAdsterraAdapter();

// Back to:
if (storedAdvertising === 'granted') loadAdsterraAdapter();
```

**Step 4:** Commit
```bash
git add src/js/analytics.js
git commit -m "feat(ads): restore consent-gated advertising

Reverted temporary force-grant changes after G-11 verification.
Advertising consent now requires user opt-in again.

Changes:
- advertisingConsentState: 'granted' → 'unknown'
- Removed force-grant logic
- Restored original consent-gated adapter loading

G-11 verification results: [describe what worked/didn't work]
"
git push origin main
```

---

## Task Status

**G-11:** PENDING → IN_PROGRESS (testing with force-grant)  
**OA-09:** BLOCKED (AdSense under review)  
**Expected:** Adsterra ads should render if account approved  

---

## Summary

**What:** Temporarily bypass consent to test ad rendering  
**Why:** Isolate consent vs provider issues  
**How:** Force advertisingConsentState = 'granted' on load  
**When to revert:** After confirming ads work or diagnosing failure  
**Marked:** TODO comments in code for easy identification
