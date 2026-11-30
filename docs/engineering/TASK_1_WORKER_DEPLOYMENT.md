# Task 1: Deploy Cloudflare Worker — Agent Lead Notification System
**Status:** Ready for execution (3 hours effort)  
**Owner:** DevOps  
**Timeline:** Week 1 of sprint  
**Blocker:** Requires Resend account setup + secrets configuration

---

## Overview

This task deploys the agent lead notification Worker that handles the `/api/agent-lead` endpoint. When a user submits the WAA intake form, the Worker:

1. Validates the payload
2. Fetches the agent registry from production assets
3. Finds the matched agent by `agentId`
4. Fans out notifications in parallel to:
   - Slack (incoming webhook)
   - Telegram (Bot API)
   - WhatsApp (Business Cloud API)
   - Email (Resend API — always-on fallback)

---

## Prerequisites

### 1. Resend Account Setup (10 min)
1. Go to https://resend.com and sign up (free account)
2. Verify your domain: mypathway2global.org.uk
   - Follow DNS verification steps (typically TXT records)
   - Verification usually completes within 10-15 minutes
3. Create an API key
   - Settings → API Keys → Create new API key
   - Copy the key (looks like `re_...`)

### 2. Confirm Wrangler v3 is installed
```bash
npx wrangler --version
# Should output: 3.x.x or higher
```

### 3. Cloudflare Account Access
- Must have edit access to mypathway2global.org.uk zone
- Must be able to create/modify workers and routes
- API token with Workers deploy permission (auto-configured if logged in)

---

## Step-by-Step Deployment

### Step 1: Set Wrangler Secrets (5 min)

These secrets are stored securely in Cloudflare and are **not visible in git**.

```bash
cd /Users/machine/My\ Drive/Github\ Projects/mypathway2global.org.uk

# Set Resend API key (from step 1 above)
npx wrangler secret put RESEND_API_KEY --config wrangler-leads.jsonc

# Set the email address for lead notifications
npx wrangler secret put LEADS_FROM_EMAIL --config wrangler-leads.jsonc
# → Type: leads@mypathway2global.org.uk
```

### Step 2: Deploy the Worker (10 min)

```bash
npx wrangler deploy workers/agent-lead.js \
  --name globalroute-leads \
  --config wrangler-leads.jsonc \
  --compatibility-date 2026-10-01
```

**Expected output:**
```
✓ Uploaded globalroute-leads
✓ Deployment ID: 12345...
✓ Uploaded 1 script
✓ Deployed to mypathway2global.org.uk
```

### Step 3: Verify Deployment (5 min)

Check that the Worker was deployed successfully:

```bash
npx wrangler deployments list --name globalroute-leads
```

**Expected output:**
```
Deployments
ID            Status    Created          
12345...     active    2026-12-11T...
```

### Step 4: Test the Endpoint (10 min)

#### Test 1: Health check (should fail gracefully)
```bash
curl -X POST https://mypathway2global.org.uk/api/agent-lead \
  -H "Content-Type: application/json" \
  -d '{}' \
  -i
```

**Expected response:** 400 Bad Request (missing required fields)

#### Test 2: Valid lead (requires test agent)
```bash
curl -X POST https://mypathway2global.org.uk/api/agent-lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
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
  -i
```

**Expected response:** 
```json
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

(Slack/Telegram/WhatsApp will only show if configured in the agent record)

---

## Troubleshooting

### "Method not allowed" (405)
Worker is deployed but POST request not reaching it.
- Check route in Cloudflare dashboard: Workers & Pages → Routes
- Verify route pattern: `mypathway2global.org.uk/api/agent-lead*`
- Clear browser cache and try again

### "Agent registry unavailable" (503)
Worker can't fetch agents.json from production assets.
- Verify that assets are deployed: `dist/data/agents.json` exists and is served
- Check that agents.json is in the production build
- Verify CORS headers allow fetch from Worker

### "Agent not found" (404)
Agent exists in agents.json but `verificationStatus` is not "verified".
- Check agents.json: agent must have `"verificationStatus": "verified"`
- Confirm agent was added before this deployment or redeploy to pick up changes

### Resend API key not working
- Verify API key starts with `re_`
- Confirm domain is verified in Resend dashboard
- Check that leads@mypathway2global.org.uk is configured as verified sender
- Verify no typos in `npx wrangler secret put RESEND_API_KEY`

### CORS Error from browser console
Worker deployed but browser fetch blocked.
- Worker code includes CORS headers for mypathway2global.org.uk
- Verify frontend is making request from https://mypathway2global.org.uk (not http://)
- Check that Content-Type header is application/json

---

## Post-Deployment Checklist

- [ ] Resend account created and domain verified
- [ ] RESEND_API_KEY secret set via wrangler secret put
- [ ] LEADS_FROM_EMAIL secret set via wrangler secret put
- [ ] Worker deployed successfully (wrangler deploy status: active)
- [ ] Health check test passes (empty POST returns 400)
- [ ] Valid lead test passes (returns 200 with channel results)
- [ ] Test lead delivered to leads@mypathway2global.org.uk within 5 seconds
- [ ] No errors in Cloudflare Workers dashboard

---

## What's Next (After Deployment)

1. **Task 1 Complete:** Worker is live and handling leads
2. **Task 3: Agent Onboarding:** 
   - Send outreach to priority agents (NG-DE tech, NG-CA tech, NG-QA domestic)
   - Collect notification credentials (Slack webhook, Telegram bot token, WhatsApp number)
   - Add agents to agents.json with verified status
   - Test that agents receive leads when test leads are submitted
3. **Task 4 (Optional):** Mobile optimization if capacity remains

---

## Deployment Rollback

If the Worker deployment causes issues:

```bash
# Delete the worker
npx wrangler delete --name globalroute-leads

# Or revert to a previous deployment
npx wrangler deployments rollback --name globalroute-leads
```

---

## Monitoring

After deployment, monitor:

1. **Cloudflare Dashboard:** Workers → globalroute-leads → Analytics
   - Request count
   - Error rate
   - Latency (target: <500ms)

2. **Resend Dashboard:** API Keys
   - Email delivery status
   - Bounce rate

3. **Email logs:** Check leads@mypathway2global.org.uk inbox for test leads

---

## Worker Architecture Reference

**File:** `workers/agent-lead.js`

**Key functions:**
- `fetch()` — CORS handling, POST validation
- `validate()` — Payload schema validation
- `formatMessage()` — Markdown message for Slack/Telegram
- `fanOut()` — Parallel fan-out to Slack, Telegram, WhatsApp, Email
- `sendSlack()` — Slack incoming webhook
- `sendTelegram()` — Telegram Bot API
- `sendWhatsApp()` — WhatsApp Business Cloud API
- `sendEmail()` — Resend API (always-on fallback)

**Deployment:**
- Named worker: `globalroute-leads` (separate from assets worker)
- Route: `mypathway2global.org.uk/api/agent-lead*`
- Config: `wrangler-leads.jsonc`

---

## Success Criteria

✅ **Task 1 Complete when:**
1. Worker deployed and responding to `POST /api/agent-lead`
2. Test lead submitted successfully returns 200 OK
3. Test lead delivered to leads@mypathway2global.org.uk within 5 seconds
4. No unresolved errors in Cloudflare Workers dashboard
5. All post-deployment checklist items checked
