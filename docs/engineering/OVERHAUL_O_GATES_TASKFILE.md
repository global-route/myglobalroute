# Overhaul O-Gates Execution Taskfile
**Created:** 2026-12-04 | **Status:** 7/11 complete, 4 partial, 3 pending | **Effort:** 3-5 hrs per gate

---

## Overview

Overhaul programme gates (O0-O11) are the trust and reliability programme. 7 gates are complete (O0, O1, O4, O5, O7), 4 are partial (O2, O6, O10, O11), and 3 are pending (O3, O8, O9).

This taskfile covers the remaining gates: O3, O8, O9, O10, O11.

---

## O3 — Canonical Counts

**Status:** 🔲 PENDING | **Effort:** 2-3 hrs | **Blocker:** None

### Scope
Establish canonical post counts from Eleventy collection to prevent future drift between README.md, INDEX.md, PHASE_STATUS.md, and actual published posts.

### Current state
- README.md claims: 147 posts
- PHASE_STATUS.md claims: 155 posts
- Actual live: 155 posts
- Drift: 8 posts (README.md is stale)

### Tasks

#### O3-01 — Generate canonical counts from Eleventy collection

**File:** `scripts/generate-canonical-counts.js`

```javascript
// scripts/generate-canonical-counts.js
const EleventyCollections = require('./_data/collections.js');

async function generateCanonicalCounts() {
  const collections = await EleventyCollections();
  
  const counts = {
    totalPosts: collections.blog.length,
    countryAudits: collections.blog.filter(p => p.data.category === 'country-audits').length,
    guides: collections.blog.filter(p => p.data.category === 'guides').length,
    playbooks: collections.blog.filter(p => p.data.category === 'playbooks').length,
    caseStudies: collections.blog.filter(p => p.data.category === 'case-studies').length,
    policyUpdates: collections.blog.filter(p => p.data.category === 'policy-updates').length,
    bySubcategory: {
      professional: collections.blog.filter(p => p.data.subcategory === 'professional').length,
      student: collections.blog.filter(p => p.data.subcategory === 'student').length,
      business: collections.blog.filter(p => p.data.subcategory === 'business').length,
      work: collections.blog.filter(p => p.data.subcategory === 'work').length,
      study: collections.blog.filter(p => p.data.subcategory === 'study').length,
    }
  };
  
  return counts;
}

module.exports = generateCanonicalCounts;
```

**Acceptance criteria:**
- [ ] Script reads Eleventy blog collection
- [ ] Counts by category: country-audits, guides, playbooks, case-studies, policy-updates
- [ ] Counts by subcategory: professional, student, business, work, study
- [ ] Total post count matches actual published posts
- [ ] Script runs without errors: `node scripts/generate-canonical-counts.js`

#### O3-02 — Update README.md with canonical counts

**File:** `README.md`

Replace:
```
**Current status (2026-11-25):** Production live. All phases 0-9, B, CP, GOIF, Vertical B, CRS/Tax series, P0, P1, WAA-1 to WAA-4, Sprint B (W1-W22), Sprint A (N-series), Overhaul Gates 0-3 complete. 19/19 test suites passing (228/228 tests). See [active sprint](docs/project/ACTIVE_SPRINT.md), [phase tracker](docs/project/PHASE_STATUS.md).

**Current data baseline:** 35 countries, 75 pathways (65 publishable), 226+ evidence records, 24 demand records; all publishable pathways have structured requirements[].

**Test status:** 19/19 suites PASS, 228/228 tests PASS. 147 blog posts. 209 sitemap URLs.
```

With:
```
**Current status (2026-12-04):** Production live. All phases 0-9, B, CP, GOIF, Vertical B, CRS/Tax series, P0, P1, WAA-1 to WAA-4, Sprint B (W1-W22), Sprint A (N-series), Overhaul Gates 0-1, 4-7 complete. 19/19 test suites passing (228/228 tests). See [active sprint](docs/project/ACTIVE_SPRINT.md), [phase tracker](docs/project/PHASE_STATUS.md).

**Current data baseline:** 35 countries, 75 pathways (65 publishable), 226+ evidence records, 24 demand records; all publishable pathways have structured requirements[].

**Test status:** 19/19 suites PASS, 228/228 tests PASS. 155 blog posts (43 country audits, 62 guides, 17 professional playbooks, 8 student playbooks, 5 business playbooks, 5 case studies, 4 policy updates, 6 tax/CRS series). 209 sitemap URLs.
```

