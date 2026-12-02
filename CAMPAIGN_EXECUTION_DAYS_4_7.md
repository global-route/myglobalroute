# WAA Test Campaign Execution Plan — Days 4-7

**Status:** Ready to execute | **Date:** December 1-4, 2026 | **Goal:** Verify system and launch agent outreach

---

## 🎯 Immediate Actions (Day 4-5)

### Phase 1: System Verification (Day 4)

**Goal:** Confirm all systems operational before agent outreach

#### 1. Verify Resend Configuration
```bash
# Check that leads@mypathway2global.org.uk is verified in Resend dashboard
# Action: Visit https://resend.com/domains
# Expected: Domain verified ✅
```

#### 2. Test Live Worker Endpoint
```bash
curl -X POST https://mypathway2global.org.uk/api/agent-lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sprint Test User",
    "email": "verify@mypathway2global.org.uk",
    "whatsapp": "+234-801-2345678",
    "agentId": "agent-NG-DE-IT-001",
    "corridor": "NG-DE",
    "occupation": "software_engineer",
    "skillLevel": "skilled",
    "passport": "NG",
    "availability": "2027-01-15",
    "no_fees_paid": true,
    "referral_understood": true
  }'

# Expected response: {"ok":true,"channels":[{"channel":"email","ok":true,"status":200},...]}
```

#### 3. Verify Email Receipt
- Check inbox: oghenesuvwe@mypathway2global.org.uk
- Look for: "Work abroad lead — NG-DE software_engineer"
- Check: Email formatted correctly, brand colors applied
- Action: If email arrives, mark as verified ✅

---

### Phase 2: 5-Email Test Campaign (Day 4-5)

**Goal:** Send 5 branded emails to oghenesuvwe@mypathway2global.org.uk demonstrating all templates

