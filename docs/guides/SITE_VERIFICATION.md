# Deployed-Site Verification

Production origin: `https://mypathway2global.org.uk` on Cloudflare Workers.

## Automated check

```powershell
$env:PRODUCTION_URL = "https://mypathway2global.org.uk"
npm run deploy:verify
```

The verifier checks the configured origin and rejects unexpected redirects. A successful build or CI deployment alone does not prove that the expected revision is live.

## Browser smoke check

After deployment, verify:

- `/`
- `/pages/countries.html`
- `/pages/calculator.html`
- `/pages/find-mypathway.html`
- `/pages/visa-wizard.html`
- `/pages/work-abroad-agent.html`
- `/blog/`
- `/sitemap.xml`
- `/data/countries.json`
- `/data/pathways.json`

Check page rendering, mobile layout, key interactions, official-source links, browser-console errors, and the deployed revision. Record failures in the active task rather than creating a separate completion report.

## Advertising consent and AdSense preview

- With advertising consent denied, visit the homepage, blog, calculator, and playbook pages. In the Network panel, confirm there are no requests to `adsbygoogle.js` and no AdSense ad frames.
- Grant advertising consent and reload an ad-enabled page. Confirm the consent-aware adapter loads AdSense once and mounts only eligible manual ad slots.
- The “can't preview this area ... in an IFRAME” message belongs to AdSense's settings preview; it was not present in the live page DOM. Do not remove site iframe content to clear a preview-only message.

## Blog release checks

- [ ] On `/pages/blog`, confirm the blog stylesheet uses a new `?v=` value and Fuse.js is not requested at initial load.
- [ ] Focus or click the blog search field. Confirm the versioned `/js/blog-loader.js` is loaded and Fuse.js is requested only after interaction. Test with an existing service-worker client as well as a fresh browser profile.
- [ ] Confirm a blog-card image keeps its source aspect ratio rather than cropping the artwork.
- [ ] On an article page, scroll past 600px; confirm `↑ Top` appears and clicking it returns the page to the top.
- [ ] Confirm article pages with omitted tags still render valid inline JavaScript (`tags: []`).
