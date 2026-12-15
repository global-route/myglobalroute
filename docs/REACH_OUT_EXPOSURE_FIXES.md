# Reach-Out Exposure Fixes

**Status:** DEPLOYED
**Main site version:** `24bb2c92` — `mypathway2global.org.uk`
**Leads Worker version:** `f18bdf3d` — `mypathway2global.org.uk/api/agent-lead`
**Deployed:** 2026-12-15
**Tests:** 246/246 pass

---

## Problem

The agent intake form (POST `/api/agent-lead` → Resend → agent email) was buried
5 actions deep inside the Work Abroad Agent wizard and surfaced on no other page.
Users with high intent on Find MyPathway, blog posts, Visa Wizard and playbooks
had no way to connect with an agent or send an email.

---

## Issues Fixed

| # | Surface | Issue | Fix |
|---|---|---|---|
| 1 | `find-mypathway.js` | Work pathway cards had no agent CTA | WAA CTA injected into every work card in `renderCard()` |
| 2 | `blog-post.html` template | 155 posts with zero reach-out | Blue callout block added after article footer — all posts |
| 3 | `visa-wizard.html` | Results had no agent link | WAA callout added inside `#wizard-results` |
| 4 | `professional-playbook.html` | 8 pathway cards had no connect CTA | "Find a verified agent →" on all 8; DE/AT/CA prefill `?skillLevel=skilled` |
| 5 | `pathways-regional-skilled.html` | Pathway cards had no CTA | Agent CTA added alongside "Official source →" |
| 6 | `pathways-funded-study.html` | Pathway cards had no CTA | Agent CTA added alongside "Official source →" |
| 7 | WAA no-match state | "Coming soon" with no fallback — lead lost | `mailto:hello@mypathway2global.org.uk` with pre-filled subject added |
| 8 | `contact.html` | Raw hyphen in disclaimer bar | Fixed to `&mdash;` |

---

## Where Forms and CTAs Now Appear

### The intake form — submits to `/api/agent-lead` → Resend

Renders **only on** `/pages/work-abroad-agent.html` inside matched agent cards
after the user completes the 4-step wizard. Fields: name, email, WhatsApp, two
safety checkboxes. On submit POSTs JSON to the Cloudflare Worker which fans out
to the agent via Resend email + Slack/Telegram/WhatsApp if configured.

### WAA deep-link CTAs — route users to the intake form

| Page | CTA | Prefill |
|---|---|---|
| Find MyPathway — work pathway cards | "Find a verified agent for this route →" | none |
| All 155 blog posts (template) | "Find a verified agent →" blue callout | none |
| Visa Wizard results | "Find a verified agent →" callout below results | none |
| Professional Playbook — UK, Ireland, France, Sweden, Norway | "Find a verified agent →" | none |
| Professional Playbook — Germany, Austria, Canada | "Find a verified agent →" | `?skillLevel=skilled` |
| Regional Skilled pathway cards | "Find a verified agent →" | `?skillLevel=skilled` |
| Funded Study pathway cards | "Find a verified agent →" | none |
| WAA no-match state | `mailto:hello@mypathway2global.org.uk` | occupation + skill level in subject |

### Direct email — no form, opens mail client

On `/pages/contact.html` — three `mailto:hello@mypathway2global.org.uk` links
for user questions, partnership enquiries and data error reports.

### Newsletter capture — Mailchimp stub

On `/pages/blog.html` sidebar. Action URL is a placeholder — needs replacing
with the real Mailchimp audience signup URL before it works.

---

## Email Delivery Chain

```
User submits WAA intake form
  → POST /api/agent-lead  (Cloudflare Worker: globalroute-leads)
  → validates: name, email, whatsapp, agentId, corridor, checkboxes
  → looks up agent in /data/agents.json by agentId (verified only)
  → fan-out:
      Resend API        → agent.contactEmail          (always-on)
      Slack webhook     → agent.notifications.slackWebhookUrl  (if set)
      Telegram          → agent.notifications.telegramBotToken + chatId (if set)
      WhatsApp Cloud    → agent.notifications.whatsappNumber   (if set)
  → reply_to = user email so agent can reply directly
```

### Active agents receiving email

| Agent ID | Corridor | Receives at | Slack / TG / WA |
|---|---|---|---|
| `agent-NG-DE-IT-001` | NG → DE | `leads@techbridge-intl.de` | not configured |
| `agent-NG-CA-IT-001` | NG → CA | `leads@globalpathways.ca` | not configured |
| `agent-NG-GB-HC-001` | NG → GB | `placements@ukhealthcare-recruitment.co.uk` | not configured |

---

## Cloudflare Workers

| Worker | Version ID | Route |
|---|---|---|
| `globalroute` (main site) | `24bb2c92-fc08-4938-9735-01f45ffb7e4a` | `mypathway2global.org.uk` |
| `globalroute-leads` (API) | `f18bdf3d-ce89-4e00-9ae7-d3a1cabe510a` | `mypathway2global.org.uk/api/agent-lead` |

Secrets required on `globalroute-leads`:
- `RESEND_API_KEY` — confirmed working
- `LEADS_FROM_EMAIL` — `leads@mypathway2global.org.uk` (verified sender in Resend)

---

## Files Changed

- `src/js/find-mypathway.js`
- `src/js/work-abroad-agent.js`
- `src/templates/blog-post.html`
- `src/pages/visa-wizard.html`
- `src/pages/professional-playbook.html`
- `src/pages/pathways-regional-skilled.html`
- `src/pages/pathways-funded-study.html`
- `src/pages/contact.html`
