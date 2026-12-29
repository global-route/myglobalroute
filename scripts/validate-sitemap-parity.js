const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const distDir = path.join(root, 'dist');
const baseUrl = 'https://mypathway2global.org.uk';

const sitemapPath = path.join(root, 'public', 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('ERROR: public/sitemap.xml does not exist');
  process.exit(1);
}

const sitemap = fs.readFileSync(sitemapPath, 'utf8');
const urlMatches = sitemap.match(/<loc>([^<]+)<\/loc>/g) || [];
const sitemapUrls = urlMatches.map(match => match.replace(/<\/?loc>/g, ''));

console.log('SITEMAP PARITY CHECK');
console.log('===================');
console.log(`Total URLs in sitemap: ${sitemapUrls.length}`);

const errors = [];
const warnings = [];

// Check for duplicate URLs
const urlCounts = {};
sitemapUrls.forEach(url => {
  urlCounts[url] = (urlCounts[url] || 0) + 1;
});
const duplicates = Object.entries(urlCounts).filter(([_, count]) => count > 1);
if (duplicates.length > 0) {
  errors.push(`Duplicate URLs in sitemap: ${duplicates.map(([url, count]) => `${url} (${count}x)`).join(', ')}`);
}

// Verify every <loc> resolves to a real file in dist/ (when dist/ exists)
if (fs.existsSync(distDir)) {
  const missing = [];
  for (const url of sitemapUrls) {
    const rel = url.replace(baseUrl, '').replace(/^\/+/, '');
    let exists = false;
    if (!rel) exists = fs.existsSync(path.join(distDir, 'index.html'));
    else if (rel.endsWith('/')) exists = fs.existsSync(path.join(distDir, rel, 'index.html'));
    else exists = fs.existsSync(path.join(distDir, rel)) || fs.existsSync(path.join(distDir, `${rel}.html`)) || fs.existsSync(path.join(distDir, rel, 'index.html'));
    if (!exists) missing.push(url);
  }
  if (missing.length > 0) {
    errors.push(`${missing.length} sitemap URL(s) missing in dist/: ${missing.slice(0, 10).join(', ')}${missing.length > 10 ? ' ...' : ''}`);
  } else {
    console.log('✅ All sitemap URLs resolve to real files in dist/');
  }
} else {
  warnings.push('dist/ directory not found; skipped file-existence verification');
}

if (errors.length > 0) {
  console.error('ERRORS:');
  errors.forEach(err => console.error(`  ❌ ${err}`));
  process.exit(1);
}

if (warnings.length > 0) {
  console.warn('WARNINGS:');
  warnings.forEach(warn => console.warn(`  ⚠️  ${warn}`));
}

console.log('✅ SITEMAP PARITY CHECK PASSED');
