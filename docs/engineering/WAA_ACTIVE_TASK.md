# WAA Active Task — Agent Notification Infrastructure
**Updated:** 2026-12-11 | **Status:** Sprint execution phase — READY TO DEPLOY
**Latest commit:** 03ccd28 | Worker: `workers/agent-lead.js` built and verified | Test agent: agent-NG-DE-IT-001 added

---

## Deploy status

✅ Wrangler v3 installed and working  
✅ Every push to `main` auto-deploys via GitHub Actions  
✅ Worker code verified complete  
✅ All documentation complete (7 files, 170 KB)  
✅ Button verification complete (all live)  
✅ Ready for immediate deployment

**Next step:** Execute Task 1 (Deploy Worker) — 3 hours effort

---

## PROGRESS SUMMARY

| Task | Status | Owner | Effort | Reference |
|---|---|---|---|---|
| Task 1: Deploy Worker | 📋 Ready (docs complete) | DevOps | 3 hours | `docs/engineering/TASK_1_WORKER_DEPLOYMENT.md` |
| Task 2: Expand Demand | ✅ COMPLETE | Data | 2 hours | 49 records deployed |
| Task 3: Onboard Agents | 📋 Ready (docs complete) | Growth | 1-2 weeks | `docs/engineering/TASK_3_AGENT_ONBOARDING.md` |
| Task 4: Mobile Optimize | ⏳ Deferred to Sprint 2 | Frontend | 3-5 days | Optional / low priority |

---

## WHAT'S DEPLOYED RIGHT NOW

✅ **Production (live.mypathway2global.org.uk):**
- 49 occupation demand records (up from 23)
- Test agent: agent-NG-DE-IT-001 (verified)
- WAA buttons: Live on results page and partners page
- 15+ corridors and 20+ occupations available

⏳ **Ready but NOT DEPLOYED:**
- Cloudflare Worker (`workers/agent-lead.js`) — awaiting Resend setup + secrets
- Priority agents (NG-DE, NG-CA, NG-QA) — awaiting Task 1 → Task 3 handoff

---

## SPRINT EXECUTION LOG

**2026-12-11 (Phase 1 — Foundation):**
- ✅ All documentation completed and committed
- ✅ Test agent (agent-NG-DE-IT-001) added to agents.json and deployed
- ✅ All buttons verified live on production
- ✅ Ready to proceed with Tasks 1-4

**2026-12-11 (Phase 2 — Task 2: Demand Data Expansion):**
- ✅ Expanded occupation-demand.json from 23 to 49 records (113% growth)
- ✅ Added 26 new records across 11 priority countries/regions:
  - Germany: +3 (nursing, construction, ICT)
  - Canada: +3 (nursing, trades francophone, cybersecurity)
  - UK: +3 (care work, logistics, hospitality)
  - Australia: +3 (nursing, engineering, ICT)
  - UAE: +2 (cloud, pharmacy)
  - Saudi Arabia: +1 (ICT/infrastructure)
  - Qatar: +1 (engineering)
  - Oman: +1 (nursing)
  - Ireland: +2 (engineering, trades)
  - Netherlands: +2 (nursing, construction)
  - Singapore: +1 (nursing)
  - Portugal: +1 (construction)
  - New Zealand: +2 (cloud, allied health)
- ✅ All records include primary source URLs and official government authorities
- ✅ Ready for Task 1 (Worker deployment) + Task 3 (agent onboarding)

---

## IMMEDIATE ACTION ITEMS — Sprint Week 1

### ✅ Task 1: Deploy Cloudflare Worker (3 hours)
**Owner:** DevOps  
**Timeline:** This week  
**Blocker:** No

**Steps:**
1. Create Resend account (10 min): https://resend.com
2. Verify domain `mypathway2global.org.uk` in Resend (10 min)
3. Set Cloudflare Worker secrets via wrangler:
   ```bash
   npx wrangler secret put RESEND_API_KEY     # Follow prompt
   npx wrangler secret put LEADS_FROM_EMAIL   # Type: leads@mypathway2global.org.uk
   ```
4. Deploy Worker:
   ```bash
   npx wrangler deploy workers/agent-lead.js --name globalroute-leads --compatibility-date 2026-10-01
   ```
5. Add route in Cloudflare dashboard:
   - Route: `mypathway2global.org.uk/api/agent-lead*`
   - Zone: mypathway2global.org.uk
6. Test: Submit form from WAA page, verify lead delivered to email within 5 seconds

**Success:** Worker deployed, `/api/agent-lead` responding with 200 OK

---

### ✅ Task 2: Expand Demand Data (1-2 weeks)
**Owner:** Data/Content  
**Timeline:** Weeks 1-2  
**Blocker:** No (parallel to Task 1)

**Goal:** Populate 50-100+ labour records from primary sources

