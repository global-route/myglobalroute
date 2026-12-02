# Worker Deployment Guide
**Last Updated:** November 30, 2026  
**Status:** Ready for production deployment

---

## Overview

This guide covers deploying the agent-lead notification Worker that handles `/api/agent-lead` POSTs from the Work Abroad Agent intake form.

**What it does:**
1. Receives lead submissions from WAA form
2. Validates payload (name, email, whatsapp, agentId, etc.)
3. Fetches matched agent from agents.json
4. Sends email notification via Resend API to agent.contactEmail
5. Optionally fans out to Slack, Telegram, WhatsApp (if configured in agent record)

---

## Prerequisites

### 1. Cloudflare Worker Secrets Set ✅
The following secrets are configured via `wrangler secret put`:
- `RESEND_API_KEY` ← Configured in Cloudflare Workers
- `LEADS_FROM_EMAIL` ← Verified sender email

### 2. Cloudflare Account
- Must have edit access to mypathway2global.org.uk zone
- Must be able to deploy Workers

### 3. Agent Registry Updated ✅
File: `src/data/agents.json`
- Contains 4 test agents with verified status
- Each agent has contactEmail field
- agents.json built into dist/data/agents.json

---

## Deployment Steps

### Step 1: Set Wrangler Secrets (One-time)

```bash
cd "/Users/machine/My Drive/Github Projects/mypathway2global.org.uk"

# Using wrangler (recommended)
npx wrangler secret put RESEND_API_KEY
# Follow the prompt to enter your Resend API key securely

npx wrangler secret put LEADS_FROM_EMAIL
# Enter: leads@mypathway2global.org.uk
```

Or manually:

```bash
# Set RESEND_API_KEY
npx wrangler secret put RESEND_API_KEY --config wrangler-leads.jsonc
# → Paste your API key when prompted

# Set LEADS_FROM_EMAIL
npx wrangler secret put LEADS_FROM_EMAIL --config wrangler-leads.jsonc
# → Type: leads@mypathway2global.org.uk
```

### Step 2: Verify Secrets Are Set

```bash
npx wrangler secret list --config wrangler-leads.jsonc
```

Expected output:
```
[
  { "name": "LEADS_FROM_EMAIL", "type": "secret_text" },
  { "name": "RESEND_API_KEY", "type": "secret_text" }
]
```

### Step 3: Build and Deploy

```bash
# Build (includes agents.json in dist/)
npm run build

# Deploy Worker
npx wrangler deploy workers/agent-lead.js \
  --name globalroute-leads \
  --config wrangler-leads.jsonc \
  --compatibility-date 2026-10-01
```

Expected output:
```
✓ Uploaded globalroute-leads
✓ Deployment ID: ...
✓ Deployed to mypathway2global.org.uk
```

### Step 4: Test the Endpoint

```bash
curl -X POST https://mypathway2global.org.uk/api/agent-lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "your-email@example.com",
    "whatsapp": "+2348012345678",
    "agentId": "agent-NG-DE-IT-001",
    "corridor": "NG-DE",
    "occupation": "software_it",
    "skillLevel": "skilled",
    "passport": "NG",
    "availability": "2027-01-01",
    "no_fees_paid": true,
    "referral_understood": true
  }'
```

**Success response:**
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

**Check email:** Lead should arrive at `leads@techbridge-intl.de` within 5 seconds.

---

## Troubleshooting

### "Notification delivery failed" Error

**Cause:** Email delivery failed (most common reasons below)

**Check 1: Secrets not set**
```bash
npx wrangler secret list --config wrangler-leads.jsonc
# If RESEND_API_KEY is missing, re-run setup-worker-secrets.sh
```

**Check 2: Agent contactEmail is invalid**
```bash
# Check src/data/agents.json - agent-NG-DE-IT-001 must have valid contactEmail
grep -A 2 "agent-NG-DE-IT-001" src/data/agents.json | grep contactEmail
```

**Check 3: agents.json not rebuilt**
```bash
npm run build
npx wrangler deploy workers/agent-lead.js --config wrangler-leads.jsonc
```

**Check 4: Resend API key invalid**
- Go to https://resend.com/api-keys
- Verify key starts with `re_` and is not expired
- Regenerate if needed and update Cloudflare secret

### CORS Error in Browser

**Cause:** Browser fetch request blocked

**Solution:** Already handled in Worker code. Verify:
- Making request from https://mypathway2global.org.uk (not http)
- Content-Type header is application/json
- POST method (not GET)

### Agent Not Found

**Response:** `{"error":"Agent not found or not verified"}`

**Cause:** Agent doesn't exist in agents.json or verificationStatus is not "verified"

**Solution:**
```bash
# Check agents.json
grep "agent-NG-DE-IT-001" src/data/agents.json

# Should show: "verificationStatus": "verified"
```

---

## GitHub Actions Auto-Deployment

The `.github/workflows/deploy.yml` workflow automatically:
1. Builds the site on every push to main
2. Deploys assets to Cloudflare
3. Deploys the agent-lead Worker with secrets from GitHub

**The workflow includes:**
```yaml
env:
  CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
  CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
  RESEND_API_KEY: ${{ secrets.RESEND_API_KEY }}
  LEADS_FROM_EMAIL: ${{ secrets.LEADS_FROM_EMAIL }}
```

This means every push to main will automatically redeploy the Worker with fresh secrets.

---

## Post-Deployment Checklist

- [ ] Secrets set via wrangler: `npx wrangler secret list`
- [ ] Worker deployed: Check Cloudflare dashboard
- [ ] Test lead submitted successfully: Returns 200 with email ok
- [ ] Email received in agent inbox within 5 seconds
- [ ] No errors in Cloudflare Workers dashboard
- [ ] Git changes committed and pushed to main
- [ ] GitHub Actions deployment ran without errors

---

## Files Modified

- `wrangler-leads.jsonc` — Worker configuration (no changes needed)
- `.github/workflows/deploy.yml` — Added Worker deployment step + secrets
- `scripts/setup-worker-secrets.sh` — Helper script for local secret setup
- `src/data/agents.json` — Updated with valid contact emails (4 test agents)

---

## Next Steps

1. **Local deployment (now):** Set secrets + deploy + test
2. **Git commit & push:** Trigger GitHub Actions auto-deployment
3. **Verify production:** Check that lead emails work in production
4. **Agent onboarding:** Add real agents to agents.json with verified status
5. **Scaling:** Add Slack/Telegram/WhatsApp to agents for multi-channel notifications

---

## Support

For issues:
1. Check `.github/workflows/deploy.yml` for automated deployment logic
2. Review `docs/security/INCIDENT_REPORT_2026_11_30.md` for security context
3. Check Cloudflare dashboard: Workers → globalroute-leads → Analytics & Logs
4. Check Resend dashboard: API Keys section for delivery failures
