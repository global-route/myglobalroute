# Work Abroad Agent (WAA) — Quick Reference
**Version:** 1.0  
**Updated:** 2026-12-11  
**Purpose:** One-page overview for stakeholders

---

## What is the WAA Engine?

A 4-step intake wizard that matches job seekers with verified labour agents based on occupation, skill level, passport country, and labour demand data.

**URL:** `https://mypathway2global.org.uk/pages/work-abroad-agent.html`

---

## User Journey (4 Steps)

```
Step 1: Skill level?
  → Skilled | Trades | Semi-skilled | General labour
  
Step 2: Occupation?
  → (dropdown, populated by step 1)
  → Software IT, Healthcare, Engineering, etc
  
Step 3: Passport country?
  → 28 African countries + Other
  
Step 4: Availability?
  → Ready now | 1-3 months | 3-6 months | 6-12 months
  
↓
  
RESULTS: Countries with labour demand
  
For each country:
  ├─ Country name + flag + demand level
  ├─ Visa route details
  └─ Matched agents (up to 3)
  
For each agent:
  ├─ Agent name + featured badge (optional)
  ├─ Corridors served
  ├─ Safety gate (if high-risk occupation)
  ├─ [Connect with this agent] button
  │  └─ Intake form (expand on click)
  │     ├─ Full name
  │     ├─ Email
  │     ├─ WhatsApp number
  │     ├─ ☐ No fees paid yet
  │     ├─ ☐ Understand this is referral only
  │     └─ [Send my details to agent]
  └─ Related blog posts (injected)
```

---

## Key Features

### 1. Occupation-Driven Routing
- Filters labour demand by user's exact occupation
- Only shows countries with **documented labour shortage data**
- Sorted by demand level (high → medium → low)

### 2. Corridor-Based Agent Matching
- Matches agents to user's origin (passport) + destination corridor
- Verifies agent handles user's occupation + skill level
- Returns top 3 agents ranked by tier (featured → lead → free)

### 3. Safety Gate for High-Risk Roles
- Triggers for: domestic workers, construction, factory, logistics
- Requires user to confirm 5 safety checkpoints before connecting
- Includes country-specific red flags

### 4. Lead Delivery
- Form submission → POST to `/api/agent-lead` (Cloudflare Worker)
- Fans out to agent via: Slack + Telegram + WhatsApp + Email
- All in parallel (target: <5 seconds total)

### 5. State Persistence
- User progress saved to localStorage
- Can close browser and resume wizard

### 6. Related Content
- Blog posts injected per country after results render
- Keeps users on platform, provides context

---

## Data Models

### occupation-demand.json
```
{
  "countryId": "DE",
  "skillLevel": "skilled",
  "occupationCategory": "software_it",
  "demandLevel": "high",
  "notes": "...",
  "visaRoute": "de-skilled-worker",
  "sourceUrl": "https://...",
  "updatedAt": "2026-11-01"
}
```

### agents.json (v1.1.0)
```
{
  "id": "agent-NG-DE-IT-001",
  "name": "Yellowlane Global",
  "corridors": ["NG-DE", "GH-DE"],
  "occupationCategories": ["software_it"],
  "skillLevels": ["skilled"],
  "verificationStatus": "verified",  // Only "verified" shown to users
  "tier": "featured",
  "contactEmail": "leads@yellowlane.com",
  "notifications": {
    "slackWebhookUrl": "https://hooks.slack.com/...",
    "telegramBotToken": "1234567890:ABC...",
    "telegramChatId": "-1001234567890",
    "whatsappNumber": "+2348012345678"
  },
  "licenceNumber": "RC1234567",
  "licenceAuthority": "Corporate Affairs Commission Nigeria"
}
```

---

## Agent Verification Status

| Status | Visible to Users | Description |
|--------|-----------------|-------------|
| `verified` | ✓ YES | Passed due diligence, appears in results |
| `pending` | ✗ NO | Submitted, under review |
| `suspended` | ✗ NO | Temporarily inactive (complaint, refund, etc) |
| `terminated` | ✗ NO | Permanently removed (trust firewall violation) |

---

## High-Risk Category Warnings

Triggers for: `domestic_worker`, `construction`, `factory`, `logistics`

**Safety callout + 5-checkbox gate:**
1. ✓ NOT asked to pay recruitment fee upfront
2. ✓ Seen written job description with salary
3. ✓ Know employer's name and can verify
4. ✓ Understand can leave if unsafe
5. ✓ Read worker rights guide for country

