# WAA Sprint — Execution Quick Start
**Date:** 2026-12-11  
**Sprint Duration:** 21 days (2026-12-11 to 2027-01-01)  
**Status:** Ready to execute Tasks 1 & 3 in parallel

---

## 🚀 Execute Task 1: Deploy Worker (3 hours)

**Reference:** `TASK_1_EXECUTION_CHECKLIST.md`

**Quick steps:**

```bash
# 1. Create Resend account
# Go to https://resend.com and sign up

# 2. Verify domain in Resend dashboard
# Add domain: mypathway2global.org.uk
# Wait for DNS verification (usually 10-15 min)

# 3. Set secrets (replace with actual values from Resend)
npx wrangler secret put RESEND_API_KEY --config wrangler-leads.jsonc
# → Paste your Resend API key (starts with re_)

npx wrangler secret put LEADS_FROM_EMAIL --config wrangler-leads.jsonc
# → Type: leads@mypathway2global.org.uk

# 4. Deploy the Worker
npx wrangler deploy workers/agent-lead.js \
  --name globalroute-leads \
  --config wrangler-leads.jsonc \
  --compatibility-date 2026-10-01

# 5. Verify deployment
npx wrangler deployments list --name globalroute-leads

# 6. Add route in Cloudflare dashboard
# Dashboard → Workers & Pages → globalroute-leads → Triggers → Add Route
# Pattern: mypathway2global.org.uk/api/agent-lead*

# 7. Test the endpoint
curl -X POST https://mypathway2global.org.uk/api/agent-lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Lead",
    "email": "test@example.com",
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

# Expected: { "ok": true, "channels": [...] }
```

**Success = Worker deployed & responding 200 OK + test lead delivered within 5 seconds**

---

## 📧 Execute Task 3: Begin Agent Outreach (Parallel, Day 1)

**Reference:** `TASK_3_AGENT_OUTREACH.md`

**Quick steps:**

### Phase 1: Research (Today, 1 hour)
1. Search for 5 NG-DE tech agents on Google Maps, LinkedIn
2. Collect: Name, website, email, phone, LinkedIn
3. Create tracking spreadsheet

**Search terms:**
- "Nigeria Germany migration agent"
- "Nigerian German labour recruiter"
- "NG-DE immigration consultant"

### Phase 2: Send Outreach Emails (Today/Tomorrow, 30 min)
1. Use email template from `TASK_3_AGENT_OUTREACH.md` (Tier 1 NG-DE)
2. Personalize: [Agent Name], [Agent Company]
3. Send to 5-10 agents in first batch
4. Use Mailtrack or similar tool to track opens/clicks
5. Record sent date in tracking spreadsheet

**Email subject:** "Partnership Opportunity — MyPathway2Global Agent Network (NG→DE Tech Corridor)"

### Phase 3: Wait for Responses (Day 2-5)
- Expect 50% response rate (~5 replies from 10 emails)
- Follow up on non-responders Day 4-5
- Track responses in spreadsheet

### Phase 4: Schedule Initial Calls (Day 3-7)
- When agent replies with interest, send calendar link
- 20-minute calls to explain product and collect initial info
- During call: Ask for notification preference (Slack/Telegram/WhatsApp/email)
- Take notes: Contact name, email, business registration, licence #

### Phase 5-9: Due Diligence → Verification → Go-Live (Week 2-3)
- See `TASK_3_AGENT_OUTREACH.md` for full 9-phase process
- Timeline: 1-2 weeks per agent (can run 3 agents in parallel)

**Success = 3-5 agents verified & live by end of Week 3**

---

## 📊 Sprint Execution Timeline

```
Day 1 (Today):
  ✅ Task 2 complete (49 demand records deployed)
  → Task 1: Begin Resend account setup + Worker deployment
  → Task 3: Research agent list + send first outreach emails

Day 2:
  → Task 1: Deploy Worker, test endpoint
  → Task 3: Send more outreach emails, track responses

Day 3-5:
  → Task 1: Monitor Worker, troubleshoot if needed
  → Task 3: Schedule initial calls with interested agents

Week 2:
  → Task 1: Worker live and stable ✅
  → Task 3: Due diligence + agreements with agents

Week 3:
  → Task 3: 3-5 agents verified & live ✅
  → Monitor lead flow end-to-end
```

---

## 🎯 Success Criteria

**Task 1 (Worker Deployment) = COMPLETE when:**
- [ ] Worker deployed to Cloudflare (name: globalroute-leads)
- [ ] Route added: mypathway2global.org.uk/api/agent-lead*
- [ ] POST /api/agent-lead returns 200 OK for valid lead
- [ ] Test lead delivered to email within 5 seconds
- [ ] No errors in Cloudflare dashboard

**Task 3 (Agent Onboarding) = COMPLETE when:**
- [ ] 3-5 agents onboarded and verified
- [ ] All agents receiving test leads successfully
- [ ] All agents confirmed ready for real leads
- [ ] All agents in agents.json with verificationStatus: "verified"

---

## 📚 Reference Documents

| Document | Purpose | Read Time |
|---|---|---|
| `TASK_1_EXECUTION_CHECKLIST.md` | Step-by-step Worker deployment | 20 min |
| `TASK_3_AGENT_OUTREACH.md` | Agent outreach campaign guide | 25 min |
| `docs/engineering/TASK_1_WORKER_DEPLOYMENT.md` | Detailed deployment guide | 20 min |
| `docs/engineering/TASK_3_AGENT_ONBOARDING.md` | Full onboarding process | 25 min |
| `SPRINT_STATUS.md` | Day 1 status report | 10 min |
| `docs/WAA_QUICK_REFERENCE.md` | System overview | 10 min |

---

## ⚠️ Important Notes

**Task 1 (Worker) Blockers:**
- Requires Resend account creation (free, 5 min signup)
- Requires domain verification in Resend (10-15 min, may need DNS propagation)
- Requires Cloudflare API access (auto-configured if logged in)

**Task 3 (Agents) Blockers:**
- None — can start today with email outreach
- Due diligence process takes 7-10 days per agent
- Commercial agreement required (via solicitor)

---

## 🚦 Go/No-Go Decision

**All systems green:**
- ✅ All documentation complete
- ✅ All code built and verified
- ✅ All test data deployed
- ✅ No blockers to execute
- ✅ Parallel execution ready

**Recommendation:** Proceed with Task 1 & Task 3 execution immediately.

---

## 📞 Support

**Questions?** See references above or check:
- `docs/WAA_ENGINE_COMPREHENSIVE_DOCUMENTATION.md` (full technical reference)
- `docs/WAA_QUICK_REFERENCE.md` (10-min system overview)

---

## Next Steps (After Tasks 1 & 3 Complete)

✅ **Week 3+:** Monitor live lead flow
1. Track lead delivery success rate (target: 99%+)
2. Monitor agent response rate (target: 48-hour response minimum)
3. Begin recruiting agents for secondary corridors

✅ **Sprint 2 (Weeks 4+):** Phase 2 optimizations
1. Skill verification questions
2. Language pre-screening
3. Related opportunities cross-sell

---

**All systems go. Ready to execute. 🚀**

For immediate action items, see `TASK_1_EXECUTION_CHECKLIST.md` and `TASK_3_AGENT_OUTREACH.md`