**Acceptance criteria:**
- [ ] README.md updated with canonical counts (155 posts)
- [ ] Breakdown by category included
- [ ] O-gate status updated (O0-1, O4-7 complete)
- [ ] Build passes: `npm run build`

#### O3-03 — Add canonical counts to PHASE_STATUS.md

**File:** `docs/project/PHASE_STATUS.md`

Add section:
```markdown
## Canonical Counts (O3)

**Generated from Eleventy collection:** `scripts/generate-canonical-counts.js`

| Metric | Count | Status |
|---|---|---|
| Total blog posts | 155 | ✅ Current |
| Country audits | 43 | ✅ Current |
| Guides | 62 | ✅ Current |
| Professional playbooks | 17 | ✅ Current |
| Student playbooks | 8 | ✅ Current |
| Business playbooks | 5 | ✅ Current |
| Case studies | 5 | ✅ Current |
| Policy updates | 4 | ✅ Current |
| Tax/CRS series | 6 | ✅ Current |
| Sitemap URLs | 209 | ✅ Current |

**Last generated:** 2026-12-04  
**Next update:** After each blog post publication
```

**Acceptance criteria:**
- [ ] Canonical counts section added to PHASE_STATUS.md
- [ ] Counts match actual published posts
- [ ] Script reference included
- [ ] Build passes: `npm run build`

### Acceptance criteria (O3 complete)

- [ ] O3-01: Script generates canonical counts from Eleventy collection
- [ ] O3-02: README.md updated with canonical counts (155 posts)
- [ ] O3-03: PHASE_STATUS.md includes canonical counts section
- [ ] All counts match actual published posts
- [ ] Build passes: `npm run build`
- [ ] Tests pass: `npm test`
- [ ] Commit message: `fix(o-gate): O3 canonical counts from Eleventy collection`

---

## O8 — Country Profiles

**Status:** 🔲 PENDING | **Effort:** 3-4 hrs | **Blocker:** None

### Scope
Audit existing country routes and redesign country profile template to surface language opportunity, work abroad history, and policy timeline data (from G-Data enrichment).

### Current state
- Country profiles exist on Find MyPathway
- No language opportunity section
- No work abroad history section
- No policy timeline section
- Template needs redesign to accommodate new sections

### Tasks

#### O8-01 — Audit existing country routes

**File:** `src/data/pathways.json`

For each of the 35 countries, document:
- Number of published pathways
- Pathway types (study, work, nomad, business)
- Evidence status (verified, editorial, research-required)
- Cost data availability (verified, estimated, none)

**Acceptance criteria:**
- [ ] All 35 countries audited
- [ ] Pathway count per country documented
- [ ] Pathway types documented
- [ ] Evidence status documented
- [ ] Cost data availability documented
- [ ] Audit results saved to `docs/engineering/COUNTRY_ROUTES_AUDIT.md`

#### O8-02 — Redesign country profile template

**File:** `src/templates/country-profile.njk`

Add sections:
1. Language Opportunity (from G-Data)
2. Work Abroad History (from G-Data)
3. Policy Timeline (from G-Data)
4. Existing pathways (from pathways.json)
5. Cost breakdown (if available)
6. Related blog posts (from blog collection)

**Acceptance criteria:**
- [ ] Template includes language opportunity section
- [ ] Template includes work abroad history section
- [ ] Template includes policy timeline section
- [ ] Template displays existing pathways
- [ ] Template displays cost breakdown (if available)
- [ ] Template displays related blog posts
- [ ] Template is responsive (mobile, tablet, desktop)
- [ ] Build passes: `npm run build`

#### O8-03 — Test country profiles on 5 countries

**Countries to test:** Germany, Canada, UK, Nigeria (if applicable), UAE

For each country:
1. Navigate to country profile page
2. Verify language opportunity section displays correctly
3. Verify work abroad history section displays correctly
4. Verify policy timeline section displays correctly
5. Verify existing pathways display correctly
6. Verify cost breakdown displays correctly (if available)
7. Verify related blog posts display correctly
8. Test on mobile, tablet, desktop

**Acceptance criteria:**
- [ ] All 5 countries tested
- [ ] All sections display correctly
- [ ] Responsive design verified
- [ ] No console errors
- [ ] No broken links
- [ ] Test results saved to `docs/engineering/COUNTRY_PROFILES_TEST_RESULTS.md`

### Acceptance criteria (O8 complete)

