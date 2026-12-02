# How to Use Resend Templates — Step by Step
**Purpose:** Set up reusable email templates in Resend dashboard  
**Time:** 10 min per template

---

## 📋 TEMPLATE FILES READY

1. RESEND_TEMPLATE_1_DISCOVERY.html ✅ (Copy the HTML below)
2. More templates coming (Verification, Commercial, Test Lead, Onboarding)

---

## 🚀 STEP-BY-STEP GUIDE

### STEP 1: Login to Resend
1. Go to https://resend.com
2. Login with your account
3. Click **"Templates"** in left sidebar

### STEP 2: Create New Template
1. Click **"Create Template"**
2. Choose **"Blank Template"**
3. Enter name: `NG-DE Discovery — Partnership Opportunity`

### STEP 3: Copy HTML
1. In the template editor, switch to **"HTML"** mode
2. Delete any existing content
3. Copy the HTML from **RESEND_TEMPLATE_1_DISCOVERY.html** (below)
4. Paste into Resend editor

### STEP 4: Customize Variables
In Resend, you can add dynamic variables:

```
Subject: Partnership Opportunity — Nigeria→[{{corridor}}] [{{occupation}}]

Replace in HTML:
- [AGENT_NAME] → {{agent_name}}
- [CALENDAR_LINK] → {{calendar_link}} (or hardcode: https://calendly.com/oghenesuvweomashone/30min)
- [YOUR_NAME] → Oghenesuvwe Julius (keep hardcoded)
```

### STEP 5: Preview
1. Click **"Preview"**
2. Check rendering on desktop + mobile
3. Test all links

### STEP 6: Save
1. Click **"Save Template"**
2. Template ID will appear
3. Use this ID when sending via API

---

## 📧 HTML TEMPLATE 1: DISCOVERY

**Copy this entire HTML block into Resend:**

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Partnership Opportunity — MyPathway2Global</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #F9FAFB;">

