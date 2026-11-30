# Work Abroad Agent (WAA) Engine — Comprehensive Documentation
**Version:** 1.0  
**Updated:** 2026-12-11  
**Status:** Production-ready, verification rollout phase  
**Location:** `/dist/js/work-abroad-agent.js` | `/src/pages/work-abroad-agent.html`  
**Author:** MyPathway2Global Platform

---

## Table of Contents
1. [Executive Overview](#executive-overview)
2. [System Architecture](#system-architecture)
3. [User Journey](#user-journey)
4. [Engine Features](#engine-features)
5. [Data Models](#data-models)
6. [Agent Registration & Verification](#agent-registration--verification)
7. [UI/UX Components](#uiux-components)
8. [Safety & Compliance](#safety--compliance)
9. [Lead Flow & Delivery](#lead-flow--delivery)
10. [Optimization Opportunities](#optimization-opportunities)

---

## Executive Overview

The Work Abroad Agent (WAA) engine is an occupation-driven work routing wizard that connects job seekers with verified labour agents based on:

- **User skill level** (skilled, trades, semi-skilled, general labour)
- **User occupation** (granular category within skill tier)
- **User passport** (originating country)
- **User availability** (time to departure)
- **Labour demand data** (countries with documented need for their occupation)
- **Agent availability** (verified agents operating in the matching corridor)

**Core value proposition:**
- Jobseekers find legitimate, evidence-gated pathways without being sold false opportunities
- Agents get pre-qualified leads from people actively seeking work in their corridors
- The platform acts as the trust intermediary — screening agents and verifying demand before any contact

**Current status:**
- 4-step intake wizard — operational and deployed
- Results engine — operational with 3-agent-max matching
- Intake forms — operational with lead capture
- Cloudflare Worker for lead fan-out — built, requires deployment
- Agent verification layer — built in agents.json schema v1.1.0

---

## System Architecture

### Component Overview

```
┌─────────────────────────────────────────────────────────────┐
│ User Browser                                                │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ work-abroad-agent.html (UI/markup)                      │ │
│ │ work-abroad-agent.js (client-side wizard + lead form)   │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────┬───────────────────────────┘
                                  │
                    ┌─────────────┴──────────────┐
                    │ localStorage               │
                    │ (state persistence)        │
                    └─────────────┬──────────────┘
                                  │
              ┌───────────────────┼───────────────────┐
              │                   │                   │
    ┌─────────▼──────┐  ┌────────▼────────┐  ┌──────▼──────────┐
    │ Static Data    │  │ Results Engine  │  │ Lead Submission │
    │ ─────────────  │  │ ───────────────  │  │ ───────────────  │
    │ occupation     │  │ Demand matching │  │ POST /api/      │
    │ -demand.json   │  │ Pathway lookup  │  │ agent-lead      │
    │ pathways.json  │  │ Agent matching  │  │                 │
    │ countries.json │  │ Card rendering  │  │ Cloudflare      │
    │ agents.json    │  │                 │  │ Worker (backend)│
    └────────────────┘  └─────────────────┘  └────────┬────────┘
                                                       │
                           ┌───────────────────────────┼───────────────────────────┐
                           │                           │                           │
                    ┌──────▼─────┐          ┌─────────▼──────┐        ┌──────────▼─────┐
                    │ Slack       │          │ Telegram       │        │ Email (Resend) │
                    │ Webhook     │          │ Bot API        │        │ + WhatsApp      │
                    └─────────────┘          └────────────────┘        └─────────────────┘
                           │                           │                           │
                    Agent's Slack     Agent's Telegram   Agent's Email + WhatsApp
                    channel receives   bot group/channel   & messaging apps
                    lead instantly     receives lead       receive notifications
```

### File Structure

```
src/
├── pages/
│   └── work-abroad-agent.html          # Main page markup
├── js/
│   └── work-abroad-agent.js            # Client-side wizard + form logic
├── data/
│   ├── agents.json                     # Agent registry (v1.1.0 schema)
│   ├── occupation-demand.json          # Demand records per corridor
│   ├── pathways.json                   # Visa pathway metadata
│   └── countries.json                  # Country reference data
└── workers/
    └── agent-lead.js                   # Cloudflare Worker for lead fan-out

public/
└── _headers                            # Security headers (CSP sync with netlify.toml)

dist/
├── pages/work-abroad-agent.html        # Compiled HTML
├── js/work-abroad-agent.js             # Compiled JS
└── data/
    ├── agents.json                     # Deployed agent registry
    ├── occupation-demand.json
    ├── pathways.json
    └── countries.json
```

---

## User Journey

### Step-by-Step Flow

#### Step 1: Skill Level Selection
**Question:** "What is your skill level?"  
**Interaction:** Tile button grid (4 mutually exclusive options)  
**Options:**
1. **Skilled professional** — Degree or 3+ years professional experience
2. **Trades / technician** — Certified trade (electrician, plumber, welder, mechanic)
3. **Semi-skilled** — Hospitality, care work, agriculture, retail
4. **General labour** — Construction, domestic work, factory, logistics

**State saved:** `skillLevel` (skilled | trades | semi_skilled | unskilled)  
**Progress:** 25% → Next button unlocked

**Code path:**
```javascript
wireTileGroup(step1, '.wizard-purpose-btn', 'waa-skill-level', val => {
  state.answers.skillLevel = val;
  state.answers.occupationCategory = '';  // Reset occupation on tier change
  const nextBtn = step1.querySelector('.waa-next');
  if (nextBtn) nextBtn.disabled = false;
});
```

---

#### Step 2: Occupation Category Selection
**Question:** "What is your occupation?"  
**Interaction:** Dropdown select (populated dynamically based on Step 1)  
**Options per tier:**

**Skilled tier:**
- Software / IT
- Engineering
- Healthcare / Nursing
- Finance / Accounting
- Teaching / Education
- Other skilled profession

**Trades tier:**
- Trades (electrician, plumber, carpenter, welder, mechanic)

**Semi-skilled tier:**
- Hospitality / Food service
- Care work / Support worker
- Agriculture / Farm work
- Retail / Customer service

**Unskilled tier:**
- Domestic worker / Housekeeper
- Construction / General labour
- Factory / Manufacturing
- Logistics / Warehouse

**State saved:** `occupationCategory` (category value from above)  
**Progress:** 50% → Next button unlocked  
**Safety trigger:** If unskilled category with high risk (domestic_worker, construction, factory, logistics), next pages include mandatory safety callout

**Code path:**
```javascript
function populateOccupations(skillLevel) {
  const sel = document.getElementById('waa-occupation');
  sel.innerHTML = '<option value="">Select your occupation</option>';
  const options = OCCUPATION_OPTIONS[skillLevel] || [];
  options.forEach(opt => {
    const o = document.createElement('option');
    o.value = opt.value; o.textContent = opt.label;
    sel.appendChild(o);
  });
}
```

---

#### Step 3: Passport Country Selection
**Question:** "What passport do you hold?"  
**Interaction:** Dropdown select (28 African countries + "Other African country")  
**Countries included:**
- Nigeria, Ghana, Kenya, South Africa, Ethiopia, Tanzania, Uganda, Egypt, Morocco, Algeria, Tunisia, Cameroon, Côte d'Ivoire, Senegal, DR Congo, Angola, Zambia, Zimbabwe, Malawi, Mozambique, Botswana, Rwanda, Mauritius, Cape Verde, Namibia, plus "Other African country"

**State saved:** `passportCountry` (2-letter ISO code)  
**Progress:** 75% → Next button unlocked  
**Rationale:** Corridor matching depends on origin country (NG-DE, GH-UK, KE-CA, etc.). Some corridors have specific requirements or restrictions for certain passport holders.

**Code path:**
```javascript
const passportSel = document.getElementById('waa-passport');
passportSel?.addEventListener('change', () => {
  state.answers.passportCountry = passportSel.value;
});
```

---

#### Step 4: Availability/Timeline Selection
**Question:** "When are you available to move?"  
**Interaction:** Tile button grid (4 mutually exclusive options)  
**Options:**
1. **Ready now** — Documents ready, can apply immediately
2. **1 - 3 months** — Preparing documents and funds
3. **3 - 6 months** — Planning ahead, building savings
4. **6 - 12 months** — Early research stage

**State saved:** `availability` (now | 3months | 6months | 12months)  
**Progress:** 100% → Submit button unlocked  
**Purpose:** Prioritise routes by processing time. Fast routes (UK, Canada points-based) for "ready now"; slower routes (sponsorship-based) for 6-12 months.

**Code path:**
```javascript
wireTileGroup(step4, '.wizard-budget-btn', 'waa-availability', val => {
  state.answers.availability = val;
  const submitBtn = document.getElementById('waa-submit');
  if (submitBtn) submitBtn.disabled = false;
});
```

---

#### Results: Matching & Delivery

**On "Find work routes" button click:**

1. **State saved to localStorage** (for session recovery)
2. **Data fetch (async parallel):**
   ```javascript
   await Promise.all([
     fetch('/data/occupation-demand.json').then(r => r.json()),
     fetch('/data/pathways.json').then(r => r.json()),
     fetch('/data/countries.json').then(r => r.json()),
     fetch('/data/agents.json').then(r => r.json())
   ]);
   ```

3. **Demand matching:**
   ```javascript
   const matched = records.filter(r =>
     r.skillLevel === skillLevel && r.occupationCategory === occupationCategory
   );
   matched.sort((a, b) => (demandOrder[a.demandLevel] ?? 9) - (demandOrder[b.demandLevel] ?? 9));
   ```

4. **For each matched country, render:**
   - Country name + flag emoji
   - Demand level badge (high | medium | lower)
   - Country notes/context
   - Visa route section (official pathway or agent-mediated)
   - Matched agents section (up to 3 agents ranked by tier: featured → lead → free)

5. **Safety callout (if applicable):**
   - Triggers for: domestic_worker, construction, factory, logistics
   - Includes country-specific red flags and worker rights guidance

---

## Engine Features

### Feature 1: Occupation-Driven Routing

**What it does:** Filters labour demand records by the exact occupation the user selected.

**Data structure (occupation-demand.json):**
```json
{
  "records": [
    {
      "countryId": "DE",
      "skillLevel": "skilled",
      "occupationCategory": "software_it",
      "demandLevel": "high",
      "notes": "Germany's Chancenkarte IT shortage list includes software developers. Processing: 4-6 weeks.",
      "visaRoute": "de-skilled-worker",
      "sourceUrl": "https://www.make-it-in-germany.com/...",
      "updatedAt": "2026-11-01"
    }
  ]
}
```

**Matching logic:**
- Filters records where `skillLevel` matches user's selection
- Filters records where `occupationCategory` matches user's selection
- Sorts by demand level (high → medium → low)
- Limits to countries with documented demand

**Output:** Only shows countries where labour shortage data exists for the user's exact occupation

---

### Feature 2: Corridor-Based Agent Matching

**What it does:** Matches verified agents to the user based on:
1. **Origin corridor** (user's passport)
2. **Destination country** (from matched demand record)
3. **Occupation fit** (agent handles the user's occupation)
4. **Skill level fit** (agent handles the user's skill tier)

**Agent matching function:**
```javascript
function matchAgents(agents, passportCountry, destCountryId, occupationCategory, skillLevel) {
  const corridor = `${passportCountry}-${destCountryId}`;
  return agents.filter(a => {
    if (a.verificationStatus !== 'verified') return false;  // Only show verified agents
    
    const [origin] = corridor.split('-');
    const corridorMatch = a.corridors.some(c => {
      const [co, cd] = c.split('-');
      return (co === origin || co === '*') && (cd === destCountryId || cd === '*');
    });
    
    const occMatch = a.occupationCategories.includes(occupationCategory);
    const skillMatch = a.skillLevels.includes(skillLevel);
    
    return corridorMatch && occMatch && skillMatch;
  }).sort((a, b) => {
    const tierOrder = { featured: 0, lead: 1, free: 2 };
    return (tierOrder[a.tier] ?? 9) - (tierOrder[b.tier] ?? 9);
  }).slice(0, 3);  // Return top 3 agents
}
```

**Agent data structure (agents.json v1.1.0):**
```json
{
  "agents": [
    {
      "id": "agent-NG-DE-IT-001",
      "name": "Yellowlane Global",
      "corridors": ["NG-DE", "GH-DE", "NG-*"],
      "occupationCategories": ["software_it", "engineering"],
      "skillLevels": ["skilled"],
      "verificationStatus": "verified",
      "verifiedAt": "2026-11-15",
      "tier": "featured",
      "contactEmail": "leads@yellowlane.com",
      "notifications": {
        "slackWebhookUrl": "https://hooks.slack.com/services/...",
        "telegramBotToken": "123456:ABC...",
        "telegramChatId": "-1001234567890",
        "whatsappNumber": "+2348012345678"
      },
      "licenceNumber": "RC1234567",
      "licenceAuthority": "Corporate Affairs Commission Nigeria"
    }
  ]
}
```

**Corridor formats supported:**
- Specific: `NG-DE` (Nigeria → Germany only)
- Wildcard origin: `*-DE` (any country → Germany)
- Wildcard destination: `NG-*` (Nigeria → any country)
- Full wildcard: `*-*` (all corridors — not recommended)

**Ranking:** Featured → Lead → Free (up to 3 agents returned per corridor)

---

### Feature 3: Safety Gate for High-Risk Occupations

**What triggers it:** Domestic work, construction, factory work, or logistics in certain countries

**High-risk categories:**
```javascript
const HIGH_RISK_CATEGORIES = new Set(['domestic_worker', 'construction', 'factory', 'logistics']);
```

**Safety callout messages:**

**Domestic Worker:**
> "Domestic work abroad carries significant risks. Workers in private homes have limited oversight. Before proceeding: verify your employer is registered with the destination country's labour authority, ensure you have a signed contract in a language you understand, and do not pay recruitment fees. Red flag: any agent offering a Qatar or Saudi domestic worker visa in less than 2 weeks is not using the official process — official processing takes 3-6 weeks minimum."

**Construction:**
> "Construction work abroad carries risks including wage theft, document confiscation and unsafe conditions. Verify your employer is registered, ensure you have a signed contract, and do not pay recruitment fees."

**Factory:**
> "Factory and manufacturing work abroad can involve long hours and limited worker protections in some countries. Verify your employer is registered and ensure you have a signed contract before travelling."

**Logistics:**
> "Warehouse and logistics work in Gulf countries carries risks including document confiscation and wage theft. Verify your employer is registered with the relevant labour authority and ensure you have a signed contract before travelling."

**Plus universal warning:**
> "Red flags: being asked to pay a recruitment fee, employer refusing to provide a written contract, vague job description, pressure to decide quickly."

**Safety gate checklist (before connecting with agent for high-risk categories):**

```javascript
const SAFETY_GATE_ITEMS = [
  'I have NOT been asked to pay a recruitment fee upfront',
  'I have seen a written job description with salary stated',
  'I know the employer\'s name and can verify they exist',
  'I understand I can leave the job if conditions are unsafe',
  'I have read the worker rights guide for this country'
];
```

**Interaction:** 5 checkboxes — all must be checked before the "Connect with this agent" button unlocks

**Code:**
```javascript
resultsBody.querySelectorAll('.waa-safety-gate-list input[type="checkbox"]').forEach(chk => {
  chk.addEventListener('change', () => {
    const gateId = chk.dataset.gate;
    const allChecked = [...resultsBody.querySelectorAll(
      `.waa-safety-gate-list input[data-gate="${gateId}"]`
    )].every(c => c.checked);
    const btn = resultsBody.querySelector(`.waa-connect-btn[data-agent-id="..."]`);
    if (btn) btn.disabled = !allChecked;
  });
});
```

---

### Feature 4: Intake Form & Lead Capture

**Trigger:** User clicks "Connect with this agent" button

**Form fields:**
1. Full name (text, required, autocomplete="name")
2. Email address (email, required, autocomplete="email")
3. WhatsApp number (tel, required, autocomplete="tel")
4. Checkbox: "I have not paid any agent fees yet" (required)
5. Checkbox: "I understand this is a referral, not a guarantee of employment" (required)

**Form code:**
```html
<form class="waa-intake-form" data-agent-id="..." data-dest="..." data-agent-email="...">
  <label>Full name <input type="text" name="name" required autocomplete="name"></label>
  <label>Email address <input type="email" name="email" required autocomplete="email"></label>
  <label>WhatsApp number <input type="tel" name="whatsapp" required autocomplete="tel"></label>
  <label class="waa-checkbox">
    <input type="checkbox" name="no_fees_paid" required>
    I have not paid any agent fees yet
  </label>
  <label class="waa-checkbox">
    <input type="checkbox" name="referral_understood" required>
    I understand this is a referral, not a guarantee of employment
  </label>
  <button type="submit" class="btn btn-primary">Send my details to agent</button>
</form>
```

**On submit:**

```javascript
const payload = {
  name: form.querySelector('[name="name"]').value.trim(),
  email: form.querySelector('[name="email"]').value.trim(),
  whatsapp: form.querySelector('[name="whatsapp"]').value.trim(),
  skillLevel: state.answers.skillLevel,
  occupation: state.answers.occupationCategory,
  passport: state.answers.passportCountry,
  availability: state.answers.availability,
  corridor: `${state.answers.passportCountry}-${dest}`,
  agentId,
  _replyto: form.querySelector('[name="email"]').value.trim(),
  _subject: `Work abroad lead — ${state.answers.passportCountry}→${dest} ${state.answers.occupationCategory}`
};

const endpoint = useWorker ? '/api/agent-lead' : `https://formspree.io/f/${formspreeId}`;

await fetch(endpoint, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
  body: JSON.stringify(payload)
});
```

**Success message:**
> "Your details have been sent. The agent will contact you within 48 hours via email or WhatsApp."

**Error handling:**
- Network error: "Network error. Please check your connection and try again."
- Server error: "Something went wrong. Please try again or contact us directly."

---

### Feature 5: Related Content Injection

**What it does:** After results render, the engine fetches blog posts and injects related content cards into each demand card.

**Code:**
```javascript
if (window.MP2G && window.MP2G.RelatedContent) {
  fetch('/data/blog-posts.json').then(r => r.json()).then(function(posts) {
    var cards = resultsBody.querySelectorAll('.wizard-result-card');
    cards.forEach(function(card) {
      var countryEl = card.querySelector('.wizard-result-header h3');
      var countryName = countryEl ? countryEl.textContent.split('\u2014')[0].trim() : '';
      var ctx = {
        country: countryName,
        goal: 'work',
        category: 'Professional Playbooks',
        tags: [countryName.toLowerCase(), 'work-visa']
      };
      var related = window.MP2G.RelatedContent.getRelated(posts, ctx, 2);
      if (!related.length) return;
      var html = '<div class="card-related">...';
      card.insertAdjacentHTML('beforeend', html);
    });
  });
}
```

**Purpose:** Keep users on the platform, provide country-specific guidance, build internal link equity

---

### Feature 6: State Persistence (localStorage)

**What it does:** Saves user's progress so they can close the browser and return later

**Storage key:** `mp2g_waa_state`

**Saved data:**
```json
{
  "step": 2,
  "answers": {
    "skillLevel": "skilled",
    "occupationCategory": "software_it",
    "passportCountry": "NG",
    "availability": ""
  }
}
```

**Code:**
```javascript
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ 
      step: state.step, 
      answers: state.answers 
    }));
  } catch {}
}

function loadState() {
  try { 
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); 
  } catch { 
    return null; 
  }
}
```

**On page load:** If saved state exists, load it and jump to the last step user was on

---

### Feature 7: Analytics Tracking

**Events tracked:**
1. `waa_search_started` — User submitted step 4 and results engine started
2. `agent_connect_clicked` — User clicked "Connect with this agent"
3. `agent_lead_submitted` — User successfully submitted intake form

**Code:**
```javascript
window.GlobalRoute?.Analytics?.track('waa_search_started', {
  skillLevel: state.answers.skillLevel,
  occupation: state.answers.occupationCategory
});

window.GlobalRoute?.Analytics?.track('agent_connect_clicked', {
  agentId, dest,
  skillLevel: state.answers.skillLevel,
  occupation: state.answers.occupationCategory
});

window.GlobalRoute?.Analytics?.track('agent_lead_submitted', {
  agentId, dest,
  skillLevel: state.answers.skillLevel,
  occupation: state.answers.occupationCategory
});
```

---

## Data Models

### 1. occupation-demand.json

**Purpose:** Repository of countries where labour shortage exists for specific occupations

**Schema:**
```json
{
  "records": [
    {
      "countryId": "DE",           // ISO 2-letter country code
      "skillLevel": "skilled",     // Tier from step 1
      "occupationCategory": "software_it",  // Occupation from step 2
      "demandLevel": "high",       // high | medium | low
      "notes": "...",              // Context about demand
      "visaRoute": "de-skilled-worker",    // Foreign key to pathways.json
      "sourceUrl": "https://...",  // Official source (govt, news, research)
      "updatedAt": "2026-11-01"
    }
  ]
}
```

**Key principles:**
- Only includes countries with **documented labour shortage data** from official sources
- Never includes speculative or agent-promoted corridors without evidence
- Updated regularly from government labour registries, shortage lists, and primary research

**Current coverage (example):**
- Germany (Chancenkarte tech shortage, healthcare shortage list)
- Canada (Express Entry tech draws, Francophone immigration pilot)
- UK (Skilled Worker visa shortage list)
- Australia (skilled occupation list)
- UAE/Saudi (Gulf trades demand, domestic worker visas)
- Oman (trades demand, freelance visa eligibility)

---

### 2. pathways.json

**Purpose:** Visa pathway metadata — links demand records to visa processes

**Schema:**
```json
{
  "pathways": [
    {
      "id": "de-skilled-worker",
      "name": "Germany Skilled Worker Visa (Fachkräfte)",
      "country": "DE",
      "visaType": "work",
      "processingTimeWeeks": 4,
      "requirementsSummary": "Bachelor's degree or 3+ years experience, German B1 language (IT exempt for some roles)",
      "sourceUrl": "https://www.make-it-in-germany.com/en/work/working-in-germany/visa-requirements/work-visa/",
      "updatedAt": "2026-11-01"
    }
  ]
}
```

**Purpose:** Provide official visa route details without overwhelming the user. Links each demand record to its official process.

---

### 3. countries.json

**Purpose:** Country reference data for rendering and lookups

**Schema:**
```json
{
  "countries": [
    {
      "id": "DE",
      "name": "Germany",
      "flag": "🇩🇪",
      "region": "Europe"
    }
  ]
}
```

**Use in rendering:** Displays country name + flag in demand card headers

---

### 4. agents.json (v1.1.0)

**Purpose:** Registry of verified work agents with notification configuration

**Full schema:**
```json
{
  "schemaVersion": "1.1.0",
  "policy": "No agent is shown to users until verificationStatus is 'verified'...",
  "agents": [
    {
      "id": "agent-NG-DE-IT-001",
      "name": "Yellowlane Global",
      "corridors": ["NG-DE", "GH-DE", "NG-UK", "NG-CA"],
      "occupationCategories": ["software_it", "engineering", "healthcare"],
      "skillLevels": ["skilled", "trades"],
      "verificationStatus": "verified",
      "verifiedAt": "2026-11-15T00:00:00Z",
      "tier": "featured",
      "contactEmail": "leads@yellowlane.com",
      "notifications": {
        "slackWebhookUrl": "https://hooks.slack.com/services/T123/B123/X123",
        "telegramBotToken": "1234567890:ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefgh",
        "telegramChatId": "-1001234567890",
        "whatsappNumber": "+2348012345678"
      },
      "licenceNumber": "RC1234567",
      "licenceAuthority": "Corporate Affairs Commission Nigeria",
      "formspreeId": null
    }
  ]
}
```

**Key fields:**

| Field | Purpose | Example |
|-------|---------|---------|
| `id` | Unique identifier | `agent-NG-DE-IT-001` |
| `name` | Display name | `"Yellowlane Global"` |
| `corridors` | Work routes they serve | `["NG-DE", "GH-UK"]` |
| `occupationCategories` | Occupations they handle | `["software_it", "healthcare"]` |
| `skillLevels` | Skill levels they handle | `["skilled", "trades"]` |
| `verificationStatus` | pending \| verified \| suspended | `"verified"` only shown |
| `verifiedAt` | Date verification completed | `"2026-11-15"` |
| `tier` | featured \| lead \| free | Determines ranking |
| `contactEmail` | Email for lead delivery | `"leads@yellowlane.com"` |
| `notifications.slackWebhookUrl` | Slack incoming webhook | From agent's workspace |
| `notifications.telegramBotToken` | Telegram Bot token | From @BotFather |
| `notifications.telegramChatId` | Telegram group/channel ID | From @userinfobot |
| `notifications.whatsappNumber` | WhatsApp Business number | E.164 format |
| `licenceNumber` | Business registration/licence | CAC number, BN, etc |
| `licenceAuthority` | Who issued the licence | "Corporate Affairs Commission Nigeria" |

---

## Agent Registration & Verification

### Registration Flow

#### Step 1: Agent Submits Interest
- Contact: `hello@mypathway2global.org.uk`
- Subject: `Partnership enquiry`
- Include: Organisation name, role, countries served, services description

#### Step 2: Platform Reviews & Requests Full Info

**Required for every agent:**

```
Agent Information:
- Full legal business name
- Registration/licence number (CAC, BN, etc)
- Issuing authority
- Year established
- Office address(es)

Operational Details:
- Work corridors (origin-destination pairs they serve)
- Occupations they handle (from our taxonomy)
- Skill levels they handle (skilled, trades, semi-skilled, unskilled)
- Countries they're licensed to operate in
- Annual volume (leads/placements)

Verification Documents:
- Proof of business registration (CAC cert, business licence)
- Professional credentials/certifications (if applicable)
- 2 professional references
- Written agreement to terms (see below)

Notification Preferences (at least one required):
- Slack webhook URL (if using Slack for lead notifications)
- Telegram bot token + chat ID (if using Telegram)
- WhatsApp Business number in E.164 format (if using WhatsApp)
- Email address for all leads (always used as fallback)
```

#### Step 3: Platform Conducts Due Diligence

**Checks performed:**
1. **Business registration verification** — Contact CAC, BN, relevant authority
2. **Credential verification** — Validate professional licenses/certifications
3. **Reference checks** — Contact 2 references to assess reputation
4. **Marketing materials review** — Scan for false claims (approval rates, processing times, "zero deposit" promises)
5. **Complaint history** — Search for unresolved complaints in public databases
6. **Data protection review** — Confirm they don't collect/store PII unnecessarily

#### Step 4: Signed Agreement

**Non-negotiable terms (the "trust firewall"):**

1. **No commercial influence on pathway rankings**
   - Agent payment/referral fee cannot influence which pathways are recommended
   - Cannot pay for featured listing in demand results

2. **No fabricated claims**
   - Cannot publish: approval rates by nationality, processing time guarantees, success rate statistics, "zero deposit" claims where deposit exists
   - Cannot attribute these false claims to MyPathway2Global data

3. **No suppression of adverse evidence**
   - If a pathway has documented blockers, information is published
   - Not removed because agent sells that pathway

4. **No PII in platform**
   - Platform does not collect, store, or transmit passport copies, CVs, bank statements
   - Agent cannot ask platform to store these

5. **Clear disclosure**
   - Any agent whose content appears on platform must be disclosed as such

**Violation consequences:** Immediate termination, removal from agents.json, public notice

#### Step 5: Onboarding

Once all checks pass and agreement is signed:

1. Create entry in agents.json with `verificationStatus: "pending"`
2. Schedule call with agent to collect notification credentials (Slack, Telegram, WhatsApp)
3. Test lead delivery to each notification channel
4. Set `verificationStatus: "verified"` and `verifiedAt: <today>`
5. Push to main branch — agent appears in results

---

### Verification Status Values

```javascript
verificationStatus: 
  | "pending"      // Submitted, under review
  | "verified"     // Passed due diligence, appears in results
  | "suspended"    // Temporarily inactive (refund issues, complaint, etc)
  | "terminated"   // Permanently removed (trust firewall violation)
```

**Only `"verified"` agents appear in results.** All other statuses are hidden from users.

```javascript
if (a.verificationStatus !== 'verified') return false;  // Filter line in matchAgents()
```

---

### Tier System

Agents can be assigned to commercial tiers:

| Tier | Ranking | Cost | Benefits |
|------|---------|------|----------|
| **featured** | First in ranking (sorted first) | Custom | Featured badge on card, appears first in multi-agent results |
| **lead** | Second in ranking | Per-lead fee | Appears second, standard badge |
| **free** | Third in ranking | Free | Appears third, no badge |

**Important:** Tier is a commercial arrangement, **not** based on quality or verification status. All agents pass the same verification bar.

---

## UI/UX Components

### 1. Progress Bar

**Location:** Top of wizard  
**Displays:** Current step / total steps, visual progress fill

```html
<div class="wizard-progress" aria-label="Wizard progress" role="progressbar" aria-valuenow="1" aria-valuemin="1" aria-valuemax="4">
  <div class="wizard-progress-track">
    <div class="wizard-progress-fill" id="waa-progress-fill" style="width:25%"></div>
  </div>
  <p class="wizard-progress-label" id="waa-progress-label">Step 1 of 4</p>
</div>
```

**Interaction:** Updates on each step progression. Clicking the bar does not navigate (read-only progress indicator).

---

### 2. Tile Button Grid (Steps 1 & 4)

**Purpose:** Mutually exclusive selection with accessible keyboard navigation

**Attributes:**
- `role="radiogroup"` on container
- `role="radio"` on each button
- `aria-checked="true|false"` on each button
- `tabindex="0"` for selected button, `-1` for others
- Keyboard support: Arrow keys navigate, Enter/Space to select

**Code:**
```javascript
function wireTileGroup(stepEl, selector, hiddenId, onSelect) {
  const btns = [...stepEl.querySelectorAll(selector)];
  btns.forEach((btn, i) => {
    btn.setAttribute('role', 'radio');
    btn.addEventListener('keydown', e => {
      const dir = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1
                : (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      const next = btns[(i + dir + btns.length) % btns.length];
      next.focus(); next.click();
    });
  });
}
```

---

### 3. Dropdown Select (Steps 2 & 3)

**Standard HTML select element**

```html
<label for="waa-occupation" class="wizard-label">Occupation category</label>
<select id="waa-occupation" name="occupationCategory" class="wizard-select">
  <option value="">Select your occupation</option>
  <!-- Options populated dynamically -->
</select>
```

**Populated dynamically by step 1 selection**

---

### 4. Results Card (Demand Card)

**Structure:**
```
┌─ Demand Card ──────────────────────────────────────┐
│                                                    │
│  🇩🇪 Germany                      [High demand]   │
│  Germany has documented shortage...                 │
│                                                    │
│  ─────────────────────────────────────────────    │
│  Visa route                                        │
│  Germany Skilled Worker Visa                       │
│  Review official source →                          │
│                                                    │
│  ┌─ Agent Card ───────────────────────────────┐  │
│  │ Yellowlane Global              [Featured]   │  │
│  │ Handles: NG-DE, GH-DE, NG-CA               │  │
│  │                                            │  │
│  │ [Connect with this agent]                  │  │
│  │                                            │  │
│  │ ┌─ Intake Form (hidden by default) ──────┐│  │
│  │ │ Full name: _______________            ││  │
│  │ │ Email: ___________________            ││  │
│  │ │ WhatsApp: __________________          ││  │
│  │ │ ☐ I have not paid fees               ││  │
│  │ │ ☐ I understand this is a referral    ││  │
│  │ │ [Send my details to agent]           ││  │
│  │ │ Referral only — not an endorsement   ││  │
│  │ └────────────────────────────────────────┘│  │
│  └────────────────────────────────────────────┘  │
│                                                    │
│  Read more: Blog post about Germany...             │
│                                                    │
└─────────────────────────────────────────────────────┘
```

**Code (render function):**
```javascript
function renderDemandCard(record, countryMap, pathwayMap, matchedAgents, occupationCategory) {
  const country = countryMap.get(record.countryId);
  const pathway = record.visaRoute ? pathwayMap.get(record.visaRoute) : null;
  const demandBadge = { high: '...', medium: '...', low: '...' }[record.demandLevel];
  
  return `<article class="wizard-result-card">
    <div class="wizard-result-header">
      <span style="font-size:1.5rem;">${esc(country.flag)}</span>
      <h3>${esc(country.name)}</h3>
      ${demandBadge}
    </div>
    <p>${esc(record.notes)}</p>
    ${visaSection}
    ${agentSection}
  </article>`;
}
```

---

### 5. Agent Card

**Displays:** Agent name, corridors, action button, intake form (toggled)

**Featured badge:** Only shown if `agent.tier === 'featured'`

**Form submission state:**
- Initial: `[Connect with this agent]`
- Expanded: `[Cancel]` + form fields visible
- Submitting: Button text becomes `Sending...`, disabled
- Success: Form hidden, success message shown
- Error: Form visible, error message shown

---

### 6. Safety Gate (High-Risk Categories)

**Trigger:** When rendering agent card for domestic_worker, construction, factory, or logistics

**UI:**
```
┌─ Safety Gate ───────────────────────────────┐
│ Before connecting — confirm all of:         │
│ ☐ I have NOT been asked to pay a fee       │
│ ☐ I have seen a written job description    │
│ ☐ I know the employer's name and can       │
│   verify they exist                        │
│ ☐ I understand I can leave if unsafe       │
│ ☐ I have read the worker rights guide      │
│                                            │
│ [Connect with this agent] (disabled)       │
└────────────────────────────────────────────┘
```

**Logic:** "Connect with this agent" button is disabled until all 5 checkboxes are checked

---

### 7. Results Header

**Location:** Above results cards

```
Work routes for your profile
[Start again] button
```

**"Start again" behavior:**
- Clears all state from memory and localStorage
- Resets UI (clears selected tiles, dropdowns)
- Returns to Step 1
- Clears progress bar

---

## Safety & Compliance

### Worker Safety Philosophy

The WAA operates on the principle that **workers do not need to be protected from agents — they need to be informed**.

**Key principles:**

1. **Transparent corridor data** — Show demand data with sources so users can verify independently
2. **Red flag education** — Callouts for high-risk occupations explaining what to look for
3. **Verification requirement** — Only verified agents appear; unverified agents cannot contact users
4. **Referral-only framing** — Every agent card says "Referral only — not an endorsement. Verify independently before paying any fees."
5. **No fees collected by platform** — Platform does not handle money; reduces entanglement with agent conduct
6. **Mandatory acknowledgments** — Users must confirm they haven't paid fees and understand referral-only nature

### High-Risk Category Warnings

**Domestic workers:**
- Limited workplace oversight in private homes
- Special warning: Qatar/Saudi domestic visas in <2 weeks = red flag (official process takes 3-6 weeks)

**Construction workers:**
- Wage theft risk
- Document confiscation risk (Gulf kafala system)
- Unsafe conditions risk

**Factory workers:**
- Long hours, limited protections in some countries
- Wage theft risk

**Logistics/warehouse workers:**
- Gulf kafala system risks
- Document confiscation

**Universal red flags (shown for all categories):**
- Upfront recruitment fees
- Employer refuses written contract
- Vague job description
- Pressure to decide quickly

### Disclaimer & Privacy

**Disclaimer bar (every page):**
> "General information only - not legal or immigration advice. Agent listings are referrals only - not endorsements. Always verify current requirements with the relevant authority before paying fees or submitting an application."

**Privacy policy:**
- Platform does NOT collect PII from users
- Leads submitted to agents contain only: name, email, WhatsApp, skill level, occupation, passport country, availability
- No passport copies, CVs, or bank statements stored
- LocalStorage used only for state persistence (user's browser only)

**Data retention:**
- Lead payloads are logged in Cloudflare Worker for debugging (7-day retention)
- Agent notification services (Slack, Telegram, Resend) retain logs per their own policies

---

## Lead Flow & Delivery

### End-to-End Lead Journey

```
1. User completes 4-step wizard
   ↓
2. Clicks "Connect with this agent" on results card
   ↓
3. Fills intake form + 2 checkboxes
   ↓
4. Clicks "Send my details to agent"
   ↓
5. POST /api/agent-lead with JSON payload
   ↓
6. Cloudflare Worker validates payload
   ↓
7. Fetches agents.json, finds agent by agentId
   ↓
8. Fans out in parallel to all configured channels:
   ├─ Slack webhook (if configured)
   ├─ Telegram Bot API (if configured)
   ├─ WhatsApp Business Cloud API (if configured)
   └─ Resend email (always attempted)
   ↓
9. Returns { ok: true, channels: [...results] }
   ↓
10. User sees success message:
    "Your details have been sent. The agent will 
     contact you within 48 hours via email or WhatsApp."
   ↓
11. Agent receives notification(s) with:
    - Corridor (NG→DE)
    - Skill level + occupation
    - Passport country
    - Availability timeline
    - User's name, email, WhatsApp
    - Confirmation: no fees paid, referral understood
    - Timestamp + source URL
   ↓
12. Agent contacts user directly via their preferred channel
```

### Payload Structure

**What's sent to `/api/agent-lead`:**

```json
{
  "name": "Chisom Okafor",
  "email": "chisom@example.com",
  "whatsapp": "+2347012345678",
  "skillLevel": "skilled",
  "occupation": "software_it",
  "passport": "NG",
  "availability": "3months",
  "corridor": "NG-DE",
  "agentId": "agent-NG-DE-IT-001",
  "_replyto": "chisom@example.com",
  "_subject": "Work abroad lead — NG→DE software_it"
}
```

### Notification Channels

#### Slack
- **Requires:** Slack incoming webhook URL
- **Format:** Rich message with lead details
- **Latency:** <1 second typically

#### Telegram
- **Requires:** Bot token + chat ID
- **Format:** Formatted text message
- **Latency:** <2 seconds typically

#### WhatsApp Business Cloud API
- **Requires:** Meta Business Account, WhatsApp Business number
- **Format:** Templated message with lead details
- **Latency:** <3 seconds typically
- **Limitation:** Cannot message personal WhatsApp numbers, only Business API compatible

#### Email (Fallback)
- **Requires:** Resend API key (configured by platform owner)
- **Format:** Formatted email with all lead details
- **Latency:** <5 seconds typically
- **Coverage:** Always sent regardless of other channels

### Worker Code (workers/agent-lead.js)

**Current status:** Built but not yet deployed

**What it does:**

```javascript
export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
    
    try {
      const payload = await request.json();
      
      // Validate payload
      if (!payload.name || !payload.email || !payload.whatsapp || !payload.agentId) {
        return new Response(JSON.stringify({ ok: false, error: 'Missing required fields' }), { status: 400 });
      }
      
      // Fetch agents.json from origin
      const agents = await fetch(`${request.url.split('/api')[0]}/data/agents.json`).then(r => r.json());
      const agent = agents.agents.find(a => a.id === payload.agentId);
      
      if (!agent || agent.verificationStatus !== 'verified') {
        return new Response(JSON.stringify({ ok: false, error: 'Agent not found or not verified' }), { status: 404 });
      }
      
      // Fan out to all notification channels
      const results = await Promise.all([
        agent.notifications.slackWebhookUrl ? notifySlack(agent, payload, env) : null,
        agent.notifications.telegramBotToken ? notifyTelegram(agent, payload, env) : null,
        agent.notifications.whatsappNumber ? notifyWhatsApp(agent, payload, env) : null,
        notifyEmail(agent, payload, env)  // Always attempt email
      ]);
      
      return new Response(JSON.stringify({ ok: true, channels: results.filter(Boolean) }), { status: 200 });
    } catch (err) {
      return new Response(JSON.stringify({ ok: false, error: err.message }), { status: 500 });
    }
  }
};

async function notifySlack(agent, payload, env) {
  // POST to agent.notifications.slackWebhookUrl
}

async function notifyTelegram(agent, payload, env) {
  // POST to Telegram Bot API
}

async function notifyWhatsApp(agent, payload, env) {
  // POST to Meta WhatsApp Business Cloud API
}

async function notifyEmail(agent, payload, env) {
  // POST to Resend API
}
```

---

## Optimization Opportunities

### Current State Assessment

**What's working well:**
- 4-step wizard UX is clear and linear
- Occupation taxonomy matches real user profiles
- Safety gate prevents blind connections to high-risk roles
- Agent matching logic is sound (corridor + occupation + skill)
- State persistence works smoothly (localStorage)

**What needs attention:**

### Optimization 1: Demand Data Expansion

**Current issue:** Very limited occupation-demand.json records. Most corridors show "no demand" because we don't have data yet.

**Problem:** Users see few results even for major corridors (NG-Canada, NG-UK, NG-Germany tech).

**Solution:** Populate occupation-demand.json from primary sources:

**Data sources to mine:**
1. **Germany** — `make-it-in-germany.com` shortage lists (IT, healthcare, trades)
2. **Canada** — `canada.ca` Express Entry tech draws, Francophone Pilot
3. **UK** — `gov.uk` Skilled Worker visa shortage list
4. **Australia** — `immi.homeaffairs.gov.au` skilled occupation list
5. **New Zealand** — `nzimmigration.govt.nz` essential skills list
6. **UAE/Saudi** — Ministry of Labour shortage data, Private sector demand
7. **Singapore** — `mom.gov.sg` sectors requiring foreign workers
8. **Oman** — `mol.gov.om` occupational demand

**Effort:** Medium (data extraction + verification, then JSON serialization)

**Impact:** High (results page shows real opportunities instead of "no demand")

---

### Optimization 2: Corridor-Specific Customization

**Current issue:** All agents see the same 4-step wizard. No branching for regional paths.

**Example:** A user in Cameroon looking for hospitality work in France should see EU-specific pathway info, visa fees, language requirements. Currently shows generic flow.

**Solution:** Add corridor detection after Step 3, branch to corridor-specific content.

**Pseudo-code:**
```javascript
// After step 3 (passport selected), detect if it's a known high-volume corridor
const corridor = `${state.answers.passportCountry}-${detectedDestination}`;

if (CORRIDOR_SPECIFICS[corridor]) {
  // Insert corridor-specific guidance before step 4
  // e.g., EU visa fee (€80), language requirement (B1), processing time (8 weeks)
  // e.g., Gulf kafala system warning, contract verification tips
}
```

**Effort:** Medium (requires corridor-specific data layer)

**Impact:** Medium (better informed decisions, reduced follow-up questions)

---

### Optimization 3: Skill Verification Questions

**Current issue:** "Skilled professional" is self-reported. No actual skill validation.

**Problem:** Agent receives lead from someone claiming "skilled" but no verification. Time wasted on unqualified profiles.

**Solution:** Add optional skill verification questions for skilled tier.

**Example for software_it:**
```
Before we match agents:
- Primary programming language(s): [text]
- Years of professional experience: [dropdown: 1-2 / 3-5 / 5-10 / 10+]
- Current role/title: [text]
- GitHub/portfolio URL: [text, optional]
```

**Effort:** Low (UI only, no backend changes)

**Impact:** High (agents save time, more qualified leads)

---

### Optimization 4: Language Requirement Pre-screening

**Current issue:** Agent in Germany is matched with Nigerian user speaking no German. Leads to no-fault rejection.

**Solution:** Add language question after occupation selection.

**Pseudo-code:**
```javascript
// Step 2.5 — Language pre-screen for language-dependent corridors
const LANGUAGE_REQUIRED_CORRIDORS = {
  'NG-DE': 'German (B1 minimum)',
  'NG-FR': 'French (B1 minimum)',
  'NG-NL': 'Dutch (A2 minimum)',
};

if (LANGUAGE_REQUIRED_CORRIDORS[`${passportCountry}-${detectedDest}`]) {
  // Show language question before proceeding
}
```

**Effort:** Medium (requires corridor-language mapping)

**Impact:** High (reduces mismatched leads)

---

### Optimization 5: Employer Verification Widget

**Current issue:** Safety gate checkboxes are passive — users claim they verified employer but haven't.

**Solution:** Add optional employer verification tool post-lead-submission.

**Flow:**
1. After user submits lead and sees success message
2. Show: "Want to verify this employer before they contact you?"
3. Tool: Search country's business register by employer name + industry
4. Result: "✓ Registered as [name], [industry], active since [year]" or "⚠ Not found in [country] registry"

**Effort:** High (requires APIs to country business registers)

**Impact:** Medium (optional, educational)

---

### Optimization 6: Corridor Popularity Ranking

**Current issue:** Agents are ranked only by tier (featured/lead/free), not by quality or volume.

**Solution:** Rank agents by historical lead conversion + user satisfaction.

**Pseudo-code:**
```javascript
// Sort agents by:
// 1. Tier (featured > lead > free)
// 2. Historical conversion rate (placements / leads received)
// 3. User satisfaction score (avg rating, if collecting feedback)

agents.sort((a, b) => {
  const tierDiff = tierOrder[a.tier] - tierOrder[b.tier];
  if (tierDiff !== 0) return tierDiff;
  
  const conversionDiff = (b.historicalConversion || 0) - (a.historicalConversion || 0);
  if (conversionDiff !== 0) return conversionDiff;
  
  const satisfactionDiff = (b.avgRating || 0) - (a.avgRating || 0);
  return satisfactionDiff;
});
```

**Effort:** High (requires tracking agent performance, collecting feedback)

**Impact:** High (users get matched with better-performing agents)

---

### Optimization 7: Job Offer Pre-capture

**Current issue:** Agent receives lead + WhatsApp, then has to request job details via messaging (slow, friction).

**Solution:** Collect job offer info in platform before lead submission, include in notification.

**UI:**
```
Agent Card
├─ Agent name + badge
├─ Corridors they serve
├─ [Connect with this agent]
├─ Intake form (expand on click)
│  ├─ Your details section
│  │  ├─ Name
│  │  ├─ Email
│  │  └─ WhatsApp
│  ├─ Job details section
│  │  ├─ Expected monthly salary: [text]
│  │  ├─ Expected start date: [date picker]
│  │  ├─ Specific role/title they offered: [text]
│  │  └─ Notes from agent: [textarea]
│  └─ [Send]
```

**Effort:** Low (UI expansion only)

**Impact:** Medium (agents get more context, faster screening)

---

### Optimization 8: Related Opportunities Cross-Sell

**Current issue:** Results show one corridor at a time. No suggestion of related opportunities.

**Example:** User finds demand in Germany for software engineers. Platform doesn't suggest similar demand in Netherlands or Austria (same skill, same region).

**Solution:** After rendering results, inject "Similar opportunities" section.

**Pseudo-code:**
```javascript
// After rendering all matched demand cards
const matchedCountries = matched.map(r => r.countryId);

// Find other countries in same region with same occupation
const similarOpportunities = records.filter(r =>
  r.occupationCategory === occupationCategory &&
  r.skillLevel === skillLevel &&
  !matchedCountries.includes(r.countryId) &&
  REGION_MAP[r.countryId] === REGION_MAP[matchedCountries[0]]  // Same region
).slice(0, 3);

if (similarOpportunities.length) {
  resultsBody.insertAdjacentHTML('beforeend', renderSimilarOpportunitiesSection(similarOpportunities));
}
```

**Effort:** Low (filtering + rendering)

**Impact:** Medium (increases lead volume to agents, helps users discover new corridors)

---

### Optimization 9: Lead Quality Score

**Current issue:** All submitted leads treated equally. Agent has no signal about lead quality.

**Solution:** Add quality score based on form completeness + safety gate completion.

**Scoring:**
```javascript
const qualityScore = {
  baseLine: 50,
  fullProfile: form.querySelector('[name="name"]').value.length > 3 ? +10 : 0,
  validEmail: isValidEmail(form.querySelector('[name="email"]').value) ? +10 : 0,
  validWhatsApp: isValidPhoneNumber(form.querySelector('[name="whatsapp"]').value) ? +10 : 0,
  safetyGateComplete: document.querySelectorAll('.safety-gate input:checked').length === 5 ? +20 : 0,
  avgUsableScore: Math.max(0, baseLine + (fullProfile + validEmail + validWhatsApp + safetyGateComplete))
};

// Include in notification: "Lead quality: 90/100"
```

**Effort:** Low (calculation only)

**Impact:** Low-medium (agents get context, helps prioritize)

---

### Optimization 10: Mobile Optimization

**Current issue:** Wizard works on mobile but form entry is clunky on small screens.

**Solution:** 
- Larger touch targets (min 44px)
- Mobile-first select dropdowns with autocomplete
- Swipe navigation between steps
- Sticky form submit button for intake form

**Effort:** Medium (CSS + UX polish)

**Impact:** High (majority of users access via mobile)

---

### Optimization 11: Fallback When No Agents Match

**Current issue:** "Agents coming soon" message is passive. No CTA.

**Solution:** Suggest alternatives:
1. Email agent interest form (platform collects interested agents, matches later)
2. Blog guides for the corridor (even if no agent yet)
3. "Learn more about this visa route" button linking to pathway details

**UI:**
```html
<div class="waa-agent-placeholder">
  <p>🔄 No verified agents for this corridor yet.</p>
  <p><a href="/pages/partners.html">Become a listed agent</a> or <a href="/blog/">read our guides</a>.</p>
  <form class="agent-interest-form">
    <label>Get notified when agents join this corridor:
      <input type="email" placeholder="your@email.com" required>
    </label>
    <button type="submit">Notify me</button>
  </form>
</div>
```

**Effort:** Low (UI + simple email list)

**Impact:** Medium (builds agent pipeline)

---

### Optimization 12: Bilingual Results

**Current issue:** All content English-only. Nigerian users expect Pidgin/Yoruba phrases.

**Solution:** Add optional language toggle for results explanations (not full i18n, just key terms).

**Example:**
```
English: "High demand for software developers"
Pidgin: "Dem need software developers sotey" / "High demand for software developers sotey"
Yoruba: "Won fi ohun kan wa - software developers"
```

**Effort:** Medium (phrase library + toggle UI)

**Impact:** Medium (better accessibility for less educated users)

---

## Recommended Optimization Sequence

**Phase 1 (Immediate — do first):**
1. Optimization 1: Demand data expansion (high impact, medium effort)
2. Optimization 10: Mobile optimization (high impact, medium effort)

**Phase 2 (Near-term — do next):**
3. Optimization 3: Skill verification questions (high impact, low effort)
4. Optimization 4: Language requirement pre-screening (high impact, medium effort)
5. Optimization 8: Related opportunities cross-sell (medium impact, low effort)

**Phase 3 (Medium-term — do after Phase 2):**
6. Optimization 2: Corridor-specific customization (medium impact, medium effort)
7. Optimization 7: Job offer pre-capture (medium impact, low effort)
8. Optimization 9: Lead quality score (low-medium impact, low effort)

**Phase 4 (Longer-term — nice-to-have):**
9. Optimization 5: Employer verification widget (medium impact, high effort)
10. Optimization 6: Agent performance ranking (high impact, high effort)
11. Optimization 12: Bilingual results (medium impact, medium effort)

---

## Conclusion

The Work Abroad Agent engine is a **functional, evidence-gated bridge between job seekers and verified labour agents**. Its core architecture is sound. With the optimizations outlined above, it can scale from a niche tool to a primary labour market platform for African workers seeking legitimate work abroad opportunities.

**Next steps:**
1. Deploy Cloudflare Worker (`workers/agent-lead.js`) to enable lead delivery
2. Onboard first 3-5 verified agents in high-demand corridors (NG-DE tech, NG-CA tech, NG-QA domestic)
3. Expand occupation-demand.json with primary-source data
4. Implement mobile optimizations and skill verification questions
5. Collect user feedback and iterate

---

**Document prepared by:** MyPathway2Global Platform  
**Last updated:** 2026-12-11  
**Status:** Ready for stakeholder review and optimization roadmap planning
