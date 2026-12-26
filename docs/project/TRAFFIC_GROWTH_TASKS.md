# Traffic Growth Strategy and Research

**Last reconciled:** 2026-12-26  
**Execution source:** [Growth Backlog](../current/GROWTH_BACKLOG.md)  
**Programme dependencies:** [Unified Phase Execution Register](PRODUCT_TRUST_TASKS.md) · [Owner Backlog](../current/OWNER_BACKLOG.md) · [Sprint Status](../current/SPRINT.md)

## 1. Purpose and operating model

This document explains the traffic-growth strategy, current diagnosis, editorial opportunities, quality principles and measurement approach for MyPathway2Global. It is not an active task checklist.

Use the existing registers as the sole execution sources:
- **G-01–G-11:** search acquisition, crawler analysis, content refresh, distribution, recurring review and advertising verification in [GROWTH_BACKLOG.md](../current/GROWTH_BACKLOG.md).
- **PT-0–PT-7:** engineering, product integrity, evidence, route logic, country/financial data, agent workflows, SEO integrity, privacy/accessibility and release gates in [PRODUCT_TRUST_TASKS.md](PRODUCT_TRUST_TASKS.md).
- **OA-01–OA-09:** owner, provider, legal, partner, Search Console and human-review actions in [OWNER_BACKLOG.md](../current/OWNER_BACKLOG.md).
- **Sprint/deployment evidence:** [SPRINT.md](../current/SPRINT.md).

Do not copy checkboxes from those registers into this document. Update the canonical ID and attach evidence there. This file changes only when strategy, diagnosis, research priorities or operating guidance changes.

## 2. Growth objective

Grow qualified human use—not raw page views—by helping African applicants understand realistic, evidence-backed work, study, business and visitor/remote-work routes.

The intended journey is: search/referral discovery → useful country, route or occupation guide → relevant product tool (Find MyPathway, Visa Wizard or Budget Calculator) → evidence-informed result or next step → clearly disclosed, consent-based enquiry only where a legitimate service is available.

Do not optimise toward unsupported eligibility promises, unverified vacancies, low-quality page volume, intrusive advertising or bot-dominated traffic.

## 3. Current diagnosis and known constraints

| Area | Current diagnosis | Execution authority |
|---|---|---|
| Search baseline | No reconciled 30–90 day Pages/Queries baseline or Top 15/positions 8–20 snapshot is recorded here. | G-01 |
| Bot/human separation | A US desktop request spike dated 9–17 Dec 2026 needs Cloudflare and analytics investigation. CDN requests are not human sessions. | G-02; PT-5 |
| Sitemap/indexing | Repository serves the root sitemap; Search Console still needs its incorrect /public/sitemap.xml submission corrected and root sitemap re-fetched. | G-10; OA-08; PT-5.4 |
| Content inventory | Historical records cite 183 Markdown posts and 183 metadata entries, while earlier checks also reported 175 files and 102 displayed blog entries. This is not accepted as end-to-end parity until generated collection, rendered pages and sitemap agree. A separate draft's 205 count is unverified. | PT-0.6; PT-5.1–PT-5.3 |
| Evidence freshness | The programme records 80 overdue evidence records and 35 country-source reviews awaiting human review. Do not update public fact-check dates without source review. | PT-1; OA-04; OA-05; G-06 |
| Product conversion | Budget Calculator and Visa Wizard links exist on selected guides; responsive/mobile checks and named consent-safe event delivery remain open. | G-05; PT-5.5; PT-6.6 |
| Content trust | Core tools and country/pathway pages need substantive visible explanations, transparent unknowns and official-source context. Decide thin-page treatment URL by URL, not by universal word count. | PT-5.3; PT-1–PT-3 |
| Distribution | Social summaries, shareable assets, referral measurement and recurring review cadence remain open. | G-08; G-09 |
| Monetization | Adsterra rendering/consent behavior and publisher/account/policy confirmation remain open. Analytics firing does not prove consent compliance. | G-11; PT-6.3/PT-6.5; OA-07/OA-09 |

### Evidence interpretation

- A deployed commit does not prove every route, page or interaction works in production.
- A successful Deploy workflow does not override a failed required Quality Gate. PT-0 records a migration-data validation failure and a release-gating defect.
- Sabilytics page-view requests were observed before consent UI interaction. This proves script firing, not legal or technical consent compliance. Compare actual behavior with the consent policy and obtain legal review where required.
- CTA styling in source is not proof of a verified mobile journey. The 44–48px touch-target implementation is recorded; mobile layout and event delivery remain open.
- Hub-to-spoke link work is recorded complete with HTTP 200 checks from 21 Dec 2026. Recheck if target URLs or templates change.
- The 183/183 content cleanup is historical evidence, not proof that generated listings and sitemap URLs are aligned.

## 4. Priority audiences and acquisition journeys

### Work and professional mobility
Serve applicants researching occupation demand, sponsorship, regulated professions and evidence-backed work routes. Keep labour-market demand separate from a current vacancy, and keep employer, vacancy, sponsorship, agent and applicant eligibility verification distinct.

