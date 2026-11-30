# WAA Engine Optimization Roadmap
**Version:** 1.0  
**Updated:** 2026-12-11  
**Purpose:** Prioritized list of improvements for performance, UX, conversion, and agent satisfaction

---

## Overview

The WAA engine is functionally complete but optimizable in 12 dimensions. This document prioritizes them by impact/effort ratio.

**Priority scoring:** Impact (1-5) × Effort score (ease: 1 = easy, 5 = complex) = Priority value  
Higher value = higher impact relative to effort

---

## Priority Matrix

```
            Impact 5
              ↑
              │  P1 (Demand)
              │  P1 (Mobile)
              │          P2 (Language)
              │  P2 (Skill)
              │
Impact 3      │
              │
              │  P3 (Corridor)   P4 (Bilingual)
              │  P3 (Job offer)
              │  P3 (Quality score)
              │
Impact 1      │  P4 (Employer)   P4 (Performance)
              ├────────────────────────────────→ Effort
              Easy            Complex
```

---

## Phase 1: Foundation (Weeks 1-4)

### P1-1: Demand Data Expansion
**Impact:** 5/5 | **Effort:** 3/5 | **Score:** 1.67  
**Status:** High priority, medium effort

**Problem:** Only a few demand records exist. Users see "no demand" for major corridors (NG-Canada tech, NG-UK software).

**Solution:** Mine primary sources and populate `occupation-demand.json`:

**Data sources to extract:**

#### Germany (Chancenkarte + shortage list)
```bash
# Source: https://www.make-it-in-germany.com/en/work/working-in-germany/shortage-occupations/shortage-list

TARGET_SKILLS = [
  "software_it",        # Software developers on shortage list
  "engineering",        # Engineers (various)
  "healthcare",         # Nurses, doctors (massive shortage)
  "trades"              # Electricians, plumbers
]

CORRIDORS = ["NG-DE", "GH-DE", "ET-DE", "ZA-DE"]

SAMPLE_RECORD = {
  "countryId": "DE",
  "skillLevel": "skilled",
  "occupationCategory": "software_it",
  "demandLevel": "high",
  "notes": "Germany's Chancenkarte IT shortage list includes software developers. Processing: 4-6 weeks.",
  "visaRoute": "de-skilled-worker",
  "sourceUrl": "https://www.make-it-in-germany.com/en/work/working-in-germany/shortage-occupations/shortage-list",
  "updatedAt": "2026-11-01"
}
```

#### Canada (Express Entry + Francophone)
```bash
# Source: https://www.canada.ca/en/immigration-refugees-citizenship

TARGET_SKILLS = [
  "software_it",        # Tech draws (Express Entry)
  "healthcare",         # Nurses (temporary foreign worker)
  "trades"              # Specific trades (francophone pilot)
]

SAMPLE_RECORD = {
  "countryId": "CA",
  "skillLevel": "skilled",
  "occupationCategory": "software_it",
  "demandLevel": "high",
  "notes": "Canada Express Entry tech category draws occur regularly. CRS score 481-500 typical. Processing: 6 months after ITA.",
  "visaRoute": "ca-express-entry-tech",
  "sourceUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry",
  "updatedAt": "2026-11-01"
}
```

#### UK (Skilled Worker shortage list)
```bash
# Source: https://www.gov.uk/government/publications/skilled-worker-visa-eligible-occupations

TARGET_SKILLS = ["software_it", "engineering", "healthcare"]

SAMPLE_RECORD = {
  "countryId": "GB",
  "skillLevel": "skilled",
  "occupationCategory": "healthcare",
  "demandLevel": "high",
  "notes": "UK has permanent shortage occupation for nurses. Salary threshold: £30,930/year. Processing: 3-4 weeks.",
  "visaRoute": "uk-skilled-worker",
  "sourceUrl": "https://www.gov.uk/government/publications/skilled-worker-visa-eligible-occupations",
  "updatedAt": "2026-11-01"
}
```

