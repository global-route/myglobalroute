# Canonical Counts — Generated 2026-12-04

**Source:** Eleventy collection build output

## Current Counts

- **Blog posts:** 180 (verified from dist/)
- **Test suites:** 22 (verified from test output)
- **Tests:** 246 (verified from test output)
- **Countries:** 35 (verified from countries.json)
- **Pathways:** 75 (verified from pathways.json)
- **Evidence records:** 226+ (verified from evidence.json)
- **Demand records:** 106 (verified from occupation-demand.json)
- **Sitemap URLs:** 209 (verified from sitemap.xml)

## Last Updated

2026-12-04 (Sprint G completion)

## Verification Method

All counts generated from production build artifacts:
- Blog posts: find content/blog -name "*.md" | wc -l
- Tests: npm test output
- Countries: src/data/countries.json array length
- Pathways: src/data/pathways.json array length
- Demand records: src/data/occupation-demand.json array length
