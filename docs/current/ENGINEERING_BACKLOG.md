# Engineering Backlog

**Last updated:** 2026-12-22

Open technical implementation tasks. Completed work moves to [SPRINT.md](SPRINT.md).

---

## High Priority

### Adsterra Live Verification

Adsterra native and SocialBar adapters are deployed (`e967f26`) and load after advertising consent is granted. Need browser verification.

**Tasks:**
- [ ] Fresh incognito session: verify native and SocialBar do NOT load before advertising consent
- [ ] Grant advertising consent: verify adapters inject from `/js/adsterra-adapter.js?v=2`
- [ ] Confirm placements render correctly
- [ ] Verify Smartlink remains manual (no auto-redirect)

**Acceptance:** Adapters load only after consent, placements render, no auto-redirects.

---

### Mobile CTA Verification

CTA implementation complete in source (44-48px touch targets). Need live mobile browser testing.

**Tasks:**
- [ ] Test on real mobile device (375px-412px viewport)
- [ ] Verify touch target sizes (minimum 44px)
- [ ] Check scroll depth and fold positioning
- [ ] Verify responsive layout on homepage and blog posts

**Acceptance:** All CTAs tappable on mobile, no layout breaks.

---

### Analytics Event Wiring

Custom event tracking needs implementation after Tier 2 consent is granted.

**Tasks:**
- [ ] Wire named CTA click events using `GlobalRoute.Analytics.track()`
- [ ] Add events: `calculator_started`, `wizard_started`, `official_source_clicked`
- [ ] Verify events fire in Sabilytics after consent granted
- [ ] Verify events blocked before consent

**Acceptance:** Events fire only after consent, delivery verified in analytics dashboard.

---

## Agent Corridors

Three agents verified: NG→DE, NG→CA, NG→GB (healthcare). Add corridors only after owner vetting.

| ID | Task | Owner Prerequisite |
|---|---|---|
| P1-AG-01 | Add NG→AU partner for approved occupations | Vetting and agreement |
| P1-AG-02 | Add NG→IE partner for approved occupations | Vetting and agreement |
| P1-AG-03 | Add NG→AE partner for approved occupations | Vetting and agreement |
| P1-AG-04 | Add NG→QA partner for approved occupations | Vetting and agreement |
| P1-AG-05 | Add NG→SA partner for approved occupations | Vetting and agreement |
| P1-AG-06 | Add NG→OM partner for approved occupations | Vetting and agreement |
| P1-AG-07 | Add NG→SG partner for approved occupations | Vetting and agreement |
| P1-AG-08 | Expand NG→GB beyond healthcare | Vetting and agreement |
| P1-AG-09 | Test delivery for each verified agent | Owner channel configuration |

**Acceptance:** Agent added to WorkAbroadAgent matcher, lead routing works, email delivery confirmed.

---

## Low Priority

### Blog Enhancements

- [ ] Add author profiles (if expanding beyond "MyPathway2Global Editorial")
- [ ] Implement related posts (beyond current category grouping)
- [ ] Add reading progress indicator for long-form guides

---

## Blocked / Needs Decision

None currently.

---

## Dependencies

- **Owner vetting:** Agent corridor work blocked until partners vetted (see [OWNER_BACKLOG.md](OWNER_BACKLOG.md))
- **Legal review:** Partner activation blocked until framework reviewed
- **Analytics compliance:** Event wiring proceeds after Tier 2 consent flow confirmed

---

## Notes

- P2-UI-01 (Homepage transformation) completed 2026-12-22
- Emoji cleanup superseded by comprehensive homepage refactor
- All homepage improvements deployed and live
