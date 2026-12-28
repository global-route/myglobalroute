#!/usr/bin/env node

/**
 * PT-5.1 — Published Post Parity Validator
 * 
 * Validates that:
 * 1. Every .md file in content/blog has corresponding metadata entry
 * 2. Every metadata entry has corresponding .md file
 * 3. All metadata entries marked published have valid generated URLs
 * 4. No duplicate slugs exist
 * 5. All required metadata fields are present
 */

const fs = require('fs');
const path = require('path');
const { glob } = require('glob');

const CONTENT_DIR = path.join(__dirname, '..', 'content', 'blog');
const METADATA_PATH = path.join(__dirname, '..', 'src', 'data', 'blog-posts.json');

function readMetadata() {
  if (!fs.existsSync(METADATA_PATH)) {
    console.error(`❌ Metadata file not found: ${METADATA_PATH}`);
    process.exit(1);
  }
  
  const raw = fs.readFileSync(METADATA_PATH, 'utf8');
  return JSON.parse(raw);
}

function findMarkdownFiles() {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.error(`❌ Content directory not found: ${CONTENT_DIR}`);
    process.exit(1);
  }
  
  const pattern = path.join(CONTENT_DIR, '**', '*.md').replace(/\\/g, '/');
  const files = glob.sync(pattern);
  
  return files.map(file => {
    const relativePath = path.relative(CONTENT_DIR, file).replace(/\\/g, '/');
    return {
      absolute: file,
      relative: relativePath,
      slug: path.basename(file, '.md')
    };
  });
}

function validateParity() {
  console.log('🔍 Validating published post parity...\n');
  
  const metadata = readMetadata();
  const mdFiles = findMarkdownFiles();
  
  const errors = [];
  const warnings = [];
  
  // Build maps for quick lookup
  const metadataBySlug = new Map();
  const metadataByPath = new Map();
  
  metadata.forEach((entry, index) => {
    if (!entry.slug) {
      errors.push(`Metadata entry ${index} missing slug`);
      return;
    }
    
    if (metadataBySlug.has(entry.slug)) {
      errors.push(`Duplicate slug in metadata: ${entry.slug}`);
    }
    metadataBySlug.set(entry.slug, entry);
    
    if (entry.path) {
      metadataByPath.set(entry.path, entry);
    }
  });
  
  const mdFilesBySlug = new Map();
  const mdFilesByRelPath = new Map();
  
  mdFiles.forEach(file => {
    if (mdFilesBySlug.has(file.slug)) {
      errors.push(`Duplicate markdown slug: ${file.slug}`);
    }
    mdFilesBySlug.set(file.slug, file);
    mdFilesByRelPath.set(file.relative, file);
  });
  
  // Check 1: Every MD file has metadata
  console.log('✓ Checking markdown → metadata mapping...');
  mdFiles.forEach(file => {
    const meta = metadataBySlug.get(file.slug);
    if (!meta) {
      errors.push(`Markdown file has no metadata: ${file.relative}`);
    }
  });
  
  // Check 2: Every metadata entry has MD file
  console.log('✓ Checking metadata → markdown mapping...');
  metadata.forEach(entry => {
    if (!entry.slug) return; // Already flagged above
    
    const mdFile = mdFilesBySlug.get(entry.slug);
    if (!mdFile) {
      errors.push(`Metadata entry has no markdown file: slug="${entry.slug}"`);
    }
  });
  
  // Check 3: Validate required fields
  console.log('✓ Checking required metadata fields...');
  const requiredFields = ['title', 'slug', 'date', 'category', 'excerpt'];
  
  metadata.forEach((entry, index) => {
    requiredFields.forEach(field => {
      if (!entry[field] || entry[field] === '') {
        warnings.push(`Metadata entry "${entry.slug || index}" missing field: ${field}`);
      }
    });
    
    // Validate date format
    if (entry.date && !/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) {
      errors.push(`Invalid date format for "${entry.slug}": ${entry.date} (expected YYYY-MM-DD)`);
    }
  });
  
  // Check 4: Validate published status and URLs
  console.log('✓ Checking published entries have valid URLs...');
  metadata.forEach(entry => {
    if (entry.published === false) return; // Skip unpublished
    
    const expectedUrlPattern = `/blog/${entry.category}/${entry.slug}/`;
    if (entry.url && entry.url !== expectedUrlPattern) {
      warnings.push(`URL mismatch for "${entry.slug}": expected "${expectedUrlPattern}", got "${entry.url}"`);
    }
  });
  
  // Check 5: Category consistency
  console.log('✓ Checking category consistency...');
  const knownCategories = [
    'guides',
    'playbooks',
    'case-studies',
    'updates',
    'hub-guides',
    'migration-tips',
    'professional-playbooks',
    'student-playbooks',
    'business-playbooks',
    'policy-updates',
    'country-audits',
    'guides/business',
    'guides/mobility',
    'guides/study',
    'guides/work'
  ];
  
  metadata.forEach(entry => {
    const category = entry.category;
    if (category && !knownCategories.includes(category)) {
      // Check if it's a valid subcategory pattern like "guides—business"
      const normalizedCat = category.replace(/[—–-]/g, '/');
      if (!knownCategories.includes(normalizedCat)) {
        warnings.push(`Unknown category for "${entry.slug}": ${entry.category}`);
      }
    }
  });
  
  // Summary
  console.log('\n📊 Summary:');
  console.log(`  Markdown files: ${mdFiles.length}`);
  console.log(`  Metadata entries: ${metadata.length}`);
  console.log(`  Published entries: ${metadata.filter(e => e.published !== false).length}`);
  
  if (errors.length) {
    console.log(`\n❌ ${errors.length} error(s) found:\n`);
    errors.forEach(err => console.log(`  • ${err}`));
  }
  
  if (warnings.length) {
    console.log(`\n⚠️  ${warnings.length} warning(s):\n`);
    warnings.forEach(warn => console.log(`  • ${warn}`));
  }
  
  if (!errors.length && !warnings.length) {
    console.log('\n✅ All checks passed! Markdown files and metadata are in perfect parity.');
    process.exit(0);
  }
  
  if (errors.length) {
    console.log('\n❌ Validation failed due to errors.');
    process.exit(1);
  }
  
  console.log('\n⚠️  Validation passed with warnings.');
  process.exit(0);
}

// Run validation
validateParity();