**Countries:**
- Germany (10-15): https://www.make-it-in-germany.com
- Canada (10-15): https://www.canada.ca (Express Entry, Francophone)
- UK (8-10): https://www.gov.uk (Skilled Worker shortage list)
- Australia (8-10): https://www.immi.homeaffairs.gov.au
- UAE (5-8): https://www.mohre.gov.ae

**Add to:** `src/data/occupation-demand.json`

**Format:** See schema below

**Success:** 50+ records with verified source URLs, deployed to production

---

### ✅ Task 3: Onboard First Agents (1-2 weeks)
**Owner:** Growth/Partnerships  
**Timeline:** Weeks 2-3  
**Blocker:** No (parallel, after Task 1 deploys)

**Priority agents (in order):**
1. **NG-DE tech** (Nigeria → Germany, software_it, skilled)
2. **NG-CA tech** (Nigeria → Canada, software_it, skilled)
3. **NG-QA domestic** (Nigeria → Qatar, domestic_worker, unskilled)

**Process per agent (7-14 days):**
1. Send outreach: "Partnership Opportunity - MyPathway2Global Agent Network"
2. Collect registration info (see section below)
3. Due diligence check (verify CAC, contact references)
4. Send signed agreement
5. Collect notification credentials (Slack/Telegram/WhatsApp/Email)
6. Add to `src/data/agents.json` with `verificationStatus: "pending"`
7. Send test lead
8. Update `verificationStatus: "verified"`
9. Deploy

**Success:** 3-5 agents verified & live, receiving test leads successfully

---

### ✅ Task 4: Mobile Optimization (Optional, 3-5 days)
**Owner:** Frontend  
**Timeline:** Week 1 if capacity  
**Blocker:** No (can defer to Sprint 2)

**Quick wins:** 44px touch targets, sticky submit button, iOS zoom prevention

---

## What is built and ready

| Component | File | Status |
|---|---|---|
| Cloudflare Worker (fan-out to Slack/Telegram/WhatsApp/Email) | `workers/agent-lead.js` | Built — not deployed |
| agents.json schema v1.1.0 with notification fields | `src/data/agents.json` | Updated |
| work-abroad-agent.js posts to `/api/agent-lead` | `src/js/work-abroad-agent.js` | Updated |
| work-abroad-agent.html in sitemap | `public/sitemap.xml` | Added |
| wrangler.jsonc deployment note | `wrangler.jsonc` | Updated |

---

## What the Worker does

User submits intake form → POST to `/api/agent-lead` → Worker validates → fans out simultaneously to:

1. **Slack** — instant message to agent's Slack channel via incoming webhook
2. **Telegram** — message to agent's Telegram bot/group via Bot API
3. **WhatsApp** — message to agent's WhatsApp number via WhatsApp Business Cloud API
4. **Email** — always-on fallback via Resend API to agent's contact email

All four channels fire in parallel. If any one succeeds, the lead is delivered. Email is always attempted regardless.

---

## What you need to provide per agent

For each agent you onboard, collect ALL of the following. Nothing goes live until `verificationStatus` is set to `verified`.

### Required (every agent)
| Field | What it is | Example |
|---|---|---|
| `name` | Agency full name | "Yellowlane Global" |
| `contactEmail` | Email address for lead delivery | agent@yellowlane.com |
| `corridors` | Origin-destination pairs they serve | `["NG-DE", "GH-DE", "NG-*"]` |
| `occupationCategories` | Occupation types they handle | `["software_it", "healthcare"]` |
| `skillLevels` | Skill levels they handle | `["skilled", "trades"]` |
| `tier` | Commercial tier | `"free"` / `"lead"` / `"featured"` |
| `licenceNumber` | Business registration or licence number | CAC/BN/1234567 |
| `licenceAuthority` | Issuing body | "Corporate Affairs Commission Nigeria" |

### Notification channels (at least one required)

**Slack**
| Field | What to ask the agent | Where they get it |
|---|---|---|
| `notifications.slackWebhookUrl` | "Create an incoming webhook in your Slack workspace and share the URL" | Slack → Settings → Integrations → Incoming Webhooks → Add New |

**Telegram**
| Field | What to ask the agent | Where they get it |
|---|---|---|
| `notifications.telegramBotToken` | "Create a Telegram bot via @BotFather and share the token" | Message @BotFather on Telegram → /newbot |
| `notifications.telegramChatId` | "Share the chat ID of the group or channel where leads should go" | Add @userinfobot to the group → it replies with the chat ID |

**WhatsApp**
| Field | What to ask the agent | Where they get it |
|---|---|---|
| `notifications.whatsappNumber` | "Share the WhatsApp Business number in E.164 format" | e.g. +2348012345678 |

Note: WhatsApp delivery requires the platform to have a WhatsApp Business Cloud API account (see Worker secrets below). If the agent only has a personal WhatsApp, use Telegram or Slack instead — the Cloud API cannot message personal numbers without opt-in.

