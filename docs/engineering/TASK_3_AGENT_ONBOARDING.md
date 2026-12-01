# Task 3: Onboard First Agents (1-2 weeks)
**Status:** Ready to execute (queued after Task 1 deployment)  
**Owner:** Growth/Partnerships  
**Timeline:** Weeks 2-3 of sprint  
**Blocker:** None (can start in parallel with Task 1)

---

## Overview

This task brings 3-5 live agents onto the platform. Each agent receives test leads and verifies that the notification flow works end-to-end.

Success = verified agents receiving and responding to test leads within 48 hours.

---

## Priority Agent List (Priority Order)

### 1. NG-DE Tech (Nigeria → Germany, software_it, skilled)
**Why first:** Highest platform demand (NG searchers + German employer demand on occupation-demand.json). Largest revenue opportunity.

**Target agents:**
- Yellowlane Global (found in research)
- Liberty Track Travels (found in research)
- TrackWays (found in research)

**Outreach email template:**
```
Subject: Partnership Opportunity — MyPathway2Global Agent Network

Hi [Name],

We're building a direct corridor between Nigerian IT professionals and 
German employers. We're onboarding 3-5 lead agents for the NG→DE tech corridor 
and want to partner with you.

Here's how it works:
1. You receive leads directly from Nigerian candidates seeking jobs in Germany
2. No fees from candidates — referral-based revenue model
3. We handle intake, matching, and lead delivery via your preferred channel 
   (Slack, Telegram, WhatsApp, email)
4. You manage your own vetting, negotiation, placement

We've verified 49+ German employers actively hiring Nigerian developers 
on our platform. Current monthly lead flow: ~20-30 high-quality leads/month 
in this corridor.

Interested in a pilot? Let's chat.

Best,
[Your name]
MyPathway2Global
```

### 2. NG-CA Tech (Nigeria → Canada, software_it, skilled)
**Why second:** Canadian Express Entry stream for Nigerian IT professionals. High CRS scores possible.

**Target agents:**
- Canadian immigration consultants specialising in tech
- Toronto/Vancouver tech recruitment firms

### 3. NG-QA Domestic (Nigeria → Qatar, domestic_worker, unskilled)
**Why third:** Highest volume corridor but highest risk. Needs verified agent for safety.

**Target agents:**
- Established labour migration firms with Qatar presence
- Must have documented compliance record

---

## Onboarding Process (Per Agent)

**Timeline:** 7-14 days per agent (can run 3 agents in parallel)

### Stage 1: Outreach (Day 1-2)
- Send email to 5-10 target agents in priority corridor
- Subject line: "Partnership Opportunity — MyPathway2Global Agent Network"
- Include: lead volume, revenue model, candidate quality, tech stack
- Request: initial call within 48 hours

### Stage 2: Initial Call (Day 2-3)
- 30-minute call: explain product, lead quality, revenue model
- Ask: What's your preferred notification channel?
  - Slack webhook URL?
  - Telegram bot token + chat ID?
  - WhatsApp Business number (E.164 format)?
  - Email address?
- Collect: Business registration number, incorporation date, founder names
- Collect: Licence number if applicable (migration agent licence, labour licence)

### Stage 3: Due Diligence (Day 3-7)
Verify agent legitimacy before going live. Checklist:

- [ ] Business registration in operating country (CAC Nigeria, Alberta Corporate, etc.)
- [ ] Licence number valid in operating jurisdiction
- [ ] Contact references (1-2 previous clients)
- [ ] No red flags in search results (complaints, lawsuits, regulatory action)
- [ ] Website or LinkedIn profile professional
- [ ] Response time to emails <24 hours

**Red flags to pause on:**
- Unlicensed migration agent in regulated jurisdiction (UK, Canada, Australia, USA)
- Previous complaints about fee fraud or document theft
- No traceable business registration
- Inability to provide reference

### Stage 4: Commercial Agreement (Day 5-7)
Send commercial agreement via solicitor (see: PARTNER_FRAMEWORK.md).

**Key terms:**
- Revenue share: Referral basis (agent keeps 100% of fees collected from employers/candidates, we take platform fee if applicable or 0% for MVP)
- Term: 12 months auto-renewing
- Termination: 30 days notice
- Liability: Each party responsible for own compliance with local laws
- Confidentiality: NDA covering candidate data, employer details

