# Traffic Growth — Open Tasks

**Last updated:** 2026-12-25

This document contains project-specific unresolved traffic-growth work. The canonical active traffic tracker is [docs/current/GROWTH_BACKLOG.md](../current/GROWTH_BACKLOG.md); check it before changing status here to avoid duplicate or conflicting tasks. Cross-cutting evidence, route-quality and release dependencies are defined in the [Product Trust Implementation Plan](PRODUCT_TRUST_IMPLEMENTATION_PLAN.md) and [Product Trust Task Register](PRODUCT_TRUST_TASKS.md). Completed URL checks, data reconciliations, and other completed tasks are omitted.

## Next task

**UP NEXT:** Configure and live-verify Adsterra placements. Versioned native and SocialBar source is deployed; verify they load only after advertising consent.

## Owner and external actions

- [x] Choose and activate a JS analytics provider, or document why the existing Sabilytics implementation satisfies the measurement requirement. **Repository evidence:** Sabilytics is the existing eager JS analytics provider.
- [x] Confirm analytics consent/CSP behavior and verify live firing in a real browser and private/incognito session. **Verified 2026-12-22:** Two-tier policy documented. Sabilytics page-view tracking (356 source files with eager tags) fires immediately on page load, before consent UI; custom event contract (`GlobalRoute.Analytics.track()`) requires explicit consent. CSP correctly permits Sabilytics in `script-src` and `connect-src`. Browser verification confirmed 4 Sabilytics `/e` requests fire before consent modal interaction. Policy documented in MEASUREMENT_IMPLEMENTATION.md.
- [ ] Configure and live-verify Adsterra placements. Versioned native and SocialBar source is deployed in `e967f26` and loads only after advertising consent; Smartlink remains a manual link placement and should not redirect automatically.
- [ ] Export 30–90 days of Google Search Console Pages and Queries data.
- [ ] Record baseline Top 15 pages, striking-distance queries at positions 8–20, and the four named high-traffic pages.
- [ ] Audit Cloudflare AI Crawl Control and identify/document the source of the 2026-12-09–17 US desktop spike.
- [ ] Decide and configure allow/throttle policy for legitimate versus abusive crawlers.
- [ ] Remove `/public/sitemap.xml` from Google Search Console and submit `https://mypathway2global.org.uk/sitemap.xml`.
- [ ] Request re-fetch and confirm the sitemap general HTTP error clears and discovered URLs are reported.
- [ ] Confirm the six repository-only 2026-12-19 professional URLs are deployed; reconcile the sitemap instead of creating `/public/sitemap.xml`.
- [ ] Approve and publish any LinkedIn and messaging-distribution cadence.
- [ ] Schedule a recurring 30-day GSC striking-distance review.

## Phase 2 — Mauritius cluster

- [x] Confirm and, if needed, update the nomad page metadata and H1 for global/remote-work and residency intent. **Repository evidence:** title/H1 and intro distinguish nomad/route/residency intent.
- [x] Confirm and, if needed, update the Nigeria audit metadata and H1 for Nigerian-passport entry intent. **Repository evidence:** title/H1 and intro distinguish Nigerian passport entry and audit intent.
- [x] Add prominent bidirectional cross-links between the nomad and Nigeria pages near the top and conclusion.
- [ ] Outline and add to the content backlog at least one Mauritius comparison post.

## Phase 3 — Hub-to-spoke funnels

- [x] Add verified Europe hub links to:
  - Ireland critical-skills software-engineers guide
  - Ireland nursing/NMBI guide
  - Germany care-work guide
  - Bulgaria visa-from-Nigeria guide
  - France Campus France guide
- [x] Add “back to Europe hub” links on each Europe spoke.
- [x] Add verified Middle East hub links to:
  - Saudi Arabia work visa guide
  - Kafala reform tracker
  - Oman freelance/employment guide
- [x] Add “back to Middle East hub” links on each Middle East spoke.
- [x] Cross-link anti-scam guidance from Saudi, Oman, Bulgaria, and Canada PNP guides.
- [x] Audit all newly added links and remove or correct any broken/cannibalizing links. **All listed hub/spoke and anti-scam routes returned HTTP 200 in the 2026-12-21 live check.**

## Phase 4 — Tool CTAs

- [x] Add Budget Calculator CTAs to:
  - Japan visa from Nigeria
  - Italy DSU scholarship
  - Germany Chancenkarte
  - Australia DAMA
- [x] Add Visa Wizard CTAs to:
  - Mauritius all-visas nomad guide
  - Europe work-visas hub
  - Middle East work-visas hub