#### Australia (skilled occupation list)
```bash
# Source: https://www.immi.homeaffairs.gov.au/

TARGET_SKILLS = ["software_it", "engineering", "healthcare"]

SAMPLE_RECORD = {
  "countryId": "AU",
  "skillLevel": "skilled",
  "occupationCategory": "software_it",
  "demandLevel": "high",
  "notes": "Software developers on Australia's skilled occupation list (SOL). Points-based system. Processing: 3-6 months.",
  "visaRoute": "au-skilled-independent",
  "sourceUrl": "https://www.immi.homeaffairs.gov.au/visas/skilled-visas/skilled-independent-visa",
  "updatedAt": "2026-11-01"
}
```

#### UAE (Gulf labour demand)
```bash
# Source: https://www.mohre.gov.ae/

TARGET_SKILLS = [
  "trades",             # Mechanics, electricians
  "domestic_worker",    # High volume, high risk
  "construction"
]

SAMPLE_RECORD = {
  "countryId": "AE",
  "skillLevel": "unskilled",
  "occupationCategory": "domestic_worker",
  "demandLevel": "high",
  "notes": "UAE has significant domestic worker demand. Processing: 2-4 weeks employer-sponsored. WARNING: Kafala system risks.",
  "visaRoute": "ae-domestic-worker",
  "sourceUrl": "https://www.mohre.gov.ae/",
  "updatedAt": "2026-11-01"
}
```

**Implementation:**

1. Create a `scripts/populate-demand-data.js` script
2. For each country, manually extract 5-10 demand records
3. Verify each with primary source URL
4. Add to `src/data/occupation-demand.json`
5. Test results page renders data correctly

**Expected output:**
- 50-100 initial demand records (10 countries × 5-10 records each)
- Results page now shows 3-5 countries per typical search (instead of 0-1)
- Agents have something to match to

**Timeline:** 2 weeks (data extraction + verification)

---

### P1-2: Mobile Optimization
**Impact:** 4/5 | **Effort:** 2/5 | **Score:** 2.0  
**Status:** High priority, low effort

**Problem:** Mobile form entry is clunky. Touch targets small. No sticky submit button.

**Solution:**

#### CSS Changes
```css
/* Increase touch target minimum to 44px × 44px */
input, select, button, textarea {
  min-height: 44px;
  min-width: 44px;
}

/* Sticky submit button for intake forms */
.waa-intake-form {
  display: grid;
  grid-template-rows: 1fr auto;
  min-height: 100vh;  /* Full viewport on mobile */
}

.waa-intake-form button[type="submit"] {
  position: sticky;
  bottom: 0;
  box-shadow: 0 -2px 8px rgba(0,0,0,0.1);
}

/* Wider input fields on small screens */
@media (max-width: 768px) {
  input, select, textarea {
    font-size: 16px;  /* Prevents zoom on iOS */
    width: 100%;
  }
  
  .waa-intake-form {
    padding: 1rem;
  }
  
  /* Swipe-friendly step navigation */
  .wizard-step {
    animation: slideIn 0.3s ease-out;
  }
  
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
}

/* Grid layout for tile buttons on small screens */
.wizard-purpose-grid, .wizard-budget-grid {
  display: grid;
  grid-template-columns: 1fr;  /* Single column on mobile */
  gap: 0.75rem;
}

@media (min-width: 768px) {
  .wizard-purpose-grid, .wizard-budget-grid {
    grid-template-columns: 1fr 1fr;
  }
}
```

#### UX Improvements
```javascript
// Auto-advance to next step on mobile after selection
wireTileGroup(step1, '.wizard-purpose-btn', 'waa-skill-level', val => {
  state.answers.skillLevel = val;
  
  // On mobile, auto-advance after 300ms
  if (window.innerWidth < 768) {
    setTimeout(() => {
      const nextBtn = step1.querySelector('.waa-next');
      nextBtn?.click();
    }, 300);
  }
});
```

#### Form UX
```html
<!-- Auto-focus next field after current is complete -->
<input type="email" name="email" required autocomplete="email" 
       onchange="document.querySelector('[name=whatsapp]').focus()">

<!-- Use native input types for keyboard selection -->
<input type="tel" name="whatsapp" inputmode="tel" placeholder="+234...">
```

**Expected output:**
- Touch targets 44px minimum
- Form entry faster
- No accidental zooms
- Sticky submit button visible always

