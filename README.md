# MyPathway2Global

Evidence-gated migration intelligence for African students, professionals and entrepreneurs.

**Production:** [mypathway2global.org.uk](https://mypathway2global.org.uk)

---

## Quick Start

```powershell
npm install
npm run dev        # → http://localhost:8080
npm test           # Run test suite
npm run build      # Production build
```

---

## What This Is

A platform providing verified visa pathways, costs, and eligibility requirements across 35 countries, with:
- **Find MyPathway** — filter 75 pathways by goal, budget, passport
- **Visa Wizard** — 5-question route matcher for 54 African passports
- **Budget Calculator** — savings-readiness planning
- **183 blog articles** — country audits, playbooks, case studies

All claims backed by official government sources; evidence status visible per pathway.

---

## Development

**Build & Test:**
```powershell
npm run dev              # Dev server with hot reload
npm test -- --runInBand  # Jest test suite
npm run build:verify     # Build + verification checks
```

**Deploy:**
See [docs/guides/DEPLOYMENT.md](docs/guides/DEPLOYMENT.md) for deployment procedures.

**Contribute:**
Read [docs/guides/CONTRIBUTING.md](docs/guides/CONTRIBUTING.md) for content and code standards.

---

## Documentation

📂 **Full documentation:** [docs/INDEX.md](docs/INDEX.md)

**Current work:**
- [Sprint status](docs/current/SPRINT.md) — deployment state and accepted completions
- [Unified phase execution register](docs/project/PRODUCT_TRUST_TASKS.md) — PT-0–PT-7 cross-phase checklist
- [Growth backlog](docs/current/GROWTH_BACKLOG.md) — traffic, SEO and distribution
- [Owner actions](docs/current/OWNER_BACKLOG.md) — external dependencies and approvals
- [Country coverage](docs/project/COUNTRY_COVERAGE_PHASES.md) — PT-4 corridor subregister

**Reference:**
- [Data trust standard](docs/reference/DATA_TRUST_STANDARD.md) — evidence policy
- [Changelog](CHANGELOG.md) — release history

---

## Tech Stack

- **Static site:** Eleventy 3.1.8
- **Hosting:** Cloudflare Workers + Pages
- **Analytics:** Sabilytics (page-view) + custom event contract
- **Email:** Resend API
- **CI/CD:** GitHub Actions (deploy, quality gate, smoke tests, lint)

---

## License & Disclaimer

General information only — not legal or immigration advice. Always verify current requirements with relevant authorities before applying.

See [src/pages/disclaimer.html](src/pages/disclaimer.html) for full disclaimer.
