# Task 1: Worker Deployment — Execution Checklist
**Status:** Ready to execute  
**Timeline:** 3 hours total  
**Owner:** DevOps  
**Start Time:** 2026-12-11 23:00 UTC  
**Target Completion:** 2026-12-12 02:00 UTC

---

## Pre-Deployment Checklist

- [ ] **Resend Account Created**
  - [ ] Go to https://resend.com
  - [ ] Sign up with account email
  - [ ] Verify email address
  - Estimated time: 5 min

- [ ] **Domain Verified in Resend**
  - [ ] Dashboard → Domains
  - [ ] Add domain: mypathway2global.org.uk
  - [ ] Add TXT records to DNS (wait for verification)
  - [ ] Status should show "Verified" (green checkmark)
  - Estimated time: 10-15 min (may require DNS propagation)

- [ ] **API Key Created**
  - [ ] Dashboard → API Keys
  - [ ] Create new API key
  - [ ] Copy key (starts with `re_`)
  - [ ] Store securely (will use in next step)
  - Estimated time: 2 min

- [ ] **Cloudflare Access Confirmed**
  - [ ] Can log in to https://dash.cloudflare.com
  - [ ] Can access mypathway2global.org.uk zone
  - [ ] Have permission to create/modify Workers
  - Estimated time: 1 min

---

## Step 1: Set Wrangler Secrets (5 min)

```bash
cd /Users/machine/My\ Drive/Github\ Projects/mypathway2global.org.uk
```

**Step 1a: Set RESEND_API_KEY**
```bash
npx wrangler secret put RESEND_API_KEY --config wrangler-leads.jsonc
```
When prompted: Paste your Resend API key (from API Keys dashboard)
Expected: `✓ Successfully encrypted secret`

- [ ] Completed

**Step 1b: Set LEADS_FROM_EMAIL**
```bash
npx wrangler secret put LEADS_FROM_EMAIL --config wrangler-leads.jsonc
```
When prompted: Type `leads@mypathway2global.org.uk`
Expected: `✓ Successfully encrypted secret`

- [ ] Completed

---

## Step 2: Deploy the Worker (10 min)

```bash
npx wrangler deploy workers/agent-lead.js \
  --name globalroute-leads \
  --config wrangler-leads.jsonc \
  --compatibility-date 2026-10-01
```

Expected output:
```
✓ Uploaded globalroute-leads
✓ Deployment ID: 12345...
✓ Uploaded 1 script
✓ Deployed to mypathway2global.org.uk
```

**If you see an error:**
- "Authentication failed" → Run `npx wrangler login` first
- "Config not found" → Verify wrangler-leads.jsonc exists
- "Script size too large" → Check workers/agent-lead.js is complete

- [ ] Deployment successful

---

## Step 3: Verify Deployment (5 min)

```bash
npx wrangler deployments list --name globalroute-leads
```

Expected output: Shows active deployment with today's date

- [ ] Deployment listed as active

---

## Step 4: Add Route in Cloudflare Dashboard (5 min)

1. Go to https://dash.cloudflare.com
2. Select zone: mypathway2global.org.uk
3. Navigate to: **Workers & Pages** → **globalroute-leads**
4. Click **Triggers** tab
5. Click **Add Route**
6. Fill in:
   - **Route:** `mypathway2global.org.uk/api/agent-lead*`
   - **Zone:** mypathway2global.org.uk
7. Click **Save**

Expected: Route appears in list with green checkmark

- [ ] Route added successfully

---

## Step 5: Health Check Test (5 min)

**Test 1: Empty POST (should fail with validation error)**
```bash
curl -X POST https://mypathway2global.org.uk/api/agent-lead \
  -H "Content-Type: application/json" \
  -d '{}' \
  -i
```

Expected response: 
```
HTTP/2 400
{
  "error": "name is required"
}
```

- [ ] Returns 400 Bad Request

**Test 2: Valid test lead**
```bash
curl -X POST https://mypathway2global.org.uk/api/agent-lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Lead — DevOps Verification",
    "email": "devops-test@mypathway2global.org.uk",
    "whatsapp": "+2348000000000",
    "agentId": "agent-NG-DE-IT-001",
    "corridor": "NG-DE",
    "occupation": "software_it",
    "skillLevel": "skilled",
    "passport": "NG",
    "availability": "2027-01-15",
    "no_fees_paid": true,
    "referral_understood": true
  }' \
  -i
```

