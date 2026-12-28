# Country Coverage and Agent Corridor Workstream

**Last reconciled:** 2026-12-25  
**Parent execution phase:** [PT-4 — Work Abroad Agent, vacancy signals and partner integrity](PRODUCT_TRUST_TASKS.md#pt-4--work-abroad-agent-vacancy-signals-and-partner-integrity)  
**Owner gate:** [OA-02 — Partner due diligence](../current/OWNER_BACKLOG.md#oa-02--partner-due-diligence-and-corridor-approval)

This file is a corridor-specific subregister only. It is not a second general engineering backlog or sprint tracker. The unified phase register owns implementation status; the Owner Backlog owns human vetting and approvals.

## Existing corridor state to revalidate

The 2026-12-22 sprint snapshot recorded three verified agent corridors: NG→DE, NG→CA and NG→GB healthcare. Reconfirm the current data registry and supporting evidence before relying on those statuses.

## Candidate corridor checklist

No candidate below is approved merely because it appears in this table. Each requires partner evidence and a defined occupation/service scope before implementation or lead activation.

| Corridor ID | Candidate scope | Engineering task | Owner prerequisite | Status |
|---|---|---|---|---|
| P1-AG-01 | NG→AU approved occupations | PT-4.4 | OA-02; OA-03 where route eligibility applies | BLOCKED |
| P1-AG-02 | NG→IE approved occupations | PT-4.4 | OA-02; OA-03 where route eligibility applies | BLOCKED |
| P1-AG-03 | NG→AE approved occupations | PT-4.4 | OA-02 | BLOCKED |
| P1-AG-04 | NG→QA approved occupations | PT-4.4 | OA-02 | BLOCKED |
| P1-AG-05 | NG→SA approved occupations | PT-4.4 | OA-02 | BLOCKED |
| P1-AG-06 | NG→OM approved occupations | PT-4.4 | OA-02 | BLOCKED |
| P1-AG-07 | NG→SG approved occupations | PT-4.4 | OA-02 | BLOCKED |
| P1-AG-08 | Expand NG→GB beyond healthcare | PT-4.4 | OA-02 | BLOCKED |
| P1-AG-09 | Test delivery for every approved agent | PT-4.6 | OA-02 plus owner-approved delivery channel | BLOCKED |

## Nested acceptance checklist for each corridor

- [ ] Partner registration and legal identity checked.
- [ ] References and service delivery history checked.
- [ ] Required professional/licensing status checked for the destination and service.
- [ ] Exact occupations, route scope, geography, fees and exclusions documented.
- [ ] Signed terms, privacy/lead handling terms and complaints path approved.
- [ ] No visa, job, placement or processing-time guarantees.
- [ ] Public-facing claims and agent profile reviewed.
- [ ] Only after approval: add/update agent record, run schema validation and matcher tests.
- [ ] Test lead consent, recipient, delivery, duplicate handling and failure path.
- [ ] Record evidence, reviewer, approval date and next review date.

## Blog/content work

Homepage UI/UX transformation P2-UI-01 was recorded complete and deployed in commits `fb3d6e7` through `161aa71` on 2026-12-22. It is historical completion evidence, not an open country-coverage task. See [SPRINT.md](../current/SPRINT.md).




