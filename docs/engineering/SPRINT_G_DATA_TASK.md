# Sprint G-Data — Platform Data Enrichment Task File
**Created:** 2026-12-04 | **Phase:** G-Data | **Posts:** 0 (data only) | **Effort:** 1-2 hrs

---

## Overview

Add to `countries.json` for each country, surfaced on country tool pages:
- `languageOpportunity` — language as a visa strategy lever
- `workAbroadHistory` — documented labour migration corridor history
- `policyTimeline` — key policy milestones and changes

This is data enrichment only — no blog posts. Data is surfaced on country profile pages in Find MyPathway.

---

## Data Schema

### languageOpportunity

```json
"languageOpportunity": {
  "language": "German",
  "exam": "Goethe-Institut / TestDaF / DSH",
  "visaLever": "Chancenkarte +5 pts at B1, Ausbildung requires B2",
  "studyFromNigeria": "Goethe-Institut Lagos, online via Goethe.de",
  "examCostNGN": "approx NGN 85,000 (Goethe B1, 2026)",
  "timelineMonths": "6-12 months A0 to B1",
  "sourceUrl": "https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card"
}
```

**Fields:**
- `language` — language name (e.g., "German", "French", "Japanese")
- `exam` — exam name and alternatives (e.g., "Goethe-Institut / TestDaF / DSH")
- `visaLever` — what the language unlocks on the visa route (e.g., "Chancenkarte +5 pts at B1")
- `studyFromNigeria` — where to study from Nigeria (e.g., "Goethe-Institut Lagos, online via Goethe.de")
- `examCostNGN` — exam cost in NGN (e.g., "approx NGN 85,000 (Goethe B1, 2026)")
- `timelineMonths` — realistic timeline from zero to target score (e.g., "6-12 months A0 to B1")
- `sourceUrl` — official source URL (e.g., "https://www.make-it-in-germany.com/...")

### workAbroadHistory

```json
"workAbroadHistory": {
  "corridorOpenedYear": 1960,
  "peakPeriod": "1970s-1990s (NHS recruitment drives)",
  "currentState": "Active — Skilled Worker visa, Global Talent visa",
  "documentedScale": "ILO bilateral labour agreement data",
  "keyPolicyMilestone": "2024: GBP 38,700 salary threshold increase",
  "sourceUrl": "https://www.ilo.org/..."
}
```

**Fields:**
- `corridorOpenedYear` — year the corridor opened (e.g., 1960)
- `peakPeriod` — documented peak period (e.g., "1970s-1990s (NHS recruitment drives)")
- `currentState` — current state of the corridor (e.g., "Active — Skilled Worker visa, Global Talent visa")
- `documentedScale` — scale of migration (e.g., "ILO bilateral labour agreement data")
- `keyPolicyMilestone` — key policy change (e.g., "2024: GBP 38,700 salary threshold increase")
- `sourceUrl` — official source URL (e.g., "https://www.ilo.org/...")

### policyTimeline

```json
"policyTimeline": [
  { "date": "2024-04", "event": "Salary threshold raised to GBP 38,700", "source": "UKVI" },
  { "date": "2026-01", "event": "Graduate visa under review", "source": "UKVI" }
]
```

**Fields (per entry):**
- `date` — date in YYYY-MM format (e.g., "2024-04")
- `event` — policy event description (e.g., "Salary threshold raised to GBP 38,700")
- `source` — source authority (e.g., "UKVI")

---

## Countries to Enrich (Priority Order)

### Priority 1 — Highest traffic (10 countries)

| Country | Language | Corridor | Timeline |
|---|---|---|---|
| Germany | German | Nigeria → Germany (care, Ausbildung) | 2026-12-04 |
| Canada | French | Nigeria → Canada (tech, healthcare) | 2026-12-04 |
| UK | English | Nigeria → UK (NHS, care) | 2026-12-04 |
| Ireland | English | Nigeria → Ireland (healthcare, tech) | 2026-12-04 |
| UAE | Arabic | Nigeria → UAE (construction, domestic) | 2026-12-04 |
| Australia | English | Nigeria → Australia (skilled) | 2026-12-04 |
| France | French | West Africa → France (Francophone) | 2026-12-04 |
| Italy | Italian | Nigeria → Italy (study, trades) | 2026-12-04 |
| Portugal | Portuguese | Nigeria → Portugal (D3, D7) | 2026-12-04 |
| Netherlands | Dutch/English | Nigeria → Netherlands (skilled) | 2026-12-04 |

### Priority 2 — Medium traffic (10 countries)