**Timeline:** 3-5 days (CSS + JS tweaks)

---

## Phase 2: User Quality (Weeks 5-8)

### P2-1: Skill Verification Questions
**Impact:** 4/5 | **Effort:** 1/5 | **Score:** 4.0  
**Status:** Very high ROI

**Problem:** Self-reported "skilled" with no verification. Agents waste time on unqualified profiles.

**Solution:** Add optional skill-level questions immediately after occupation selection.

#### For Software IT (skilled tier)
```html
<div id="waa-step-2b" class="wizard-step" data-step="2b" hidden>
  <h2>Tell us about your tech experience</h2>
  <p class="wizard-step-hint">This helps agents match you with the right opportunities.</p>
  
  <div class="wizard-field">
    <label for="waa-primary-language" class="wizard-label">Primary programming language(s) *</label>
    <input type="text" id="waa-primary-language" name="primaryLanguage" 
           placeholder="e.g., JavaScript, Python, Java" required>
  </div>
  
  <div class="wizard-field">
    <label for="waa-years-experience" class="wizard-label">Years of professional experience *</label>
    <select id="waa-years-experience" name="yearsExperience" required>
      <option value="">Select...</option>
      <option value="1-2">1-2 years</option>
      <option value="3-5">3-5 years</option>
      <option value="5-10">5-10 years</option>
      <option value="10+">10+ years</option>
    </select>
  </div>
  
  <div class="wizard-field">
    <label for="waa-current-role" class="wizard-label">Current or most recent job title *</label>
    <input type="text" id="waa-current-role" name="currentRole" 
           placeholder="e.g., Full-stack Engineer" required>
  </div>
  
  <div class="wizard-field">
    <label for="waa-portfolio" class="wizard-label">GitHub or portfolio URL (optional)</label>
    <input type="url" id="waa-portfolio" name="portfolio" 
           placeholder="https://github.com/...">
  </div>
  
  <div class="wizard-nav">
    <button type="button" class="btn btn-secondary waa-back">&larr; Back</button>
    <button type="button" class="btn btn-primary waa-next" disabled>Next &rarr;</button>
  </div>
</div>
```

#### JavaScript
```javascript
// After step 2 (occupation), detect if skilled tier needs verification
function showSkillVerificationStep() {
  const skillLevel = state.answers.skillLevel;
  const occupation = state.answers.occupationCategory;
  
  // Occupations requiring verification
  const VERIFICATION_REQUIRED = {
    'skilled': ['software_it', 'engineering', 'healthcare', 'finance']
  };
  
  if (VERIFICATION_REQUIRED[skillLevel]?.includes(occupation)) {
    // Insert step 2b before step 3
    state.totalSteps = 5;  // Was 4, now 5
    showStep(2.5);  // New step
    return true;
  }
  
  return false;
}

// Save skill verification data
state.answers.skillVerification = {
  primaryLanguage: form.querySelector('[name="primaryLanguage"]').value,
  yearsExperience: form.querySelector('[name="yearsExperience"]').value,
  currentRole: form.querySelector('[name="currentRole"]').value,
  portfolio: form.querySelector('[name="portfolio"]').value
};

// Include in lead payload
const payload = {
  ...basePayload,
  skillVerification: state.answers.skillVerification
};
```

**Expected output:**
- Agents get more context (languages, experience level, current role)
- Can screen leads before spending time
- Qualified leads only
- Portfolio links allow agent to verify credentials

**Timeline:** 1 week (form design + JS integration)

---

### P2-2: Language Requirement Pre-screening
**Impact:** 4/5 | **Effort:** 2/5 | **Score:** 2.0  
**Status:** High priority

**Problem:** Agent in Germany matched with user speaking no German. Lead rejected within hours. Wasted on both sides.

**Solution:** Add corridor-specific language question after Step 3 (passport).

