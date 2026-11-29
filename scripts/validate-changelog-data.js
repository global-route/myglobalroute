#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const CHANGELOG_DATA_DIR = path.join(__dirname, '..', 'CHANGELOG_DATA');

// Schema validation rules
const SCHEMAS = {
  'features.json': {
    requiredFields: ['features'],
    featureRequiredFields: ['id', 'name', 'category', 'status', 'description']
  },
  'phases.json': {
    requiredFields: ['phases'],
    phaseRequiredFields: ['id', 'name', 'status']
  },
  'data-model.json': {
    requiredFields: ['modelChanges'],
    changeRequiredFields: ['field', 'type', 'scope', 'description']
  },
  'infrastructure.json': {
    requiredFields: ['infrastructure'],
    infraRequiredFields: ['component', 'status', 'description']
  },
  'bug-fixes.json': {
    requiredFields: ['fixes'],
    fixRequiredFields: ['id', 'category', 'description']
  },
  'content-posts.json': {
    requiredFields: ['contentSummary', 'categories'],
    summaryRequiredFields: ['totalPosts']
  },
  'owner-actions.json': {
    requiredFields: ['ownerActions'],
    actionRequiredFields: ['id', 'task', 'status']
  },
  'integrations.json': {
    requiredFields: ['integrations'],
    integrationRequiredFields: ['name', 'type', 'status']
  }
};

function readJSONFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    console.error(`❌ Error reading ${filePath}:`, error.message);
    return null;
  }
}

function validateFile(filename) {
  const filePath = path.join(CHANGELOG_DATA_DIR, filename);
  const data = readJSONFile(filePath);
  
  if (!data) {
    console.log(`❌ ${filename}: Failed to read/parse JSON`);
    return false;
  }

  const schema = SCHEMAS[filename];
  if (!schema) {
    console.log(`⚠️ ${filename}: No schema defined, skipping validation`);
    return true;
  }

  let isValid = true;
  
  // Check required top-level fields
  schema.requiredFields.forEach(field => {
    if (!data[field]) {
      console.log(`❌ ${filename}: Missing required field "${field}"`);
      isValid = false;
    }
  });

  // Validate array items if they exist
  if (data[schema.requiredFields[0]] && Array.isArray(data[schema.requiredFields[0]])) {
    const items = data[schema.requiredFields[0]];
    const itemRequiredFields = schema.featureRequiredFields || 
                               schema.phaseRequiredFields || 
                               schema.changeRequiredFields ||
                               schema.infraRequiredFields ||
                               schema.fixRequiredFields ||
                               schema.actionRequiredFields ||
                               schema.integrationRequiredFields;

    if (itemRequiredFields) {
      items.forEach((item, index) => {
        itemRequiredFields.forEach(field => {
          if (!item[field]) {
            console.log(`❌ ${filename}: Item ${index} missing required field "${field}"`);
            isValid = false;
          }
        });
      });
    }
  }

  if (isValid) {
    console.log(`✅ ${filename}: Valid`);
  }
  
  return isValid;
}

function checkAllFilesExist() {
  const requiredFiles = Object.keys(SCHEMAS);
  const existingFiles = fs.readdirSync(CHANGELOG_DATA_DIR);
  
  let allExist = true;
  
  requiredFiles.forEach(file => {
    if (!existingFiles.includes(file)) {
      console.log(`❌ Missing file: ${file}`);
      allExist = false;
    }
  });

  return allExist;
}

function main() {
  console.log('🔍 Validating CHANGELOG_DATA files...\n');
  
  // Check all required files exist
  const filesExist = checkAllFilesExist();
  if (!filesExist) {
    console.log('\n❌ Some required files are missing');
    process.exit(1);
  }

  // Validate each file
  let allValid = true;
  Object.keys(SCHEMAS).forEach(filename => {
    if (!validateFile(filename)) {
      allValid = false;
    }
  });

  console.log('\n' + '='.repeat(50));
  
  if (allValid) {
    console.log('✅ All CHANGELOG_DATA files are valid');
    console.log('\nTo generate CHANGELOG.md:');
    console.log('  npm run changelog:generate');
    console.log('\nTo check current state:');
    console.log('  npm run changelog:check');
  } else {
    console.log('❌ Validation failed');
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { validateFile, checkAllFilesExist };
