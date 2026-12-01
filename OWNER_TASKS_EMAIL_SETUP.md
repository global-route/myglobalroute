# Owner Tasks — Email System Setup
**For:** Project owner/decision maker  
**Purpose:** Critical actions needed to make email system fully operational  
**Status:** Ready to execute

---

## 🎯 CRITICAL OWNER TASKS

### TASK 1: Verify Email Sending Account
**What:** Confirm the sender email is verified in Resend  
**Current:** leads@mypathway2global.org.uk (verify this is set up)

**Action Items:**
- [ ] Login to Resend (https://resend.com)
- [ ] Go to Domains/Senders
- [ ] Confirm leads@mypathway2global.org.uk is verified
- [ ] If NOT verified: Verify domain + sender email
- [ ] Add any additional sender emails needed
- [ ] Save verification details

**Why:** Without verified sender, emails will bounce

---

### TASK 2: Set Cloudflare Worker Secrets
**What:** Configure environment variables for email system  
**Location:** Cloudflare Workers dashboard

**Secrets to Set (3 total):**

```
1. RESEND_API_KEY
   - Get from: Resend dashboard (https://resend.com/api-keys)
   - Value: Your API key
   - Set via: wrangler secret put RESEND_API_KEY

2. LEADS_FROM_EMAIL
   - Value: leads@mypathway2global.org.uk
   - Set via: wrangler secret put LEADS_FROM_EMAIL

3. WHATSAPP_API_TOKEN (Optional, if using WhatsApp)
   - Get from: Facebook Business Manager
   - Set via: wrangler secret put WHATSAPP_API_TOKEN
```

**Action Items:**
- [ ] Get RESEND_API_KEY from Resend dashboard
- [ ] Run: `wrangler secret put RESEND_API_KEY`
- [ ] Enter your API key
- [ ] Run: `wrangler secret put LEADS_FROM_EMAIL`
- [ ] Enter: leads@mypathway2global.org.uk
- [ ] (Optional) Set WhatsApp token if needed
- [ ] Verify via: `wrangler deploy`

**Why:** Worker needs these to send emails via Resend

---

### TASK 3: Customize Email Placeholders
**What:** Replace generic placeholders with YOUR actual information

**Placeholders to Customize (across all 31 templates):**

```
[CALENDAR_LINK]
└─ Your Calendly/Acuity Scheduling link
└─ Example: https://calendly.com/yourname/20min
└─ ACTION: Get your calendar link, replace in all templates

[YOUR_NAME]
└─ Your full name
└─ Example: John Smith
└─ ACTION: Replace in all templates

[YOUR_EMAIL]
└─ Your contact email
└─ Example: john@mypathway2global.org.uk
└─ ACTION: Replace in all templates

[YOUR_COMPANY]
└─ Your company name (if different)
└─ Default: MyPathway2Global
└─ ACTION: Keep as-is OR customize

[SUPPORT_EMAIL]
└─ Support contact email
└─ Example: support@mypathway2global.org.uk
└─ ACTION: Verify this email exists
```

**Action Items:**
- [ ] Get your Calendly/Acuity calendar link
- [ ] Enter your full name
- [ ] Confirm your contact email
- [ ] Verify support email exists
- [ ] Update all 31 templates with these values
- [ ] Test by sending 1 email to yourself

**Why:** Templates need YOUR info to be authentic

---

### TASK 4: Set Up Notification Channels (Optional but Recommended)
**What:** Configure how agents receive notifications  
**Options:** Slack, Telegram, WhatsApp, Email

**Choose Your Preferred Channel(s):**

```
OPTION A: Email Only (Simplest)
├─ No setup needed
├─ Uses Resend API
├─ Already configured
└─ STATUS: ✅ Ready

OPTION B: Slack (Recommended for tech-savvy agents)
├─ [ ] Create Slack workspace (or use existing)
├─ [ ] Create incoming webhook
├─ [ ] Get webhook URL
├─ [ ] Add to agent config
└─ Setup time: 10 min

OPTION C: Telegram (Good for international)
├─ [ ] Create Telegram bot
├─ [ ] Get bot token + chat ID
├─ [ ] Add to agent config
└─ Setup time: 10 min

OPTION D: WhatsApp (Best for Nigeria/Africa)
├─ [ ] Get WhatsApp Business API access
├─ [ ] Get phone ID + API token
├─ [ ] Configure in Worker
└─ Setup time: 20 min
```

**Action Items:**
- [ ] Decide which notification channels to support
- [ ] Email: Already set up ✅
- [ ] Slack: (Optional) Create webhook URL
- [ ] Telegram: (Optional) Create bot token
- [ ] WhatsApp: (Optional) Get API credentials
- [ ] Add to agents.json configuration

**Why:** Agents need to receive leads in real-time

---

### TASK 5: Configure Agent Recipients (agents.json)
**What:** Set up which agents receive which leads  
**File:** src/data/agents.json

**Current Agents (3 verified):**
- agent-NG-DE-IT-001 (TechBridge International) → leads@techbridge-intl.de
- agent-NG-CA-IT-001 (Global Pathways Canada) → leads@globalpathways.ca
- agent-NG-GB-HC-001 (UK Healthcare Recruitment) → placements@ukhealthcare-recruitment.co.uk

**Action Items:**
- [ ] Review current agents in agents.json
- [ ] Verify contact emails are correct
- [ ] Add new verified agents as they onboard
- [ ] For each agent, set:
  - contactEmail (primary notification)
  - slackWebhookUrl (if using Slack)
  - telegramBotToken + telegramChatId (if using Telegram)
  - whatsappNumber (if using WhatsApp)
- [ ] Test by sending a test lead to each

**Why:** This controls where leads go

---

### TASK 6: Set Up Campaign Tracking (Optional but Recommended)
**What:** Track email sends, opens, clicks  
**Tools:** Mailtrack, HubSpot, or manual BCC

**Choose Tracking Method:**

```
OPTION A: Mailtrack (Simplest, Gmail-based)
├─ [ ] Go to mailtrack.io
├─ [ ] Install extension for Gmail
├─ [ ] Enable tracking
├─ Setup time: 5 min
└─ Cost: Free or $5/month

OPTION B: HubSpot (Most complete, CRM-based)
├─ [ ] Create HubSpot account
├─ [ ] Set up 15 agent contacts
├─ [ ] Send emails via HubSpot
├─ Setup time: 20 min
└─ Cost: Free tier available

OPTION C: Manual BCC (No setup, manual tracking)
├─ BCC yourself on each email
├─ Monitor inbox for bounces
├─ Track replies manually
├─ Setup time: 0 min
└─ Cost: Free
```

**Action Items:**
- [ ] Choose tracking method (Mailtrack recommended)
- [ ] Install/set up tracking tool
- [ ] Send first test email with tracking
- [ ] Monitor for opens/clicks
- [ ] Log metrics in TASK_3_CAMPAIGN_LAUNCH_TRACKER.csv

**Why:** You need to see if agents open/click emails

---

### TASK 7: Approve 5-Email Test Campaign
**What:** Give approval to send 5 branded test emails  
**To:** oghenesuvwe@mypathway2global.org.uk (your testing inbox)

**What Will Happen:**
1. Email 1 sent: Partnership Discovery
2. Email 2 sent: Verification Request
3. Email 3 sent: Commercial Agreement
4. Email 4 sent: Test Lead Delivery
5. Email 5 sent: Onboarding Success

**Timeline:** Spread over 48 hours (1-2 per day)

**Action Items:**
- [ ] Review QUICK_START_5EMAIL_CAMPAIGN.md
- [ ] Approve sending 5 emails to oghenesuvwe@
- [ ] Confirm timeline works for you
- [ ] Give signal to execute
- [ ] Monitor delivery + opens

**Why:** Tests the entire system end-to-end before real agents

---

### TASK 8: Review & Approve Brand Guidelines
**What:** Confirm email branding is correct  
**File:** EMAIL_TEMPLATES_BY_ROLE_COMPLETE.md

**Review Checklist:**
- [ ] Colors correct? (#1F2937, #059669, #F59E0B)
- [ ] Typography acceptable? (Sans-serif, 14-16px body)
- [ ] Logo placement correct?
- [ ] Footer links correct? (mypathway2global.org.uk, support email, LinkedIn)
- [ ] Overall design professional?
- [ ] Mobile layout acceptable?

**Action Items:**
- [ ] Review sample templates
- [ ] Approve or request changes
- [ ] If changes needed: List specific modifications
- [ ] Once approved: Lock in for all 31 templates

**Why:** Ensures brand consistency across all communications

---

### TASK 9: Set Up Agent Onboarding Process
**What:** Define how agents move from outreach → verified → active

**Current Flow:**
```
1. Email 1 sent (Discovery)
   └─ Agent shows interest

2. Email 2 sent (Verification)
   └─ Agent submits docs

3. Email 3 sent (Commercial)
   └─ Agent signs agreement

4. Email 4 sent (Test Lead)
   └─ Agent assesses test

5. Email 5 sent (Success)
   └─ Agent is ACTIVE ✅
   └─ Real leads begin
```

**Action Items:**
- [ ] Review this flow
- [ ] Approve OR request modifications
- [ ] Set SLAs (how long agents have to respond)
- [ ] Assign owner for each stage:
  - [ ] Discovery: Who follows up?
  - [ ] Verification: Who reviews docs?
  - [ ] Commercial: Who negotiates?
  - [ ] Testing: Who sends test leads?
  - [ ] Success: Who does onboarding call?
- [ ] Create calendar reminders for each stage

**Why:** Ensures consistent, timely agent onboarding

---

### TASK 10: Establish Communication SLAs
**What:** Set response time expectations

**Recommended SLAs:**

```
Agent to Us:
├─ Initial inquiry response: 24 hours
├─ Document submission: 5 business days
├─ Agreement signature: 3 business days
├─ Test lead feedback: 2 business days
└─ Go-live readiness: Within 10 days

Us to Agent:
├─ Initial outreach: Same day
├─ Inquiry response: 24 hours
├─ Document review: 48 hours
├─ Agreement turnaround: 24 hours
├─ Test lead delivery: Within 48h of go-live
├─ Real lead delivery: <5 seconds
└─ Support response: 24 hours
```

**Action Items:**
- [ ] Review these SLAs
- [ ] Modify if needed for your business
- [ ] Document in partnership agreement
- [ ] Communicate to all agents
- [ ] Set calendar reminders for follow-ups

**Why:** Keeps everyone aligned on expectations

---

### TASK 11: Set Up Escalation Path
**What:** Define what to do when things go wrong

**Escalation Scenarios:**

```
Agent Not Responding
├─ Day 3: First follow-up email
├─ Day 7: Second follow-up
├─ Day 14: Phone call or escalate
└─ Day 21: Consider removing from list

Email Delivery Failures
├─ Check Resend logs
├─ Verify agent email is correct
├─ Try alternate email
├─ Notify agent of issue
└─ Escalate to support

Low Response Rates
├─ Review template effectiveness
├─ Check timing of sends
├─ Try alternate messaging
├─ Consider different distribution
└─ Escalate for decision

Agent Issues/Complaints
├─ Owner reviews case
├─ Determine if system issue or partner issue
├─ Take corrective action
├─ Document outcome
└─ Update process if needed
```

**Action Items:**
- [ ] Assign owner for escalations
- [ ] Define decision criteria for each scenario
- [ ] Set calendar reminders for follow-ups
- [ ] Create escalation log template

**Why:** Ensures issues are handled quickly and consistently

---

### TASK 12: Create Dashboard/Reporting
**What:** Set up way to track campaign progress

**Key Metrics to Track:**
- Emails sent (total + by agent tier)
- Delivery rate (%)
- Open rate (%)
- Click rate (%)
- Reply rate (%)
- Agents in pipeline (by stage)
- Response time (avg)
- Conversion to verified (%)

**Action Items:**
- [ ] Choose reporting tool (Google Sheets, HubSpot, custom)
- [ ] Set up daily/weekly reports
- [ ] Assign owner for data collection
- [ ] Set up automated alerts for:
  - [ ] High bounce rate (>5%)
  - [ ] Low open rate (<10%)
  - [ ] Agents not responding (>7 days)
- [ ] Schedule weekly review meeting

**Why:** You need visibility into campaign performance

---

## 📋 OWNER TASKS SUMMARY

### Critical (Must Do):
1. ✅ Verify email sender in Resend
2. ✅ Set Cloudflare Worker secrets
3. ✅ Customize email placeholders
4. ✅ Approve 5-email test campaign
5. ✅ Set up agent onboarding process

### Important (Should Do):
6. ✅ Configure notification channels
7. ✅ Set up campaign tracking
8. ✅ Review & approve branding
9. ✅ Establish communication SLAs

### Nice to Have (Can Do):
10. ✅ Set up escalation path
11. ✅ Create dashboard/reporting
12. ✅ Additional customizations

---

## ⏱️ TIME ESTIMATES

| Task | Time | Priority |
|---|---|---|
| 1. Verify email sender | 10 min | CRITICAL |
| 2. Set Worker secrets | 15 min | CRITICAL |
| 3. Customize placeholders | 20 min | CRITICAL |
| 4. Configure notifications | 20 min | IMPORTANT |
| 5. Set up tracking | 15 min | IMPORTANT |
| 6. Review branding | 15 min | CRITICAL |
| 7. Set up onboarding | 20 min | IMPORTANT |
| 8. Set SLAs | 15 min | IMPORTANT |
| 9. Escalation path | 15 min | NICE-TO-HAVE |
| 10. Dashboard setup | 30 min | NICE-TO-HAVE |
| 11. Approve test campaign | 5 min | CRITICAL |
| **TOTAL** | **~2.5 hours** | |

---

## ✅ READINESS CHECKLIST

Before executing the 5-email test campaign:

- [ ] Email sender verified in Resend
- [ ] Cloudflare Worker secrets set
- [ ] Email placeholders customized
- [ ] Notification channel ready
- [ ] Agent config updated (agents.json)
- [ ] Branding approved
- [ ] SLAs defined
- [ ] Escalation path ready
- [ ] Tracking setup complete

**Once all checked:** You're ready to execute! ✅

---

**Next Step:** Complete the critical tasks (1-6), then approve the 5-email test campaign

