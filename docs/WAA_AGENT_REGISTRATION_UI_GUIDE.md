# WAA Agent Registration & UI Exposure Guide
**Version:** 1.0  
**Updated:** 2026-12-11  
**Purpose:** Step-by-step guide for agents to register, users to access agents, and platform to expose agent features

---

## Part 1: How Users Access Agent Features

### Discovery Path 1: Work Abroad Agent Page
1. User navigates to `https://mypathway2global.org.uk/pages/work-abroad-agent.html`
2. Page header explains: "Tell us your occupation and skill level. We match you to countries where your labour is actively needed..."
3. User begins 4-step wizard

### Discovery Path 2: Navigation Menu
- Main nav bar → "Work Abroad" button (prominent CTA)
- Or Footer → "Work Abroad Agent" link

### Discovery Path 3: Home Page / Blog Content
- Blog posts about work visas mention: "Use the Work Abroad Agent to find verified employers"
- Internal links from blog to WAA page

### Discovery Path 4: Search Results
- If user searches "work visa agent Nigeria" → SEO result points to Work Abroad Agent

---

## Part 2: User Intake Journey (Step-by-Step)

### Entry Point: Results Card Shows Agents

**When results appear, user sees:**

```
┌─────────────────────────────────────────────────┐
│ 🇩🇪 Germany                    [High demand]  │
│                                                 │
│ Germany's Chancenkarte tech shortage...        │
│                                                 │
│ Visa route: Germany Skilled Worker Visa        │
│ Processing: 4-6 weeks | Review official...     │
│                                                 │
│ ═ MATCHED AGENTS ═══════════════════════════   │
│                                                 │
│ AGENT 1:                                       │
│ ┌──────────────────────────────────────────┐  │
│ │ Yellowlane Global              Featured  │  │
│ │                                          │  │
│ │ Handles: NG-DE, GH-DE, NG-UK            │  │
│ │                                          │  │
│ │ [Connect with this agent]                │  │
│ │                                          │  │
│ │ Referral only — not an endorsement.     │  │
│ │ Verify independently before paying fees. │  │
│ └──────────────────────────────────────────┘  │
│                                                 │
│ AGENT 2:                                       │
│ ┌──────────────────────────────────────────┐  │
│ │ TrackWays Global                         │  │
│ │                                          │  │
│ │ Handles: NG-DE, NG-FR, NG-NL            │  │
│ │                                          │  │
│ │ [Connect with this agent]                │  │
│ │                                          │  │
│ │ Referral only — not an endorsement.     │  │
│ │ Verify independently before paying fees. │  │
│ └──────────────────────────────────────────┘  │
│                                                 │
│ [Read blog post: Germany tech visa 2026]      │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

### Click "Connect with this agent"

**Form expands inline:**

```
┌──────────────────────────────────────────┐
│ Yellowlane Global              Featured  │
│                                          │
│ Handles: NG-DE, GH-DE, NG-UK            │
│                                          │
│ ┌─ INTAKE FORM ─────────────────────────┐│
│ │                                       ││
│ │ Full name *                           ││
│ │ [________________________________]    ││
│ │                                       ││
│ │ Email address *                       ││
│ │ [________________________________]    ││
│ │                                       ││
│ │ WhatsApp number *                     ││
│ │ [________________________________]    ││
│ │                                       ││
│ │ ☐ I have not paid any agent fees yet  ││
│ │   (required)                          ││
│ │                                       ││
│ │ ☐ I understand this is a referral,   ││
│ │   not a guarantee of employment       ││
│ │   (required)                          ││
│ │                                       ││
│ │ [Send my details to agent]            ││
│ │                                       ││
│ │ Your details are shared only with     ││
│ │ this agent. Privacy policy            ││
│ │                                       ││
│ └───────────────────────────────────────┘│
│ Referral only — not an endorsement.     │
│ Verify independently before paying fees. │
└──────────────────────────────────────────┘
```

**Form validation:**
- All fields required
- Email format validated
- Phone number international format recommended (e.g., +234...)
- Both checkboxes must be checked
- Submit button disabled until all fields valid

---

### Click "Send my details to agent"

**Loading state:**
```
[Sending...]  (button disabled, text changes)
```

**Success state:**
```
┌──────────────────────────────────────────┐
│ ✓ Your details have been sent.           │
│                                          │
│ The agent will contact you within 48     │
│ hours via email or WhatsApp.             │
│                                          │
│ In the meantime:                         │
│ • Check your email (including spam)      │
│ • Make sure your WhatsApp is active      │
│ • Don't share personal documents yet     │
│                                          │
│ Read: Worker rights guide for Germany    │
│ [→]                                      │
└──────────────────────────────────────────┘
```

**Error state:**
```
┌──────────────────────────────────────────┐
│ ⚠ Something went wrong.                  │
│                                          │
│ Please try again or contact us directly: │
│ hello@mypathway2global.org.uk            │
│                                          │
│ [Try again]                              │
└──────────────────────────────────────────┘
```

---

## Part 3: What Happens Behind the Scenes

### Step 1: User Submits Form

**Payload sent to backend:**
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
  "agentId": "agent-NG-DE-IT-001"
}
```