**All 5 required to unlock "Connect" button**

---

## Lead Delivery Flow

```
User submits intake form
        ↓
POST /api/agent-lead
        ↓
Cloudflare Worker
        ├─ Validates payload
        ├─ Fetches agents.json
        ├─ Finds agent by ID
        ├─ Confirms "verified" status
        └─ Fans out in parallel:
           ├─ Slack webhook (if configured)
           ├─ Telegram Bot API (if configured)
           ├─ WhatsApp Business Cloud API (if configured)
           └─ Resend email (always attempted)
        ↓
{ ok: true, channels: ["slack_sent", "email_sent"] }
        ↓
User sees: "Your details have been sent. 
           The agent will contact you within 48 hours."
        ↓
Agent receives notification in real-time
```

---

## Agent Registration (10 Steps)

```
1. Agent emails: hello@mypathway2global.org.uk
   Subject: "Partnership enquiry"

2. Platform requests full info:
   - Business registration + licence
   - Credentials + 2 references
   - Corridors + occupations + skill levels
   - Notification channels (Slack/Telegram/WhatsApp/Email)

3. Platform conducts due diligence:
   - Verify business registration
   - Contact references
   - Review credentials
   - Check marketing materials for false claims
   - Scan complaint history

4. Platform sends partnership agreement
   (Trust firewall rules: no commercial influence, 
    no fabricated claims, no PII collection)

5. Agent signs agreement

6. Platform configures Cloudflare Worker secrets
   (Resend API key, etc)

7. Agent entry created in agents.json
   (verificationStatus: "pending")

8. Test lead sent to agent
   Agent confirms receipt via Slack/Telegram/WhatsApp/Email

9. verificationStatus updated to "verified"
   in agents.json

10. Code deployed to production
    Agent appears in results
```

---

## UI Locations Exposing Agents

| Location | URL | Visible When |
|----------|-----|--------------|
| WAA Results Page | `/pages/work-abroad-agent.html` | User completes 4-step wizard |
| "No agents" Fallback | `/pages/work-abroad-agent.html` | No agents match corridor |
| Partners Page | `/pages/partners.html` | User clicks "Become a listed agent" |
| Blog Posts | `/blog/...` | Related content mentions agents |
| Search | Google | Long-tail keywords (future) |

---

## Disclaimers

### On Every Agent Card
> "Referral only — not an endorsement. Verify independently before paying any fees."

### On Every Results Page
> "General information only - not legal or immigration advice. Agent listings are referrals only - not endorsements. Always verify current requirements with the relevant authority before paying fees or submitting an application."

### In Privacy Policy
> "Platform does NOT collect passport copies, CVs, or bank statements. Leads submitted contain only: name, email, WhatsApp, skill level, occupation, passport country, availability."

---

## Trust Firewall (Non-Negotiable Rules)

1. **No commercial influence on pathway rankings**
   - Agent payment cannot influence which routes are recommended

2. **No fabricated claims**
   - Cannot publish: approval rates, processing time guarantees, success rates, "zero deposit" (where deposit exists)
   - Cannot attribute false claims to platform data

3. **No suppression of adverse evidence**
   - If pathway has documented blockers, information is published

4. **No PII in platform**
   - Platform does not collect, store, or transmit passport copies, CVs, bank statements

5. **Clear disclosure**
   - Any partner whose content appears must be disclosed

**Violation consequence:** Immediate termination + removal from results

---

## Current Status

| Component | Status | Notes |
|-----------|--------|-------|
| 4-step wizard | ✓ Deployed | Live on production |
| Results engine | ✓ Deployed | Matches demand + agents |
| Intake forms | ✓ Deployed | Captures user details |
| Cloudflare Worker | ✓ Built, not deployed | Handles lead fan-out |
| agents.json schema | ✓ Ready | v1.1.0 with notifications |
| Agent verification layer | ✓ Ready | Due diligence process documented |
| Demand data | ⚠ Limited | High-priority expansion needed |
| Mobile optimization | ⚠ Partial | Needs form UX polish |
| Multi-language UI | ⚠ Future | English-only currently |

---

## Optimization Roadmap

### Phase 1 (Immediate)
- [ ] Expand occupation-demand.json from primary sources (Germany, Canada, UK, Australia, UAE)
- [ ] Mobile optimization (larger touch targets, sticky submit button)