| Country | Language | Corridor | Timeline |
|---|---|---|---|
| Spain | Spanish | Nigeria → Spain (nomad, Beckham) | 2026-12-11 |
| Japan | Japanese | Nigeria → Japan (engineer, MEXT) | 2026-12-11 |
| South Korea | Korean | Nigeria → Korea (E-7, KGSP) | 2026-12-11 |
| Singapore | English | Nigeria → Singapore (EP, S Pass) | 2026-12-11 |
| Saudi Arabia | Arabic | Nigeria → Saudi (construction, trades) | 2026-12-11 |
| Qatar | Arabic | Nigeria → Qatar (construction, trades) | 2026-12-11 |
| USA | English | Nigeria → USA (H-1B, F-1) | 2026-12-11 |
| New Zealand | English | Nigeria → New Zealand (skilled) | 2026-12-11 |
| Switzerland | German/French | Nigeria → Switzerland (skilled) | 2026-12-11 |
| Norway | Norwegian/English | Nigeria → Norway (skilled, study) | 2026-12-11 |

### Priority 3 — Lower traffic (15 countries)

| Country | Language | Corridor | Timeline |
|---|---|---|---|
| Austria | German | Nigeria → Austria (RWR Card) | 2026-12-18 |
| Poland | Polish/English | Nigeria → Poland (construction, trades) | 2026-12-18 |
| Czechia | Czech/English | Nigeria → Czechia (skilled) | 2026-12-18 |
| Hungary | Hungarian/English | Nigeria → Hungary (study, skilled) | 2026-12-18 |
| Bulgaria | Bulgarian/English | Nigeria → Bulgaria (study) | 2026-12-18 |
| Croatia | Croatian/English | Nigeria → Croatia (study, EU citizenship) | 2026-12-18 |
| Romania | Romanian/English | Nigeria → Romania (EU citizenship) | 2026-12-18 |
| Lithuania | Lithuanian/English | Nigeria → Lithuania (EU Blue Card) | 2026-12-18 |
| Luxembourg | French/German | Nigeria → Luxembourg (skilled) | 2026-12-18 |
| Malta | English | Nigeria → Malta (skilled) | 2026-12-18 |
| Finland | Finnish/English | Nigeria → Finland (skilled, study) | 2026-12-18 |
| Sweden | Swedish/English | Nigeria → Sweden (skilled) | 2026-12-18 |
| Iceland | Icelandic/English | Nigeria → Iceland (skilled) | 2026-12-18 |
| Serbia | Serbian/English | Nigeria → Serbia (skilled) | 2026-12-18 |
| China | Mandarin | Nigeria → China (CSC, work) | 2026-12-18 |

---

## Data Entry Template

### Germany Example

```json
{
  "code": "DE",
  "name": "Germany",
  "languageOpportunity": {
    "language": "German",
    "exam": "Goethe-Institut / TestDaF / DSH",
    "visaLever": "Chancenkarte +5 pts at B1, Ausbildung requires B2, care work requires B1",
    "studyFromNigeria": "Goethe-Institut Lagos (in-person), online via Goethe.de, italki, Duolingo",
    "examCostNGN": "approx NGN 85,000 (Goethe B1, 2026)",
    "timelineMonths": "6-12 months A0 to B1, 12-18 months A0 to B2",
    "sourceUrl": "https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card"
  },
  "workAbroadHistory": {
    "corridorOpenedYear": 2023,
    "peakPeriod": "2023-present (Chancenkarte launch, care worker expansion)",
    "currentState": "Active — Chancenkarte visa, care work visa (Pflegekräfte), Ausbildung (apprenticeship)",
    "documentedScale": "German Federal Labour Agency: 500,000+ care worker shortage",
    "keyPolicyMilestone": "2023: Chancenkarte launched; 2024: care work visa expanded; 2025: Ausbildung growth",
    "sourceUrl": "https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card"
  },
  "policyTimeline": [
    { "date": "2023-03", "event": "Chancenkarte visa launched (points-based)", "source": "make-it-in-germany.com" },
    { "date": "2024-01", "event": "Care work visa (Pflegekräfte) expanded", "source": "make-it-in-germany.com" },
    { "date": "2025-01", "event": "Ausbildung (apprenticeship) visa growth", "source": "make-it-in-germany.com" }
  ]
}
```

### Canada Example

