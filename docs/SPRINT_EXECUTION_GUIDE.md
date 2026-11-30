# Sprint Execution Guide — WAA Engine MVP Deployment
**Created:** 2026-12-11  
**Status:** Ready to execute  
**Timeline:** 3 weeks to MVP  
**Owner:** [Sprint Lead]

---

## Overview

This guide provides **step-by-step instructions** to execute the WAA Engine MVP deployment sprint. All prerequisites have been met. All tasks are defined. All documentation is complete.

**Sprint goal:** Deploy fully functional end-to-end system (user → agent lead flow) with 3-5 live agents.

---

## Pre-Sprint Checklist

Before starting sprint, verify:

### ✅ Accounts & Access
- [ ] Resend API account created (free tier at resend.com)
- [ ] Resend domain verified (mypathway2global.org.uk)
- [ ] Cloudflare account access available
- [ ] Cloudflare credentials accessible (tokens, auth)
- [ ] GitHub write access to mypathway2global.org.uk repo

### ✅ Documentation
- [ ] All team members read: `WAA_QUICK_REFERENCE.md` (10 min)
- [ ] DevOps read: `WAA_ACTIVE_SPRINT.md` section "Task 1" (15 min)
- [ ] Growth team read: `WAA_ACTIVE_SPRINT.md` section "Task 3" (15 min)
- [ ] Entire team familiar with: `WAA_ACTIVE_TASK.md` deployment checklist

### ✅ Resources Identified
- [ ] First 3-5 agents identified for outreach (see recommendations below)
- [ ] Data sources for demand population identified (Germany, Canada, UK, etc.)
- [ ] Resend email domain verified and working
- [ ] Slack/Telegram/WhatsApp test accounts ready for testing

### ✅ Team Assigned
- [ ] DevOps lead assigned (Task 1 - Worker deployment)
- [ ] Data/Content lead assigned (Task 2 - Demand data)
- [ ] Growth/Partnerships lead assigned (Task 3 - Agent onboarding)
- [ ] QA lead assigned (Testing & verification)
- [ ] Product lead assigned (Coordination & metrics)

---

## Week 1: Foundation

### Task 1: Deploy Cloudflare Worker
**Owner:** DevOps  
**Effort:** 3 hours  
**Expected:** Friday end of week 1

#### Step 1a: Create Resend API Account
**Time:** 10 minutes

