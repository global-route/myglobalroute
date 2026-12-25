# Growth Backlog

**Last updated:** 2026-12-25

Traffic growth, SEO, content refresh, and distribution tasks. Completed work moves to [SPRINT.md](SPRINT.md).

**Programme dependency:** [Product Trust Implementation Plan](../project/PRODUCT_TRUST_IMPLEMENTATION_PLAN.md) and [Product Trust Task Register](../project/PRODUCT_TRUST_TASKS.md) cover the platform/evidence/quality work that protects acquisition quality. This backlog remains the source of truth for GSC exports, bot/crawler analysis, sitemap submission, content distribution, Adsterra verification and recurring traffic reviews. Do not duplicate those traffic tasks in the product-trust register.

---

## Next Priority: Baseline Recording

**Goal:** Establish analytics baseline before measuring growth.

### Export GSC Data

- [ ] Export 30–90 days of Google Search Console Pages data
- [ ] Export 30–90 days of Queries data
- [ ] Record Top 15 pages (clicks, impressions, avg. position)
- [ ] Record striking-distance queries (positions 8–20)
- [ ] Document four named high-traffic pages:
  - Mauritius all-visas nomad guide
  - Canada PNP tech streams
  - Japan visa from Nigeria
  - Europe work visas for Africans

**Acceptance:** Baseline snapshot saved, ready for 30-day comparison.

---

### Bot Traffic Analysis

- [ ] Audit Cloudflare AI Crawl Control
- [ ] Identify source of 2026-12-09–17 US desktop spike
- [ ] Decide allow/throttle policy for legitimate vs. abusive crawlers
- [ ] Configure crawler controls

**Acceptance:** Bot traffic separated from human analytics, crawl policy documented.

---

## Phase 2: Mauritius Cluster

**Status:** Cross-links added ✅, comparison post remains open.

- [x] Update nomad page metadata/H1 for global/remote-work intent
- [x] Update Nigeria audit metadata/H1 for Nigerian-passport entry intent
- [x] Add bidirectional cross-links between nomad and Nigeria pages
- [ ] Draft at least one Mauritius comparison post (e.g., vs. Cape Verde, Namibia)

**Acceptance:** Mauritius cluster established with internal links + 1 comparison post.

---

## Phase 3: Hub-to-Spoke Funnels

**Status:** All links added and verified ✅

- [x] Add Europe hub links to 5 spoke guides
- [x] Add "back to hub" links on Europe spokes
- [x] Add Middle East hub links to 3 spoke guides
- [x] Add "back to hub" links on Middle East spokes
- [x] Cross-link anti-scam guidance from high-risk guides
- [x] Audit all links (HTTP 200 verified 2026-12-21)

**Acceptance:** Complete ✅

---

## Phase 4: Tool CTAs

**Status:** Implementation complete, mobile verification remains.

- [x] Add Budget Calculator CTAs to 4 cost-heavy guides
- [x] Add Visa Wizard CTAs to 3 hub/nomad guides
- [x] Implement 44-48px touch targets
- [ ] Verify mobile layout (see [ENGINEERING_BACKLOG.md](ENGINEERING_BACKLOG.md))
- [ ] Wire named CTA click events (see [ENGINEERING_BACKLOG.md](ENGINEERING_BACKLOG.md))
- [ ] Verify event delivery and tool click-throughs

**Acceptance:** CTAs implemented ✅, mobile + events verification pending.

---

## Phase 5: 2027 Content Refresh

### Evidence Update

- [ ] Cross-check 80 overdue evidence records against Top 10 posts
- [ ] Update evidence backing salary floors, visa fees, living-cost thresholds
- [ ] Verify primary-source figures for Top 10 posts

### Top 10 Post Refresh

Target posts:
- Mauritius all-visas nomad
- Canada PNP tech streams
- Japan visa from Nigeria
- Europe work visas for Africans
- Middle East work visas for Africans
- Mauritius visa from Nigeria
- Ireland critical skills software engineers
- Ireland nursing/NMBI
- Germany Chancenkarte
- Fake travel-agent guidance

**Tasks per post:**
- [ ] Verify fees, thresholds, salary floors against official sources
- [ ] Update page title, H1, meta description to reflect 2027 accuracy
- [ ] Update `lastFactChecked` date
- [ ] Add "What Changed / 2027 Status" box at top

**Rules:**
- Preserve existing URLs (no slug changes without explicit 301s)
- Only update figures verified by primary source
- Flag unverified claims as "research required"

**Acceptance:** Top 10 posts have verified 2027 figures and current lastFactChecked dates.

---

### Comparison Posts

- [ ] Draft: Canada PNP Tech vs. Express Entry in 2027
- [ ] Draft: Nursing abroad - Canada PNP vs. Ireland NMBI vs. Germany care work
- [ ] Cross-link from parent posts

**Acceptance:** 2 comparison posts published and cross-linked.

---

## Phase 6: Distribution

### Social Media

- [ ] Publish LinkedIn summaries (4 posts):
  - Canada PNP Tech
  - Ireland Critical Skills
  - Ireland NMBI Nursing
  - Mauritius nomad
- [ ] Establish LinkedIn posting cadence (1–2/week)

### Messaging Platforms

- [ ] Prepare 2+ shareable country/checklist assets for WhatsApp/Telegram
- [ ] Convert fake-agent guide to shareable format
- [ ] Confirm messaging traffic measurable in analytics (may appear as direct)

**Acceptance:** Social/messaging referral traffic visible in analytics.

---

### Recurring Review

- [ ] Schedule 30-day GSC striking-distance query review (recurring calendar event)
- [ ] Add Top 15 pages tracking sheet
- [ ] Monthly content refresh audit

---

## Sitemap Fix

**Owner action** (see [OWNER_BACKLOG.md](OWNER_BACKLOG.md)):
- [ ] Remove `/public/sitemap.xml` from Google Search Console
- [ ] Submit `https://mypathway2global.org.uk/sitemap.xml`
- [ ] Request re-fetch
- [ ] Confirm general HTTP error clears and discovered URLs reported

---

## Acceptance Criteria (Overall)

Traffic growth work is complete when:
- [x] JS analytics tracking real human traffic (Sabilytics deployed)
- [ ] Search and analytics baselines recorded
- [ ] Zero URL cannibalization/broken links
- [x] Top 15/hub pages funnel readers to spokes and tools (links added)
- [ ] Top 10 posts have verified 2027 figures and current lastFactChecked dates
- [ ] All deliverables meet 2027-01-04 target OR explicitly rebaselined

---

## Strategy Resources

Detailed traffic growth walkthrough preserved in archived ACTIVE_SPRINT.md (2026-12-21 version) includes:
- Step-by-step implementation guidance
- Verification matrix (30/60/90-day metrics)
- Phase-by-phase acceptance criteria
- Link to that content if needed for reference
