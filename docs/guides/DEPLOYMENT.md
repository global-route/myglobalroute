# Deployment

Production is hosted on Cloudflare Workers. `wrangler.jsonc` deploys the site; `wrangler-leads.jsonc` deploys the `globalroute-leads` API Worker.

## Validate and build

```powershell
npm run data:validate
npm run agents:validate
npm run commercial:validate
npm test -- --runInBand
npm run build
npm run build:verify
```

## Deploy the site

```powershell
npx wrangler deploy --config wrangler.jsonc
```

## Deploy the leads Worker

```powershell
npx wrangler deploy --config wrangler-leads.jsonc --keep-vars
```

`--keep-vars` prevents a Wrangler deployment from replacing dashboard-managed variables with an incomplete local set. Confirm the production variables and secrets after deployment. Never put API keys or segment IDs in source control.

## Verify

- Site: `https://mypathway2global.org.uk`
- Leads API: `https://mypathway2global.org.uk/api/agent-lead`
- Newsletter API: `https://mypathway2global.org.uk/api/newsletter`

Use [deployed-site verification](../guides/DEPLOYED_SITE_VERIFICATION.md) for the production smoke check. For newsletter signup, use the consent-true test in [Owner Actions](../OWNER_ACTIONS.md); do not test with an address unless its owner has consented.
