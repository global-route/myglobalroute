#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Configuration
const CHANGELOG_DATA_DIR = path.join(__dirname, '..', 'CHANGELOG_DATA');
const OUTPUT_FILE = path.join(__dirname, '..', 'CHANGELOG.md');

// Helper function to read JSON file
function readJSONFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error.message);
    return null;
  }
}

// Generate changelog header
function generateHeader() {
  const date = new Date().toISOString().split('T')[0];
  return `# Changelog

Dates reflect repository commits; a changelog entry is not release approval.

Generated from CHANGELOG_DATA/*.json files on ${date}.

---

`;
}

// Generate features section
function generateFeaturesSection(features) {
  if (!features || !features.features) return '';

  let output = '## Platform Features\n\n';
  
  // Group by category
  const byCategory = {};
  features.features.forEach(feature => {
    const category = feature.category || 'other';
    if (!byCategory[category]) byCategory[category] = [];
    byCategory[category].push(feature);
  });

  // Core tools first
  const categories = ['core_tool', 'reference', 'content', 'ui', 'platform', 'accessibility', 'infrastructure'];
  
  categories.forEach(category => {
    if (byCategory[category]) {
      output += `### ${category.replace('_', ' ').toUpperCase()}\n\n`;
      
      byCategory[category].forEach(feature => {
        output += `- **${feature.name}** (${feature.status.toUpperCase()})`;
        if (feature.versionAdded) {
          output += ` — added ${feature.versionAdded}`;
        }
        output += `\n  ${feature.description}\n`;
      });
      
      output += '\n';
    }
  });

  return output;
}

// Generate phases section
function generatePhasesSection(phases) {
  if (!phases || !phases.phases) return '';

  let output = '## Development Phases\n\n';
  output += '| Phase | Name | Status | Completed |\n';
  output += '|-------|------|--------|-----------|\n';
  
  phases.phases.forEach(phase => {
    output += `| ${phase.id} | ${phase.name} | ${phase.status.toUpperCase()} | ${phase.completedDate} |\n`;
  });
  
  output += '\n';
  return output;
}

// Generate owner actions section
function generateOwnerActionsSection(actions) {
  if (!actions || !actions.ownerActions) return '';

  const blockedActions = actions.ownerActions.filter(action => action.status === 'blocked');
  if (blockedActions.length === 0) return '';

  let output = '## Owner Actions (Blocked)\n\n';
  output += '| ID | Task | Category |\n';
  output += '|----|------|----------|\n';
  
  blockedActions.forEach(action => {
    output += `| ${action.id} | ${action.task} | ${action.category} |\n`;
  });
  
  output += '\n';
  return output;
}

// Generate data model section
function generateDataModelSection(model) {
  if (!model || !model.modelChanges) return '';

  let output = '## Data Model Changes\n\n';
  output += '| Field | Type | Added | Scope |\n';
  output += '|-------|------|-------|-------|\n';
  
  model.modelChanges.forEach(change => {
    output += `| ${change.field} | ${change.type} | ${change.versionAdded} | ${change.scope} |\n`;
  });
  
  output += '\n';
  return output;
}

// Generate infrastructure section
function generateInfrastructureSection(infra) {
  if (!infra || !infra.infrastructure) return '';

  let output = '## Infrastructure\n\n';
  output += '| Component | Status | Deployed | Description |\n';
  output += '|-----------|--------|----------|-------------|\n';
  
  infra.infrastructure.forEach(item => {
    output += `| ${item.component} | ${item.status} | ${item.deployed || 'N/A'} | ${item.description} |\n`;
  });
  
  output += '\n';
  return output;
}

// Generate content summary
function generateContentSummary(content) {
  if (!content || !content.contentSummary) return '';

  let output = '## Content Summary\n\n';
  output += `**Total Posts:** ${content.contentSummary.totalPosts}\n`;
  output += `**Date Range:** ${content.contentSummary.publishDateRange}\n\n`;
  
  if (content.categories) {
    output += '### Categories\n\n';
    content.categories.forEach(cat => {
      output += `- **${cat.category}** (${cat.count}): ${cat.description}\n`;
    });
  }
  
  output += '\n';
  return output;
}

// Generate recent fixes section
function generateRecentFixes(fixes) {
  if (!fixes || !fixes.fixes) return '';

  // Get recent fixes (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const recentFixes = fixes.fixes.filter(fix => {
    if (!fix.date) return false;
    const fixDate = new Date(fix.date);
    return fixDate >= thirtyDaysAgo;
  });

  if (recentFixes.length === 0) return '';

  let output = '## Recent Bug Fixes (Last 30 Days)\n\n';
  recentFixes.forEach(fix => {
    output += `- **${fix.date}** (${fix.category}): ${fix.description}\n`;
  });
  
  output += '\n';
  return output;
}

// Main function
function generateChangelog() {
  console.log('Generating CHANGELOG.md from CHANGELOG_DATA...');
  
  // Read all JSON files
  const features = readJSONFile(path.join(CHANGELOG_DATA_DIR, 'features.json'));
  const phases = readJSONFile(path.join(CHANGELOG_DATA_DIR, 'phases.json'));
  const model = readJSONFile(path.join(CHANGELOG_DATA_DIR, 'data-model.json'));
  const infrastructure = readJSONFile(path.join(CHANGELOG_DATA_DIR, 'infrastructure.json'));
  const fixes = readJSONFile(path.join(CHANGELOG_DATA_DIR, 'bug-fixes.json'));
  const content = readJSONFile(path.join(CHANGELOG_DATA_DIR, 'content-posts.json'));
  const ownerActions = readJSONFile(path.join(CHANGELOG_DATA_DIR, 'owner-actions.json'));
  const integrations = readJSONFile(path.join(CHANGELOG_DATA_DIR, 'integrations.json'));

  // Build the changelog
  let changelog = generateHeader();
  changelog += generateFeaturesSection(features);
  changelog += generatePhasesSection(phases);
  changelog += generateDataModelSection(model);
  changelog += generateInfrastructureSection(infrastructure);
  changelog += generateContentSummary(content);
  changelog += generateRecentFixes(fixes);
  changelog += generateOwnerActionsSection(ownerActions);

  // Add integrations section
  if (integrations && integrations.integrations) {
    changelog += '## Integrations\n\n';
    integrations.integrations.forEach(integration => {
      changelog += `- **${integration.name}** (${integration.status.toUpperCase()}): ${integration.details}\n`;
    });
    changelog += '\n';
  }

  // Write the changelog
  fs.writeFileSync(OUTPUT_FILE, changelog);
  console.log(`✅ CHANGELOG.md generated successfully (${changelog.length} bytes)`);
  console.log(`📊 Summary: ${features?.features?.length || 0} features, ${phases?.phases?.length || 0} phases, ${content?.contentSummary?.totalPosts || 0} posts`);
}

// Run if called directly
if (require.main === module) {
  generateChangelog();
}

module.exports = { generateChangelog };