Collect signed agreement before proceeding to Stage 5.

### Stage 5: Credentials Collection (Day 7)
Once agreement signed, collect all required fields:

```json
{
  "id": "agent-NG-DE-IT-001",           // Auto-generated from: CORRIDOR-CATEGORY-SEQUENCE
  "name": "Yellowlane Global",           // Agency full name
  "corridors": ["NG-DE"],                // Origin-destination pairs
  "occupationCategories": ["software_it"],
  "skillLevels": ["skilled"],
  "verificationStatus": "pending",       // Set to "pending" until test passes
  "verifiedAt": null,
  "tier": "free",
  "contactEmail": "agent@yellowlane.com", // Primary contact email
  "notifications": {
    "slackWebhookUrl": "https://hooks.slack.com/services/...", // OR
    "telegramBotToken": "123456789:ABCdef...",                   // OR
    "telegramChatId": "-1234567890",
    "whatsappNumber": "+2348012345678"                            // OR (E.164 format)
  },
  "licenceNumber": "CAC/BN/1234567",     // Business registration or migration licence
  "licenceAuthority": "Corporate Affairs Commission Nigeria",
  "formspreeId": null                    // For optional agent intake form
}
```

Collect:
- Slack webhook URL OR Telegram bot token + chat ID OR WhatsApp number OR email (at least 1 required)
- Business registration number and issuing authority
- Licence number if applicable (migration licence, labour licence)
- Contact email for lead delivery

### Stage 6: Add to Platform (Day 8)
1. Open `src/data/agents.json`
2. Copy the `_template` object
3. Remove `_template` and `_note` keys
4. Fill all fields with Stage 5 data
5. Set `verificationStatus: "pending"` (NOT "verified" yet)
6. Run validation:
   ```bash
   node scripts/validate-agent-registry.js
   # Must pass validation
   
   npm test
   # Must pass all tests
   ```
7. Commit and push:
   ```bash
   git add src/data/agents.json
   git commit -m "agent: Add [AgentName] to registry (NG-DE corridor) — pending verification"
   git push origin main
   ```

### Stage 7: Send Test Lead (Day 8)
Submit a test lead to the agent:

```bash
curl -X POST https://mypathway2global.org.uk/api/agent-lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Lead — John Developer",
    "email": "test-lead@mypathway2global.org.uk",
    "whatsapp": "+2348000000000",
    "agentId": "agent-NG-DE-IT-001",
    "corridor": "NG-DE",
    "occupation": "software_it",
    "skillLevel": "skilled",
    "passport": "NG",
    "availability": "2027-01-15",
    "no_fees_paid": true,
    "referral_understood": true
  }'
```

**Expected:** Agent receives lead within 5-10 seconds (check Slack, email, WhatsApp, Telegram, etc.).

### Stage 8: Verify Response (Day 9-10)
- Agent confirms receipt of test lead
- Agent responds with questions or feedback about lead format
- Agent confirms they can process leads
- Fix any issues:
  - If Slack webhook URL broken: collect new URL, re-test
  - If Telegram bot token invalid: collect new token, re-test
  - If email never arrived: check Resend logs, verify domain is verified, re-test

### Stage 9: Mark as Verified (Day 10)
Once test lead is received and confirmed:

1. Update agents.json:
   ```json
   "verificationStatus": "verified",
   "verifiedAt": "2026-12-15T00:00:00Z"
   ```
2. Commit and push:
   ```bash
   git add src/data/agents.json
   git commit -m "agent: Mark [AgentName] as verified — test leads confirmed (NG-DE)"
   git push origin main
   ```

Agent is now live and receiving real leads.

---

## Parallel Execution

You can run 3 agents through onboarding in parallel:

| Week | Agent 1 (NG-DE) | Agent 2 (NG-CA) | Agent 3 (NG-QA) |
|---|---|---|---|
| Week 2 | Outreach → Due Diligence | Outreach | — |
| Week 2-3 | Agreement → Credentials → Test | Outreach → Due Diligence | Outreach |
| Week 3 | Verified ✅ | Agreement → Test | Due Diligence |
| Week 3+ | — | Verified ✅ | Agreement → Test |

---

## Credential Collection Template