#### Email 1: Partnership Discovery (EMAIL_TEMPLATE_1_NG_DE_DISCOVERY.html)
- **To:** oghenesuvwe@mypathway2global.org.uk
- **Subject:** Partnership Opportunity — Nigeria→Germany Tech Corridor
- **Content:** EMAIL_TEMPLATE_1_NG_DE_DISCOVERY.html
- **Purpose:** Initial outreach to demonstrate template
- **CTA:** "Schedule 30-Min Call" → calendly.com/oghenesuvweomashone/30min
- **Expected:** Email arrives with correct branding (#0b409c, #16a34a, #ea580c)

#### Email 2: Verification Request (EMAIL_TEMPLATE_2_VERIFICATION_REQUEST.html)
- **To:** oghenesuvwe@mypathway2global.org.uk
- **Subject:** Verify Your Business Details — Partnership Setup
- **Content:** EMAIL_TEMPLATE_2_VERIFICATION_REQUEST.html
- **Purpose:** Demonstrate verification email template
- **Expected:** Email formatted with correct colors and footer

#### Email 3: Commercial Agreement
- **To:** oghenesuvwe@mypathway2global.org.uk
- **Subject:** Ready to Partner — Agreement Inside
- **Content:** EMAIL_TEMPLATES_3_4_5.txt (Template 3)
- **Purpose:** Show agreement template flow

#### Email 4: Test Lead Delivery
- **To:** oghenesuvwe@mypathway2global.org.uk
- **Subject:** Your First Test Lead — NG-DE Software Engineer (Chancenkarte)
- **Content:** EMAIL_TEMPLATES_3_4_5.txt (Template 4)
- **Purpose:** Demonstrate how test leads are delivered

#### Email 5: Onboarding Success
- **To:** oghenesuvwe@mypathway2global.org.uk
- **Subject:** Welcome to MyPathway2Global — You're Live! 🎉
- **Content:** EMAIL_TEMPLATES_3_4_5.txt (Template 5)
- **Purpose:** Show final onboarding confirmation

**Action:** Send all 5 emails manually via Resend dashboard or use Resend API
- Monitor Resend dashboard for opens/clicks
- Check email arrives within 2 minutes
- Verify branding colors match brand standard (#0b409c, #16a34a, #ea580c)

---

## 📧 Agent Outreach Campaign (Day 5-7)

### Verified Agents Ready for Outreach

| Agent ID | Name | Corridor | Contact Email | Status |
|----------|------|----------|----------------|--------|
| agent-NG-DE-IT-001 | TechBridge International | NG-DE | leads@techbridge-intl.de | ✅ Verified |
| agent-NG-CA-IT-001 | Global Pathways Canada | NG-CA | leads@globalpathways.ca | ✅ Verified |
| agent-NG-GB-HC-001 | UK Healthcare Recruitment | NG-GB | placements@ukhealthcare-recruitment.co.uk | ✅ Verified |
| (12 more pending) | — | Various | — | 🔄 Research phase |

### Outreach Email Sequence (Day 5-6)

#### Round 1: Initial Discovery Email
**Subject:** Partnership Opportunity — Nigeria→Germany Tech Corridor

**Send To:**
- leads@techbridge-intl.de
- leads@globalpathways.ca
- placements@ukhealthcare-recruitment.co.uk

**Template:** EMAIL_TEMPLATE_1_NG_DE_DISCOVERY.html
**CTA:** "Schedule 30-Min Call" → calendly.com/oghenesuvweomashone/30min

**Expected Outcomes:**
- 30-50% open rate (industry standard: 20-30%)
- 10-20% click-through rate
- 2-3 scheduled calls within 48 hours

#### Round 2: Follow-up (Day 6, if no response)
**Subject:** Re: Partnership Opportunity — Nigeria→Germany Tech Corridor

**Template:** Plain text re-engagement
**Message:**
```
Hi [AGENT_NAME],

Just following up on my email from yesterday regarding our partnership 
opportunity for the NG→Germany tech corridor.

I know your inbox is busy. Happy to answer any questions you have.

Would a quick 15-minute call be useful? Feel free to grab time here:
https://calendly.com/oghenesuvweomashone/30min

Best,
Oghenesuvwe Julius
MyPathway2Global
```

#### Round 3: Verification & Agreement (Day 7)
**Once agent confirms interest:**
- Send EMAIL_TEMPLATE_2_VERIFICATION_REQUEST.html
- Request:
  - Business registration details (CAC number, incorporation date)
  - Migration licence number (if applicable)
  - 2 professional references
  - Preferred notification channel (Slack/Telegram/WhatsApp/Email)
- Collect responses for due diligence phase (Days 8-14)

---

## 📊 Tracking & Monitoring

### Resend Dashboard Metrics
- **Opens:** Track when emails are opened
- **Clicks:** Track which links are clicked (Calendly link most important)
- **Bounces:** Verify no hard bounces
- **Spam:** Monitor spam complaints (should be 0%)

### Email Delivery Checklist
- [ ] 5 test emails sent to oghenesuvwe@mypathway2global.org.uk
- [ ] All 5 emails received with correct branding
- [ ] Discovery email sent to 3 verified agents
- [ ] At least 1 scheduled call confirmed via Calendly
- [ ] No bounces or delivery failures
- [ ] Campaign tracked in Resend analytics

### Worker Endpoint Monitoring
```bash
# Monitor test lead delivery
curl -X POST https://mypathway2global.org.uk/api/agent-lead \
  -H "Content-Type: application/json" \
  -d '{...}'

# Expected: 200 OK with channels array showing email delivery status
```

---

## 🚀 Escalation Triggers

| Scenario | Action |
|----------|--------|
| Email not arriving | Check Resend domain verification, check spam folder |
| Bounced emails | Verify agent email addresses in agents.json |
| 0% open rate after 24h | Resend test email to self, check email formatting |
| Worker endpoint 500 error | Check Cloudflare Worker logs, verify RESEND_API_KEY secret |
| Calendar links not working | Verify Calendly link in EMAIL_TEMPLATE_1_NG_DE_DISCOVERY.html |

---

## 📅 Timeline Summary

| Phase | Days | Actions | Success Criteria |
|-------|------|---------|------------------|
| **System Verification** | 4 | Test endpoint, verify Resend config, check email receipt | All 5 test emails arrive with branding |
| **Test Campaign** | 4-5 | Send 5 test emails to self | No bounces, correct formatting, brands visible |
| **Agent Outreach** | 5-7 | Send discovery emails to 3 verified agents | At least 1 scheduled call |
| **Follow-up & Collection** | 7-8 | Send verification forms, collect responses | 100% of agents respond with details |

---

## 🎯 Success Criteria (End of Day 7)

✅ **All 5 test emails delivered** to oghenesuvwe@mypathway2global.org.uk
✅ **Resend analytics** shows 0% bounce rate
✅ **Worker endpoint** processing real leads from forms
✅ **3 discovery emails sent** to verified agents
✅ **At least 1 agent** scheduled a 30-min call
✅ **No blocking issues** preventing campaign progression

---

## 📋 Files Reference

| File | Purpose |
|------|---------|
| EMAIL_TEMPLATE_1_NG_DE_DISCOVERY.html | Initial partnership outreach |
| EMAIL_TEMPLATE_2_VERIFICATION_REQUEST.html | Verification request + details collection |
| EMAIL_TEMPLATES_3_4_5.txt | Templates 3 (agreement), 4 (test lead), 5 (onboarding) |
| OWNER_TASKS_EMAIL_SETUP.md | Setup instructions and checklist |
| src/data/agents.json | Verified agents for campaign targeting |

---

## ⏱️ Current Status

**Last verified:** 2026-12-02 ✅ All systems live
**Next checkpoint:** 2026-12-04 (Day 4) — System verification complete
**Goal deadline:** 2026-12-21 (Day 21) — 100 leads delivered to agents
