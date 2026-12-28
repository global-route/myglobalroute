const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const baseUrl = 'https://mypathway2global.org.uk';

// Read data sources
const countries = JSON.parse(fs.readFileSync(path.join(root, 'src/data/countries.json'), 'utf8')).countries;
const pathways = JSON.parse(fs.readFileSync(path.join(root, 'src/data/pathways.json'), 'utf8')).pathways;
const blogPosts = JSON.parse(fs.readFileSync(path.join(root, 'src/data/blog-posts.json'), 'utf8'));

// Static pages
const staticPages = [
  { loc: '/', priority: 1.0, changefreq: 'weekly' },
  { loc: '/pages/find-mypathway', priority: 0.9, changefreq: 'weekly' },
  { loc: '/pages/visa-wizard', priority: 0.9, changefreq: 'weekly' },
  { loc: '/pages/countries', priority: 0.9, changefreq: 'weekly' },
  { loc: '/pages/calculator', priority: 0.9, changefreq: 'monthly' },
  { loc: '/pages/work-abroad-agent', priority: 0.8, changefreq: 'monthly' },
  { loc: '/pages/about', priority: 0.7, changefreq: 'monthly' },
  { loc: '/pages/faq', priority: 0.7, changefreq: 'monthly' },
  { loc: '/pages/contact', priority: 0.7, changefreq: 'monthly' },
  { loc: '/pages/privacy-policy', priority: 0.5, changefreq: 'yearly' },
  { loc: '/pages/disclaimer', priority: 0.5, changefreq: 'yearly' },
  { loc: '/pages/student-playbook', priority: 0.8, changefreq: 'monthly' },
  { loc: '/pages/professional-playbook', priority: 0.8, changefreq: 'monthly' },
  { loc: '/pages/business-playbook', priority: 0.8, changefreq: 'monthly' },
  { loc: '/blog/', priority: 0.9, changefreq: 'daily' }
];

// Generate sitemap entries
const entries = [];

// Add static pages
staticPages.forEach(page => {
  entries.push({
    loc: `${baseUrl}${page.loc}`,
    lastmod: new Date().toISOString().split('T')[0],
    changefreq: page.changefreq,
    priority: page.priority
  });
});

// Add country pages
countries.forEach(country => {
  entries.push({
    loc: `${baseUrl}/pages/countries/${country.id}/`,
    lastmod: new Date().toISOString().split('T')[0],
    changefreq: 'monthly',
    priority: 0.8
  });
});

// Add pathway pages (publishable only)
pathways.filter(p => p.status === 'publishable').forEach(pathway => {
  entries.push({
    loc: `${baseUrl}/pathways/${pathway.id}/`,
    lastmod: new Date().toISOString().split('T')[0],
    changefreq: 'monthly',
    priority: 0.8
  });
  entries.push({
    loc: `${baseUrl}/pages/pathways/${pathway.id}/`,
    lastmod: new Date().toISOString().split('T')[0],
    changefreq: 'monthly',
    priority: 0.7
  });
});

// Add blog posts
blogPosts.forEach(post => {
  const slug = post.slug || post.id;
  const category = post.category.toLowerCase().replace(/\s+/g, '-');
  
  // Determine blog URL structure based on category
  let blogUrl;
  if (category === 'country-audits') {
    // Country audits: /blog/country-audits/{country}/{slug}/
    const country = post.country?.toLowerCase().replace(/\s+/g, '-') || 'general';
    blogUrl = `/blog/country-audits/${country}/${slug}/`;
  } else if (category === 'professional-playbooks' || category === 'student-playbooks' || category === 'business-playbooks') {
    // Playbooks: /blog/playbooks/{type}/{slug}/
    const type = category.replace('-playbooks', '');
    blogUrl = `/blog/playbooks/${type}/${slug}/`;
  } else if (category === 'guides') {
    // Guides: /blog/guides/{subcategory}/{slug}/
    const subcategory = post.tags?.[0] || 'general';
    blogUrl = `/blog/guides/${subcategory}/${slug}/`;
  } else if (category === 'case-studies') {
    // Case studies: /blog/case-studies/{subcategory}/{slug}/
    const subcategory = post.tags?.[0] || 'success-stories';
    blogUrl = `/blog/case-studies/${subcategory}/${slug}/`;
  } else if (category === 'policy-updates') {
    // Policy updates: /blog/policy-updates/{year}/{slug}/
    const year = post.date.split('-')[0];
    blogUrl = `/blog/policy-updates/${year}/${slug}/`;
  } else {
    // Default: /blog/{category}/{slug}/
    blogUrl = `/blog/${category}/${slug}/`;
  }
  
  entries.push({
    loc: `${baseUrl}${blogUrl}`,
    lastmod: post.updated || post.date,
    changefreq: 'monthly',
    priority: post.featured ? 0.9 : 0.8
  });
});

// Generate XML
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(entry => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

// Write sitemap
const outputPath = path.join(root, 'public', 'sitemap.xml');
fs.writeFileSync(outputPath, xml, 'utf8');

console.log(`✅ Sitemap generated: ${entries.length} URLs`);
console.log(`   - Static pages: ${staticPages.length}`);
console.log(`   - Countries: ${countries.length}`);
console.log(`   - Pathways: ${pathways.filter(p => p.status === 'publishable').length * 2}`);
console.log(`   - Blog posts: ${blogPosts.length}`);
console.log(`   - Total: ${entries.length}`);
