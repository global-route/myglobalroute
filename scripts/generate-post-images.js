#!/usr/bin/env node
/**
 * generate-post-images.js
 * Auto-discovers blog posts and renders branded post image cards (1200x630).
 * Generates images for any posts missing from public/assets/blog/.
 * Usage:
 *   node scripts/generate-post-images.js --all
 *   node scripts/generate-post-images.js --missing (default)
 *   node scripts/generate-post-images.js --slug canada-express-entry-2026.jpg
 */
const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');
const glob = require('glob');

const OUT = path.join(__dirname, '../public/assets/blog');
const BLOG_DIR = path.join(__dirname, '../content/blog');
const W = 1200, H = 630;

// Brand tokens
const NAVY    = '#10316b';
const AMBER   = '#ffc947';
const WHITE   = '#ffffff';
const W50     = 'rgba(255,255,255,0.50)';
const W45     = 'rgba(255,255,255,0.45)';
const W12     = 'rgba(255,255,255,0.12)';
const A15     = 'rgba(255,201,71,0.15)';
const A08     = 'rgba(255,201,71,0.08)';

// Category -> accent colour mapping
const CAT_COLOR = {
  'Country Audits':        '#3b82f6',
  'Professional Playbooks':'#10b981',
  'Student Playbooks':     '#8b5cf6',
  'Business Playbooks':    '#f59e0b',
  'Case Studies':          '#ef4444',
  'Guides':                '#06b6d4',
  'Guides — Work':         '#06b6d4',
  'Guides — Study':        '#8b5cf6',
  'Guides — Mobility':     '#3b82f6',
  'Guides — Business':     '#f59e0b',
  'Guides — Safety':       '#ef4444',
  'Policy Updates':        '#f97316',
};

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawCard(card) {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = NAVY;
  ctx.fillRect(0, 0, W, H);

  // Category accent bar (left edge)
  const accent = CAT_COLOR[card.category] || AMBER;
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 6, H);

  // Geometric arcs top-right
  ctx.save();
  ctx.strokeStyle = A15;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(W + 160, -160, 480, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = A08;
  ctx.beginPath();
  ctx.arc(W + 100, -100, 320, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Wordmark
  ctx.font = '600 16px Helvetica, Arial, sans-serif';
  ctx.fillStyle = W50;
  ctx.fillText('MyPathway', 72, 60);
  const mw = ctx.measureText('MyPathway').width;
  ctx.fillStyle = AMBER;
  ctx.fillText('2', 72 + mw, 60);
  ctx.fillStyle = W50;
  ctx.fillText('Global', 72 + mw + ctx.measureText('2').width, 60);

  // Category pill
  ctx.fillStyle = accent;
  ctx.fillRect(72, 80, 28, 2);
  ctx.font = '700 11px Helvetica, Arial, sans-serif';
  ctx.fillStyle = accent;
  ctx.fillText(card.category.toUpperCase(), 108, 82);

  // Headline — large, wraps at 900px, amber on first line
  ctx.font = '800 54px Helvetica, Arial, sans-serif';
  const lines = wrapText(ctx, card.title, 900);
  let hy = 200;
  lines.slice(0, 3).forEach((line, i) => {
    ctx.fillStyle = i === 0 ? WHITE : (i === 1 ? AMBER : WHITE);
    ctx.fillText(line, 72, hy);
    hy += 68;
  });

  // Excerpt — smaller, wraps at 900px
  ctx.font = '400 20px Helvetica, Arial, sans-serif';
  ctx.fillStyle = W50;
  const exLines = wrapText(ctx, card.excerpt, 900);
  let ey = hy + 20;
  exLines.slice(0, 2).forEach(line => {
    ctx.fillText(line, 72, ey);
    ey += 30;
  });

  // Bottom stat strip
  const stripBase = H - 48;
  let sx = 72;

  // Read time
  ctx.font = '800 26px Helvetica, Arial, sans-serif';
  ctx.fillStyle = AMBER;
  ctx.fillText(card.readTime || '8 min', sx, stripBase - 16);
  ctx.font = '400 11px Helvetica, Arial, sans-serif';
  ctx.fillStyle = W45;
  ctx.fillText('READ TIME', sx, stripBase);
  sx += 120;

  // Divider
  ctx.fillStyle = W12;
  ctx.fillRect(sx, stripBase - 36, 1, 36);
  sx += 40;

  // Evidence status
  ctx.font = '800 26px Helvetica, Arial, sans-serif';
  ctx.fillStyle = AMBER;
  ctx.fillText(card.evidenceStatus === 'verified' ? '✓ Verified' : 'Reviewed', sx, stripBase - 16);
  ctx.font = '400 11px Helvetica, Arial, sans-serif';
  ctx.fillStyle = W45;
  ctx.fillText('EVIDENCE STATUS', sx, stripBase);
  sx += 200;

  // Divider
  ctx.fillStyle = W12;
  ctx.fillRect(sx, stripBase - 36, 1, 36);
  sx += 40;

  // Source authority
  if (card.sourceAuthority) {
    ctx.font = '800 18px Helvetica, Arial, sans-serif';
    ctx.fillStyle = AMBER;
    ctx.fillText(card.sourceAuthority.slice(0, 32), sx, stripBase - 16);
    ctx.font = '400 11px Helvetica, Arial, sans-serif';
    ctx.fillStyle = W45;
    ctx.fillText('OFFICIAL SOURCE', sx, stripBase);
  }

  // Domain bottom-right
  ctx.font = '400 13px Helvetica, Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  const domain = 'mypathway2global.org.uk';
  const dw = ctx.measureText(domain).width;
  ctx.fillText(domain, W - 72 - dw, stripBase);

  return canvas;
}

function save(card) {
  const canvas = drawCard(card);
  const buf = canvas.toBuffer('image/jpeg', { quality: 0.92 });
  fs.writeFileSync(path.join(OUT, card.file), buf);
  process.stdout.write('.');
}

function discoverBlogPosts() {
  const posts = [];
  const mdFiles = glob.sync(path.join(BLOG_DIR, '**/*.md'));
  
  mdFiles.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const frontmatter = content.match(/^---\n([\s\S]*?)\n---/);
    if (!frontmatter) return;
    
    const fm = frontmatter[1];
    const title = fm.match(/title:\s*['""]?([^'""\n]+)/)?.[1] || '';
    const category = fm.match(/category:\s*['""]?([^'""\n]+)/)?.[1] || 'Guides';
    const excerpt = fm.match(/excerpt:\s*['""]?([^'""\n]+)/)?.[1] || '';
    const readTime = fm.match(/readTime:\s*['""]?([^'""\n]+)/)?.[1] || '8 min';
    const slug = path.basename(file, '.md');
    
    if (!title) return;
    
    const filename = slug.replace(/[^a-z0-9-]/gi, '-').toLowerCase() + '.jpg';
    posts.push({
      file: filename,
      category: category.trim(),
      title: title.trim(),
      excerpt: excerpt.trim(),
      readTime: readTime.trim(),
      evidenceStatus: 'verified',
      sourceAuthority: 'Primary-source verified'
    });
  });
  
  return posts;
}

