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
See [docs/reference/DEPLOYMENT.md](docs/reference/DEPLOYMENT.md) for deployment procedures.

**Contribute:**
Read [docs/guides/CONTRIBUTING.md](docs/guides/CONTRIBUTING.md) for content and code standards.

---

## Documentation

📂 **Full documentation:** [docs/INDEX.md](docs/INDEX.md)

**Current work:**
- [Active sprint](docs/project/ACTIVE_SPRINT.md) — deployment state, recently completed
- [Traffic growth tasks](docs/project/TRAFFIC_GROWTH_TASKS.md) — traffic, SEO, content
- [Country coverage](docs/project/COUNTRY_COVERAGE_PHASES.md) — engineering tasks
- [Owner actions](docs/OWNER_ACTIONS.md) — external dependencies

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