Send this form to each agent to collect required fields:

```
========================================
MYPATH WAY2GLOBAL — AGENT ONBOARDING FORM
========================================

Agent Legal Name: _________________
Country of Operation: _________________
Business Registration Number: _________________
Issuing Authority: _________________

Corridors You Serve (e.g. NG-DE, NG-UK):
  [ ] NG-DE
  [ ] NG-CA
  [ ] NG-UK
  [ ] NG-AU
  [ ] NG-QA
  [ ] Other: _________________

Occupation Categories:
  [ ] software_it
  [ ] healthcare
  [ ] trades
  [ ] care_work
  [ ] construction
  [ ] hospitality
  [ ] logistics
  [ ] Other: _________________

Skill Levels Handled:
  [ ] skilled
  [ ] semi-skilled
  [ ] trades
  [ ] unskilled

NOTIFICATION PREFERENCES (select at least one):

Slack Incoming Webhook URL:
  [ ] I want to use Slack
  Webhook URL: _________________

Telegram Bot:
  [ ] I want to use Telegram
  Bot Token: _________________
  Chat ID: _________________

WhatsApp Business:
  [ ] I want to use WhatsApp
  Business Number (E.164 format, e.g. +2348012345678): _________________

Email:
  [ ] Primary email for lead delivery: _________________

Contact Email for Support: _________________
Contact Phone (optional): _________________

Office Address: _________________
Website (optional): _________________

By signing this form, you confirm:
  [ ] All information is accurate and current
  [ ] You hold all necessary business licences and registrations
  [ ] You comply with local labour migration laws
  [ ] You will not charge candidates any fees
  [ ] You have read and agree to the MyPathway2Global Partnership Agreement

Signature: _________________ Date: _________________
```

---

## Expected Outcomes (End of Task 3)

**Success = 3-5 agents verified & live:**

- [ ] Agent 1 (NG-DE tech): Receiving real leads, responding within 48 hours
- [ ] Agent 2 (NG-CA tech): Receiving real leads, responding within 48 hours
- [ ] Agent 3 (NG-QA domestic): Receiving real leads, responding within 48 hours
- [ ] Agents 4-5 (optional): Additional agents in secondary corridors
- [ ] All agents have `verificationStatus: "verified"` in agents.json
- [ ] Zero complaints about lead quality
- [ ] Zero delivery failures (all test leads received within 5-10 seconds)

---

## Relationship Management (Post-Onboarding)

**Weekly:**
- Monitor lead delivery success rate (target: 99%+)
- Track agent response rate (target: 48-hour response minimum)
- Check Resend/Slack/Telegram logs for failures

**Monthly:**
- 30-minute call with each agent: feedback, issues, suggestions
- Performance review: leads received, placements made, candidate feedback

**Quarterly:**
- Commercial review: revenue share, growth potential, term renewal

---

## Troubleshooting Agent Issues

| Issue | Solution |
|---|---|
| Test lead not received | Check Slack webhook URL/Telegram token/email address; re-test from curl |
| Webhook URL returns 403 | Slack token expired; ask agent to generate new webhook URL |
| Agent not responding to emails | Try phone call; check for spam filters; resend via alternative email |
| Agent asking for upfront fees | Clarify: no payment required, referral-based only; if they insist, do not onboard |
| Agent wants to charge candidates | Do not onboard — violates partnership agreement |
| Lead format questions | Adjust message template based on feedback; redeploy Worker |

---

## Success Metrics (Track Throughout Task 3)

- Lead delivery latency: <5 seconds (measure via test leads)
- Agent response rate: >90% respond to outreach within 48 hours
- Due diligence pass rate: >80% pass verification
- Test lead success rate: 100% of verified agents receive test leads
- Agent retention: 100% stay onboarded through end of Month 1

---

## Next Steps (After Task 3)

Once 3-5 agents are verified and live:

1. **Launch pilot phase:** Open results page to real users → route to verified agents
2. **Monitor lead flow:** Track conversion, response rates, placements
3. **Expand agent roster:** Onboard 5-10 more agents based on lead demand
4. **Optimize commission structure:** Measure revenue opportunity, adjust revenue share if needed
5. **Sprint 2:** Launch Phase 2 optimizations (skill verification, language screening, related opportunities)
