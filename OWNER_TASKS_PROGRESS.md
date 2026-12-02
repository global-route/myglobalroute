# Owner Tasks Progress Tracker
**Date:** 2026-12-02  
**Status:** In Progress

---

## ✅ COMPLETED TASKS

### TASK 2: Set Cloudflare Worker Secrets
- [x] LEADS_FROM_EMAIL — ✅ DONE
  - Set via: `wrangler secret put LEADS_FROM_EMAIL`
  - Value: leads@mypathway2global.org.uk
  - Status: Successfully uploaded ✅

---

## ⏳ REMAINING CRITICAL TASKS (In Order)

### TASK 1: Verify Email Sender in Resend
**Status:** ⏳ PENDING  
**Time:** 10 min  
**What to do:**
```
1. Login to https://resend.com
2. Go to Domains/Senders section
3. Verify leads@mypathway2global.org.uk is verified
4. If not verified: Complete verification process
5. Confirm domain is active
```

### TASK 2b: Set RESEND_API_KEY Secret
**Status:** ⏳ PENDING (depends on Task 1)  
**Time:** 5 min  
**What to do:**
```
1. Get API key from Resend dashboard (https://resend.com/api-keys)
2. Run: wrangler secret put RESEND_API_KEY
3. Paste API key when prompted
4. Verify: wrangler deploy
```

### TASK 3: Customize Email Placeholders
**Status:** ⏳ PENDING  
**Time:** 20 min  
**What to do:**
```
Your calendar link (DONE):
✅ https://calendly.com/oghenesuvweomashone/30min

Need to add to templates:
[ ] All 31 email templates
[ ] EMAIL_TEMPLATE_1_NG_DE_DISCOVERY.html (IN PROGRESS)
[ ] EMAIL_TEMPLATE_2_VERIFICATION_REQUEST.html (IN PROGRESS)
[ ] EMAIL_TEMPLATES_3_4_5.txt (pending)
```

### TASK 4: Approve Branding
**Status:** ⏳ PENDING  
**Time:** 10 min  
**What to do:**
```
Review colors:
- Primary: #1F2937 (Dark slate)
- Secondary: #059669 (Emerald)
- Accent: #F59E0B (Amber)

Approve or request changes?
```

### TASK 5: Approve 5-Email Test Campaign
**Status:** ⏳ PENDING  
**Time:** 5 min  
**What to do:**
```
Give approval to send 5 test emails to:
📧 oghenesuvweomashone@gmail.com (or your testing email)

Emails:
1. Discovery (NG-DE Partnership)
2. Verification (Credentials)
3. Commercial (Agreement)
4. Test Lead (Sample lead)
5. Onboarding (Success)

Timeline: Spread over 48 hours
```

---

## 📊 PROGRESS SUMMARY

| Task | Priority | Status | Time | Action |
|---|---|---|---|---|
| Verify Resend sender | CRITICAL | ⏳ | 10 min | Do now |
| Set RESEND_API_KEY | CRITICAL | ⏳ | 5 min | After Resend verified |
| Customize placeholders | CRITICAL | 🔄 IN PROGRESS | 20 min | In progress |
| Approve branding | CRITICAL | ⏳ | 10 min | Do next |
| Approve 5-email test | CRITICAL | ⏳ | 5 min | Last |

---

## 🎯 IMMEDIATE NEXT STEPS

### RIGHT NOW:
1. **Verify Resend sender** (10 min)
   - Login to https://resend.com
   - Check leads@mypathway2global.org.uk is verified
   - Report back when done

2. **Get RESEND_API_KEY** (5 min)
   - Go to https://resend.com/api-keys
   - Copy your API key
   - Ready to set it via wrangler

### THEN:
3. **Finish placeholder updates** (20 min)
   - Calendar link: https://calendly.com/oghenesuvweomashone/30min
   - Your name: (what should I use?)
   - Support email: support@mypathway2global.org.uk

### FINALLY:
4. **Approve branding** (10 min)
5. **Give signal for 5-email test** (immediate execution)

---

## 📝 NOTES

**Channels for future:**
- Email only for now ✅
- Slack/Telegram/WhatsApp to be added later ✅

**Agents for future:**
- Current: oghenesuvweomashone@gmail.com (testing)
- More agents to be onboarded later ✅

**Next code job:**
- Ready to execute once these owner tasks complete

---

## ⏱️ TIME ESTIMATE

```
Verify Resend:        10 min
Set RESEND_API_KEY:   5 min
Customize placeholders: 20 min
Approve branding:     10 min
Test approval:        5 min
─────────────────────────────
TOTAL:                ~50 minutes
```

---

**Next action:** Verify Resend sender + get API key

