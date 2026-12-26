# Contributing

## Before changing code or content

1. Check the [current sprint](../current/SPRINT.md), [unified phase register](../project/PRODUCT_TRUST_TASKS.md), and current source files.
2. Search for existing helpers, tests, and documentation before adding parallel implementations.
3. Keep changes focused and preserve existing behavior unless the task explicitly changes it.

## Content and data

- Use current official sources for immigration and eligibility claims.
- Distinguish verified facts from estimates, unknowns, and research gaps.
- Never invent approval rates, costs, processing times, or agent availability.
- Record evidence at the claim and route scope; a source URL or checked date alone is not proof.
- Do not publish an agent as verified until owner due diligence and agreement requirements are met.

## Development checks

```powershell
npm run data:validate
npm run agents:validate
npm test -- --runInBand
npm run build
npm run build:verify
npm run lint
```

Run the smallest checks that cover your change. Do not report commands as passing unless they were run on the current work.

## Documentation

Update the relevant canonical document in `docs/INDEX.md`. Keep current work in the sprint or owner-action file; do not add duplicate status reports, completed tasklists, or handoff documents.

Never commit credentials, private customer data, confidential agreements, or private financial information.