- [ ] O8-01: Country routes audited (35 countries)
- [ ] O8-02: Country profile template redesigned
- [ ] O8-03: Country profiles tested on 5 countries
- [ ] All sections display correctly
- [ ] Responsive design verified
- [ ] Build passes: `npm run build`
- [ ] Tests pass: `npm test`
- [ ] Commit message: `feat(o-gate): O8 country profiles with language, history, timeline`

---

## O9 — Work Abroad Agent

**Status:** 🔲 PENDING | **Effort:** 2-3 hrs | **Blocker:** None

### Scope
Separate demand records into three categories: demand (general labour shortage), vacancy (specific job opening), sponsorship (employer willing to sponsor). Update WAA wizard and agent matching logic.

### Current state
- WAA wizard built and live
- Agent matching logic built
- Demand records: 15 live, 8 queued
- No separation between demand, vacancy, sponsorship

### Tasks

#### O9-01 — Audit demand records

**File:** `src/data/occupation-demand.json`

For each of the 15 live demand records, classify as:
- `demand` — general labour shortage (e.g., "Germany has 500,000 care worker shortage")
- `vacancy` — specific job opening (e.g., "XYZ Hospital hiring 50 nurses")
- `sponsorship` — employer willing to sponsor (e.g., "ABC Tech sponsoring H-1B visas")

**Acceptance criteria:**
- [ ] All 15 demand records classified
- [ ] Classification documented in `docs/engineering/DEMAND_RECORDS_AUDIT.md`
- [ ] No records are unclassified

#### O9-02 — Update demand schema

**File:** `src/data/occupation-demand.json`

Add `demandType` field to each record:

```json
{
  "id": "DE-care-work-skilled-2026",
  "country": "DE",
  "occupation": "care_work",
  "skillLevel": "skilled",
  "demandType": "demand",
  "scale": "500,000+ care worker shortage",
  "sourceUrl": "https://www.make-it-in-germany.com/..."
}
```

**Acceptance criteria:**
- [ ] All 15 demand records have `demandType` field
- [ ] `demandType` is one of: demand, vacancy, sponsorship
- [ ] JSON syntax valid: `npm run validate:data`
- [ ] Build passes: `npm run build`

#### O9-03 — Update WAA wizard matching logic

**File:** `src/js/wizard-engine.js`

Update `matchAgents()` function to filter by `demandType`:

```javascript
function matchAgents(profile) {
  const demandRecords = occupationDemand.filter(record => {
    return record.country === profile.destination &&
           record.occupation === profile.occupation &&
           record.skillLevel === profile.skillLevel &&
           (record.demandType === 'demand' || record.demandType === 'sponsorship');
  });
  
  // ... rest of matching logic
}
```

**Acceptance criteria:**
- [ ] Wizard filters by `demandType`
- [ ] Only `demand` and `sponsorship` records are matched
- [ ] `vacancy` records are excluded (for future use)
- [ ] Tests pass: `npm test`
- [ ] Build passes: `npm run build`

#### O9-04 — Update agent matching logic

**File:** `src/js/agent-matching.js`

Update `findAgents()` function to use updated demand records:

```javascript
function findAgents(profile) {
  const demandRecords = occupationDemand.filter(record => {
    return record.country === profile.destination &&
           record.occupation === profile.occupation &&
           record.skillLevel === profile.skillLevel &&
           (record.demandType === 'demand' || record.demandType === 'sponsorship');
  });
  
  const agents = agents.json.filter(agent => {
    return agent.corridors.includes(`${profile.origin}-${profile.destination}`) &&
           agent.occupationCategories.includes(profile.occupation) &&
           agent.skillLevels.includes(profile.skillLevel) &&
           agent.verificationStatus === 'verified';
  });
  
  return agents;
}
```

**Acceptance criteria:**
- [ ] Agent matching uses updated demand records
- [ ] Only verified agents are matched
- [ ] Tests pass: `npm test`
- [ ] Build passes: `npm run build`

### Acceptance criteria (O9 complete)

- [ ] O9-01: Demand records audited and classified (15 records)
- [ ] O9-02: Demand schema updated with `demandType` field
- [ ] O9-03: WAA wizard matching logic updated
- [ ] O9-04: Agent matching logic updated
- [ ] All tests pass: `npm test`
- [ ] Build passes: `npm run build`
- [ ] Commit message: `feat(o-gate): O9 demand/vacancy/sponsorship separation`

---

## O10 — Article Metadata

**Status:** ⚠️ PARTIAL | **Effort:** 1-2 hrs | **Blocker:** None