Expected response:
```
HTTP/2 200
{
  "ok": true,
  "channels": [
    {
      "channel": "email",
      "ok": true,
      "status": 200
    }
  ]
}
```

- [ ] Returns 200 OK
- [ ] Response contains channel results

---

## Step 6: Email Verification (10 min)

**Check email inbox:**
1. Go to Resend dashboard: https://resend.com/dashboard
2. Check "Logs" or "Emails" section
3. Look for email from leads@mypathway2global.org.uk sent to devops-test@mypathway2global.org.uk

Expected: Email shows the test lead with:
- Name: Test Lead — DevOps Verification
- WhatsApp: +2348000000000
- Corridor: NG-DE
- Occupation: software_it
- Timestamp: Within last 10 seconds

**OR check the recipient inbox:**
If you have access to devops-test@mypathway2global.org.uk inbox:
- Subject should be: something like "New work abroad lead — NG-DE"
- Received within 5-10 seconds of POST

- [ ] Test lead email received
- [ ] Email contains all lead fields
- [ ] Delivery time <10 seconds

---

## Post-Deployment Verification

```bash
# Verify worker is running
npx wrangler deployments list --name globalroute-leads

# Check no errors in past 1 hour
# (via Cloudflare dashboard: Workers → globalroute-leads → Analytics)
```

- [ ] No errors in deployment history
- [ ] Analytics show successful requests

---

## Troubleshooting Guide

| Error | Solution | Try |
|---|---|---|
| "Authentication failed" | Need to login to Cloudflare | `npx wrangler login` |
| "Config not found: wrangler-leads.jsonc" | File missing or wrong path | `ls wrangler-leads.jsonc` |
| "Failed to publish script" | Cloudflare API issue | Try again in 5 min or check API status |
| 403 Forbidden on route add | Zone permissions | Verify user has admin/edit access |
| Email not received | Resend domain not verified | Check Resend dashboard — domain must be "Verified" |
| Email received late (>30s) | Expected for free tier | Resend free tier can be slower at peak times |

---

## Deployment Rollback (If Needed)

If the deployment has issues and needs to be rolled back:

```bash
# Option 1: Delete the worker
npx wrangler delete --name globalroute-leads

# Option 2: Rollback to previous deployment
npx wrangler deployments rollback --name globalroute-leads --version [previous_deployment_id]
```

---

## Success Criteria (All must pass)

✅ **Task 1 Complete when:**

1. [ ] `npx wrangler deploy` command succeeds without errors
2. [ ] `npx wrangler deployments list --name globalroute-leads` shows active deployment
3. [ ] Route added in Cloudflare dashboard: `mypathway2global.org.uk/api/agent-lead*`
4. [ ] Health check test 1 returns 400 Bad Request for empty POST
5. [ ] Health check test 2 returns 200 OK for valid lead
6. [ ] Test lead email delivered within 10 seconds
7. [ ] No errors in Cloudflare Workers dashboard (Analytics → Errors)
8. [ ] Can submit lead from browser and receive success response

---

## Sign-Off

| Checklist Item | Status | Time | Verified |
|---|---|---|---|
| Pre-deployment checklist | [ ] | __ | [ ] |
| Secrets set (RESEND_API_KEY) | [ ] | __ | [ ] |
| Secrets set (LEADS_FROM_EMAIL) | [ ] | __ | [ ] |
| Worker deployed | [ ] | __ | [ ] |
| Deployment verified | [ ] | __ | [ ] |
| Route added | [ ] | __ | [ ] |
| Test 1 (empty POST) | [ ] | __ | [ ] |
| Test 2 (valid lead) | [ ] | __ | [ ] |
| Email received | [ ] | __ | [ ] |
| All success criteria met | [ ] | __ | [ ] |

**Deployment Date:** ___________  
**Completed by:** ___________  
**Verified by:** ___________  
**Time Taken:** ___________

---

## Next Steps (After Completion)

✅ **Task 1 Complete** → Proceed to **Task 3: Agent Onboarding**

1. Send outreach emails to priority agents (NG-DE, NG-CA, NG-QA)
2. Begin due diligence checks (business registration, licence verification)
3. Schedule initial calls with interested agents
4. Reference: `docs/engineering/TASK_3_AGENT_ONBOARDING.md`

---

## Notes

- Worker will be live immediately after deployment
- Routes take 1-2 minutes to fully propagate
- Test leads will be delivered within 5-10 seconds
- All secrets are encrypted and not visible in logs
- Worker runs in production zone (not staging/preview)