**Sent to:** `POST /api/agent-lead`

---

### Step 2: Cloudflare Worker Receives & Validates

```javascript
// Worker validates:
1. ✓ Payload has all required fields
2. ✓ Agent exists in agents.json
3. ✓ Agent verificationStatus is "verified" (NOT "pending" or "suspended")
4. ✓ Agent has at least one notification channel configured
```

**If validation fails:**
- Worker returns 400/404/500 error
- User sees error message
- Lead is NOT delivered

**If validation passes:**
- Worker proceeds to fan-out

---

### Step 3: Worker Fans Out to All Channels

**All these happen in parallel (not sequential):**

#### Channel 1: Slack
```
Webhook URL: agent.notifications.slackWebhookUrl
Message format:
┌─ New Work Abroad Lead ─────────────────┐
│                                        │
│ From: Chisom Okafor                   │
│ Email: chisom@example.com             │
│ WhatsApp: +2347012345678              │
│                                        │
│ Corridor: NG → DE                     │
│ Occupation: Software / IT             │
│ Skill level: Skilled professional     │
│ Availability: 1-3 months              │
│                                        │
│ ✓ Confirmed: No fees paid yet        │
│ ✓ Confirmed: Understands referral    │
│                                        │
│ Time: 2026-12-11 14:35:22 UTC        │
│ Source: Work Abroad Agent             │
└────────────────────────────────────────┘

[Reply in thread] [View more leads]
```
**Latency:** <1 second typically

#### Channel 2: Telegram
```
Bot token: agent.notifications.telegramBotToken
Chat ID: agent.notifications.telegramChatId

Message:
📢 New Work Abroad Lead

From: Chisom Okafor
📧 chisom@example.com
📱 +2347012345678

🌍 Corridor: Nigeria → Germany
👔 Occupation: Software / IT
🎓 Level: Skilled professional
⏱️ Available: 1-3 months

✅ No fees paid yet
✅ Understands this is a referral

🔗 Source: Work Abroad Agent
⏰ 2026-12-11 14:35:22 UTC
```
**Latency:** <2 seconds typically

#### Channel 3: WhatsApp Business Cloud API
```
To: agent.notifications.whatsappNumber (e.g., +2348012345678)
Via: Meta WhatsApp Business Cloud API

Message:
Hello! You have a new work abroad lead.

Name: Chisom Okafor
Email: chisom@example.com
WhatsApp: +2347012345678

Corridor: NG → DE
Occupation: Software / IT
Skill Level: Skilled professional
Available: 1-3 months

✓ Confirmed no fees paid
✓ Confirmed referral only

Reply directly to the applicant's WhatsApp or email.

Ref: agent-NG-DE-IT-001 | mp2g-waa
```
**Latency:** <3 seconds typically
**Requirement:** Agent must have WhatsApp Business number on Meta platform (not personal WhatsApp)