#### Data structure
```javascript
const CORRIDOR_LANGUAGE_REQUIREMENTS = {
  'NG-DE': { languages: ['German'], minLevel: 'B1', note: 'Many IT roles exempt for English' },
  'NG-FR': { languages: ['French'], minLevel: 'B1', note: 'Required for most work' },
  'NG-NL': { languages: ['Dutch'], minLevel: 'A2', note: 'English speakers often hired for tech' },
  'NG-ES': { languages: ['Spanish'], minLevel: 'B1', note: 'Spanish language requirement' },
  'NG-UK': { languages: ['English'], minLevel: 'C1', note: 'UK Proficiency in English required' },
};

const LANGUAGE_LEVELS = ['None', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
```

#### Form UI
```html
<div id="waa-step-3b" class="wizard-step" data-step="3b" hidden>
  <h2>Language proficiency</h2>
  <p class="wizard-step-hint">Your destination requires proficiency in certain languages.</p>
  
  <div class="language-requirement-callout">
    <strong>Germany requires German at B1 level</strong>
    <p>Many IT roles are exempt for English speakers. What's your German level?</p>
  </div>
  
  <div class="wizard-field">
    <label for="waa-language-level" class="wizard-label">Your German proficiency *</label>
    <select id="waa-language-level" name="languageLevel" required>
      <option value="">Select...</option>
      <option value="None">No German / Not relevant</option>
      <option value="A1">Beginner (A1)</option>
      <option value="A2">Elementary (A2)</option>
      <option value="B1">Intermediate (B1) ← Minimum required</option>
      <option value="B2">Upper Intermediate (B2)</option>
      <option value="C1">Advanced (C1)</option>
      <option value="C2">Fluent (C2)</option>
    </select>
  </div>
  
  <div class="wizard-field">
    <label for="waa-language-cert" class="wizard-label">Do you have a language certificate? (optional)</label>
    <input type="text" id="waa-language-cert" name="languageCert" 
           placeholder="e.g., TOEFL, IELTS, Goethe">
  </div>
  
  <div class="wizard-nav">
    <button type="button" class="btn btn-secondary waa-back">&larr; Back</button>
    <button type="button" class="btn btn-primary waa-next" disabled>Next &rarr;</button>
  </div>
</div>
```

#### JavaScript
```javascript
// Detect if corridor requires language pre-screening
function showLanguagePrescreen(passportCountry, destCountryId) {
  const corridor = `${passportCountry}-${destCountryId}`;
  
  if (CORRIDOR_LANGUAGE_REQUIREMENTS[corridor]) {
    const req = CORRIDOR_LANGUAGE_REQUIREMENTS[corridor];
    
    // Inject language screen before step 4
    state.totalSteps = 5;
    state.answers.languageRequired = req;
    
    return true;  // Show language screen
  }
  
  return false;
}

// Save language proficiency
state.answers.languageProficiency = {
  language: 'German',
  level: form.querySelector('[name="languageLevel"]').value,
  certificateType: form.querySelector('[name="languageCert"]').value
};
```

**Expected output:**
- Agents see language level upfront
- Can immediately qualify/disqualify
- No wasted time on language-barrier leads

**Timeline:** 1.5 weeks (data structure + form integration)

---

### P2-3: Related Opportunities Cross-Sell
**Impact:** 3/5 | **Effort:** 1/5 | **Score:** 3.0  
**Status:** Medium priority

**Problem:** User finds demand in Germany for software engineers. Doesn't see that Netherlands, Austria, Switzerland also have similar demand.

**Solution:** After rendering matched countries, inject "Similar opportunities" section.