<div style="background-color: #FFFFFF; margin: 20px auto; max-width: 600px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); overflow: hidden;">

  <div style="background: linear-gradient(135deg, #1F2937 0%, #059669 100%); padding: 40px 20px; text-align: center;">
    <h1 style="color: #FFFFFF; margin: 0 0 10px 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">MyPathway2Global</h1>
    <p style="color: rgba(255,255,255,0.9); margin: 0; font-size: 14px; letter-spacing: 0.5px;">Evidence-gated Migration Intelligence</p>
  </div>

  <div style="padding: 40px 30px; text-align: center;">
    <h2 style="color: #1F2937; margin: 0 0 15px 0; font-size: 24px; font-weight: 700;">Partnership Opportunity</h2>
    <p style="color: #6B7280; margin: 0 0 25px 0; font-size: 16px; line-height: 1.6;">Nigeria→Germany Tech Corridor (Chancenkarte)</p>
    <div style="background-color: #ECFDF5; border-left: 4px solid #059669; padding: 20px; border-radius: 4px; text-align: left;">
      <p style="color: #1F2937; margin: 0; font-size: 15px; line-height: 1.6;">We've identified the NG→Germany software/IT corridor as a priority opportunity, and we believe you'd be an ideal partner.</p>
    </div>
  </div>

  <div style="padding: 0 30px 40px 30px;">
    <table cellpadding="20" cellspacing="20" style="width: 100%; border-spacing: 20px;">
      <tr>
        <td style="background-color: #F3F4F6; border-radius: 8px; text-align: center; padding: 24px 20px;">
          <div style="color: #059669; font-size: 32px; font-weight: 700; margin-bottom: 10px;">1,200+</div>
          <p style="color: #1F2937; margin: 0 0 8px 0; font-size: 14px; font-weight: 600;">IT Roles Available</p>
          <p style="color: #6B7280; margin: 0; font-size: 13px;">German Chancenkarte shortage list</p>
        </td>
      </tr>
      <tr>
        <td style="background-color: #F3F4F6; border-radius: 8px; text-align: center; padding: 24px 20px;">
          <div style="color: #059669; font-size: 32px; font-weight: 700; margin-bottom: 10px;">€2,500–5,000+</div>
          <p style="color: #1F2937; margin: 0 0 8px 0; font-size: 14px; font-weight: 600;">Entry-Level Salary</p>
          <p style="color: #6B7280; margin: 0; font-size: 13px;">Monthly compensation range</p>
        </td>
      </tr>
      <tr>
        <td style="background-color: #F3F4F6; border-radius: 8px; text-align: center; padding: 24px 20px;">
          <div style="color: #059669; font-size: 32px; font-weight: 700; margin-bottom: 10px;">2–4 Weeks</div>
          <p style="color: #1F2937; margin: 0 0 8px 0; font-size: 14px; font-weight: 600;">Processing Time</p>
          <p style="color: #6B7280; margin: 0; font-size: 13px;">With Chancenkarte (no job needed)</p>
        </td>
      </tr>
    </table>
  </div>

  <div style="padding: 0 30px 40px 30px; background-color: #F9FAFB;">
    <h3 style="color: #1F2937; margin: 0 0 20px 0; font-size: 18px; font-weight: 700;">How It Works</h3>
    <ol style="margin: 0; padding-left: 20px; color: #374151;">
      <li style="margin-bottom: 12px; font-size: 15px;">Candidate fills out intake form on our platform</li>
      <li style="margin-bottom: 12px; font-size: 15px;">We validate and route lead to you instantly (&lt;5 seconds)</li>
      <li style="margin-bottom: 12px; font-size: 15px;">You receive notification on your preferred channel</li>
      <li style="margin-bottom: 12px; font-size: 15px;">You vet, match with employers, collect fees (100% yours)</li>
    </ol>
  </div>

  <div style="padding: 40px 30px; text-align: center; background-color: #ECFDF5;">
    <p style="color: #1F2937; margin: 0 0 20px 0; font-size: 15px; font-weight: 600;">Ready to explore this opportunity?</p>
    <a href="https://calendly.com/oghenesuvweomashone/30min" style="display: inline-block; background-color: #059669; color: #FFFFFF; padding: 14px 40px; text-decoration: none; border-radius: 6px; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; box-shadow: 0 4px 6px rgba(5,150,105,0.2);">Schedule 30-Min Call</a>
    <p style="color: #6B7280; margin: 20px 0 0 0; font-size: 13px;">Or reply directly to this email</p>
  </div>

  <div style="padding: 40px 30px; background-color: #F3F4F6;">
    <h3 style="color: #1F2937; margin: 0 0 15px 0; font-size: 16px; font-weight: 700;">What We Need From You</h3>
    <ul style="margin: 0; padding-left: 20px; color: #374151; font-size: 14px; line-height: 1.8;">
      <li>Confirmation of interest in NG→DE tech corridor</li>
      <li>Your preferred notification channel (Slack/Telegram/WhatsApp/Email)</li>
      <li>Business registration details (CAC number, incorporation date)</li>
      <li>Migration licence number (if applicable)</li>
      <li>2 professional references (previous placements)</li>
    </ul>
  </div>

  <div style="padding: 30px; background-color: #1F2937; text-align: center; color: #FFFFFF;">
    <p style="margin: 0 0 15px 0; font-size: 14px;">
      <strong>MyPathway2Global</strong><br>
      Partnership Development Team | Oghenesuvwe Julius
    </p>
    <p style="margin: 0 0 15px 0; font-size: 12px; color: rgba(255,255,255,0.7);">
      <a href="https://mypathway2global.org.uk" style="color: #F59E0B; text-decoration: none;">Visit Platform</a> • 
      <a href="mailto:support@mypathway2global.org.uk" style="color: #F59E0B; text-decoration: none;">Support</a> • 
      <a href="https://linkedin.com/company/mypathway2global" style="color: #F59E0B; text-decoration: none;">LinkedIn</a>
    </p>
    <p style="margin: 0; font-size: 11px; color: rgba(255,255,255,0.6);">© 2026 MyPathway2Global. All rights reserved.</p>
  </div>

</div>

</body>
</html>
```

---

## 📌 ALTERNATIVE: TEST SEND FIRST

If you want to test-send emails first to see them in your inbox:

1. **Copy HTML from RESEND_TEMPLATE_1_DISCOVERY.html**
2. **Send via Resend API** (we have this set up)
3. **Copy email from inbox** to use as template
4. **Paste into Resend Templates**

This way you see exactly how it renders before saving as template.

---

## ✅ TEMPLATE CHECKLIST

```
[ ] Template 1: Discovery (HTML) — Ready to copy above
[ ] Template 2: Verification (HTML) — Coming next
[ ] Template 3: Commercial (HTML) — Coming next
[ ] Template 4: Test Lead (HTML) — Coming next
[ ] Template 5: Onboarding (HTML) — Coming next
```

---

**Next:** Copy HTML above into Resend + test send one email to your inbox