#### Channel 4: Email (Always Fallback)
```
To: agent.notifications.contactEmail
From: leads@mypathway2global.org.uk
Subject: Work abroad lead — NG→DE software_it

---

Hello,

You have received a new lead through the MyPathway2Global Work Abroad Agent.

APPLICANT DETAILS
─────────────────
Name: Chisom Okafor
Email: chisom@example.com
WhatsApp: +2347012345678

POSITION DETAILS
────────────────
Corridor: Nigeria → Germany
Occupation: Software / IT
Skill Level: Skilled professional
Availability: 1-3 months

APPLICANT CONFIRMATIONS
───────────────────────
✓ Has NOT paid any agent fees yet
✓ Understands this is a referral, not a guarantee of employment

NEXT STEPS
──────────
Please contact the applicant directly via email or WhatsApp within 48 hours.

Do not ask them to pay any upfront fees. All verification should happen before payment.

---

This is a referral only. MyPathway2Global does not endorse this agent or guarantee employment. 
Always verify employer legitimacy independently.

Questions? hello@mypathway2global.org.uk
```
**Latency:** <5 seconds typically
**Fallback:** Sent if any other channel fails

---

### Step 4: Worker Returns Success Response

```javascript
{
  ok: true,
  channels: [
    "slack_sent",
    "telegram_sent",
    "whatsapp_failed_invalid_number",
    "email_sent"
  ],
  timestamp: "2026-12-11T14:35:22.000Z"
}
```

**User sees:**
✓ Your details have been sent. The agent will contact you within 48 hours via email or WhatsApp.

---

### Step 5: Agent Receives Notifications

Agent checks:
1. **Slack** — Instant notification in team channel
2. **Telegram** — Bot message in configured group/channel
3. **WhatsApp** — Message in Business account
4. **Email** — Fallback if other channels missed

Agent reviews lead details and contacts applicant directly.

---

## Part 4: How Agents Register

### Registration Entry Point 1: "Become a listed agent" button
- Location: Results page (when no agents match)
- CTA: "Become a listed agent →" links to `/pages/partners.html`

### Registration Entry Point 2: Partners page
- Full partnership info and three tiers (Verified Practitioner, Agency Partner, Content Partner)
- Section: "Tier B - Agency Partner" is the WAA tier
- CTA: "Get in touch" → email `hello@mypathway2global.org.uk` with "Partnership enquiry"

### Registration Entry Point 3: Direct outreach
- Platform identifies high-volume corridors
- Contacts agents directly with invitation

---

## Part 5: Agent Onboarding Process (Complete Flow)

### Step 1: Agent Submits Enquiry

**Email to:** `hello@mypathway2global.org.uk`  
**Subject:** `Partnership enquiry`

**Required in email:**
```
Organisation name:
Your role:
Countries/corridors you serve:
Brief description of services:
```

**Example:**
```
Hello,

I represent Yellowlane Global, a licensed migration services firm in Lagos.

We serve Nigeria → Germany and Ghana → Germany work corridors primarily.
We specialize in IT professionals (software developers, engineers) and healthcare workers.

We'd like to become a listed agent on your Work Abroad Agent platform.

Please let me know next steps.

Best regards,
Chisom Okoro
Yellowlane Global
```

---

### Step 2: Platform Requests Full Information

**Email from:** `hello@mypathway2global.org.uk`

**Subject:** `RE: Partnership enquiry — Next steps`

**Email body:**
```
Hi Chisom,

Thanks for your enquiry. We're interested in onboarding Yellowlane Global.

Before we proceed, please provide the following:

AGENT INFORMATION:
─────────────────
1. Full legal business name
2. Business registration number (CAC or equivalent)
3. Issuing authority
4. Year established
5. Office address

OPERATIONAL DETAILS:
───────────────────
1. Work corridors (list as origin-destination, e.g., NG-DE)
2. Occupations you handle (choose from: software_it, engineering, healthcare, finance, teaching, 
   trades, hospitality, care_work, agriculture, retail, domestic_worker, construction, factory, logistics)
3. Skill levels (choose from: skilled, trades, semi_skilled, unskilled)
4. Any countries you're licensed to operate in beyond your corridors?
5. Annual lead/placement volume (optional, helps us scope)

VERIFICATION DOCUMENTS:
──────────────────────
Please provide:
1. Proof of business registration (CAC cert, business licence photo)
2. Professional credentials (immigration consultant cert, law degree, etc)
3. Two professional references (name, role, phone, relationship)

NOTIFICATION PREFERENCES:
────────────────────────
Choose at least one channel for lead notifications:

OPTION A - Slack:
  → Create incoming webhook in your Slack workspace
  → Share the webhook URL

OPTION B - Telegram:
  → Message @BotFather on Telegram
  → Create a new bot: /newbot
  → Share the token (e.g., 1234567890:ABCDEFGH...)
  → Create a Telegram group/channel for leads
  → Add @userinfobot to get the chat ID
  → Share the chat ID (e.g., -1001234567890)

OPTION C - WhatsApp Business:
  → Must be WhatsApp Business number, not personal
  → Share in E.164 format (e.g., +2348012345678)

OPTION D - Email:
  → Share the email address where leads should go
  → (This is always used as fallback)

Please send all documents and info by [DATE].

Next step after we receive this:
1. We'll verify your business registration
2. Contact your references
3. Review your credentials
4. If all passes, we'll send you a partnership agreement
5. Once signed, you'll be live on the platform

Questions? Reply to this email.

Best,
MyPathway2Global Team
```

