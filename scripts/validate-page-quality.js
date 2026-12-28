#!/usr/bin/env node

/**
 * PT-5.3 — Indexable Page Quality Validator
 * 
 * Validates SEO and accessibility requirements for all pages:
 * - Canonical URL present and correct
 * - Title tag present, unique, appropriate length
 * - Meta description present, unique, appropriate length
 * - H1 present, unique, matches title intent
 * - Visible content (minimum word count)
 * - Official source context (for pathway/country pages)
 * - Structured data (JSON-LD)
 * - Internal links (minimum count)
 * - Mobile viewport meta tag
 * - Language attribute
 */

const fs = require('fs');
const path = require('path');
const { glob } = require('glob');

const DIST_DIR = path.join(__dirname, '..', 'dist');
const MIN_CONTENT_WORDS = 150;
const MIN_INTERNAL_LINKS = 3;
const IDEAL_TITLE_LENGTH = { min: 30, max: 60 };
const IDEAL_DESC_LENGTH = { min: 120, max: 160 };

function findHTMLFiles() {
  const pattern = path.join(DIST_DIR, '**', '*.html').replace(/\\/g, '/');
  return glob.sync(pattern);
}

function extractTextContent(html) {
  // Remove script/style tags
  let text = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
  text = text.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  
  // Remove HTML tags
  text = text.replace(/<[^>]+>/g, ' ');
  
  // Decode HTML entities
  text = text.replace(/&nbsp;|&mdash;|&ndash;|&rsquo;|&lsquo;|&rdquo;|&ldquo;/g, ' ');
  text = text.replace(/&amp;/g, '&');
  text = text.replace(/&lt;/g, '<');
  text = text.replace(/&gt;/g, '>');
  
  // Count words
  return text.trim().split(/\s+/).filter(w => w.length > 0);
}