Relevant clusters include Europe and Middle East hubs and spokes, Canada PNP/Express Entry, Ireland Critical Skills/NMBI, Germany care work/Chancenkarte, Japan and Mauritius. Refresh only after primary-source checks.

### Study and education
Help applicants compare admission, recognition, tuition, scholarships, proof-of-funds and realistic living costs. Do not rank affordability where cost records are incomplete or incomparable. The Calculator must distinguish proof-of-funds from money actually spent.

### Visitor, nomad and transition routes
Separate visitor permission, remote-work/nomad permission, residency and ordinary employment. Do not use a visitor or employment route as fallback for a different purpose. Public promises must match evidenced route coverage.

### Anti-fraud and applicant protection
Provide practical verification guidance: employer and sponsor checks, representative licensing, genuine appointment channels, official payment destinations, document integrity and reporting routes. Avoid fear-based claims or presenting an individual case as a universal legal consequence.

## 5. Content quality and indexation policy

Assess each URL against its purpose and evidence. Do not use a blanket 300-word cutoff, blanket noindex rule for product tools, or blanket deletion rule.

For each indexable page, evaluate:
- Clear search intent, unique title, description, H1 and canonical URL.
- Visible, useful content that answers the question without requiring a form first.
- Original explanation, decision criteria, realistic examples and limitations.
- Current primary-source citations with jurisdiction, route and effective-date scope.
- Explicit unknowns and distinctions between eligibility, suitability, demand and vacancies.
- Useful internal links to hubs, related guides and product tools.
- Accurate structured data, crawlable rendering, mobile layout and accessible controls.
- No misleading claims, fabricated author credentials, unsupported statistics or duplicate search-intent pages.

### Page-level decision framework

| Decision | Use when | Required handling |
|---|---|---|
| Keep and improve | A URL serves distinct intent but has content, evidence, UX or metadata gaps. | Retain URL; improve identified gaps and verify. |
| Correct | A material fact, route claim, fee, date, eligibility statement or source is wrong/outdated. | Correct from authoritative evidence; preserve audit trail and fact-check date. |
| Consolidate | Pages materially overlap and one stronger canonical page can serve users better. | Preserve unique value and use a single-hop 301 where appropriate. |
| Noindex | A specific page is useful to users but unsuitable as a search landing page, or is a thin utility/duplicate. | Record URL-specific rationale, robots/canonical behavior and sitemap exclusion; verify after deployment. |
| Retire | A page is obsolete, unsupported, duplicative and has no continuing user value. | Check backlinks and traffic; redirect only to a genuinely equivalent destination, otherwise return the appropriate status. |

Core tools should not be noindexed merely because they contain forms. First ensure useful crawlable explanation, clear purpose, sample output or worked example, methodology, limitations, source context and accessible fallback content. Research-required stubs and low-value archives should be assessed individually.

### Priority page groups

- **Homepage:** explain actual product value, supported route categories, evidence use and where to start. Do not rely on metrics or visual cards without context.
- **Find MyPathway:** explain matching inputs, result assessment, eligibility versus suitability, unknown states and no-match outcomes.
- **Visa Wizard:** distinguish visitor, nomad/remote work and transition intents; show what the tool can and cannot determine.
- **Work Abroad Agent:** distinguish occupation demand from verified live vacancies; explain agent checks, corridor limits, consent and non-guarantees.
- **Budget Calculator:** include a worked example, cost categories, assumptions, freshness and distinction between required funds and expenditure.
- **Country directory/pages:** provide meaningful crawlable content, official source trails, route coverage, freshness and research gaps.
- **Blog index/articles:** ensure content is visible without fragile client-only rendering; provide original answers, primary evidence and useful internal links.
- **About, partnerships, contact, privacy, terms and disclaimer:** keep ownership, contact routes, commercial disclosures and legal statements accurate. Never invent author credentials or endorsements.

## 6. Editorial opportunity bank

These are research leads, not approved publication tasks. Validate demand using G-01 and source quality before drafting. Every article must add a distinct user decision or workflow and link to the closest existing guide.

### Visa fraud and applicant protection

A live anti-scam guide already covers a Nigerian pre-payment vetting checklist and reporting channels. Potential distinct follow-ups:
- What happens after destination-country authorities identify false documents or misrepresentation.
- How real employers/sponsors can be impersonated or their accounts compromised.
- Illegal recruitment fees and worker debt traps, distinguishing obligations by jurisdiction.
- How to verify appointment providers and avoid lookalike portals.
- Post-issuance checks and why genuine, supportable travel/accommodation documents matter.

Research notes previously appended here contained specific 2025–2026 allegations, monetary amounts, legal consequences and policy changes across the UK, US, Canada, Schengen and Australia. They are not publication-ready evidence. Revalidate each claim against current official government, regulator or law-enforcement sources; confirm effective dates and scope; remove unsupported cross-border data-sharing or blanket-ban claims; and obtain editorial/legal review for consequential legal assertions. Do not reuse old figures without review.

### Rwanda banking and financial access