---

### Step 3: Platform Conducts Due Diligence

**Checks performed (internally):**

```
☐ Business registration verified
  → CAC lookup for Nigerian businesses
  → Equivalent for other countries
  
☐ Professional credentials checked
  → Immigration consultant registration
  → Law degree verification
  → Industry certifications
  
☐ References contacted
  → 2 professional references called
  → Questions: "How long have you known this person? 
    What's their reputation? Any complaints?"
  
☐ Marketing materials reviewed
  → Check website for false claims
  → Scan social media for misleading offers
  → Verify no "approval rate" or "guaranteed visas" claims
  
☐ Complaint history checked
  → Google reviews
  → Industry complaint databases
  → Social media mentions
  
☐ Data protection practices reviewed
  → Do they store PII unnecessarily?
  → Do they have privacy policy?
  → Do they encrypt data?
```

**Timeline:** 5-10 business days

---

### Step 4: Partnership Agreement Sent

**Document:** Legal agreement covering:

```
1. TERM
   - Relationship duration (12 months renewable)
   - Either party can terminate with 30 days notice

2. TRUST FIREWALL (non-negotiable)
   - No commercial influence on pathway rankings
   - No fabricated claims (approval rates, processing times, etc)
   - No suppression of adverse evidence
   - No PII collection by platform
   - Clear disclosure of partnership

3. LEAD DELIVERY
   - Leads sent to agent via agreed channels
   - Lead format and content specified
   - Latency expectations (typically <5 seconds)

4. AGENT RESPONSIBILITIES
   - Contact applicants within 48 hours
   - Do not ask for upfront payment before employer verification
   - Maintain professional conduct
   - Report feedback/complaints to platform

5. PLATFORM RESPONSIBILITIES
   - Verify agents before listing
   - Provide leads matching agent's corridors/occupations
   - Support with technical issues
   - Remove underperforming agents

6. TERMINATION CONDITIONS
   - Violation of trust firewall = immediate termination
   - Non-performance (no response to leads) after 30-day notice
   - Unresolved complaints after 30-day remediation

7. LIMITATION OF LIABILITY
   - Platform not responsible for agent conduct
   - Agent responsible for all client promises
   - Each party responsible for own compliance
```

---

### Step 5: Agent Signs Agreement

- Printed or digital (DocuSign, Adobe Sign, etc)
- Both parties sign
- Executed agreement filed

---

### Step 6: Cloudflare Worker Secrets Configured

**Platform owner runs (one-time):**

```bash
# Set Resend API key for email fallback
npx wrangler secret put RESEND_API_KEY
# → paste your Resend API key

# Set email from address
npx wrangler secret put LEADS_FROM_EMAIL
# → paste: leads@mypathway2global.org.uk

# If using WhatsApp Business Cloud API:
npx wrangler secret put WHATSAPP_API_TOKEN
# npx wrangler secret put WHATSAPP_PHONE_ID
```

---

### Step 7: Agent Entry Created in agents.json

**File:** `src/data/agents.json`

