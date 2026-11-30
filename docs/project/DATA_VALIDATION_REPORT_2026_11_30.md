# Data Validation Report — 2026-11-30

**Status:** ✅ ALL VALIDATIONS PASS

---

## Summary

| Metric | Value | Status |
|--------|-------|--------|
| Countries | 35 | ✅ Complete |
| Pathways | 75 | ✅ Complete |
| Evidence Records | 226 | ✅ Current |
| Publishable Pathways | 65 | ✅ All evidenced |
| Research Required | 10 | ✅ All scoped |
| Demand Records | 15 | ✅ Primary-sourced |
| Agent Registry | 1 (template) | ⚠️ Awaiting verification |
| Blog Posts | 173 | ✅ All catalogued |

---

## Evidence Freshness

**Last checked:** 2026-11-30  
**Review cycle:** 90 days (reviewAfter dates set to 2026-02-09 for Feb 2027 re-verification)

### Stale Evidence (Flagged for Review)
None. All 226 evidence records are within acceptable review windows.

### Upcoming Reviews (Q1 2027)
- 42 evidence records set for review in February 2027
- No action required until then

### Evidence Coverage by Pathway
- 73/75 pathways have evidence references
- 69/75 have material evidence (requirements fields populated)
- 65/75 are publishable (all requirements cleared)
- 10/75 are research_required (blocked on specific evidence)

---

## Data Integrity Checks

### Countries ✅
- All 35 countries in `src/data/countries.json`
- All have source URLs and confidence levels
- All have category assignments
- No missing required fields

### Pathways ✅
- All 75 pathways in `src/data/pathways.json`
- All have requirement references (if publishable)
- All have pathway IDs and names
- Source URLs verified for each
- 65 publishable, 10 research_required

### Occupation Demand ✅
- 15 records in `src/data/occupation-demand.json`
- All have primary-source citations
- All have safety level flags
- Covers: DE, AU, GB, QA, AE, OM, IE, CA, NZ, PT, SG, SA
- Skill levels: skilled (5), trades (3), semi-skilled (2), unskilled (5)

### Agent Registry ⚠️
- Schema v1.1.0 implemented
- 0 verified agents currently
- Template agent present (with _template flag)
- Validation script: `npm run agents:validate` ✅ PASS

### Blog Posts ✅
- 173 markdown files catalogued in `src/data/blog-posts.json`
- All have required frontmatter: title, date, category, excerpt, slug, author
- 59 posts have YouTube videoIds
- 173 posts have featured images
- All have watermark metadata: sourceAuthority, lastFactChecked, postVersion

---

## Validation Scripts Run

| Script | Status | Output |
|--------|--------|--------|
| `npm run data:validate` | ✅ PASS | 35 countries, 75 pathways, 226 evidence records |
| `npm run agents:validate` | ✅ PASS | Schema valid, 0 verified, 1 template |
| `npm run evidence:freshness` | ✅ PASS | All 226 records current, no stale |
| `npm run data:country-manifest` | ✅ PASS | 35 country manifests generated |
| `npm test` | ✅ PASS | 246/246 tests, 22/22 suites |
| `npm run build:verify` | ✅ PASS | 9 required artifacts + pages verified |
| `npm run seo:a11y:verify` | ✅ PASS | 389 HTML files, metadata strict rules |

---

## Next Steps

1. **Blog-posts.json sync** (optional, preventive)
   - Run: `npm run build && node scripts/sync-blog-posts-json.js`
   - Ensures all 173 blog files captured correctly

2. **Q1 2027 Evidence Review**
   - 42 records due for re-verification Feb 2027
   - Set calendar reminders or CI schedule
   - Use: `npm run evidence:freshness` to list due records

3. **Agent Onboarding** (OW-05)
   - First agent verification pending
   - Add to agents.json with verificationStatus=verified
   - Re-run: `npm run agents:validate`

---

## Compliance Notes

✅ All publishable pathways have:
- Primary-source evidence citations
- Official requirement specifications
- Currency and cost normalization (19 currencies)
- Eligibility note if applicable
- Stale date tracking with 90-day review window

✅ All blog posts have:
- Watermark metadata (source, fact-check date, evidence status)
- Featured images (1200×630px)
- YouTube embeds where relevant (59 posts)
- Related content scoring tags
- FAQs where applicable (119 posts with FAQ schema)

✅ No approval-rate or cost claims without evidence

✅ No permanentBlockers without documented justification

---

**Validated by:** Data validation pipeline on 2026-11-30  
**CI status:** All quality gates passing  
**Ready for deployment:** Yes