#### Implementation
```javascript
function injectSimilarOpportunities() {
  const matched = records.filter(r =>
    r.skillLevel === state.answers.skillLevel &&
    r.occupationCategory === state.answers.occupationCategory
  );
  
  const matchedCountries = matched.map(r => r.countryId);
  
  // Find other countries in same region with same occupation
  const REGION_MAP = {
    'DE': 'EU', 'FR': 'EU', 'NL': 'EU', 'AT': 'EU',
    'CA': 'North America', 'US': 'North America',
    'AU': 'Oceania', 'NZ': 'Oceania',
    'AE': 'Middle East', 'QA': 'Middle East', 'OM': 'Middle East'
  };
  
  const primaryRegion = REGION_MAP[matchedCountries[0]];
  
  const similar = records.filter(r =>
    r.occupationCategory === state.answers.occupationCategory &&
    r.skillLevel === state.answers.skillLevel &&
    !matchedCountries.includes(r.countryId) &&
    REGION_MAP[r.countryId] === primaryRegion
  ).slice(0, 3);
  
  if (similar.length) {
    const html = `
      <div class="similar-opportunities">
        <h3>Similar opportunities in the ${primaryRegion}</h3>
        <div class="similar-grid">
          ${similar.map(r => `
            <div class="similar-card">
              <h4>${countryMap.get(r.countryId).name}</h4>
              <p>${r.demandLevel} demand for ${r.occupationCategory.replace(/_/g, ' ')}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    
    resultsBody.insertAdjacentHTML('beforeend', html);
  }
}
```

**Expected output:**
- Users discover more opportunities
- Increased lead volume to agents in neighboring countries
- Higher conversion rate (more options to choose from)

**Timeline:** 1 week (filtering + rendering)

---

## Phase 3: Conversion Optimization (Weeks 9-14)

### P3-1: Corridor-Specific Customization
**Impact:** 3/5 | **Effort:** 3/5 | **Score:** 1.0  
**Status:** Medium priority, medium effort

**Problem:** No context-specific guidance. User doesn't know what Germany visa costs, or that it takes 6 weeks, or that B1 German is required.

**Solution:** Add corridor-specific data layer with fee, processing time, language requirements.

#### Data structure
```json
{
  "corridors": [
    {
      "corridor": "NG-DE",
      "destinationCountry": "Germany",
      "visaType": "skilled-worker",
      "visaFeeCurrency": "EUR",
      "visaFeeAmount": 100,
      "processingTimeWeeksMin": 4,
      "processingTimeWeeksMax": 8,
      "languageRequirement": "German B1 (IT roles may be exempt with English)",
      "educationRequirement": "Bachelor's degree or 3+ years professional",
      "minSalary": 45000,
      "minSalaryCurrency": "EUR",
      "majorCities": ["Berlin", "Munich", "Frankfurt", "Hamburg"],
      "costOfLivingUSDPerMonth": 1200,
      "redFlags": [
        "If asked to pay >€200 upfront by agent, it's likely a scam",
        "Official visa fee is €100 only"
      ],
      "resources": [
        { "title": "Official: Make It in Germany", "url": "https://www.make-it-in-germany.com" },
        { "title": "Germany work visa requirements", "url": "..." }
      ]
    }
  ]
}
```

#### Inject into results
```javascript
// After rendering demand card, inject corridor-specific guidance
const corridorData = CORRIDOR_SPECIFICS[`${passportCountry}-${destCountry}`];

if (corridorData) {
  const html = `
    <div class="corridor-guidance">
      <h4>What to expect for this corridor</h4>
      <ul>
        <li>Visa cost: €${corridorData.visaFeeAmount} (official fee)</li>
        <li>Processing: ${corridorData.processingTimeWeeksMin}-${corridorData.processingTimeWeeksMax} weeks</li>
        <li>Language: ${corridorData.languageRequirement}</li>
        <li>Minimum salary: €${corridorData.minSalary}/year</li>
      </ul>
      <p><strong>Red flags for this corridor:</strong></p>
      <ul>
        ${corridorData.redFlags.map(rf => `<li>${rf}</li>`).join('')}
      </ul>
    </div>
  `;
  
  resultCard.insertAdjacentHTML('beforeend', html);
}
```

**Expected output:**
- Users know what to expect before contacting agent
- Reduced scam queries (users self-filter unrealistic offers)
- More informed leads to agents

**Timeline:** 2 weeks (data collection + integration)

---

### P3-2: Job Offer Pre-capture
**Impact:** 3/5 | **Effort:** 1/5 | **Score:** 3.0  
**Status:** High ROI

**Problem:** Agent receives lead + WhatsApp. Then has to message: "What salary are you looking for? When can you start?" Friction, slow back-and-forth.

**Solution:** Optional fields in intake form for job details agent already has.

#### Expand intake form
```html
<form class="waa-intake-form" data-agent-id="..." data-dest="...">
  <!-- PERSONAL DETAILS SECTION -->
  <fieldset>
    <legend>Your details</legend>
    <label>Full name *
      <input type="text" name="name" required>
    </label>
    <label>Email *
      <input type="email" name="email" required>
    </label>
    <label>WhatsApp number *
      <input type="tel" name="whatsapp" required>
    </label>
  </fieldset>
  
  <!-- JOB DETAILS SECTION (optional) -->
  <fieldset>
    <legend>Job details (if you have an offer)</legend>
    <label>Expected monthly salary (optional)
      <input type="text" name="expectedSalary" placeholder="e.g., $1500 USD">
    </label>
    <label>Can start by (optional)
      <input type="month" name="startDate">
    </label>
    <label>Specific role they offered (optional)
      <input type="text" name="specificRole" placeholder="e.g., Senior Backend Engineer">
    </label>
    <label>Notes from agent (optional)
      <textarea name="agentNotes" rows="3" placeholder="e.g., Interested in IT support or customer service..."></textarea>
    </label>
  </fieldset>
  
  <!-- CONFIRMATIONS -->
  <label class="waa-checkbox">
    <input type="checkbox" name="no_fees_paid" required>
    I have not paid any agent fees yet
  </label>
  <label class="waa-checkbox">
    <input type="checkbox" name="referral_understood" required>
    I understand this is a referral, not a guarantee
  </label>
  
  <button type="submit">Send my details to agent</button>
</form>
```

#### Update payload
```javascript
const payload = {
  name: form.querySelector('[name="name"]').value.trim(),
  email: form.querySelector('[name="email"]').value.trim(),
  whatsapp: form.querySelector('[name="whatsapp"]').value.trim(),
  expectedSalary: form.querySelector('[name="expectedSalary"]').value.trim() || null,
  startDate: form.querySelector('[name="startDate"]').value || null,
  specificRole: form.querySelector('[name="specificRole"]').value.trim() || null,
  agentNotes: form.querySelector('[name="agentNotes"]').value.trim() || null,
  ...basePayload
};
```

**Expected output:**
- Agent gets context immediately (salary expectations, availability, role fit)
- Faster screening
- Fewer mismatched conversations

**Timeline:** 3-5 days (form expansion + payload update)

---

### P3-3: Lead Quality Score
**Impact:** 2/5 | **Effort:** 1/5 | **Score:** 2.0  
**Status:** Medium priority

**Problem:** All leads treated equally. Agent has no signal about lead quality.

**Solution:** Calculate quality score, include in agent notification.

#### Scoring logic
```javascript
function calculateLeadQuality(form, safetyGateComplete) {
  let score = 50;  // Base score
  
  // Profile completeness
  const name = form.querySelector('[name="name"]').value;
  const email = form.querySelector('[name="email"]').value;
  const whatsapp = form.querySelector('[name="whatsapp"]').value;
  
  if (name.length > 3) score += 10;
  if (isValidEmail(email)) score += 10;
  if (isValidPhoneNumber(whatsapp)) score += 10;
  
  // Safety gate (if applicable)
  if (safetyGateComplete) score += 20;
  
  // Skill verification (if completed)
  if (state.answers.skillVerification) score += 10;
  
  // Language proficiency (if completed)
  if (state.answers.languageProficiency) score += 10;
  
  // Job details provided
  if (form.querySelector('[name="expectedSalary"]').value) score += 5;
  if (form.querySelector('[name="startDate"]').value) score += 5;
  
  return Math.min(100, score);
}

// Include in payload & notification
const qualityScore = calculateLeadQuality(form, safetyGateComplete);

payload.qualityScore = qualityScore;

// In agent notification
MESSAGE += `\nLead quality: ${qualityScore}/100`;
```

**Expected output:**
- Agents can sort by quality
- High-quality leads get attention first
- Low-quality leads identified for follow-up education

**Timeline:** 1 week (scoring logic + integration)

---

## Phase 4: Longer-Term (Weeks 15+)

### P4-1: Employer Verification Widget
**Impact:** 3/5 | **Effort:** 5/5 | **Score:** 0.6  
**Status:** Lower priority, high effort

**Problem:** Safety gate checkboxes are passive. Users claim they verified employer but haven't.

**Solution:** Optional employer verification tool post-lead-submission.

#### Implementation (pseudo-code)
```javascript
// After user sees success message
showEmployerVerificationTool = () => {
  const tool = `
    <div class="employer-verification">
      <h3>🔍 Want to verify this employer?</h3>
      <p>Search the official business register:</p>
      
      <input type="text" placeholder="Employer name" id="employer-name">
      <input type="text" placeholder="City / Region" id="employer-location">
      <select id="employer-country">
        <option>Germany</option>
        <option>Canada</option>
        ...
      </select>
      
      <button onclick="verifyEmployer()">Search</button>
      
      <div id="verification-result"></div>
    </div>
  `;
  
  successMessage.insertAdjacentHTML('afterend', tool);
};

verifyEmployer = async (name, location, country) => {
  // Call API to country business register
  // e.g., Germany: https://www.handelsregister.de/
  // e.g., Canada: https://www.ic.gc.ca/
  
  // Return: "✓ Registered as [name], [industry], active since [year]"
  //      or "⚠ Not found in [country] registry"
};
```

**Blockers:**
- Requires APIs to 20+ country business registers
- Some countries don't have public searchable registers
- Rate limiting / CORS issues
- Maintenance burden

**Timeline:** 4-6 weeks (if proceeding)

---

### P4-2: Agent Performance Ranking
**Impact:** 4/5 | **Effort:** 5/5 | **Score:** 0.8  
**Status:** Lower priority, high complexity

**Problem:** Agents ranked only by tier (featured/lead/free). No quality signal.

**Solution:** Track agent performance, rank by conversion + satisfaction.

#### Metrics to track
```javascript
{
  "agentId": "agent-NG-DE-IT-001",
  "leadsReceived": 150,
  "leadsResponded": 142,  // Responded within 48h
  "conversions": 23,      // Leads converted to placement
  "conversionRate": 15.3, // %
  "avgRating": 4.2,       // User satisfaction 1-5 stars
  "complaints": 2,        // Unresolved complaints
  "lastUpdated": "2026-11-01"
}
```

#### Update ranking logic
```javascript
function rankAgents(agents) {
  return agents.sort((a, b) => {
    // Tier first (featured > lead > free)
    const tierDiff = tierOrder[a.tier] - tierOrder[b.tier];
    if (tierDiff !== 0) return tierDiff;
    
    // Then by conversion rate
    const conversionDiff = (b.conversionRate || 0) - (a.conversionRate || 0);
    if (conversionDiff > 0.5) return conversionDiff;
    
    // Then by user satisfaction
    const satisfactionDiff = (b.avgRating || 0) - (a.avgRating || 0);
    return satisfactionDiff;
  });
}
```

#### Collect user feedback
```javascript
// After 72 hours of lead submission, send feedback survey
setTimeout(() => {
  showFeedbackSurvey = `
    <div class="feedback-survey">
      <h3>Quick feedback</h3>
      <p>Did ${agentName} contact you?</p>
      <button onclick="recordFeedback('contacted', true)">Yes, they did</button>
      <button onclick="recordFeedback('contacted', false)">No, they didn't</button>
      
      <p>How was your experience?</p>
      <div class="star-rating">
        ${[1,2,3,4,5].map(i => `<span data-rating="${i}">★</span>`).join('')}
      </div>
      
      <textarea placeholder="Additional feedback..."></textarea>
      <button onclick="submitFeedback()">Submit</button>
    </div>
  `;
}, 72 * 60 * 60 * 1000);
```

**Blockers:**
- Requires feedback collection infrastructure
- Low feedback rate expected (users won't respond)
- Potential for gaming (agents asking friends to rate them)
- Privacy concerns with tracking

**Timeline:** 6-8 weeks (if proceeding)

---

### P4-3: Bilingual Results (Pidgin, Yoruba, French)
**Impact:** 3/5 | **Effort:** 3/5 | **Score:** 1.0  
**Status:** Accessibility improvement, medium effort

**Problem:** English-only content. Less educated users find platform harder to use.

**Solution:** Phrase library for key terms + toggle for results explanations.

#### Phrase library
```json
{
  "en": {
    "high_demand": "High demand",
    "countries": "Countries",
    "visa_route": "Visa route"
  },
  "yo": {
    "high_demand": "Won fi ohun wa loni sotey",
    "countries": "Àwọn ìbú",
    "visa_route": "Ọ̀nà visa"
  },
  "pcn": {
    "high_demand": "Dem need am sotey sotey",
    "countries": "Countries",
    "visa_route": "Visa route"
  },
  "fr": {
    "high_demand": "Forte demande",
    "countries": "Pays",
    "visa_route": "Itinéraire visa"
  }
}
```

#### Toggle UI
```html
<select id="language-toggle">
  <option value="en">English</option>
  <option value="yo">Yorùbá</option>
  <option value="pcn">Pidgin</option>
  <option value="fr">Français</option>
</select>

<script>
document.getElementById('language-toggle').addEventListener('change', (e) => {
  const lang = e.target.value;
  localStorage.setItem('waa-language', lang);
  document.documentElement.lang = lang;
  location.reload();
});
</script>
```

**Expected output:**
- More accessible to less-educated users
- Better penetration in underserved markets
- Higher completion rate from non-English speakers

**Timeline:** 2-3 weeks (phrase collection + toggle implementation)

---

## Implementation Timeline Summary

```
TIMELINE:

Week 1-4:  Phase 1 (Foundation)
  │
  ├─ P1-1: Demand data expansion (2 weeks) ..................... HIGH IMPACT
  └─ P1-2: Mobile optimization (1 week) ........................ HIGH IMPACT

Week 5-8:  Phase 2 (User Quality)
  │
  ├─ P2-1: Skill verification (1 week) ......................... HIGH ROI
  ├─ P2-2: Language pre-screening (1.5 weeks) .................. HIGH ROI
  └─ P2-3: Related opportunities (1 week) ....................... HIGH ROI

Week 9-14: Phase 3 (Conversion)
  │
  ├─ P3-1: Corridor customization (2 weeks) .................... MEDIUM ROI
  ├─ P3-2: Job offer pre-capture (3-5 days) .................... HIGH ROI
  └─ P3-3: Lead quality score (1 week) ......................... MEDIUM ROI

Week 15+:  Phase 4 (Nice-to-Have)
  │
  ├─ P4-1: Employer verification (4-6 weeks) ................... NICE-TO-HAVE
  ├─ P4-2: Agent performance ranking (6-8 weeks) ............... NICE-TO-HAVE
  └─ P4-3: Bilingual results (2-3 weeks) ....................... NICE-TO-HAVE
```

---

## Success Metrics

After implementing each optimization, track:

### User Funnel
- WAA page visits (before: baseline)
- Completion rate: users who finish 4-step wizard
- Results page time-on-page (should increase with more results)
- Agent connect rate: % clicking "Connect"
- Form submission rate: % of connects who submit
- Conversion-to-placement: % of submissions → placements (future, requires feedback)

### Agent Satisfaction
- Lead response rate: % of agents responding within 48h
- Lead conversion rate: placements / leads
- Agent retention: % of agents renewing after 12 months
- Agent support tickets: "Lead quality too low", "Form had errors"

### Business Metrics
- Leads per month
- Revenue per tier (featured/lead)
- Cost to acquire agent
- LTV per agent

---

## Effort Estimation Accuracy

These estimates are ±50%. Actual effort depends on:
- Existing codebase familiarity
- API availability (e.g., country business registers)
- Testing/QA rigor
- Cross-browser compatibility requirements

---

## Recommendation

**Start with Phase 1 immediately:**
1. Demand data expansion (highest impact on results page visibility)
2. Mobile optimization (improves UX for 60% of users)

**Then Phase 2 (optional but recommended):**
3. Skill verification (improves lead quality for agents)
4. Language pre-screening (reduces mismatched leads)

**Then Phase 3 (conversion-focused):**
5. Job offer pre-capture (fastest seller turnaround)

**Phase 4 is optional** and should only proceed if:
- User feedback indicates these features are needed
- Engineering capacity available
- ROI justifies complexity

---

**Document prepared by:** MyPathway2Global Platform  
**Last updated:** 2026-12-11  
**Status:** Ready for implementation planning

