const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const { getProductCounts } = require('../src/data/product-counts');
const counts = getProductCounts(root);

// Read sitemap
const sitemapPath = path.join(root, 'public', 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('ERROR: public/sitemap.xml does not exist');
  process.exit(1);
}

const sitemap = fs.readFileSync(sitemapPath, 'utf8');
const urlMatches = sitemap.match(/<loc>([^<]+)<\/loc>/g) || [];
const sitemapUrls = urlMatches.map(match => match.replace(/<\/?loc>/g, ''));

// Count blog URLs in sitemap
const blogUrls = sitemapUrls.filter(url => url.includes('/blog/') && url !== sitemapUrls.find(u => u.endsWith('/blog/')));

console.log('SITEMAP PARITY CHECK');
console.log('===================');
console.log(`Total URLs in sitemap: ${sitemapUrls.length}`);
console.log(`Blog post URLs in sitemap: ${blogUrls.length}`);
console.log(`Blog markdown files: ${counts.articleCount}`);
console.log('');

const errors = [];
const warnings = [];

// Check if blog post count matches
if (blogUrls.length !== counts.articleCount) {
  const diff = counts.articleCount - blogUrls.length;
  warnings.push(`Blog post count mismatch: ${blogUrls.length} URLs in sitemap vs ${counts.articleCount} markdown files (${diff > 0 ? `${diff} missing` : `${Math.abs(diff)} extra`})`);
}

// Check for minimum expected URLs (pages + countries + pathways + blog)
const minExpectedUrls = 15 + 35 + 75 + counts.articleCount; // ~15 static pages, 35 countries, 75 pathways, 183 blog posts
if (sitemapUrls.length < minExpectedUrls) {
  warnings.push(`Total URL count seems low: ${sitemapUrls.length} vs expected minimum ~${minExpectedUrls}`);
}

// Check for duplicate URLs
const urlCounts = {};
sitemapUrls.forEach(url => {
  urlCounts[url] = (urlCounts[url] || 0) + 1;
});
const duplicates = Object.entries(urlCounts).filter(([_, count]) => count > 1);
if (duplicates.length > 0) {
  errors.push(`Duplicate URLs in sitemap: ${duplicates.map(([url, count]) => `${url} (${count}x)`).join(', ')}`);
}

if (errors.length > 0) {
  console.error('ERRORS:');
  errors.forEach(err => console.error(`  ❌ ${err}`));
  console.log('');
}

if (warnings.length > 0) {
  console.warn('WARNINGS:');
  warnings.forEach(warn => console.warn(`  ⚠️  ${warn}`));
  console.log('');
}

if (errors.length === 0 && warnings.length === 0) {
  console.log('✅ SITEMAP PARITY CHECK PASSED');
} else if (errors.length > 0) {
  console.error('❌ SITEMAP PARITY CHECK FAILED');
  process.exit(1);
} else {
  console.warn('⚠️  SITEMAP PARITY CHECK PASSED WITH WARNINGS');
}