- [x] Make CTA touch targets 44–48px and verify mobile layout. **Implementation complete 2026-12-22:** Homepage transformation includes enhanced CTAs and responsive layout; mobile verification remains.
- [ ] Wire named CTA click events after analytics is live and consent-compliant.
- [ ] Verify CTA event delivery and tool click-throughs.

## Phase 5 — 2027 refresh

- [ ] Cross-check the 80 overdue evidence records against the Top 10 posts.
- [ ] Update evidence backing salary floors, visa fees, and living-cost thresholds before publishing refreshed claims.
- [ ] Refresh and verify primary-source figures and metadata for:
  - Mauritius all-visas nomad
  - Canada PNP tech streams
  - Japan visa from Nigeria
  - Europe work visas for Africans
  - Middle East work visas for Africans
  - Mauritius visa from Nigeria
  - Ireland critical skills software engineers
  - Ireland nursing/NMBI
  - Germany Chancenkarte
  - Fake travel-agent guidance
- [ ] Preserve existing URLs; add clean single-hop 301s only if a migration is explicitly required.
- [ ] Draft and cross-link:
  - Canada PNP Tech vs. Express Entry in 2027
  - Nursing abroad: Canada PNP vs. Ireland NMBI vs. Germany care work

## Phase 6 — Distribution

- [ ] Publish LinkedIn summaries for Canada PNP Tech, Ireland Critical Skills, Ireland NMBI Nursing, and Mauritius nomad.
- [ ] Prepare two or more shareable country/checklist assets for WhatsApp/Telegram.
- [ ] Confirm social/messaging traffic is measurable in analytics; WhatsApp/Telegram may appear as direct traffic.

## Recently completed repository/live checks

- [x] Visa Wizard navigation is live on deployed pages.
- [x] Sweden and Switzerland professional guides are live and return HTTP 200.
- [x] Analytics consent/CSP/Sabilytics verification complete (2026-12-22): Two-tier policy documented and browser-verified.
- [x] Homepage UI/UX transformation deployed (2026-12-22): 5-card featured intelligence grid, 3 click-to-load video facades, enhanced hero metric strip, section reordering, navigation streamlining.
- [x] Content reconciliation complete (2026-12-22): 183 published articles, 20 redundant posts removed, blog-posts.json synchronized.

## Acceptance still open

- [ ] Human traffic is isolated from bots and verified through JS analytics.
- [ ] Search and analytics baselines are recorded.
- [ ] Zero URL cannibalization/broken links.
- [ ] Top 15/hub pages funnel readers to spokes and core tools.
- [ ] Top 10 refreshed posts use verified 2027 figures and current `lastFactChecked` dates.
- [ ] All traffic-growth deliverables meet the 2027-01-04 target or are explicitly rebaselined.




___________________

SECOND POST ON VISA FRAUDS 

## Real Embassy-Flagged Visa Scams by Country (2025–2026)

A generic checklist helps you vet an agent, but most applicants lose money to specific, repeatable scams flagged by embassies and border agencies. Below are the major real-world patterns and consequences reported across top destination countries.

### Quick Summary Table
| Destination | Primary Scam Pattern | Key Red Flag or Rule | Potential Consequence |
|---|---|---|---|

| United Kingdom (UKVI) | Fake Certificates of Sponsorship (CoS) and ghost jobs sold for GBP 7,000–25,000 | Workers cannot legally be charged the Immigration Skills Charge (ISC) or CoS fee | 10-year ban for deception, even if the agent submitted the fake document |
| United States (Abuja / Lagos) | Falsified civil documents (birth certificates, degrees, marriage licenses) and misrepresentation | Official forms and payments are accepted only through .gov channels | Permanent lifetime ban, possible prosecution, and Five Eyes data sharing |
| Canada (IRCC) | Fake job offers and LMIA fee scams on TikTok, Instagram, Facebook, and WhatsApp | Workers never pay the employer's CAD 1,000 LMIA fee; 00000 is a placeholder, not proof of an LMIA | Financial loss and misrepresentation refusal |
| Schengen (VFS / TLScontact) | Appointment-bot slot resale (NGN 50,000–100,000), dummy hotel bookings, and lookalike phishing domains | Official slots are free to book; total adult visa + service fee is roughly EUR 120–145 | Refusal, lost fees, and a fraud flag in the Schengen Information System (SIS) |
| Australia (Home Affairs / ABF) | Impersonators posing as senior officers, fake "work permits" or "LMIAs," and fast-track fees | Australia does not issue "work permits," visa labels, or LMIAs; verify agents on OMARA | Visa cancellation, removal, and up to a 10-year ban |
### 1. United Kingdom (UKVI & VFS Global Nigeria)

 * **Fake CoS and ghost jobs:** An investigation by *The Times* (January 2026) documented 250+ cases where agents sold fake Skilled Worker job offers and Certificates of Sponsorship (CoS) for GBP 7,000–25,000 through private groups, complete with fabricated CVs, payroll records, and bank statements. In a separate publicized case, a care worker lost GBP 22,000 paying for a job that did not exist.

 * **Hacked sponsor accounts:** Attackers have used credential-phishing emails impersonating UKVI to hijack real Sponsor Management System (SMS) accounts and issue CoS documents under legitimate companies for non-existent jobs.

 * **Illegal fee pass-throughs:** Employers are strictly prohibited from passing the Immigration Skills Charge (GBP 3,960+ for 3 years), CoS fee, or sponsor licence fee to workers (updated Home Office guidance effective December 31, 2024).

 * **VFS Global Nigeria warning:** UKVI warns Nigerian applicants against agents collecting extra fees for fake priority or super priority services. Always inspect your official supplier receipt to confirm every service matches what you paid for.

 * **Consequence:** Under UK guidance, refusal for deception can trigger a 10-year ban on future applications, even if you claim you did not know your agent submitted false documents.

 * **Official reporting:** Action Fraud (0300 123 2040), gov.uk/report-immigration-crime, and the Immigration Advice Authority (IAA) for unregistered advisers.

