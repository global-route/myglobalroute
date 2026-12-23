/**
 * scripts/audit-images.js
 *
 * Reliable image audit: build the site, scan all output HTML for every
 * image reference, then compare against files on disk.
 *
 * Usage:
 *   npm run build         (must run first)
 *   node scripts/audit-images.js
 *   node scripts/audit-images.js --delete   (delete orphaned files)
 *
 * Why this works:
 *   - Covers ALL reference paths: img[src], og:image, twitter:image,
 *     srcset, CSS background-image, any path containing /assets/blog/
 *   - Does not depend on naming conventions or JSON/markdown parsing
 *   - The built HTML is ground truth — if it's not in the output, it
 *     is not being served.
 */

'use strict';

const fs   = require('fs');
const path = require('path');

const DIST_DIR   = path.join(__dirname, '..', 'dist');
const ASSETS_DIR = path.join(__dirname, '..', 'public', 'assets', 'blog');
const DRY_RUN    = !process.argv.includes('--delete');

// ── 1. Collect all image files on disk ────────────────────────────────────────
function getImagesOnDisk(dir) {
  if (!fs.existsSync(dir)) {
    console.error(`Assets dir not found: ${dir}`);
    process.exit(1);
  }
  return new Set(
    fs.readdirSync(dir)
      .filter(f => /\.(jpe?g|png|gif|webp|svg)$/i.test(f))
  );
}

// ── 2. Walk dist/ and collect every referenced /assets/blog/* filename ────────
function collectReferencedImages(distDir) {
  if (!fs.existsSync(distDir)) {
    console.error(`dist/ not found — run "npm run build" first`);
    process.exit(1);
  }

  const referenced = new Set();

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) { walk(full); continue; }
      if (!entry.name.endsWith('.html')) continue;

      const html = fs.readFileSync(full, 'utf8');
      // Match any path that contains /assets/blog/ followed by a filename
      const pattern = /\/assets\/blog\/([^"'\s>]+\.(?:jpe?g|png|gif|webp|svg))/gi;
      let m;
      while ((m = pattern.exec(html)) !== null) {
        referenced.add(m[1]);
      }
    }
  }

  walk(distDir);
  return referenced;
}

// ── 3. Compare and report ─────────────────────────────────────────────────────
function main() {
  const onDisk      = getImagesOnDisk(ASSETS_DIR);
  const referenced  = collectReferencedImages(DIST_DIR);

  const orphaned    = [...onDisk].filter(f => !referenced.has(f)).sort();
  const missing     = [...referenced].filter(f => !onDisk.has(f)).sort();

  console.log(`\n── Image Audit ──────────────────────────────────────────`);
  console.log(`  Images on disk              : ${onDisk.size}`);
  console.log(`  Unique references in output : ${referenced.size}`);
  console.log(`  Orphaned (on disk, unused)  : ${orphaned.length}`);
  console.log(`  Missing  (referenced, absent): ${missing.length}`);

  if (missing.length > 0) {
    console.log(`\n⚠  MISSING images (referenced in HTML but not on disk):`);
    missing.forEach(f => console.log(`   - ${f}`));
  }

  if (orphaned.length === 0) {
    console.log(`\n✓  No orphaned images.`);
    return;
  }

  console.log(`\n${DRY_RUN ? '📋' : '🗑 '} Orphaned images${DRY_RUN ? ' (dry run — pass --delete to remove)' : ' (deleting)'}:`);
  let deleted = 0;
  for (const file of orphaned) {
    const fullPath = path.join(ASSETS_DIR, file);
    console.log(`   ${DRY_RUN ? '  ' : '✗ '} ${file}`);
    if (!DRY_RUN) {
      fs.unlinkSync(fullPath);
      deleted++;
    }
  }

  if (!DRY_RUN) {
    console.log(`\n✓  Deleted ${deleted} orphaned image(s).`);
  }
}

main();