### Scope
Standardize source display and review/source metadata across all blog posts.

### Current state
- O10-01: Article metadata audit — PASS
- O10-02: Missing title posts fixed — PASS
- O10-03: Source display standardization — PENDING
- O10-04: Review/source metadata standardization — PENDING
- O10-06: Watermark hybrid block — PENDING

### Tasks

#### O10-03 — Standardize source display

**File:** `src/templates/blog-post.njk`

Standardize how sources are displayed in the watermark hybrid block:

```html
<div class="wm-hybrid">
  <div class="wm-dateline">
    MyPathway2Global · v{{ page.fileSlug | replace('-', '.') }} · 
    <span class="wm-status wm-status-{{ page.evidenceStatus }}">{{ page.evidenceStatus | capitalize }}</span> · 
    <a href="{{ page.sourceUrl }}" target="_blank">{{ page.sourceAuthority }}</a> · 
    {{ page.lastFactChecked | dateFilter }}
  </div>
  <div class="wm-disclaimer">
    Independent platform. Not affiliated with any government or immigration authority. Not legal advice.
  </div>
</div>
```

**Acceptance criteria:**
- [ ] Source display standardized across all posts
- [ ] Source authority is a clickable link to official source
- [ ] Evidence status is displayed with correct CSS class
- [ ] Last fact-checked date is displayed
- [ ] Watermark hybrid block renders correctly on all posts
- [ ] Build passes: `npm run build`

#### O10-04 — Standardize review/source metadata

**File:** `src/data/pathway-requirements.json`

Standardize metadata on all pathway requirements:

```json
{
  "id": "DE-study-eligibility-2026-09-12",
  "pathway": "DE-study",
  "requirement": "eligibility",
  "sourceAuthority": "auswaertiges-amt.de",
  "sourceUrl": "https://www.auswaertiges-amt.de/...",
  "lastFactChecked": "2026-09-12",
  "reviewAfter": "2026-12-12",
  "evidenceStatus": "verified"
}
```

**Acceptance criteria:**
- [ ] All pathway requirements have `sourceAuthority` field
- [ ] All pathway requirements have `sourceUrl` field
- [ ] All pathway requirements have `lastFactChecked` field
- [ ] All pathway requirements have `reviewAfter` field
- [ ] All pathway requirements have `evidenceStatus` field
- [ ] JSON syntax valid: `npm run validate:data`
- [ ] Build passes: `npm run build`

#### O10-06 — Verify watermark hybrid block

**File:** `src/templates/blog-post.njk`

Verify watermark hybrid block renders correctly on all posts:

1. Check 10 random blog posts
2. Verify watermark displays correctly
3. Verify source link is clickable
4. Verify evidence status is displayed
5. Verify last fact-checked date is displayed
6. Verify no console errors

**Acceptance criteria:**
- [ ] 10 random posts checked
- [ ] Watermark displays correctly on all posts
- [ ] Source link is clickable
- [ ] Evidence status is displayed
- [ ] Last fact-checked date is displayed
- [ ] No console errors
- [ ] Test results saved to `docs/engineering/WATERMARK_VERIFICATION_RESULTS.md`

### Acceptance criteria (O10 complete)

- [ ] O10-03: Source display standardized
- [ ] O10-04: Review/source metadata standardized
- [ ] O10-06: Watermark hybrid block verified
- [ ] All posts display correctly
- [ ] Build passes: `npm run build`
- [ ] Tests pass: `npm test`
- [ ] Commit message: `fix(o-gate): O10 article metadata standardization`

---

## O11 — Documentation & Release

**Status:** ⚠️ PARTIAL | **Effort:** 1-2 hrs | **Blocker:** None

### Scope
Update documentation index, verify release state, and prepare for post-deploy verification.

### Current state
- O11-01: ACTIVE_SPRINT updated — PASS
- O11-02: PHASE_STATUS updated — PASS
- O11-03: Docs index updated — PENDING
- O11-05: Release verification — PENDING
- O11-06: Post-deploy verification — PENDING

### Tasks

#### O11-03 — Update docs index

**File:** `docs/INDEX.md`

Add current status section at top:

```markdown
## Current Status (2026-12-04)

**Production:** Live and stable. 155 blog posts, 209 sitemap URLs, 228/228 tests passing.  
**Sprint:** Sprint G active (25 posts queued: 7 language, 7 work history, 11 country depth).  
**O-gates:** 7/11 complete (O0, O1, O4, O5, O7 PASS; O2, O6, O10, O11 partial; O3, O8, O9 pending).  
**Owner actions:** 2/10 complete (deploy, OG image); 8 pending (WAA, verification, audit, sign-off, legal).  
**Freshness audit due:** 2027-03-01 (15 evidence records to re-verify).
```