```json
{
  "code": "CA",
  "name": "Canada",
  "languageOpportunity": {
    "language": "French",
    "exam": "TEF / TCF / DELF",
    "visaLever": "Express Entry CRS +50 pts at CLB 7, Francophone immigration pathway",
    "studyFromNigeria": "Alliance Française Lagos (in-person), online via italki, Duolingo, Babbel",
    "examCostNGN": "approx NGN 45,000 (TEF, 2026)",
    "timelineMonths": "6-12 months A0 to B1, 12-18 months A0 to B2",
    "sourceUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html"
  },
  "workAbroadHistory": {
    "corridorOpenedYear": 2015,
    "peakPeriod": "2018-2020 (tech boom), 2020-2026 (healthcare expansion)",
    "currentState": "Active — Express Entry (federal skilled worker), Provincial Nominee Programme (tech, healthcare), healthcare worker visas",
    "documentedScale": "IRCC: 400,000+ annual immigration targets, Nigerian applicants in top 10 countries",
    "keyPolicyMilestone": "2015: Express Entry launched; 2020: healthcare worker pathway; 2024: CRS score inflation",
    "sourceUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html"
  },
  "policyTimeline": [
    { "date": "2015-01", "event": "Express Entry system launched", "source": "IRCC" },
    { "date": "2020-03", "event": "Healthcare worker pathway expanded", "source": "IRCC" },
    { "date": "2024-01", "event": "CRS score inflation (average 500+)", "source": "IRCC" }
  ]
}
```

---

## Implementation Steps

1. **Open `src/data/countries.json`**
2. **For each country in Priority 1 (10 countries):**
   - Add `languageOpportunity` object (sourced from G-L posts)
   - Add `workAbroadHistory` object (sourced from G-H posts)
   - Add `policyTimeline` array (sourced from official sources)
3. **Validate JSON syntax:** `npm run validate:data`
4. **Test build:** `npm run build`
5. **Verify on country pages:** Check Find MyPathway country profiles display the new data
6. **Commit:** `feat(data): G-Data enrichment — Priority 1 (10 countries)`
7. **Repeat for Priority 2 and Priority 3 countries**

---

## Validation Checklist

- [ ] All `languageOpportunity` fields populated (language, exam, visaLever, studyFromNigeria, examCostNGN, timelineMonths, sourceUrl)
- [ ] All `workAbroadHistory` fields populated (corridorOpenedYear, peakPeriod, currentState, documentedScale, keyPolicyMilestone, sourceUrl)
- [ ] All `policyTimeline` entries have date, event, source
- [ ] All dates in YYYY-MM format
- [ ] All sources are official (government, ILO, IOM, official visa authority)
- [ ] No invented figures or anecdotal evidence
- [ ] JSON syntax valid: `npm run validate:data`
- [ ] Build passes: `npm run build`
- [ ] Country pages display new data correctly
- [ ] Tests pass: `npm test`

---

## Frontend Integration

### Country Profile Page Display

```html
<!-- Language Opportunity Section -->
<section class="language-opportunity">
  <h3>Language as a Visa Strategy</h3>
  <p>{{ country.languageOpportunity.language }} can unlock {{ country.languageOpportunity.visaLever }}</p>
  <p>Study from Nigeria: {{ country.languageOpportunity.studyFromNigeria }}</p>
  <p>Exam cost: {{ country.languageOpportunity.examCostNGN }}</p>
  <p>Timeline: {{ country.languageOpportunity.timelineMonths }}</p>
  <a href="{{ country.languageOpportunity.sourceUrl }}">Learn more</a>
</section>

<!-- Work Abroad History Section -->
<section class="work-abroad-history">
  <h3>Work Abroad History</h3>
  <p>Corridor opened: {{ country.workAbroadHistory.corridorOpenedYear }}</p>
  <p>Peak period: {{ country.workAbroadHistory.peakPeriod }}</p>
  <p>Current state: {{ country.workAbroadHistory.currentState }}</p>
  <p>Scale: {{ country.workAbroadHistory.documentedScale }}</p>
  <p>Key milestone: {{ country.workAbroadHistory.keyPolicyMilestone }}</p>
  <a href="{{ country.workAbroadHistory.sourceUrl }}">Learn more</a>
</section>

<!-- Policy Timeline Section -->
<section class="policy-timeline">
  <h3>Policy Timeline</h3>
  <ul>
    {% for entry in country.policyTimeline %}
    <li>{{ entry.date }}: {{ entry.event }} ({{ entry.source }})</li>
    {% endfor %}
  </ul>
</section>
```

---

## Acceptance Criteria

- [ ] All 35 countries have `languageOpportunity` object (or null if not applicable)
- [ ] All 35 countries have `workAbroadHistory` object (or null if not applicable)
- [ ] All 35 countries have `policyTimeline` array (or empty array if not applicable)
- [ ] All sources are official (government, ILO, IOM, official visa authority)
- [ ] No invented figures or anecdotal evidence
- [ ] JSON syntax valid: `npm run validate:data`
- [ ] Build passes: `npm run build`
- [ ] Country pages display new data correctly
- [ ] Tests pass: `npm test`
- [ ] Commit message: `feat(data): G-Data enrichment — all 35 countries`

---

**Status:** Ready to execute  
**Effort:** 1-2 hrs (data entry + validation)  
**Blocker:** None (can proceed in parallel with G-L, G-H, G-D posts)
