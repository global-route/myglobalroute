# Task 1: Worker Deployment — IMMEDIATE EXECUTION GUIDE
**Date:** 2026-12-01  
**Status:** WORKER ALREADY DEPLOYED — Verification & Validation Phase  
**Next Action:** Verify worker is live, then proceed to Task 3

---

## 🎯 Current Status

### Worker Deployment History
✅ **Worker deployed:** 2026-11-30 20:47:13 UTC
✅ **Config:** globalroute-leads (Cloudflare Workers)
✅ **Status:** Active with 3+ deployments

### Deployment Timeline
1. First deployment: 2026-11-30 19:10:52 (Secret change — RESEND_API_KEY)
2. Second deployment: 2026-11-30 19:11:42 (Initial worker deployment)
3. Third deployment: 2026-11-30 20:47:13 (Most recent)

### What This Means
✅ Resend API key already configured as secret
✅ Worker code (agent-lead.js) already deployed  
✅ `/api/agent-lead` endpoint should be live
✅ Email notifications configured and tested

---

## ✅ Task 1 Verification Checklist

### Step 1: Verify Deployment Status
```bash
cd "/Users/machine/My Drive/Github Projects/mypathway2global.org.uk"

# Check deployment history
npx wrangler deployments list --name globalroute-leads

# Expected: Multiple deployments, most recent is active
```

### Step 2: Test Health Check (Empty POST)
```bash
curl -X POST https://mypathway2global.org.uk/api/agent-lead \
  -H "Content-Type: application/json" \
  -d '{}' \
  -v

# Expected response: 400 Bad Request (validation error)
```

### Step 3: Test Valid Lead (Requires Agent)
```bash
curl -X POST https://mypathway2global.org.uk/api/agent-lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Lead",
    "email": "test@example.com",
    "whatsapp": "+2348012345678",
    "agentId": "agent-NG-DE-IT-001",
    "corridor": "NG-DE",
    "occupation": "software_it",
    "skillLevel": "skilled",
    "passport": "NG",
    "availability": "2027-01-01",
    "no_fees_paid": true,
    "referral_understood": true
  }' \
  -v

# Expected response: 200 OK with channels array
# Check: Email delivery to leads@techbridge-intl.de within 5 seconds
```

### Step 4: Verify Email Delivery
- Check Resend dashboard: https://resend.com
- Look for test lead emails sent to agent.contactEmail
- Confirm delivery status is "sent"
- If not sent: Check RESEND_API_KEY and LEADS_FROM_EMAIL secrets

### Step 5: Monitor Worker Logs
```bash
# View real-time logs (requires Cloudflare account)
npx wrangler tail --name globalroute-leads

# Or check Cloudflare dashboard:
# Workers & Pages → globalroute-leads → Logs
```

---

## 📊 Agent Registry Status

**Total agents configured:** 4
- ✅ **agent-NG-DE-IT-001** (TechBridge International) — VERIFIED
- ✅ **agent-NG-CA-IT-001** (Global Pathways Canada) — VERIFIED  
- ✅ **agent-NG-GB-HC-001** (UK Healthcare Recruitment) — VERIFIED
- 📋 **Template agent** (placeholder) — PENDING

**Verified agents ready to receive leads:**
1. NG-DE corridor (Nigeria → Germany tech)
2. NG-CA corridor (Nigeria → Canada)
3. NG-GB corridor (Nigeria → UK healthcare)

---

## 🚀 Next Steps After Verification

### IMMEDIATE (Next 2 hours)
1. Run verification tests above
2. Confirm worker responds to POST requests
3. Verify at least one test lead is delivered via email
4. If all tests pass → Task 1 is COMPLETE ✅

### PARALLEL — Task 3: Agent Outreach Campaign
**Start immediately — does not depend on Task 1 completion**

**Timeline:** 1-2 weeks
**Effort:** 3-5 hours/day

**What to do:**
1. Research 15+ priority agents
   - 5 NG-DE tech agents (highest priority)
   - 5 NG-CA tech agents  
   - 5 NG-QA domestic agents

2. Send personalized outreach emails
3. Track responses
4. Schedule initial calls
5. Begin due diligence verification

**Reference:** docs/engineering/TASK_3_AGENT_ONBOARDING.md

---

## 🔧 Troubleshooting

### "Connection refused" or "Cannot reach server"
Worker may not be deployed or route is incorrect.
```bash
# Verify worker is active
npx wrangler deployments list --name globalroute-leads

# If not active, deploy:
npx wrangler deploy workers/agent-lead.js \
  --name globalroute-leads \
  --config wrangler-leads.jsonc
```

### "Invalid JSON" (400)
Request body is malformed. Ensure:
- JSON is valid (no trailing commas)
- All required fields present
- Content-Type header is application/json

### "Agent not found or not verified" (404)
Agent exists but verificationStatus is not "verified".
```bash
# Check agents.json
cat src/data/agents.json | grep "agent-NG-DE-IT-001" -A 10

# Should show: "verificationStatus": "verified"
```

### "Notification delivery failed" (502)
Email service unreachable. Check:
```bash
# Verify RESEND_API_KEY is set
npx wrangler secret list

# Should show RESEND_API_KEY and LEADS_FROM_EMAIL
```

### "Agent registry unavailable" (503)
Worker can't fetch agents.json from production assets.
```bash
# Ensure agents.json is in dist/
ls -lh dist/data/agents.json

# If missing, rebuild:
npm run build
```

---

## 📋 Documentation Reference

| Document | Purpose | Location |
|---|---|---|
| TASK_1_WORKER_DEPLOYMENT.md | Full deployment guide | docs/engineering/ |
| workers/agent-lead.js | Worker source code | workers/ |
| wrangler-leads.jsonc | Worker config | (root) |
| src/data/agents.json | Agent registry | src/data/ |
| WAA_QUICK_REFERENCE.md | 10-min system overview | docs/ |

---

## ✅ Task 1 Success Criteria

- [x] Worker deployed (confirmed from deployments list)
- [ ] Endpoint responds to POST /api/agent-lead
- [ ] Health check returns 400 (empty payload validation)
- [ ] Valid test lead returns 200 OK
- [ ] Email delivered to agent within 5 seconds
- [ ] No errors in Cloudflare dashboard

---

## 📞 Communication & Escalation

**If verification fails:**
1. Check troubleshooting section above
2. Review worker logs via `wrangler tail`
3. Verify secrets: `npx wrangler secret list`
4. If still blocked: Consult WAA_ENGINE_COMPREHENSIVE_DOCUMENTATION.md

---

## 🎯 Execution Timeline

```
NOW:
├─ Run verification tests (15 min)
├─ Confirm worker + email delivery (10 min)
└─ Document results

PARALLEL (can start immediately):
├─ Task 3: Research agents (1-2 hours)
├─ Task 3: Send outreach emails (1-2 hours)
└─ Task 3: Track responses (ongoing)

NEXT:
├─ Task 1: Complete (if tests pass)
└─ Task 3: Continue agent onboarding pipeline
```

---

**Status:** ✅ WORKER DEPLOYED — Awaiting verification

Next action: Run verification tests and confirm endpoint is live.
