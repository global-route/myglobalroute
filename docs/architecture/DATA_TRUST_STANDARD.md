# MyPathway2Global Data Trust Standard

**Status:** Active engineering standard

**Updated:** 2026-12-19

## Purpose

MyPathway2Global is a mobility-intelligence product, not a generic content site. Country and pathway facts must be traceable, dated, and distinguishable from editorial judgment.

## Required model

Every production migration metric should ultimately map to:

`country → pathway → metric → value → source → publication/effective date → verified date → methodology → confidence → review date`

## Metric classes

- **Official fact:** directly supported by a government, embassy, immigration authority, university or other primary authority.
- **Derived estimate:** calculated from explicitly documented inputs.
- **Editorial assessment:** MyPathway2Global's interpretation; never presented as an official statistic.
- **User strategy:** practical guidance that may depend on the user's profile.

## Approval-rate policy

Approval rates, especially applicant-nationality-specific rates, must not be shown as authoritative unless the underlying authority publishes the relevant denominator and methodology. Otherwise label them as estimates, state the evidence period and confidence, and provide the source.

## Cost policy

Do not collapse proof-of-funds, tuition, living costs, fees, insurance, travel and contingency into one unexplained number. The product should distinguish:

1. **Required funds** — what the pathway requires the applicant to demonstrate/pay.
2. **Estimated relocation budget** — realistic planning estimate.
3. **Scenario assumptions** — variables that can materially change the result.

## Freshness

Data with legal, visa, fee, exchange-rate or processing-time implications must carry a verification date and review cadence. Stale data is a product defect, not merely an editorial issue.

## Publication gate

- Unknown, missing, stale, disputed, or unreviewed information must not be presented as verified or eligible.
- A URL, timestamp, successful build, or passing test does not by itself prove a factual claim.
- Keep evidence status separate from pathway eligibility and commercial ranking.
- Recheck the live data and official source before changing a claim; do not rely on counts or statuses copied into older documents.