Potential angles adjacent to the existing Rwanda bank-account guide:
- Non-resident and diaspora onboarding compared with resident account opening.
- Proof-of-address, identity certification and local SIM/mobile-money practicalities.
- Business/fintech ecosystem and licensing routes where official regulator and institution sources support the explanation.
- Cross-border account currencies, transfer rails, fees and exchange-rate trade-offs.

Previously named banks, fees, memoranda and 2025–2026 developments are leads only. Confirm product availability, eligibility, fees and dates directly with institutions or regulators. Do not imply that banking, mobile-money or local-address access is guaranteed to non-residents.

### Comparison content

Potential comparisons already represented in the Growth Backlog:
- Canada PNP Tech versus Express Entry.
- Nursing abroad: Canada PNP versus Ireland NMBI versus Germany care work.
- Mauritius against another destination only if official rules and practical costs support a meaningful current comparison.

Explain differences in purpose, eligibility population and professional licensing. Do not publish a false like-for-like comparison.

## 7. Measurement model

Use a small funnel with explicit definitions rather than vanity metrics.

| Funnel stage | Useful measures | Interpretation |
|---|---|---|
| Discovery | Search clicks, impressions, query/page position, qualified referrals | Impressions show visibility, not successful acquisition. |
| Engagement | Engaged human sessions, reading signals where consent permits, internal guide clicks | Separate humans from crawlers and automated traffic. |
| Tool adoption | Finder/Wizard starts and completions, Calculator interactions | Measure meaningful progression, not CTA impressions. |
| Trust/action | Official-source clicks, explained no-match states, consented enquiry starts/completions | Never send passport, income, savings, email or other sensitive profile fields to analytics. |
| Outcomes | Qualified enquiries, partner response/quality, user feedback | Attribute only where collection is lawful, disclosed and reliable. |

Use G-01 for the dated Search Console baseline and G-02 for crawler separation. PT-5.5 owns named, allowlisted, consent-safe event implementation. G-05 owns CTA/mobile verification; a click is not a qualified lead. G-08/G-09 own distribution and recurring review. Keep CDN requests, bot activity and human analytics separate. Do not put applicant profile data into event names, URLs, query strings or event properties.

## 8. Monetization and advertising readiness

Advertising is separate from editorial quality. An ads.txt file authorizes seller relationships; it does not make thin content useful or resolve a content-quality review.

Before a placement is production-ready:
- Verify publisher account and policy status in the provider dashboard.
- Confirm provider/zone configuration and allowed format.
- Verify the placement does not load before applicable advertising consent.
- Test consent grant, denial, withdrawal, repeat visits and mobile rendering.
- Keep intrusive or automatic redirects disabled unless explicitly approved and clearly disclosed.
- Preserve readable page experience; ads must not obscure core content or make navigation misleading.

Execution remains in G-11, PT-6.3/PT-6.5 and OA-07/OA-09. Do not remove/re-add an advertising account or infer approval from repository configuration alone.

## 9. Execution sequence and dependencies

Detailed tasks and acceptance criteria remain in the canonical registers. Strategic order:

1. **Restore release integrity:** PT-0.2/PT-0.3 migration validation and deployment gate. Do not accept a deploy while the required Quality Gate fails.
2. **Establish reliable evidence and inventory:** PT-0.6/PT-5.1–PT-5.3, PT-1, OA-04/OA-05. Reconcile published content, generated URLs and overdue source reviews.
3. **Fix search-platform foundations:** G-01/G-02/G-10 and OA-08. Record Search Console evidence, separate bot traffic and correct sitemap submission.
4. **Improve product journeys and measurement:** G-05, PT-5.5 and PT-6.6. Verify mobile journeys and consent-safe events.
5. **Refresh high-value content:** G-06/G-07 and PT-1–PT-3. Prioritise using observed search data and official evidence.
6. **Complete trust and commercial gates:** PT-4 and PT-6 with OA-02/OA-07/OA-09. No unapproved partner activation or unsupported vacancy claims.
7. **Operate distribution and review:** G-03/G-08/G-09/G-11, with explicit deferrals where demand or approval does not justify publication.

SPRINT.md is the release/deployment record. The PT register owns phase status. Growth and Owner Backlogs own their respective checklists. Do not mark a phase or programme complete based on a partial checkbox.

## 10. Review and change control

When revisiting this strategy:
- Record date and evidence source for material diagnosis changes.
- Replace estimates with dated exports or reproducible checks.
- Preserve stable G/PT/OA IDs.
- Update the owning register, not this document, when only task status changes.
- Keep editorial leads labelled unverified until primary-source research is complete.
- Record completed work in SPRINT.md only after task-specific acceptance evidence exists.

**Current conclusion (2026-12-26):** the project has meaningful content and product foundations, but growth execution is constrained by release-integrity failure, unresolved content/index parity, missing Search Console baseline and sitemap correction, overdue evidence review, incomplete conversion/mobile verification, and owner/legal/provider dependencies. The next growth decision should be based on verified search data and trustworthy product journeys—not another batch of speculative articles.
