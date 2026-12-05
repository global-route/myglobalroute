# Quarterly Freshness Audit Routine
**Created:** 2026-12-04 | **Schedule:** Quarterly (due 2027-03-01) | **Effort:** 1-2 hrs per quarter

---

## Overview

Quarterly freshness audit ensures all evidence records, pathway requirements, and policy information remain current and accurate. Stale threshold is 90 days.

**Next audit due:** 2027-03-01

---

## Audit Schedule

| Quarter | Due Date | Status |
|---|---|---|
| Q4 2026 | 2027-03-01 | ⏳ Pending |
| Q1 2027 | 2027-06-01 | — |
| Q2 2027 | 2027-09-01 | — |
| Q3 2027 | 2027-12-01 | — |

---

## Stale Records (Current)

**Last updated:** 2026-11-25  
**Stale threshold:** 90 days  
**Records >90 days old:** 15

| Route | Evidence ID | Official source | Last checked | Days old | Status |
|---|---|---|---|---|---|
| DE-study | DE-study-eligibility-2026-09-12 | auswaertiges-amt.de | 2026-09-12 | 84 | ⏳ Due 2027-03-01 |
| DE-opportunity-card | DE-opportunity-card-finance-2026-09-12 | make-it-in-germany.com | 2026-09-12 | 84 | ⏳ Due 2027-03-01 |
| DE-opportunity-card | DE-opportunity-card-eligibility-2026-09-12 | make-it-in-germany.com | 2026-09-12 | 84 | ⏳ Due 2027-03-01 |
| FR-study | FR-study-eligibility-2026-09-12 | france-visas.gouv.fr | 2026-09-12 | 84 | ⏳ Due 2027-03-01 |
| FR-study | FR-study-finance-2026-09-12 | france-visas.gouv.fr | 2026-09-12 | 84 | ⏳ Due 2027-03-01 |
| FR-talent | FR-talent-eligibility-2026-09-12 | france-visas.gouv.fr | 2026-09-12 | 84 | ⏳ Due 2027-03-01 |
| FR-talent | FR-talent-finance-2026-09-12 | france-visas.gouv.fr | 2026-09-12 | 84 | ⏳ Due 2027-03-01 |
| NO-study | NO-study-eligibility-2026-09-14 | studyinnorway.no | 2026-09-14 | 82 | ⏳ Due 2027-03-01 |
| NO-study | NO-study-finance-2026-09-14 | studyinnorway.no | 2026-09-14 | 82 | ⏳ Due 2027-03-01 |
| NO-work | NO-work-eligibility-2026-09-14 | udi.no | 2026-09-14 | 82 | ⏳ Due 2027-03-01 |
| LU-work | LU-work-eligibility-2026-09-13 | guichet.lu | 2026-09-13 | 83 | ⏳ Due 2027-03-01 |
| PT-study | PT-study-eligibility-2026-09-13 | vistos.mne.gov.pt | 2026-09-13 | 83 | ⏳ Due 2027-03-01 |
| PT-digital-nomad | PT-digital-nomad-eligibility-2026-09-13 | vistos.mne.gov.pt | 2026-09-13 | 83 | ⏳ Due 2027-03-01 |
| ES-study | ES-study-eligibility-2026-09-12 | exteriores.gob.es | 2026-09-12 | 84 | ⏳ Due 2027-03-01 |
| ES-digital-nomad | ES-digital-nomad-eligibility-2026-09-12 | exteriores.gob.es | 2026-09-12 | 84 | ⏳ Due 2027-03-01 |

---

## Audit Procedure

### Step 1 — Run freshness audit script

```bash
npm run evidence:freshness
```

This script:
- Reads all evidence records from `src/data/pathway-requirements.json`
- Calculates days since `lastFactChecked`
- Flags records >90 days old
- Generates report: `docs/engineering/FRESHNESS_AUDIT_REPORT_[DATE].md`

### Step 2 — Review stale records

For each stale record:

1. **Visit official source URL**
   - Example: `auswaertiges-amt.de` for Germany study eligibility
   - Check if information is still current
   - Note any changes

2. **Update evidence record**
   - If information is still current: update `lastFactChecked` to today's date
   - If information has changed: update the requirement data and `lastFactChecked`
   - If information is no longer available: flag as `evidenceStatus: research-required`

3. **Document changes**
   - Record what was checked
   - Record what changed (if anything)
   - Record new `lastFactChecked` date

### Step 3 — Update pathway requirements

**File:** `src/data/pathway-requirements.json`

For each stale record, update:

```json
{
  "id": "DE-study-eligibility-2026-09-12",
  "pathway": "DE-study",
  "requirement": "eligibility",
  "sourceAuthority": "auswaertiges-amt.de",
  "sourceUrl": "https://www.auswaertiges-amt.de/...",
  "lastFactChecked": "2027-03-01",  // ← Update to today's date
  "reviewAfter": "2027-06-01",      // ← Update to 90 days from today
  "evidenceStatus": "verified"
}
```

### Step 4 — Update blog posts

For each blog post with stale evidence:

**File:** `content/blog/[category]/[post].md`

Update frontmatter:

```yaml
---
title: "[Post title]"
...
lastFactChecked: 2027-03-01  # ← Update to today's date
reviewAfter: 2027-06-01      # ← Update to 90 days from today
---
```

### Step 5 — Validate and test

```bash
# Validate data
npm run validate:data

# Run tests
npm test

# Build
npm run build

# Verify no stale records remain
npm run evidence:freshness
```

### Step 6 — Commit and document

```bash
git add -A
git commit -m "chore(audit): Q4 2026 freshness audit — 15 records re-verified"
```

Update `docs/project/CONTENT_PIPELINE.md`:

```markdown
## Quarterly freshness audit (due 2027-06-01)

Run `npm run evidence:freshness` and `node scripts/check-stale-pathways.js` before this date.

- ✅ Germany study — lastFactChecked: 2027-03-01
- ✅ France study — lastFactChecked: 2027-03-01
- ✅ Norway study — lastFactChecked: 2027-03-01
- ✅ Luxembourg work — lastFactChecked: 2027-03-01
- ✅ Portugal study — lastFactChecked: 2027-03-01
- ✅ Spain study — lastFactChecked: 2027-03-01
```

---

## Audit Scripts

### npm run evidence:freshness

**File:** `scripts/evidence-freshness.js`

```javascript
// scripts/evidence-freshness.js
const fs = require('fs');
const path = require('path');

const STALE_THRESHOLD = 90; // days

function calculateDaysSince(dateString) {
  const date = new Date(dateString);
  const today = new Date();
  const diffTime = Math.abs(today - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

function auditFreshness() {
  const requirementsPath = path.join(__dirname, '../src/data/pathway-requirements.json');
  const requirements = JSON.parse(fs.readFileSync(requirementsPath, 'utf8'));
  
  const staleRecords = requirements.filter(req => {
    const daysSince = calculateDaysSince(req.lastFactChecked);
    return daysSince > STALE_THRESHOLD;
  });
  
  const report = {
    auditDate: new Date().toISOString().split('T')[0],
    totalRecords: requirements.length,
    staleRecords: staleRecords.length,
    staleThreshold: STALE_THRESHOLD,
    records: staleRecords.map(req => ({
      id: req.id,
      pathway: req.pathway,
      requirement: req.requirement,
      sourceAuthority: req.sourceAuthority,
      lastFactChecked: req.lastFactChecked,
      daysSince: calculateDaysSince(req.lastFactChecked),
      reviewAfter: req.reviewAfter
    }))
  };
  
  const reportPath = path.join(__dirname, `../docs/engineering/FRESHNESS_AUDIT_REPORT_${report.auditDate}.md`);
  
  let markdown = `# Freshness Audit Report — ${report.auditDate}\n\n`;
  markdown += `**Total records:** ${report.totalRecords}\n`;
  markdown += `**Stale records (>90 days):** ${report.staleRecords}\n`;
  markdown += `**Stale threshold:** ${report.staleThreshold} days\n\n`;
  
  markdown += `| ID | Pathway | Requirement | Source | Last checked | Days old | Review after |\n`;
  markdown += `|---|---|---|---|---|---|---|\n`;
  
  report.records.forEach(rec => {
    markdown += `| ${rec.id} | ${rec.pathway} | ${rec.requirement} | ${rec.sourceAuthority} | ${rec.lastFactChecked} | ${rec.daysSince} | ${rec.reviewAfter} |\n`;
  });
  
  fs.writeFileSync(reportPath, markdown);
  console.log(`Freshness audit report: ${reportPath}`);
  console.log(`Stale records: ${report.staleRecords}`);
}

auditFreshness();
```

**Usage:**
```bash
npm run evidence:freshness
```

### node scripts/check-stale-pathways.js

**File:** `scripts/check-stale-pathways.js`

```javascript
// scripts/check-stale-pathways.js
const fs = require('fs');
const path = require('path');

const STALE_THRESHOLD = 90; // days