### 2. United States (U.S. Embassy Abuja & Consulate General Lagos)
 * **Document falsification warnings:** In December 2025, February 2026, and June 2026, the U.S. Mission in Nigeria warned against misrepresentation and fraudulent civil documents (birth certificates, marriage licenses, and university degrees).
 * **Heightened scrutiny and policy context:** Following U.S. restrictions taking effect on January 1, 2026 (citing concerns over unreliable civil documentation), applicants face heavier document vetting. As of August 2026, routine visa services in Nigeria run through the Consulate General in Lagos, and the permanent B1/B2 visa bond bands were set at USD 10,000, USD 15,000, or USD 20,000.

 * **Cross-border impact:** Fraud and biometric data are shared across the Five Eyes alliance (UK, Canada, and Australia), meaning a permanent ban triggered in Nigeria can damage future applications elsewhere.
 
* **Safe practice:** Complete forms and make official fee payments only on official .gov websites, never through an agent's personal bank account.

### 3. Canada (IRCC)
 * **Social media job-offer scams:** Canadian authorities warn Nigerians against offers promoted on TikTok, Facebook, Instagram, and WhatsApp promising guaranteed visas, unusually high pay for little experience, or urgent "pay now" deadlines.

 * **LMIA fee fraud:** Employers pay the CAD 1,000 LMIA processing fee, and ESDC prohibits recovering it from the worker.

 * **Express Entry placeholder note:** Since November 3, 2026, Express Entry job offers no longer require an LMIA for program eligibility or CRS points. Candidates enter 00000 purely as a system placeholder—it is not evidence that an employer holds an LMIA.

 * **How to verify:** Independently call or check the employer's real website (never rely on contact details printed inside the offer letter), check ESDC's Positive LMIA Employers List, and confirm any paid representative is licensed (e.g., CICC, lawyer, or paralegal). Report fraud to the Canadian Anti-Fraud Centre.

### 4. Schengen Area (VFS Global & TLScontact)

 * **Appointment-bot resale:** Automated bots claim free VFS Global and TLScontact slots as soon as they open and resell them on WhatsApp and Telegram. In Nigeria, resale prices commonly run NGN 50,000–100,000. (In 2025, law enforcement in Kenya arrested a 12-person ring selling fraudulent visas and appointments.)

 * **Dummy hotel bookings and fake invitations:** Consulates actively verify accommodation bookings—sometimes even after a visa is issued. Submitting fake or unhonored bookings leads to refusal, loss of fees, and a fraud record in the shared Schengen Information System (SIS). Always use real, refundable reservations from legitimate platforms.

 * **Typosquatting and phishing:** Lookalike domains such as tlscontcat.com and tlscontactinfo.live have been used to mimic TLScontact (tlscontact.com) after social media interactions to steal credentials or collect fake booking fees.

 * **Fee benchmark (2026):** The official Schengen visa fee is EUR 90 for adults (plus roughly EUR 30–55 for VFS/TLS service fees, totaling about EUR 120–145).