### Phase 2 (Near-term)
- [ ] Skill verification questions (for skilled tier)
- [ ] Language requirement pre-screening (corridor-specific)
- [ ] Related opportunities cross-sell

### Phase 3 (Medium-term)
- [ ] Corridor-specific customization (visa fees, processing times, language requirements)
- [ ] Job offer pre-capture in intake form
- [ ] Lead quality score (included in agent notification)

### Phase 4 (Longer-term)
- [ ] Employer verification widget
- [ ] Agent performance ranking (conversion rate + satisfaction)
- [ ] Bilingual results (Pidgin, Yoruba, French)

---

## Metrics to Track

### User-Side
- WAA page visits
- Completion rate (% finishing 4-step wizard)
- Results page bounce rate
- Agent connect rate (% clicking "Connect")
- Form submission rate (% completing intake)
- Conversion-to-placement rate (future, requires feedback loop)

### Agent-Side
- Leads received (per agent, per month)
- Response rate (% of agents responding within 48h)
- Conversion rate (placements / leads received)
- User satisfaction score (future, post-connection survey)
- Churn rate (agents terminating)

---

## Success Criteria

**For users:**
- Leads to verified agents within seconds
- 48-hour contact time from agent (documented)
- No upfront fees asked before employer verification
- Clear, transparent labour demand data

**For agents:**
- Pre-qualified leads (occupation, skill level, passport match)
- Real-time notifications (Slack/Telegram/WhatsApp/Email)
- <5-second lead delivery latency
- Clear lead information (corridor, availability, skills, contact)

**For platform:**
- Zero trust firewall violations
- 90%+ agent response rate to leads
- 70%+ lead-to-contact conversion
- Positive user feedback / low complaint rate

---

## Common Questions

### Q: Can agents buy better ranking?
**A:** No. Tier (featured/lead/free) is commercial, but doesn't influence algorithmic ranking by demand or suitability. All verified agents are equal in visibility.

### Q: What if an agent asks for upfront payment?
**A:** Report to `hello@mypathway2global.org.uk`. Platform investigates and can suspend/terminate agent. Trust firewall violation.

### Q: Can users share details with multiple agents?
**A:** Yes, there's one form per agent. Users can submit separate forms to multiple agents on the same results page.

### Q: What happens if a lead delivery fails?
**A:** Worker returns partial success (e.g., Slack failed, email sent). User still sees success message (email always gets through). Agent sees lead via multiple channels, so at least one succeeds.

### Q: How are corridors formatted?
**A:** `ORIGIN-DESTINATION` using 2-letter ISO country codes (e.g., `NG-DE`, `GH-UK`). Wildcards supported: `NG-*` (any destination), `*-DE` (any origin).

---

## Documentation Files

| File | Purpose |
|------|---------|
| `WAA_ENGINE_COMPREHENSIVE_DOCUMENTATION.md` | Deep dive: architecture, features, data models, optimizations |
| `WAA_AGENT_REGISTRATION_UI_GUIDE.md` | Step-by-step: agent registration, user journey, lead flow |
| `WAA_QUICK_REFERENCE.md` | (This file) One-page overview |

---

## Next Steps

1. **Deploy Cloudflare Worker** (`workers/agent-lead.js`)
   - Set Resend API secrets
   - Deploy as separate named worker
   - Add `/api/agent-lead*` route

2. **Onboard first 3-5 agents** in high-demand corridors
   - NG-DE tech (Nigeria → Germany software developers)
   - NG-CA tech (Nigeria → Canada Express Entry)
   - NG-QA domestic (Nigeria → Qatar domestic workers)

3. **Expand occupation-demand.json**
   - Mine Germany Chancenkarte IT shortage list
   - Canada Express Entry tech draws
   - UK Skilled Worker shortage list

4. **Implement Phase 1 optimizations**
   - Mobile UX improvements
   - Demand data population

5. **Collect feedback & iterate**
   - User satisfaction surveys (post-connection)
   - Agent satisfaction (leads quality, delivery)
   - Optimize form fields based on data

---

**For detailed information, see:**
- Comprehensive documentation: `WAA_ENGINE_COMPREHENSIVE_DOCUMENTATION.md`
- Registration & UI guide: `WAA_AGENT_REGISTRATION_UI_GUIDE.md`

**Questions?** Contact: `hello@mypathway2global.org.uk`