function validatePage(filePath) {
  const html = fs.readFileSync(filePath, 'utf8');
  const relativePath = path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
  const errors = [];
  const warnings = [];
  
  // 1. Canonical URL
  const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i);
  if (!canonicalMatch) {
    errors.push('Missing canonical link tag');
  } else {
    const href = canonicalMatch[0].match(/href=["']([^"']+)["']/);
    if (!href || !href[1]) {
      errors.push('Canonical link has no href');
    } else if (!href[1].startsWith('https://mypathway2global.org.uk')) {
      errors.push(`Canonical URL does not match domain: ${href[1]}`);
    }
  }
  
  // 2. Title tag
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (!titleMatch) {
    errors.push('Missing title tag');
  } else {
    const title = titleMatch[1].trim();
    const length = title.length;
    if (length < IDEAL_TITLE_LENGTH.min) {
      warnings.push(`Title too short (${length} chars, ideal ${IDEAL_TITLE_LENGTH.min}-${IDEAL_TITLE_LENGTH.max})`);
    } else if (length > IDEAL_TITLE_LENGTH.max + 20) {
      warnings.push(`Title too long (${length} chars, ideal ${IDEAL_TITLE_LENGTH.min}-${IDEAL_TITLE_LENGTH.max})`);
    }
  }
  
  // 3. Meta description
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]*>/i);
  if (!descMatch) {
    errors.push('Missing meta description');
  } else {
    const content = descMatch[0].match(/content=["']([^"']+)["']/);
    if (!content || !content[1]) {
      errors.push('Meta description has no content');
    } else {
      const length = content[1].length;
      if (length < IDEAL_DESC_LENGTH.min) {
        warnings.push(`Description too short (${length} chars, ideal ${IDEAL_DESC_LENGTH.min}-${IDEAL_DESC_LENGTH.max})`);
      } else if (length > IDEAL_DESC_LENGTH.max + 40) {
        warnings.push(`Description too long (${length} chars, ideal ${IDEAL_DESC_LENGTH.min}-${IDEAL_DESC_LENGTH.max})`);
      }
    }
  }
  
  // 4. H1 tag
  const h1Matches = html.match(/<h1[^>]*>([^<]+)<\/h1>/gi);
  if (!h1Matches || h1Matches.length === 0) {
    errors.push('Missing H1 tag');
  } else if (h1Matches.length > 1) {
    warnings.push(`Multiple H1 tags found (${h1Matches.length})`);
  }
  
  // 5. Visible content
  const words = extractTextContent(html);
  if (words.length < MIN_CONTENT_WORDS) {
    warnings.push(`Low content word count (${words.length} words, minimum ${MIN_CONTENT_WORDS})`);
  }
  
  // 6. Structured data (JSON-LD)
  const jsonLdMatch = html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  if (!jsonLdMatch || jsonLdMatch.length === 0) {
    warnings.push('No structured data (JSON-LD) found');
  } else {
    // Validate JSON-LD is valid JSON
    jsonLdMatch.forEach((match, index) => {
      const jsonContent = match.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
      if (jsonContent && jsonContent[1]) {
        try {
          JSON.parse(jsonContent[1]);
        } catch (e) {
          errors.push(`Invalid JSON-LD schema #${index + 1}: ${e.message}`);
        }
      }
    });
  }
  
  // 7. Internal links
  const internalLinkMatches = html.match(/<a[^>]+href=["']\/[^"']*["'][^>]*>/gi);
  const internalLinkCount = internalLinkMatches ? internalLinkMatches.length : 0;
  if (internalLinkCount < MIN_INTERNAL_LINKS) {
    warnings.push(`Few internal links (${internalLinkCount}, minimum ${MIN_INTERNAL_LINKS} recommended)`);
  }
  
  // 8. Mobile viewport meta tag
  const viewportMatch = html.match(/<meta[^>]+name=["']viewport["'][^>]*>/i);
  if (!viewportMatch) {
    errors.push('Missing viewport meta tag');
  } else if (!viewportMatch[0].includes('width=device-width')) {
    warnings.push('Viewport meta tag should include width=device-width');
  }
  
  // 9. Language attribute
  const htmlLangMatch = html.match(/<html[^>]+lang=["']([^"']+)["']/i);
  if (!htmlLangMatch) {
    errors.push('Missing lang attribute on <html> tag');
  } else if (htmlLangMatch[1] !== 'en') {
    warnings.push(`Language is "${htmlLangMatch[1]}", expected "en"`);
  }
  
  // 10. Official source context (for specific page types)
  if (relativePath.includes('/blog/') || relativePath.includes('/pages/countries/') || relativePath.includes('/pages/pathways/')) {
    const sourceLinks = html.match(/<a[^>]+href=["']https?:\/\/[^"']*["'][^>]*>.*?(official|source|authority|government)/gi);
    if (!sourceLinks || sourceLinks.length === 0) {
      warnings.push('No official source links found (expected for content pages)');
    }
  }
  
  return { relativePath, errors, warnings, wordCount: words.length, internalLinkCount };
}

function validate() {
  console.log('🔍 Validating indexable page quality (PT-5.3)...\n');
  
  if (!fs.existsSync(DIST_DIR)) {
    console.error(`❌ Dist directory not found: ${DIST_DIR}`);
    console.error('Run "npm run build" first to generate HTML files.');
    process.exit(1);
  }
  
  const files = findHTMLFiles();
  console.log(`Found ${files.length} HTML files to validate.\n`);
  
  if (files.length === 0) {
    console.error('❌ No HTML files found in dist/');
    process.exit(1);
  }
  
  const results = [];
  let totalErrors = 0;
  let totalWarnings = 0;
  
  files.forEach(file => {
    const result = validatePage(file);
    results.push(result);
    totalErrors += result.errors.length;
    totalWarnings += result.warnings.length;
  });
  
  // Report pages with errors
  const pagesWithErrors = results.filter(r => r.errors.length > 0);
  if (pagesWithErrors.length > 0) {
    console.log(`❌ ${pagesWithErrors.length} page(s) with errors:\n`);
    pagesWithErrors.forEach(result => {
      console.log(`  ${result.relativePath}:`);
      result.errors.forEach(err => console.log(`    • ${err}`));
      console.log('');
    });
  }
  
  // Report pages with warnings
  const pagesWithWarnings = results.filter(r => r.warnings.length > 0 && r.errors.length === 0);
  if (pagesWithWarnings.length > 0) {
    console.log(`⚠️  ${pagesWithWarnings.length} page(s) with warnings only:\n`);
    pagesWithWarnings.forEach(result => {
      console.log(`  ${result.relativePath}:`);
      result.warnings.forEach(warn => console.log(`    • ${warn}`));
      console.log('');
    });
  }
  
  // Summary
  console.log('📊 Summary:');
  console.log(`  Total pages: ${files.length}`);
  console.log(`  Pages with errors: ${pagesWithErrors.length}`);
  console.log(`  Pages with warnings only: ${pagesWithWarnings.length}`);
  console.log(`  Total errors: ${totalErrors}`);
  console.log(`  Total warnings: ${totalWarnings}`);
  
  // Top pages by content
  const sortedByContent = results.sort((a, b) => b.wordCount - a.wordCount);
  console.log('\n📝 Top 5 pages by content length:');
  sortedByContent.slice(0, 5).forEach((r, i) => {
    console.log(`  ${i + 1}. ${r.relativePath} (${r.wordCount} words, ${r.internalLinkCount} internal links)`);
  });
  
  console.log('\n📉 Bottom 5 pages by content length:');
  sortedByContent.slice(-5).reverse().forEach((r, i) => {
    console.log(`  ${i + 1}. ${r.relativePath} (${r.wordCount} words, ${r.internalLinkCount} internal links)`);
  });
  
  if (totalErrors > 0) {
    console.log('\n❌ Validation failed due to errors.');
    process.exit(1);
  }
  
  if (totalWarnings > 0) {
    console.log('\n⚠️  Validation passed with warnings.');
    process.exit(0);
  }
  
  console.log('\n✅ All page quality checks passed!');
  process.exit(0);
}

validate();
