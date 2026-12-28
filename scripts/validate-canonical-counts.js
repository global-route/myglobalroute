#!/usr/bin/env node

/**
 * PT-5.2 — Canonical Generated Counts Validator
 * 
 * Ensures all count tokens (%%countryCount%%, %%pathwayCount%%, etc.)
 * derive from a single canonical source and are used consistently.
 * 
 * Validates:
 * 1. All HTML files use product count tokens (no hard-coded numbers)
 * 2. Count values match data sources
 * 3. No token mismatches across files
 */

const fs = require('fs');
const path = require('path');
const { glob } = require('glob');

const DATA_DIR = path.join(__dirname, '..', 'src', 'data');
const DIST_DIR = path.join(__dirname, '..', 'dist');
const SRC_DIR = path.join(__dirname, '..', 'src');

// Canonical count tokens
const COUNT_TOKENS = [
  'countryCount',
  'pathwayCount',
  'publishablePathwayCount',
  'researchRequiredPathwayCount',
  'evidenceRecordCount',
  'articleCount',
  'occupationDemandRecordCount'
];

function getActualCounts() {
  const counts = {};
  
  // Countries
  const countriesPath = path.join(DATA_DIR, 'countries.json');
  if (fs.existsSync(countriesPath)) {
    const countries = JSON.parse(fs.readFileSync(countriesPath, 'utf8'));
    counts.countryCount = Array.isArray(countries.countries) ? countries.countries.length : 0;
  }
  
  // Pathways
  const pathwaysPath = path.join(DATA_DIR, 'pathways.json');
  if (fs.existsSync(pathwaysPath)) {
    const pathways = JSON.parse(fs.readFileSync(pathwaysPath, 'utf8'));
    if (Array.isArray(pathways.pathways)) {
      counts.pathwayCount = pathways.pathways.length;
      counts.publishablePathwayCount = pathways.pathways.filter(p => p.status === 'publishable').length;
      counts.researchRequiredPathwayCount = pathways.pathways.filter(p => p.status === 'research_required').length;
    }
  }
  
  // Evidence
  const evidencePath = path.join(DATA_DIR, 'evidence-counts.json');
  if (fs.existsSync(evidencePath)) {
    const evidence = JSON.parse(fs.readFileSync(evidencePath, 'utf8'));
    counts.evidenceRecordCount = evidence.total || 0;
  }
  
  // Articles (blog posts)
  const articlesPath = path.join(DATA_DIR, 'blog-posts.json');
  if (fs.existsSync(articlesPath)) {
    const articles = JSON.parse(fs.readFileSync(articlesPath, 'utf8'));
    counts.articleCount = Array.isArray(articles) ? articles.filter(a => a.published !== false).length : 0;
  }
  
  // Occupation demand
  const occupationPath = path.join(DATA_DIR, 'occupation-demand.json');
  if (fs.existsSync(occupationPath)) {
    const occupation = JSON.parse(fs.readFileSync(occupationPath, 'utf8'));
    counts.occupationDemandRecordCount = Array.isArray(occupation.records) ? occupation.records.length : 0;
  }
  
  return counts;
}

function scanHTMLForTokens(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const found = {};
  
  COUNT_TOKENS.forEach(token => {
    const pattern = new RegExp(`%%${token}%%`, 'g');
    const matches = content.match(pattern);
    if (matches) {
      found[token] = matches.length;
    }
  });
  
  return found;
}

function scanHTMLForHardcodedCounts(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const issues = [];
  
  // Look for suspicious patterns like "35 countries" or "75 pathways"
  const suspiciousPatterns = [
    /\b(\d{2,3})\s+(countries|pathways|articles|evidence records)/gi,
    /<span[^>]*>(\d{2,3})<\/span>\s*<span[^>]*>(countries|pathways|articles)/gi
  ];
  
  suspiciousPatterns.forEach(pattern => {
    let match;
    while ((match = pattern.exec(content)) !== null) {
      const number = parseInt(match[1]);
      const type = match[2];
      
      // Flag if number is suspiciously close to known counts
      if (number > 10 && number < 500) {
        issues.push({
          line: content.substring(0, match.index).split('\n').length,
          text: match[0],
          number,
          type
        });
      }
    }
  });
  
  return issues;
}