```json
{
  "agents": [
    {
      "id": "agent-NG-DE-IT-001",
      "name": "Yellowlane Global",
      "corridors": ["NG-DE", "GH-DE", "NG-UK"],
      "occupationCategories": ["software_it", "engineering", "healthcare"],
      "skillLevels": ["skilled"],
      "verificationStatus": "pending",
      "verifiedAt": null,
      "tier": "featured",
      "contactEmail": "leads@yellowlane.com",
      "notifications": {
        "slackWebhookUrl": "https://hooks.slack.com/services/T1234/B1234/XXXX...",
        "telegramBotToken": "1234567890:ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefgh",
        "telegramChatId": "-1001234567890",
        "whatsappNumber": "+2348012345678"
      },
      "licenceNumber": "RC1234567",
      "licenceAuthority": "Corporate Affairs Commission Nigeria"
    }
  ]
}
```

**Status:** `verificationStatus: "pending"` (NOT yet shown to users)

---

### Step 8: Test Lead Delivery

**Platform sends test lead:**

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "whatsapp": "+2347000000000",
  "skillLevel": "skilled",
  "occupation": "software_it",
  "passport": "NG",
  "availability": "3months",
  "corridor": "NG-DE",
  "agentId": "agent-NG-DE-IT-001",
  "_isTest": true
}
```

**Agent confirms receipt via:**
- Slack message: "✓ Received test lead"
- Telegram message: "✓ Test lead OK"
- Email reply: "✓ Test successful"
- WhatsApp message: "✓ All working"

---

### Step 9: Verification Status Updated to "Verified"

**File:** `src/data/agents.json`

```diff
{
  "id": "agent-NG-DE-IT-001",
  ...
- "verificationStatus": "pending",
- "verifiedAt": null,
+ "verificationStatus": "verified",
+ "verifiedAt": "2026-12-15T00:00:00Z",
  ...
}
```

**Result:** Agent now appears in results when users match the corridor + occupation

---

### Step 10: Go Live

**Deployment:**
```bash
git add src/data/agents.json
git commit -m "feat: Add Yellowlane Global as verified agent (NG-DE tech)"
git push origin main
# → Auto-deployed to production via GitHub Actions
```

**Agent is now live:**
- Users in NG corridor seeking software_it roles see Yellowlane Global in results
- Leads start flowing to agent's Slack/Telegram/WhatsApp/Email

---

## Part 6: UI Elements Exposing Agents

### Location 1: Work Abroad Agent Results Page
**URL:** `/pages/work-abroad-agent.html`  
**When visible:** After user completes 4-step wizard  
**What shows:** Up to 3 matched agents per country

**UI:**
```
Agent Card
├─ Agent name
├─ Featured badge (if tier="featured")
├─ Corridors served
├─ [Connect with this agent] button
├─ Safety gate (if high-risk occupation)
├─ Intake form (expands on click)
└─ Referral disclaimer
```

---

### Location 2: "No agents" Fallback
**When visible:** When no agents match the user's corridor/occupation  
**What shows:**

```
Verified agents for this corridor coming soon.
[Become a listed agent →]
```

**Link:** Goes to `/pages/partners.html`

---

### Location 3: Partners Page
**URL:** `/pages/partners.html`  
**What shows:**
- Three partnership tiers
- Tier B description: Agency Partner (the WAA tier)
- Trust firewall rules
- Due diligence process
- Call to action: "Get in touch" with email

---

### Location 4: Blog Posts
**Where:** Work visa guides, country playbooks  
**How agents exposed:**
- Text mention: "Use the Work Abroad Agent to find verified employers in [country]"
- CTA button: "Find agents in [country] →" links to WAA page with corridor pre-selected
- Example: Ireland nursing post links to WAA with skillLevel=skilled, occupationCategory=healthcare

---

### Location 5: Header Navigation (Future)
**Potential:**
- "Find work agents" in main nav (future phase)
- Dropdown showing popular corridors (NG-DE, NG-UK, NG-CA)
- Quick-link: "Connect with agent"

---

## Part 7: Agent Verification Badge

### What's a "Featured" Badge?

```html
<span class="waa-agent-badge-featured">Featured</span>
```

**Visual:** Gold/amber badge on agent card

**Meaning:** Agent paid for premium tier listing  
**NOT:** Agent is higher quality or more trustworthy  
**Important:** All agents pass same verification standard

---

## Part 8: Safety Disclaimers

### On Every Agent Card

```
Referral only — not an endorsement. 
Verify independently before paying any fees.
```

### On Every Results Page

```
General information only - not legal or immigration advice. 
Agent listings are referrals only - not endorsements. 
Always verify current requirements with the relevant authority 
before paying fees or submitting an application.
```

### In Privacy Policy

```
Platform does NOT collect passport copies, CVs, or bank statements.
Leads submitted contain only: name, email, WhatsApp, skill level, 
occupation, passport country, availability.
```

---

## Part 9: Monitoring & Feedback

### How Platform Monitors Agent Performance

**Metrics collected:**
1. Lead delivery latency (target: <5 seconds)
2. Agent response rate (target: 48-hour response)
3. User feedback (collected post-connection)
4. Complaint rate (tracked from users)

**Agent performance scores (future feature):**
```javascript
// In results, agents ranked by:
1. Tier (featured > lead > free)
2. Historical conversion rate (placements / leads)
3. User satisfaction score (avg rating)
```

---

### User Feedback Loop (Future)

**After agent contacts user, platform sends:**

```
Quick feedback
How was your experience with [Agent Name]?
☆☆☆☆☆  (1-5 stars)

