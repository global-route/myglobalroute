# Work Abroad Agent Schema Update — 2026-12-04

## New Demand Record Structure

```json
{
  "id": "DE-software-it-skilled-2026",
  "countryId": "DE",
  "occupationCategory": "software_it",
  "skillLevel": "skilled",
  "demandLevel": "high",
  "visaRoute": "DE-opportunity-card",
  "sourceUrl": "https://official.source",
  "sourceAuthority": "Official Body",
  "effectiveDate": "2026-12-01",
  "notes": "Detailed notes about demand",
  "riskLevel": "low|medium|high",
  "safetyCalloutRequired": false
}
```

## Separation of Concerns

- **Demand:** Occupations in shortage (from official lists)
- **Vacancy:** Specific job openings (not in scope)
- **Sponsorship:** Employer visa sponsorship (linked to demand)

## WAA Wizard Matching

Wizard now matches users to:
1. Country (35 available)
2. Occupation category (from demand records)
3. Skill level (skilled/semi-skilled/trades/unskilled)
4. Visa route (from demand record)

**Total matching combinations:** 106 demand records × 35 countries = 3,710 possible matches