1. Go to https://resend.com
2. Sign up for free account
3. Create API key (get from dashboard)
4. Copy API key somewhere safe (you'll need it in Step 2)

#### Step 1b: Verify Resend Domain
**Time:** 10 minutes

1. In Resend dashboard → Domains → Add domain
2. Enter: `mypathway2global.org.uk`
3. Follow DNS verification steps (add TXT records to your DNS provider)
4. Wait for verification (usually <5 min)
5. Verify complete when Resend shows checkmark

#### Step 1c: Set Cloudflare Worker Secrets
**Time:** 5 minutes

```bash
cd /Users/machine/My\ Drive/Github\ Projects/mypathway2global.org.uk

# Set Resend API key
npx wrangler secret put RESEND_API_KEY
# When prompted, paste your Resend API key (from Step 1a)
# Press Enter to confirm

# Set email from address
npx wrangler secret put LEADS_FROM_EMAIL
# When prompted, type: leads@mypathway2global.org.uk
# Press Enter to confirm
```

**Verification:** Secrets stored in Cloudflare (you won't see them again, that's normal)

#### Step 1d: Deploy Agent-Lead Worker
**Time:** 10 minutes

```bash
# Deploy the worker as a separate named worker
npx wrangler deploy workers/agent-lead.js \
  --name globalroute-leads \
  --compatibility-date 2026-10-01

# Output should show: ✓ Deployed to globalroute-leads
```

**Verification:** Deployment succeeds, shows URL like `https://globalroute-leads.mypathway2global.workers.dev`

#### Step 1e: Add Route in Cloudflare Dashboard
**Time:** 5 minutes

1. Go to Cloudflare dashboard → Workers & Pages
2. Click "globalroute-leads" worker
3. Go to Triggers tab → Routes
4. Click "Add route"
5. Enter:
   - **Route:** `mypathway2global.org.uk/api/agent-lead*`
   - **Zone:** mypathway2global.org.uk
6. Click Save

**Verification:** Route appears in Triggers → Routes list

#### Step 1f: Test Lead Delivery (Staging)
**Time:** 15 minutes

**Option A: Manual cURL test**

```bash
curl -X POST https://mypathway2global.org.uk/api/agent-lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "whatsapp": "+2347000000000",
    "skillLevel": "skilled",
    "occupation": "software_it",
    "passport": "NG",
    "availability": "3months",
    "corridor": "NG-DE",
    "agentId": "agent-NG-DE-IT-001",
    "no_fees_paid": true,
    "referral_understood": true
  }'
```

**Expected response:**
```json
{
  "ok": true,
  "channels": [
    {"channel": "email", "ok": true, "status": 200}
  ]
}
```

**Option B: Browser test**

1. Open browser → DevTools → Network tab
2. Go to `/pages/work-abroad-agent.html`
3. Complete wizard: Skilled → Software IT → NG → Ready now
4. Click "Connect" on any agent (or first agent if available)
5. Fill form with test data:
   - Name: Test User
   - Email: your-test@email.com
   - WhatsApp: +234...
6. Submit
7. Check DevTools Network → POST to /api/agent-lead
8. Status should be 200, response should have `{"ok": true}`

**Definition of Done:**
- [ ] Worker deployed successfully
- [ ] `/api/agent-lead` endpoint responds to POST with 200 OK
- [ ] Response includes `{"ok": true, "channels": [...]}`
- [ ] At least email channel succeeds (`"ok": true`)
- [ ] No errors in Cloudflare Worker logs

**If errors occur:**
- Check Worker logs: Cloudflare dashboard → Workers → globalroute-leads → Logs
- Verify secrets set: `npx wrangler secret list`
- Verify route added in Cloudflare dashboard
- Re-read Step 1c-1e if any step failed

---

### Task 2 Begins: Demand Data Population
**Owner:** Data/Content team  
**Effort:** 1-2 weeks (parallel to Task 1)  
**Start:** As soon as codebase is ready  
**Expected:** Completion by end of Week 2

**Goal:** Populate 50-100+ labour demand records from primary sources

**Data sources & targets:**

1. **Germany (10-15 records)**
   - Source: https://www.make-it-in-germany.com/en/work/working-in-germany/shortage-occupations/
   - Occupations: software_it, engineering, healthcare, trades
   - Examples: Software developers, engineers, nurses, electricians

2. **Canada (10-15 records)**
   - Source: https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry
   - Occupations: software_it, healthcare, trades, care_work
   - Program: Express Entry, Francophone Immigration Pilot

3. **UK (8-10 records)**
   - Source: https://www.gov.uk/government/publications/skilled-worker-visa-eligible-occupations
   - Occupations: healthcare, engineering, software_it
   - Examples: Nurses, doctors, engineers

4. **Australia (8-10 records)**
   - Source: https://www.immi.homeaffairs.gov.au/visas/skilled-visas/skilled-independent-visa
   - Occupations: software_it, engineering, healthcare
   - Program: Skilled Independent Visa

5. **UAE (5-8 records)**
   - Source: https://www.mohre.gov.ae
   - Occupations: trades, domestic_worker, construction
   - Examples: Mechanics, electricians, construction workers

**Data format per record:**
```json
{
  "countryId": "DE",
  "skillLevel": "skilled",
  "occupationCategory": "software_it",
  "demandLevel": "high",
  "notes": "Germany's Chancenkarte tech shortage list includes software developers...",
  "visaRoute": "de-skilled-worker",
  "sourceUrl": "https://www.make-it-in-germany.com/...",
  "updatedAt": "2026-12-11"
}
```

**Instructions:**
1. For each country, extract 5-15 occupations from primary source
2. Create a record per occupation
3. Verify each with source URL
4. Add to `src/data/occupation-demand.json` (replace template records)
5. Test locally: Run WAA wizard, verify 3-5 countries show in results
6. Commit and push to main

**Definition of Done:**
- [ ] 50+ records added
- [ ] Each has verified source URL
- [ ] All occupations match our taxonomy
- [ ] Results page shows 3-5 countries (vs 0-1 currently)
- [ ] Deployed to production

---

### Task 4 (Optional): Mobile Optimization
**Owner:** Frontend  
**Effort:** 3-5 days (optional, can defer to Sprint 2)

If capacity available, implement mobile quick wins:

```css
/* Increase touch targets to 44px minimum */
input, select, button, textarea {
  min-height: 44px;
}

/* Sticky submit button for intake forms */
.waa-intake-form button[type="submit"] {
  position: sticky;
  bottom: 0;
  box-shadow: 0 -2px 8px rgba(0,0,0,0.1);
}

/* Prevent iOS zoom on input focus */
input, select, textarea {
  font-size: 16px;
}

/* Single-column tiles on mobile */
@media (max-width: 768px) {
  .wizard-purpose-grid, .wizard-budget-grid {
    grid-template-columns: 1fr;
  }
}
```

---

## Week 2: Growth & Verification

### Task 2 Continues: Demand Data
**Owner:** Data/Content  
**Status:** Should be 50%+ complete by mid-week

Finish populating records across 5 countries.

---

### Task 3 Begins: Agent Onboarding
**Owner:** Growth/Partnerships  
**Effort:** 1-2 weeks (parallel to Task 2)  
**Start:** Monday Week 2  
**Expected completion:** End of Week 3

#### Recommended First Agents

Based on WAA_ACTIVE_TASK.md field research:

**Priority 1: NG-DE / software_it / skilled**
- **Why:** Highest demand corridor, most active searches on platform
- **Potential partners:** Yellowlane Global, TrackWays, Liberty Track Travels
- **Expected volume:** 50+ leads/month
- **Action:** Send outreach email (see below)

**Priority 2: NG-CA / software_it / skilled**
- **Why:** Express Entry high-volume corridor
- **Potential partners:** Any Canadian immigration consultant serving Nigerians
- **Expected volume:** 50+ leads/month

**Priority 3: NG-QA / domestic_worker / unskilled**
- **Why:** High-risk, high-volume corridor — needs verified agents for safety
- **Expected volume:** 100+ leads/month
- **Action:** Outreach to Gulf recruitment specialists

#### Agent Onboarding Steps (Per Agent: 7-14 Days)

**Step 1: Send Outreach Email**

```
To: hello@yellowlane.com (or agent email)
Subject: Partnership Opportunity - MyPathway2Global Agent Network

Hi [Agent Name],

I'm reaching out from MyPathway2Global, a trusted platform connecting
job seekers with verified immigration and recruitment agents.

We're building an agent network for the WAA (Work Abroad Agent) engine,
which matches African workers with labour demand in specific countries
and routes them to verified agents.

Your experience with [NG-DE | NG-CA | NG-QA] makes you a perfect fit.

Would you be interested in becoming a verified agent on our platform?
If yes, I'll send you details on the registration process and what's involved.

Best,
[Your name]
MyPathway2Global
hello@mypathway2global.org.uk
```

**Step 2: Request Full Information**

If agent responds positively, request:

```
Dear [Agent],

Great! Here's what we need to proceed:

AGENT INFORMATION:
- Full legal business name
- Business registration/licence number (CAC, BN, etc.)
- Issuing authority
- Year established
- Office address(es)

OPERATIONAL DETAILS:
- Work corridors (origin-destination, e.g. NG-DE)
- Occupations you handle (from our list)
- Skill levels (skilled, trades, semi-skilled, unskilled)
- Annual lead/placement volume (optional)

VERIFICATION DOCUMENTS:
- Proof of business registration (CAC cert)
- Professional credentials/certifications
- 2 professional references (name, role, phone)

NOTIFICATION PREFERENCES (pick at least one):
- Slack webhook URL (for lead notifications)
- Telegram bot token + chat ID
- WhatsApp Business number (E.164 format)
- Email address (always used as fallback)

Please send by [DATE + 3 days].

Thanks,
[Your name]
```

**Step 3: Conduct Due Diligence** (5-10 days)

Checks to perform:
- [ ] Contact CAC/BN registry to verify business registration
- [ ] Contact 2 references to assess reputation
- [ ] Review marketing materials for false claims (approval rates, processing times)
- [ ] Check for unresolved complaints (Google, social media)
- [ ] Confirm data protection practices

**Step 4: Send Partnership Agreement**

Once due diligence passes, send agreement covering:
- Trust firewall rules (non-negotiable)
- Lead delivery terms
- Agent responsibilities
- Platform responsibilities
- Termination conditions

Document: See `docs/WAA_AGENT_REGISTRATION_UI_GUIDE.md` section "Partnership Agreement"

**Step 5: Collect Notification Credentials**

Schedule call to set up:
- Slack webhook (if using Slack)
- Telegram bot token + chat ID (if using Telegram)
- WhatsApp Business number (if using WhatsApp)
- Email confirmation (always required)

**Step 6: Create agents.json Entry**

Add to `src/data/agents.json`:

```json
{
  "id": "agent-NG-DE-IT-001",
  "name": "Yellowlane Global",
  "corridors": ["NG-DE"],
  "occupationCategories": ["software_it"],
  "skillLevels": ["skilled"],
  "verificationStatus": "pending",
  "verifiedAt": null,
  "tier": "free",
  "contactEmail": "leads@yellowlane.com",
  "notifications": {
    "slackWebhookUrl": "https://hooks.slack.com/services/...",
    "telegramBotToken": "1234567890:ABC...",
    "telegramChatId": "-1001234567890",
    "whatsappNumber": "+2348012345678"
  },
  "licenceNumber": "RC1234567",
  "licenceAuthority": "Corporate Affairs Commission Nigeria"
}
```

**Step 7: Send Test Lead**

Via curl or test form:

```json
{
  "name": "Test Lead",
  "email": "test@mp2g.dev",
  "whatsapp": "+2347000000000",
  "skillLevel": "skilled",
  "occupation": "software_it",
  "passport": "NG",
  "availability": "3months",
  "corridor": "NG-DE",
  "agentId": "agent-NG-DE-IT-001",
  "no_fees_paid": true,
  "referral_understood": true
}
```

Confirm agent receives notification on Slack/Telegram/WhatsApp/Email.

**Step 8: Verify in agents.json**

Update:
```json
"verificationStatus": "verified",
"verifiedAt": "2026-12-11T00:00:00Z"
```

**Step 9: Deploy**

```bash
git add src/data/agents.json
git commit -m "feat: Add Yellowlane Global as verified agent (NG-DE tech)"
git push origin main
```

Agent now appears in WAA results.

---

## Week 3: Testing & Deployment

### Complete Task 2: Demand Data
**Owner:** Data/Content  
**Expected:** All 50-100+ records deployed

### Complete Task 3: Agent Onboarding
**Owner:** Growth  
**Expected:** 3-5 agents verified & live

### Testing & Verification
**Owner:** QA + All  
**Timeline:** Wed-Fri of Week 3

#### Test Checklist

- [ ] **User flow end-to-end**
  - Complete WAA wizard
  - See 3-5 countries in results
  - See agent cards
  - Submit intake form
  - See success message

- [ ] **Lead delivery**
  - Submit form
  - Check agent receives notification within 5 seconds
  - Check email fallback works
  - Check all 3-5 agents get their test leads

- [ ] **Agent response**
  - Agents confirm receipt of test leads
  - Agents confirm they can follow up with users
  - Zero delays or errors

- [ ] **Mobile**
  - Form works on iPhone
  - Touch targets 44px+
  - No unexpected zoom
  - Submit button sticky

- [ ] **Performance**
  - Results page load: <2 sec
  - Form submit: <5 sec total
  - No browser console errors

- [ ] **Data quality**
  - All 50+ demand records have source URLs
  - All records match our taxonomy
  - No duplicate records

#### Bug Tracking

Any issues found:
1. Create GitHub issue with priority (P0/P1/P2)
2. Assign to owner
3. If P0: Fix immediately
4. If P1: Fix this week
5. If P2: Defer to Sprint 2

#### Production Deployment

Once all tests pass:

```bash
# Final verification
npm test
npm run build

# Deploy
git commit -m "chore: Sprint 1 complete - Worker deployed, agents live, demand data populated"
git push origin main

# GitHub Actions auto-deploys to production
```

---

## Success Metrics (End of Week 3)

### Technical Metrics
- [ ] Worker deployed: ✅ Done
- [ ] `/api/agent-lead` endpoint: ✅ Responding with 200 OK
- [ ] Test leads delivered: ✅ All 3-5 agents received test leads
- [ ] Demand records: ✅ 50+ records with source URLs
- [ ] Zero P0 bugs: ✅ In production

### Business Metrics
- [ ] Agents verified: ✅ 3-5 agents live
- [ ] Agent response rate: ✅ 100% (all responded to test lead)
- [ ] Results page: ✅ Shows 3-5 countries vs 0-1 before
- [ ] Lead submission: ✅ Users can submit forms

### Product Metrics
- [ ] "Become agent" button: ✅ Visible and functional
- [ ] Partners page: ✅ Explains registration process
- [ ] Agent cards: ✅ Display correctly in results
- [ ] Safety gates: ✅ Appear for high-risk roles

---

## Daily Standup Template

**Time:** 15 minutes  
**Format:** Daily at [TIME]

**Each person reports:**
1. What I completed yesterday
2. What I'm working on today
3. Any blockers or risks

**Example:**

```
DevOps (Task 1):
✅ Resend account created, domain verified
🔄 Deploying Worker today
🚧 No blockers

Data (Task 2):
✅ Extracted 20 Germany records
🔄 Working on Canada records today
⚠️ Need to verify source URLs for UK

Growth (Task 3):
✅ Identified 5 potential agents
🔄 Sending outreach emails today
⚠️ Waiting for first responses
```

---

## Communication Plan

**Daily:** Standup (15 min)
**Weekly:** Sync Friday 4pm UTC (30 min)
  - Sprint progress
  - Metrics review
  - Blockers discussion
  - Next week planning

**Slack channel:** #waa-sprint
**Docs:** Share links in Slack pinned messages

---

## Rollback Plan (If Major Issue)

If anything breaks in production:

1. **Immediate:** Disable Worker route in Cloudflare (removes /api/agent-lead)
   - Users can still use WAA but won't be able to submit leads
   - Prevents bad data/errors from propagating

2. **Within 1 hour:** Identify root cause
   - Check Worker logs: Cloudflare dashboard
   - Check Resend logs: Resend dashboard
   - Check agent notifications

3. **Within 2 hours:** Deploy fix
   - Create hotfix branch
   - Test locally
   - Deploy
   - Re-enable Worker route

4. **Post-incident:** Retrospective
   - What went wrong?
   - How do we prevent it next time?
   - Update documentation

---

## Contingency Plans

### If Resend isn't working:
- Fallback: Formspree (less reliable but functional)
- Action: Set `formspreeId` in agents.json instead
- Timeline: 1 hour to implement

### If Cloudflare deployment fails:
- Action: Deploy to Vercel or Netlify instead
- Timeline: 2 hours
- Note: Different routing required

### If agents don't respond:
- Action: Reach out to backup agents on priority list
- Timeline: 24 hours
- Impact: Slight delay, manageable

### If demand data quality issues:
- Action: Revert to template, slow down data population
- Timeline: Minimal impact
- Recovery: Sprint 2 can be used for cleanup

---

## Celebration Moments

**End of Week 1:** Worker deployed! 🚀  
**End of Week 2:** Demand data populated! 📊  
**End of Week 3:** First agents live! 🎉  
**After first real lead:** System works end-to-end! ⭐

---

## Sprint Retrospective Template

**Friday end of Week 3, 4pm UTC (30 min)**

**What went well:**
- ...

**What could improve:**
- ...

**What we learned:**
- ...

**Action items for Sprint 2:**
- ...

---

## Next Sprint Preview (Sprint 2)

After MVP deployment, Phase 2 optimizations:
- Skill verification questions
- Language pre-screening
- Related opportunities cross-sell

See: `WAA_OPTIMIZATION_ROADMAP.md` section "Phase 2"

---

## Resources & Links

**Documentation:**
- Quick Reference: `docs/WAA_QUICK_REFERENCE.md`
- Technical Deep Dive: `docs/WAA_ENGINE_COMPREHENSIVE_DOCUMENTATION.md`
- Sprint Plan: `docs/WAA_ACTIVE_SPRINT.md`
- Deployment Checklist: `docs/engineering/WAA_ACTIVE_TASK.md`

**External:**
- Resend: https://resend.com
- Cloudflare Wrangler: https://developers.cloudflare.com/workers/wrangler/
- GitHub: https://github.com/[org]/mypathway2global.org.uk

**Internal:**
- Agents data: `src/data/agents.json`
- Demand data: `src/data/occupation-demand.json`
- Worker code: `workers/agent-lead.js`
- Main page: `src/pages/work-abroad-agent.html`

---

## Final Checklist Before Starting

- [ ] All team members assigned
- [ ] All tools installed (wrangler, npm, git)
- [ ] All credentials ready (Resend, Cloudflare)
- [ ] All documentation read and understood
- [ ] Daily standup scheduled
- [ ] Slack channel created (#waa-sprint)
- [ ] First agent outreach emails drafted
- [ ] Demand data sources bookmarked
- [ ] Test environment ready

---

**Sprint Start Date:** [DATE]  
**Sprint End Date:** [DATE + 21 days]  
**Sprint Lead:** [NAME]  
**Product Lead:** [NAME]  

🚀 **READY TO START**

