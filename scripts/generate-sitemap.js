const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const distDir = path.join(root, 'dist');
const baseUrl = 'https://mypathway2global.org.uk';

if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ does not exist. Run "npm run build" before generating sitemap.xml.');
  process.exit(1);
}

function walkHtml(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkHtml(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function fileToUrlPath(relativeFile) {
  if (relativeFile === 'index.html') return '/';
  if (relativeFile.endsWith('/index.html')) {
    return '/' + relativeFile.slice(0, -'index.html'.length);
  }
  return '/' + relativeFile;
}

function priorityFor(urlPath) {
  if (urlPath === '/') return 1.0;
  if (urlPath === '/blog/' || urlPath.startsWith('/pages/find-mypathway') || urlPath.startsWith('/pages/visa-wizard') || urlPath.startsWith('/pages/countries.html') || urlPath.startsWith('/pages/calculator')) return 0.9;
  if (urlPath.startsWith('/blog/') || urlPath.startsWith('/pages/countries/') || urlPath.startsWith('/pages/pathways/')) return 0.8;
  if (urlPath.startsWith('/pages/about') || urlPath.startsWith('/pages/faq') || urlPath.startsWith('/pages/contact') || urlPath.includes('playbook')) return 0.7;
  return 0.5;
}

function changefreqFor(urlPath) {
  if (urlPath === '/blog/') return 'daily';
  if (urlPath === '/' || urlPath.startsWith('/pages/find-mypathway') || urlPath.startsWith('/pages/countries.html')) return 'weekly';
  if (urlPath.includes('privacy') || urlPath.includes('terms') || urlPath.includes('disclaimer')) return 'yearly';
  return 'monthly';
}

const today = new Date().toISOString().split('T')[0];
const entries = [];
const skippedNoindex = [];

for (const file of walkHtml(distDir).sort()) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  // Exclude noindex pages (404, privacy-settings, research_required stubs, duplicate /pathways/<id>/, JS shells)
  if (/<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html)) {
    skippedNoindex.push(rel);
    continue;
  }

  const urlPath = fileToUrlPath(rel);
  const fullUrl = `${baseUrl}${urlPath}`;

  entries.push({
    loc: fullUrl,
    lastmod: today,
    changefreq: changefreqFor(urlPath),
    priority: priorityFor(urlPath)
  });
}

// Deduplicate by loc just in case
const seen = new Set();
const uniqueEntries = entries.filter(e => {
  if (seen.has(e.loc)) return false;
  seen.add(e.loc);
  return true;
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueEntries.map(entry => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

const outputPath = path.join(root, 'public', 'sitemap.xml');
fs.writeFileSync(outputPath, xml, 'utf8');

console.log(`✅ Sitemap generated from dist/: ${uniqueEntries.length} indexable URLs (${skippedNoindex.length} noindex pages excluded)`);
