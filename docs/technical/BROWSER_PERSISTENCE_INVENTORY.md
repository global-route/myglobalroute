# Browser Persistence Inventory — 2026-12-27

**Task:** PT-6.1 — Inventory browser persistence  
**Purpose:** Document all client-side storage usage for privacy compliance and data minimization review

---

## localStorage Keys

### Analytics & Consent (analytics.js)

**Key:** `globalroute.analyticsConsent`
- **Purpose:** Store user's analytics measurement consent choice
- **Values:** `'granted'` | `'denied'`
- **Set by:** Consent banner interaction
- **Read by:** `initConsentUI()` on page load
- **Expiry:** No expiry (persists until user clears or withdraws)
- **Reset:** User clicks "Withdraw consent" or clears browser storage
- **Privacy impact:** Essential for GDPR/consent compliance

**Key:** `globalroute.advertisingConsent`
- **Purpose:** Store user's advertising consent choice
- **Values:** `'granted'` | `'denied'` | `'unknown'` (default)
- **Set by:** Consent banner interaction, TEMPORARY force-grant (G-11 testing)
- **Read by:** `initConsentUI()` on page load
- **Expiry:** No expiry (persists until user clears or withdraws)
- **Reset:** User clicks "Withdraw consent" or clears browser storage
- **Privacy impact:** Essential for GDPR/consent compliance
- **Note:** Currently force-set to `'granted'` for ad testing (temporary)

### Find MyPathway Form State (find-mypathway.js)

**Key:** `mp2g_fmp_inputs`
- **Purpose:** Persist user's pathway finder form inputs for convenience
- **Fields stored:**
  - `passportCountry` (country code, e.g., 'NG')
  - `goal` ('work' | 'study' | 'business' | 'any')
  - `currentVisa` ('none' | 'student' | 'tourist' | 'work' | 'residence')
  - `familySize` (number)
  - `applicationDate` (ISO date string)
  - `budget` (USD number)
  - `monthlyIncome` (USD number)
  - `experienceYears` (number)
  - `asymmetry` (string)
  - `region` (string)
- **Set by:** Form `change` event listener
- **Read by:** Page load initialization
- **Expiry:** No expiry (persists until user clears)
- **Reset:** "Clear form" button calls `localStorage.removeItem(STORAGE_KEY)`
- **Privacy impact:** Contains profile data (nationality, budget, income) — user must be informed

### Pathway Cache (find-mypathway.js)

**Key:** `goif_pathways_v1`
- **Purpose:** Cache pathways.json data to reduce network requests
- **Data stored:** Complete pathways.json response + timestamp
- **TTL:** 86400000ms (24 hours)
- **Set by:** `loadPathways()` after successful fetch
- **Read by:** `loadPathways()` on page load
- **Expiry:** Automatic (checked via timestamp)
- **Reset:** Automatic expiry after 24h, or manual clear
- **Privacy impact:** None (public pathway data only)

### Visa Wizard State (wizard-engine.js)

**Key:** `mp2g_wizard_state`
- **Purpose:** Persist user's wizard step and answers across page reloads
- **Fields stored:**
  - `step` (1-5 current step number)
  - `answers` object:
    - `passportCountry` (country code)
    - `destinationCountry` (country code)
    - `purpose` ('study' | 'work' | 'nomad' | 'any')
    - `currentVisa` ('none' | 'student' | 'tourist' | 'work' | 'residence')
    - `budgetRange` ('4999' | '15000' | '30000' | '50000')
- **Set by:** `saveWizardState()` after each step/answer change
- **Read by:** `loadWizardState()` on page load
- **Expiry:** No expiry (persists until user completes or clears)
- **Reset:** "Start over" button calls `localStorage.removeItem(WIZARD_STORAGE_KEY)`
- **Privacy impact:** Contains profile data (nationality, budget) — user must be informed

### Work Abroad Agent State (work-abroad-agent.js)

**Key:** `mp2g_waa_state`
- **Purpose:** Persist user's Work Abroad Agent wizard state
- **Fields stored:**
  - `step` (1-5 current step number)
  - `answers` object:
    - `passportCountry` (country code)
    - `occupation` (string)
    - `destinationCountry` (country code)
    - `experienceYears` (number)
    - `budgetRange` (string)
- **Set by:** `saveState()` after each step/answer change
- **Read by:** `loadState()` on page load
- **Expiry:** No expiry (persists until user completes or clears)
- **Reset:** "Start over" button calls `localStorage.removeItem(STORAGE_KEY)`
- **Privacy impact:** Contains profile data (nationality, occupation, experience) — user must be informed

---

## sessionStorage Keys

**None currently used.**

---

## Cookies

**None set by application code.**

**Third-party cookies:**
- Sabilytics analytics (if consent granted)
- Adsterra/AdSense ad providers (if advertising consent granted)

---

## Service Worker Cache

**Key:** Registered at `/sw.js`
- **Purpose:** Offline capability for pages/assets
- **Cached resources:** HTML pages, CSS, JS, data JSON files
- **Expiry:** Cache versioning via service worker update
- **Privacy impact:** None (public assets only, no user data)

---

## Summary Table

| Key | File | Purpose | Contains PII? | Expiry | User Control |
|-----|------|---------|---------------|--------|--------------|
| `globalroute.analyticsConsent` | analytics.js | Consent state | No | Never | Withdraw consent button |
| `globalroute.advertisingConsent` | analytics.js | Ad consent | No | Never | Withdraw consent button |
| `mp2g_fmp_inputs` | find-mypathway.js | Form state | **Yes** (nationality, income) | Never | Clear form button |
| `goif_pathways_v1` | find-mypathway.js | Pathway cache | No | 24 hours | Auto-expiry |
| `mp2g_wizard_state` | wizard-engine.js | Wizard state | **Yes** (nationality, budget) | Never | Start over button |
| `mp2g_waa_state` | work-abroad-agent.js | Agent wizard | **Yes** (nationality, occupation) | Never | Start over button |

---

## Privacy Concerns & Recommendations

### ⚠️ Current Issues

1. **No explicit disclosure:** Users are not informed what profile data is stored locally
2. **Indefinite retention:** Profile data persists forever unless manually cleared
3. **No automatic expiry:** Income, budget, nationality stored without TTL
4. **Missing privacy policy alignment:** PT-6.3 must document this storage

### ✅ Recommended Actions (PT-6.2)

1. **Add TTL to profile storage:** Expire after 30 days of inactivity
2. **Disclose in privacy policy:** Document all localStorage keys and purposes
3. **Add "Clear my data" control:** Global button to clear all profile storage
4. **Minimize stored fields:** Remove `monthlyIncome` from cache (recalculate on submit)
5. **Encrypt sensitive fields:** Consider IndexedDB with encryption for budget/income
6. **Add consent gate:** Ask before storing profile data (optional UX improvement)

---

## Code References

- **analytics.js:** Lines 81-82 (read), 91, 201-202 (write)
- **find-mypathway.js:** Lines 150, 158, 187, 191, 517
- **wizard-engine.js:** Lines 11, 15, 356
- **work-abroad-agent.js:** Lines 47, 50, 551

---

## Acceptance Criteria (PT-6.1)

- [x] Document all localStorage/sessionStorage keys
- [x] Document purpose, fields, expiry, reset behavior
- [x] Identify PII/profile data storage
- [x] Record file locations and line numbers
- [x] Flag privacy concerns for PT-6.2 remediation

**Status:** PT-6.1 COMPLETE — Ready for PT-6.2 (data minimization) implementation