**Acceptance criteria:**
- [ ] Current status section added to INDEX.md
- [ ] Status is accurate and up-to-date
- [ ] O-gate status is accurate
- [ ] Owner actions status is accurate
- [ ] Freshness audit due date is documented

#### O11-05 — Release verification

**File:** `docs/engineering/RELEASE_VERIFICATION_CHECKLIST.md`

Create release verification checklist:

```markdown
# Release Verification Checklist

## Pre-deploy
- [ ] All tests pass: `npm test`
- [ ] Build passes: `npm run build`
- [ ] No console errors in build output
- [ ] Sitemap generated: `public/sitemap.xml`
- [ ] robots.txt present: `public/robots.txt`
- [ ] All blog posts have frontmatter
- [ ] All blog posts have watermark hybrid block
- [ ] All pathway requirements have sourceAuthority, sourceUrl, lastFactChecked

## Deploy
- [ ] Run: `npx wrangler deploy`
- [ ] Verify deployment: check Cloudflare Workers dashboard
- [ ] Verify site is live: `https://mypathway2global.org.uk`

## Post-deploy
- [ ] Homepage loads without errors
- [ ] Find MyPathway loads without errors
- [ ] Visa Wizard loads without errors
- [ ] Calculator loads without errors
- [ ] Blog page loads without errors
- [ ] 5 random blog posts load without errors
- [ ] No 404 errors in console
- [ ] No CSP violations in console
- [ ] Analytics events firing (check Google Analytics)
- [ ] AdSense ads loading (check ad slots)
```

**Acceptance criteria:**
- [ ] Release verification checklist created
- [ ] All items documented
- [ ] Checklist is comprehensive

#### O11-06 — Post-deploy verification

**File:** `docs/engineering/POST_DEPLOY_VERIFICATION_RESULTS.md`

After deployment, verify:

1. **Homepage:** Loads without errors, all sections visible
2. **Find MyPathway:** Loads without errors, filters work, results display
3. **Visa Wizard:** Loads without errors, 5-step flow works, results display
4. **Calculator:** Loads without errors, calculations work, results display
5. **Blog page:** Loads without errors, posts display, pagination works
6. **5 random blog posts:** Load without errors, watermark displays, links work
7. **Console:** No errors, no CSP violations, no 404s
8. **Analytics:** Events firing, page views recorded
9. **AdSense:** Ads loading, no policy violations
10. **Sitemap:** All URLs accessible, no 404s

**Acceptance criteria:**
- [ ] All 10 verification items checked
- [ ] No errors found
- [ ] All sections working correctly
- [ ] Analytics and ads working
- [ ] Results documented in `docs/engineering/POST_DEPLOY_VERIFICATION_RESULTS.md`

### Acceptance criteria (O11 complete)

- [ ] O11-03: Docs index updated with current status
- [ ] O11-05: Release verification checklist created
- [ ] O11-06: Post-deploy verification completed
- [ ] All verification items passed
- [ ] Documentation is current and accurate
- [ ] Commit message: `docs(o-gate): O11 documentation and release verification`

---

## Execution Order

1. **O3 — Canonical Counts** (2-3 hrs)
   - Generate counts from Eleventy collection
   - Update README.md and PHASE_STATUS.md
   - Verify counts match actual posts

2. **O10 — Article Metadata** (1-2 hrs)
   - Standardize source display
   - Standardize review/source metadata
   - Verify watermark hybrid block

3. **O8 — Country Profiles** (3-4 hrs)
   - Audit country routes
   - Redesign country profile template
   - Test on 5 countries

4. **O9 — Work Abroad Agent** (2-3 hrs)
   - Audit demand records
   - Update demand schema
   - Update wizard and agent matching logic

5. **O11 — Documentation & Release** (1-2 hrs)
   - Update docs index
   - Create release verification checklist
   - Complete post-deploy verification

---

## Total Effort

- O3: 2-3 hrs
- O10: 1-2 hrs
- O8: 3-4 hrs
- O9: 2-3 hrs
- O11: 1-2 hrs
- **Total: 9-14 hrs**

---

**Status:** Ready to execute  
**Blocker:** None  
**Next review:** After each O-gate completion