[Optional comments]
_________________________________

[Submit]
```

**Purpose:** Improve agent ranking, detect problems early

---

## Part 10: Common Scenarios

### Scenario 1: User submits lead but doesn't hear back in 48 hours

**User options:**
1. Contact platform: `hello@mypathway2global.org.uk`
2. Platform investigates:
   - Was lead delivered to agent? (check Worker logs)
   - Did agent receive notification? (check Slack/Telegram/email logs)
   - Contact agent: "Lead was delivered 48h ago, did you receive it?"
3. If agent didn't receive: Re-send lead or investigate notification channel issue
4. If agent received but didn't respond: Issue 30-day warning, then suspend/terminate

---

### Scenario 2: User is asked for upfront payment

**User reports to:** `hello@mypathway2global.org.uk`  
**Platform action:**
1. Flag incident in agent record
2. Contact agent: "Lead complainant says you asked for upfront payment"
3. Agent response required within 7 days
4. If verified: 30-day probation, then termination
5. User refunded (if applicable) or supported

---

### Scenario 3: Agent is not responding to any leads

**Platform monitoring (automated):**
1. Track lead delivery vs agent response rate
2. If <30% response rate over 30 days: Issue warning
3. After 60 days of low response: Suspend agent
4. After 90 days: Terminate partnership

---

## Appendix: Agent Registration Checklist

### Pre-Registration Checklist

- [ ] Business is registered and licensed
- [ ] At least 2 professional references ready
- [ ] Professional credentials/certifications compiled
- [ ] Proof of registration documents digitized
- [ ] Website/marketing materials reviewed (no false claims)
- [ ] Notification channel (Slack/Telegram/WhatsApp) set up
- [ ] Email address for leads confirmed

### Post-Registration Checklist

- [ ] Email submitted to platform
- [ ] Full information packet submitted
- [ ] Documents uploaded/emailed
- [ ] References contacted by platform
- [ ] Due diligence passed
- [ ] Partnership agreement received and reviewed
- [ ] Agreement signed and returned
- [ ] Notification channels tested
- [ ] agents.json entry created with verificationStatus="pending"
- [ ] Test lead received and acknowledged
- [ ] verificationStatus updated to "verified"
- [ ] Go live — agent appears in results

---

## Summary

**For users:** Work Abroad Agent is a 4-step wizard + matched agent cards. Click "Connect" → fill form → lead sent to agent → agent contacts within 48 hours.

**For agents:** Registration is a 10-step process requiring due diligence, agreement, and notification setup. Once verified, agents receive qualified leads in real-time via Slack/Telegram/WhatsApp/Email.

**For platform:** Agents are verified before listing, ranked by tier + performance, and monitored for compliance with trust firewall rules.

---

**Document prepared by:** MyPathway2Global Platform  
**Last updated:** 2026-12-11  
**Status:** Ready for agent onboarding and user education