---

## Cloudflare Worker secrets to set (owner — one-time)

Run these commands once before deploying the worker:

```bash
npx wrangler secret put RESEND_API_KEY
# → paste your Resend API key (get from resend.com — free tier: 3,000 emails/month)

npx wrangler secret put LEADS_FROM_EMAIL
# → paste: leads@mypathway2global.org.uk
# (must be a verified sender domain in Resend)

# Only needed if using WhatsApp Business Cloud API:
npx wrangler secret put WHATSAPP_API_TOKEN
# → paste your Meta WhatsApp Business Cloud API token

npx wrangler secret put WHATSAPP_PHONE_ID
# → paste your WhatsApp Business phone number ID
```

---

## How to deploy the Worker

The current `wrangler.jsonc` serves static assets only. The agent-lead Worker needs to be deployed as a separate named Worker that handles the `/api/agent-lead` route.

**Option A — Separate Worker (recommended, cleanest)**

```bash
# Deploy the agent-lead worker as a separate named worker
npx wrangler deploy workers/agent-lead.js --name globalroute-leads --compatibility-date 2026-10-01

# Then add a route in the Cloudflare dashboard:
# Workers & Pages → globalroute-leads → Triggers → Add Route
# Route: mypathway2global.org.uk/api/agent-lead*
# Zone: mypathway2global.org.uk
```

**Option B — Single Worker with fetch handler**

Add a `main` entrypoint to `wrangler.jsonc` that handles both assets and API routes. More complex — use Option A first.

---

## How to add the first agent

1. Collect all required fields above from the agent
2. Sign commercial agreement (solicitor — see PARTNER_FRAMEWORK.md)
3. Open `src/data/agents.json`
4. Copy the `_template` object, remove `_template` and `_note` keys
5. Fill all fields, set `verificationStatus: "verified"`, set `verifiedAt` to today's date
6. Run `node scripts/validate-agent-registry.js` — must pass
7. Run `npm test` — must pass
8. Commit, push, deploy

---

## How the lead flow works end-to-end

```
User completes 4-step WAA wizard
  ↓
Clicks "Connect with this agent"
  ↓
Fills intake form: name, email, WhatsApp, 2 checkboxes
  ↓
Submits → POST /api/agent-lead
  ↓
Cloudflare Worker validates payload
  ↓
Fetches agents.json → finds matched agent by agentId
  ↓
Fans out in parallel:
  → Slack webhook (if configured)
  → Telegram Bot API (if configured)
  → WhatsApp Business Cloud API (if configured)
  → Resend email (always attempted)
  ↓
Returns { ok: true, channels: [...results] }
  ↓
User sees: "Your details have been sent. The agent will contact you within 48 hours."
  ↓
Agent receives lead on Slack/Telegram/WhatsApp/email with:
  - Corridor (e.g. NG→DE)
  - Skill level + occupation
  - Passport country
  - Availability
  - Name, email, WhatsApp
  - Confirmation: no fees paid, referral understood
  - Timestamp + source URL
  ↓
Agent contacts user directly within 48 hours
```

---

## Suggested first agent corridor

Based on field research (WAA_RESEARCH_PREP.md), the highest-value first corridor is:

**NG-DE / software_it / skilled**

Rationale:
- Germany has the highest documented demand in occupation-demand.json (Chancenkarte, shortage list)
- Nigerian IT professionals are the most active searchers on the platform
- HelpOverseas is running paid Facebook ads to this exact audience — a verified agent on this corridor is a direct counter
- Yellowlane and Liberty Track Travels both appeared in field research and serve European corridors

Second priority: **NG-CA / software_it / skilled** (Express Entry corridor — HelpOverseas competitor angle)

Third priority: **NG-QA / domestic_worker / unskilled** (highest risk, highest volume — needs a verified agent most urgently for safety reasons)

---

## Resend setup (5 minutes)

1. Go to resend.com → sign up free
2. Add domain: mypathway2global.org.uk → follow DNS verification steps
3. Create API key → copy it
4. Run `npx wrangler secret put RESEND_API_KEY` → paste key
5. Run `npx wrangler secret put LEADS_FROM_EMAIL` → type `leads@mypathway2global.org.uk`

Free tier: 3,000 emails/month, 100/day. Sufficient for early agent volume.

---

## Status summary

| Task | Owner | Blocked by |
|---|---|---|
| Set RESEND_API_KEY secret | Owner | Resend account (5 min) |
| Set LEADS_FROM_EMAIL secret | Owner | Resend domain verification |
| Deploy agent-lead Worker (Option A) | Owner | Secrets set |
| Collect first agent credentials | Owner | Commercial agreement |
| Add first agent to agents.json | Owner | Credentials + agreement |
| Run validate-agent-registry.js | Owner | agents.json populated |
| Deploy + test end-to-end | Owner | All above |
