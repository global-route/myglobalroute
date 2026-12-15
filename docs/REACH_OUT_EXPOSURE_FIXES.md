# Reach-Out Exposure Fixes

## Problem Summary

The agent intake form (→ `/api/agent-lead` → Resend) is buried 5 actions deep inside
the Work Abroad Agent wizard and surfaces on **no other page**. Users with high intent
on Find MyPathway, blog posts, Visa Wizard, playbooks, and pathway pages have zero
way to connect with an agent or send an email.

## Issues Found

| # | Page / Surface | Issue |
|---|---|---|
| 1 | `find-mypathway.js` | Work pathway cards have no agent CTA after results render |
| 2 | `blog-post.html` template | No WAA callout block — 155 posts with zero reach-out |
| 3 | `visa-wizard` results | Work-purpose results have no agent link |
| 4 | `professional-playbook.html` | Each pathway card has no connect CTA |
| 5 | `pathways-regional-skilled.html` | Pathway cards have no connect CTA |
| 6 | `pathways-funded-study.html` | Pathway cards have no connect CTA |
| 7 | WAA no-match state | Shows "coming soon" with no email fallback — lead lost |
| 8 | `contact.html` disclaimer bar | Still has raw hyphen not em dash |

## Fix Approach

- WAA URL prefill (`?skillLevel=skilled&occupation=...`) already works — use deep-links
  from other pages to drop users into WAA step 3, skipping steps 1-2
- For work pathway results: inject a single-line CTA after each card
- For blog template: inject a WAA callout block after `article-end` footer
- For WAA no-match: add `mailto:hello@mypathway2global.org.uk` fallback
- All changes are additive HTML/JS only — no data or logic changes

## Files Changed

- `src/js/find-mypathway.js` — inject WAA CTA into work pathway cards
- `src/templates/blog-post.html` — add WAA callout block after article footer
- `src/pages/visa-wizard.html` — add WAA callout to results section
- `src/pages/professional-playbook.html` — add connect CTA to each pathway card
- `src/pages/pathways-regional-skilled.html` — add connect CTA to pathway cards
- `src/pages/pathways-funded-study.html` — add connect CTA to pathway cards
- `src/js/work-abroad-agent.js` — add email fallback to no-match state
- `src/pages/contact.html` — fix em dash in disclaimer bar