function validate() {
  console.log('🔍 Validating canonical count usage...\n');
  
  const actualCounts = getActualCounts();
  console.log('📊 Actual counts from data sources:');
  Object.entries(actualCounts).forEach(([key, value]) => {
    console.log(`  ${key}: ${value}`);
  });
  console.log('');
  
  const errors = [];
  const warnings = [];
  
  // Check source HTML templates for token usage
  const templateFiles = [
    path.join(SRC_DIR, 'index.html'),
    path.join(SRC_DIR, 'pages', 'about.html'),
    path.join(SRC_DIR, 'pages', 'faq.html'),
    path.join(SRC_DIR, 'pages', '404.html'),
    path.join(SRC_DIR, 'pages', 'find-mypathway.html')
  ];
  
  console.log('✓ Checking source templates for token usage...');
  templateFiles.forEach(file => {
    if (!fs.existsSync(file)) {
      warnings.push(`Template not found: ${path.relative(SRC_DIR, file)}`);
      return;
    }
    
    const tokens = scanHTMLForTokens(file);
    const filename = path.relative(SRC_DIR, file);
    
    if (Object.keys(tokens).length === 0) {
      warnings.push(`No count tokens found in ${filename}`);
    } else {
      console.log(`  ${filename}: ${Object.keys(tokens).join(', ')}`);
    }
    
    // Check for hardcoded numbers
    const hardcoded = scanHTMLForHardcodedCounts(file);
    if (hardcoded.length) {
      hardcoded.forEach(issue => {
        warnings.push(`Possible hardcoded count in ${filename}:${issue.line}: "${issue.text}"`);
      });
    }
  });
  
  // Check dist files if they exist (after build)
  if (fs.existsSync(DIST_DIR)) {
    console.log('\n✓ Checking built files for token replacement...');
    
    const distFiles = templateFiles.map(file => 
      path.join(DIST_DIR, path.relative(SRC_DIR, file))
    );
    
    distFiles.forEach(file => {
      if (!fs.existsSync(file)) return;
      
      const content = fs.readFileSync(file, 'utf8');
      const filename = path.relative(DIST_DIR, file);
      
      // Check if tokens were replaced
      COUNT_TOKENS.forEach(token => {
        const pattern = new RegExp(`%%${token}%%`, 'g');
        const unreplaced = content.match(pattern);
        
        if (unreplaced) {
          errors.push(`Unreplaced token %%${token}%% found in built file: ${filename}`);
        }
        
        // Try to extract replaced values
        const valuePattern = new RegExp(`<span[^>]*class="metric-number"[^>]*>(\\d+)</span>`, 'g');
        let match;
        while ((match = valuePattern.exec(content)) !== null) {
          const value = parseInt(match[1]);
          const expectedValue = actualCounts[token];
          
          if (expectedValue && Math.abs(value - expectedValue) > 5) {
            warnings.push(`Suspicious count value in ${filename}: ${value} (expected ≈${expectedValue} for ${token})`);
          }
        }
      });
    });
  }
  
  // Summary
  console.log('\n📊 Validation Summary:');
  
  if (errors.length) {
    console.log(`\n❌ ${errors.length} error(s):\n`);
    errors.forEach(err => console.log(`  • ${err}`));
  }
  
  if (warnings.length) {
    console.log(`\n⚠️  ${warnings.length} warning(s):\n`);
    warnings.forEach(warn => console.log(`  • ${warn}`));
  }
  
  if (!errors.length && !warnings.length) {
    console.log('\n✅ All canonical count checks passed!');
    process.exit(0);
  }
  
  if (errors.length) {
    console.log('\n❌ Validation failed.');
    process.exit(1);
  }
  
  console.log('\n⚠️  Validation passed with warnings.');
  process.exit(0);
}

validate();
