const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const { getProductCounts } = require('../src/data/product-counts');
const counts = getProductCounts(root);

// Also count ALL markdown files (including untracked)
const glob = require('node:fs');
const contentPath = path.join(root, 'content', 'blog');
function countAllMdFiles(dir) {
  let count = 0;
  const items = glob.readdirSync(dir, { withFileTypes: true });
  for (const item of items) {
    if (item.isDirectory()) {
      count += countAllMdFiles(path.join(dir, item.name));
    } else if (item.name.endsWith('.md')) {
      count++;
    }
  }
  return count;
}
const actualMdCount = countAllMdFiles(contentPath);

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
console.log(`Blog markdown files (product counts): ${counts.articleCount}`);
console.log(`Blog markdown files (actual count): ${actualMdCount}`);
console.log('');

const errors = [];
const warnings = [];

// Check if blog post count matches actual markdown files
if (blogUrls.length !== actualMdCount) {
  const diff = actualMdCount - blogUrls.length;
  warnings.push(`Blog post count mismatch: ${blogUrls.length} URLs in sitemap vs ${actualMdCount} markdown files (${diff > 0 ? `${diff} missing` : `${Math.abs(diff)} extra`})`);
}

// Check for minimum expected URLs (pages + countries + pathways + blog)
const minExpectedUrls = 15 + 35 + 130 + actualMdCount; // ~15 static pages, 35 countries, 65*2 pathways, actual MD files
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