### 5. Australia (Department of Home Affairs & ABF)

 * **Multi-agency crackdowns:** In September 2025, the Australian Border Force and Department of Home Affairs announced enforcement action against scam migration agents who stole over USD 1.4 million from visa applicants.

 * **Officer impersonation:** In December 2025, the Minister for Home Affairs warned of active scams where callers impersonate senior department officers and demand payments to speed up processing.

 * **Non-existent documents:** Australia does **not** issue "work permits," visa labels, or Labour Market Impact Assessments (LMIAs), and you cannot work on an ETA or Visitor visa.
 * **How to verify:** Confirm agents have a valid MARN on the OMARA register, check grant letters inside the official VEVO portal, and verify department correspondence inside your ImmiAccount (authentic emails end in .gov.au).

 * **Consequence:** Visa refusal or cancellation, detention and removal, up to a 10-year ban, and future visa refusals for family members.

**Sources verified for the draft above:**
 * UKVI, VFS Global Nigeria, *The Times* investigation, Action Fraud, and SMS phishing warnings.

 * U.S. Embassy / Consulate General Nigeria fraud warnings, Proclamation 10949/10998, Five Eyes sharing, and August 2026 visa bond / Lagos processing updates.
 * IRCC / ESDC Canada fake job offer red flags, LMIA rules, and November 2026 Express Entry placeholder update.
 * VFS Global / TLScontact appointment-bot resale, Schengen fee structure, dummy hotel booking checks, and typosquatting domains.
 * Australian Home Affairs / ABF crackdowns, officer impersonation warning, VEVO/OMARA verification, and 10-year ban rules.
*(Keep the source list below the code block as optional editorial notes—or paste the links directly into your article's frontmatter/sources section.)*


the 10-point checklist, red flags, and Nigerian reporting channels from how-to-spot-fake-travel-agent-nigeria-2026/.

### 1. What Your Live Article Already Covers
 * **10-point pre-payment agent & offer vetting checklist:**
   1. Federal Ministry of Labour licence number (info@labour.gov.ng)
   2. CAC business registration (search.cac.gov.ng)
   3. Destination employer lookup (Qatar, UAE, Germany, UK, Canada registries)
   4. Signed employment contract before paying
   5. Official visa route existence
   6. Salary check vs. official data
   7. Realistic processing timelines (Qatar, UAE, Germany Chancenkarte, Canada EE, UK Skilled Worker)
   8. Pressure tactics ("limited slots," "offer expires today")
   9. Realistic destination for profile (e.g., flags Mongolia, Belarus, obscure Caribbean for WAEC-only)
   10. Searching Google, Facebook, and Telegram for "scam" / "fraud" complaints


 * **Extra red flags:** NGN-only salary quotes, vague duties ("general duties," "housework"), holding passports before travel, "placed on arrival" promises.

 * **Nigerian reporting channels:** NAPTIP (0800-627847-1), Federal Ministry of Labour (info@labour.gov.ng), and EFCC (efcc.gov.ng).

### 2. Confirmed Zero-Overlap Standalone Post Angles
None of the 5 topics below repeat your 10-point checklist:
 1. **Visa Bans, Five Eyes Sharing & Destination-Country Reporting**
   * *Avoid duplicating:* Don't repeat NAPTIP/EFCC/Labour—link back to your article for Nigerian reporting. Focus strictly on **UK 10-year deception bans** (strict liability), **U.S. permanent bans + Five Eyes biometric sharing**, **SIS fraud flags**, and destination reporting (Action Fraud, IAA, CAFC, U.S. Embassy fraud unit).
 2. **Hijacked Real Sponsors & Portal Phishing**
   * *Why it's separate:* Your point #3 (business registry lookup) **passes** here because the real company exists—criminals hijack UK **Sponsor Management System (SMS)** logins or spoof portals (tlscontcat.com, tlscontactinfo.live) to issue ghost CoS or steal data.
 3. **Illegal Employer Fees & Visa Debt Traps**
   * *Why it's separate:* Applies to **real job offers**, not fake agents—UK ban on passing the **Immigration Skills Charge (£3,960+)**, CoS, or licence fee to workers; Canada's ban on recovering the **CAD 1,000 LMIA fee**; the £22,000 care-worker modern-slavery challenge; and Fair Work Agency / Unseen UK reporting.
 4. **How Document Fraud Triggers Country-Wide Restrictions on Clean Applicants**
   * *Why it's separate:* Policy fallout—how civil document fraud tied into U.S. **Proclamation 10949/10998** restrictions, forensic document vetting, **3-month single-entry reciprocity**, **Lagos-only routine processing**, and **$10k–$20k B1/B2 visa bonds**.
 5. **Schengen Slot-Bot Resale & Post-Issuance Hotel Checks**
   * *Why it's separate:* Booking logistics your article doesn't touch—VFS/TLS bot shortages (**₦50k–₦100k** resale in Nigeria), Switzerland-style post-approval hotel spot-checks, and refundable/direct confirmation rules.