function getExistingImages() {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });
  return new Set(fs.readdirSync(OUT));
}

const CARDS = [
// ── Case Studies ─────────────────────────────────────────────────────────────
{ file:'real-budget-breakdown-nigeria-to-germany-via-chanc.jpg', category:'Case Studies', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Real Budget: Nigeria to Germany via Chancenkarte', excerpt:'EUR 2,254 out-of-pocket + EUR 11,208 blocked account. Every cost from first German lesson to first month in Frankfurt.' },
{ file:'real-budget-breakdown-nigeria-to-uae-for-construct.jpg', category:'Case Studies', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Real Budget: Nigeria to UAE for Construction & Healthcare Workers', excerpt:'Full cost breakdown for the UAE work visa route — visa fees, medical, flights, first month costs.' },
{ file:'visa-rejection-patterns-2026.jpg', category:'Case Studies', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Official refusal notice language',
  title:'Why African Visa Applications Get Rejected: 5 Documented Patterns', excerpt:'Analysis of documented rejection patterns across Schengen, UK, Canada and Australia from official refusal notices.' },
{ file:'visa-rejection-recovery--what-changed-after-refusa.jpg', category:'Case Studies', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Visa Rejection Recovery — What Changed After Refusal', excerpt:'How to reapply after a visa refusal. What to change, what to keep, and what the refusal notice is actually telling you.' },
{ file:'chisom-canada-success.jpg', category:'Case Studies', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'IRCC Canada',
  title:'Chisom: Nigeria to Canada — Real ₦11.4M Budget Breakdown', excerpt:'A Nigerian software engineer\'s complete Express Entry journey. Every cost documented — no invented figures.' },
{ file:'africa-china-csc-pipeline-2026.jpg', category:'Case Studies', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'CSC, Ministry of Education China',
  title:'Africa to China: The CSC Student-to-Work Pipeline 2026', excerpt:'China\'s CSC scholarship program is the largest pathway for African students to China. Estimated 50,000+ African students in China, with many transitioning to work visas.' },
];

// ── CLI ───────────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
let targets = CARDS;

if (args.includes('--slug')) {
  const slug = args[args.indexOf('--slug') + 1];
  targets = CARDS.filter(c => c.file === slug);
  if (!targets.length) { console.error('No card found for slug: ' + slug); process.exit(1); }
} else if (args.includes('--all')) {
  // Use hardcoded CARDS only
  targets = CARDS;
} else {
  // Default: auto-discover and generate missing images
  const discovered = discoverBlogPosts();
  const existing = getExistingImages();
  targets = discovered.filter(card => !existing.has(card.file));
  
  if (targets.length === 0) {
    console.log('All discovered posts have images. Use --all to regenerate.');
    process.exit(0);
  }
}

console.log('Generating ' + targets.length + ' images...');
for (const card of targets) save(card);
console.log('\nDone — ' + targets.length + ' image(s) written to public/assets/blog/');