function calculateDaysSince(dateString) {
  const date = new Date(dateString);
  const today = new Date();
  const diffTime = Math.abs(today - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

function checkStalePathways() {
  const pathwaysPath = path.join(__dirname, '../src/data/pathways.json');
  const requirementsPath = path.join(__dirname, '../src/data/pathway-requirements.json');
  
  const pathways = JSON.parse(fs.readFileSync(pathwaysPath, 'utf8'));
  const requirements = JSON.parse(fs.readFileSync(requirementsPath, 'utf8'));
  
  const stalePathways = [];
  
  pathways.forEach(pathway => {
    const pathwayRequirements = requirements.filter(req => req.pathway === pathway.id);
    
    pathwayRequirements.forEach(req => {
      const daysSince = calculateDaysSince(req.lastFactChecked);
      if (daysSince > STALE_THRESHOLD) {
        stalePathways.push({
          pathway: pathway.id,
          requirement: req.id,
          daysSince: daysSince,
          reviewAfter: req.reviewAfter
        });
      }
    });
  });
  
  if (stalePathways.length > 0) {
    console.log(`\n⚠️  ${stalePathways.length} stale pathways found (>90 days):\n`);
    stalePathways.forEach(p => {
      console.log(`  ${p.pathway} / ${p.requirement} — ${p.daysSince} days old (review after ${p.reviewAfter})`);
    });
    process.exit(1);
  } else {
    console.log(`\n✅ All pathways are fresh (<90 days)\n`);
    process.exit(0);
  }
}

checkStalePathways();
```

**Usage:**
```bash
node scripts/check-stale-pathways.js
```

---

## Audit Checklist

### Before audit (2027-02-20)

- [ ] Set calendar reminder for 2027-03-01
- [ ] Review stale records list (15 records due)
- [ ] Prepare audit template

### During audit (2027-03-01)

- [ ] Run `npm run evidence:freshness`
- [ ] Review each stale record at official source
- [ ] Update `lastFactChecked` and `reviewAfter` dates
- [ ] Update blog post frontmatter
- [ ] Run `npm run validate:data`
- [ ] Run `npm test`
- [ ] Run `npm run build`
- [ ] Verify no stale records remain: `npm run evidence:freshness`

### After audit (2027-03-01)

- [ ] Commit changes: `git commit -m "chore(audit): Q4 2026 freshness audit — 15 records re-verified"`
- [ ] Update CONTENT_PIPELINE.md with new audit due date
- [ ] Set calendar reminder for next audit (2027-06-01)
- [ ] Document audit results in `docs/engineering/FRESHNESS_AUDIT_REPORT_[DATE].md`

---

## Automation Options

### Option 1 — GitHub Actions (Recommended)

Create `.github/workflows/quarterly-audit.yml`:

```yaml
name: Quarterly Freshness Audit

on:
  schedule:
    - cron: '0 0 1 3,6,9,12 *'  # First day of Q1, Q2, Q3, Q4 at midnight UTC

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run evidence:freshness
      - run: node scripts/check-stale-pathways.js
      - name: Create issue if stale records found
        if: failure()
        uses: actions/github-script@v6
        with:
          script: |
            github.rest.issues.create({
              owner: context.repo.owner,
              repo: context.repo.repo,
              title: 'Quarterly Freshness Audit — Stale Records Found',
              body: 'Run `npm run evidence:freshness` to see details.',
              labels: ['audit', 'stale-records']
            })
```

**Benefit:** Automated quarterly audit, creates GitHub issue if stale records found

### Option 2 — Manual Calendar Reminder

Set calendar reminders for:
- 2027-03-01 (Q4 2026 audit)
- 2027-06-01 (Q1 2027 audit)
- 2027-09-01 (Q2 2027 audit)
- 2027-12-01 (Q3 2027 audit)

**Benefit:** Simple, no automation required

---

## Audit History

| Quarter | Due Date | Status | Records re-verified | Commit |
|---|---|---|---|---|
| Q4 2026 | 2027-03-01 | ⏳ Pending | — | — |
| Q1 2027 | 2027-06-01 | — | — | — |
| Q2 2027 | 2027-09-01 | — | — | — |
| Q3 2027 | 2027-12-01 | — | — | — |

---

## Related Documentation

- [Content Pipeline](../project/CONTENT_PIPELINE.md) — quarterly audit schedule
- [Phase Status](../project/PHASE_STATUS.md) — stale records tracking
- [Evidence Schema](../reference/EVIDENCE_SCHEMA.md) — evidence record structure
- [Data Trust Standard](../reference/DATA_TRUST_STANDARD.md) — evidence standards

---

**Status:** Ready to execute  
**Next audit due:** 2027-03-01  
**Effort:** 1-2 hrs per quarter
