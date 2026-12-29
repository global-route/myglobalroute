/**
 * PT-2.1 — Shared Applicant Profile Contract
 * 
 * Canonical schema used by Finder, Wizard, Calculator, and Work Abroad Agent.
 * Ensures consistency across all tools and route engine.
 */

(function(root) {
  'use strict';
  
  /**
   * Applicant Profile Schema
   * 
   * All fields are optional unless marked REQUIRED.
   * Unknown/missing values should remain null/undefined, not defaulted to zero or false.
   */
  const PROFILE_SCHEMA = {
    // Identity & Background
    passportCountry: { type: 'string', required: true, description: 'ISO 3166-1 alpha-2 country code (e.g., "NG")' },
    nationality: { type: 'string', required: false, description: 'Nationality if different from passport country' },
    age: { type: 'number', required: false, description: 'Age in years', min: 0, max: 120 },
    
    // Goals & Intent
    goal: { type: 'string', required: true, description: 'Primary intent', enum: ['work', 'study', 'business', 'any'] },
    purpose: { type: 'string', required: false, description: 'Specific purpose (nomad, tourist, etc.)' },
    destinationCountry: { type: 'string', required: false, description: 'Target country ISO code or "any"' },
    
    // Current Status
    currentVisa: { type: 'string', required: false, description: 'Current visa/residence status', enum: ['none', 'student', 'tourist', 'work', 'residence'] },
    currentLocation: { type: 'string', required: false, description: 'Current country of residence' },
    
    // Financial
    budget: { type: 'number', required: false, description: 'Available savings/funds in USD', min: 0 },
    budgetCurrency: { type: 'string', required: false, description: 'Currency of budget if not USD' },
    monthlyIncome: { type: 'number', required: false, description: 'Monthly income in stated currency', min: 0 },
    incomeCurrency: { type: 'string', required: false, description: 'Currency of income (default USD)' },
    monthlyExpenses: { type: 'number', required: false, description: 'Monthly expenses in stated currency', min: 0 },
    
    // Family
    familySize: { type: 'number', required: false, description: 'Total family members including applicant', min: 1, default: 1 },
    dependents: { type: 'number', required: false, description: 'Number of dependents', min: 0 },
    
    // Professional
    occupation: { type: 'string', required: false, description: 'Occupation or field' },
    experienceYears: { type: 'number', required: false, description: 'Years of relevant work experience', min: 0 },
    hasJobOffer: { type: 'string', required: false, description: 'Confirmed job offer status', enum: ['yes', 'no', 'unknown'] },
    hasSponsorship: { type: 'string', required: false, description: 'Employer sponsorship status', enum: ['yes', 'no', 'unknown'] },
    
    // Education
    educationLevel: { type: 'string', required: false, description: 'Highest education level', enum: ['high_school', 'bachelors', 'masters', 'doctorate', 'other'] },
    hasAdmissionOffer: { type: 'string', required: false, description: 'University admission status', enum: ['yes', 'no', 'unknown'] },
    
    // Qualifications
    hasQualification: { type: 'boolean', required: false, description: 'Has relevant professional qualification' },
    qualificationLevel: { type: 'string', required: false, description: 'Qualification level if applicable' },
    
    // Timeline
    applicationDate: { type: 'string', required: false, description: 'Planned application date (ISO 8601)' },
    targetDate: { type: 'string', required: false, description: 'Desired move date (ISO 8601)' },
    
    // Filters (UI-specific, not used by route engine)
    region: { type: 'string', required: false, description: 'Preferred region filter' },
    asymmetry: { type: 'string', required: false, description: 'Specific pathway type filter (pr-route, tier_1_funded, etc.)' }
  };
  
  /**
   * Validate a profile object against the schema
   * @param {Object} profile - Profile object to validate
   * @returns {Object} { valid: boolean, errors: string[], warnings: string[] }
   */
  function validateProfile(profile) {
    const errors = [];
    const warnings = [];
    
    if (!profile || typeof profile !== 'object') {
      return { valid: false, errors: ['Profile must be an object'], warnings: [] };
    }
    
    // Check required fields
    Object.entries(PROFILE_SCHEMA).forEach(([field, schema]) => {
      if (schema.required) {
        const value = profile[field];
        if (value === undefined || value === null || value === '') {
          errors.push(`Required field missing: ${field}`);
        }
      }
    });
    
    // Type validation
    Object.entries(profile).forEach(([field, value]) => {
      const schema = PROFILE_SCHEMA[field];
      
      // Skip null/undefined (they're valid for optional fields)
      if (value === null || value === undefined || value === '') return;
      
      if (!schema) {
        warnings.push(`Unknown field: ${field} (not in schema)`);
        return;
      }
      
      // Type checking
      if (schema.type === 'number') {
        const num = Number(value);
        if (!Number.isFinite(num)) {
          errors.push(`${field} must be a number, got: ${typeof value}`);
        } else {
          if (schema.min !== undefined && num < schema.min) {
            errors.push(`${field} must be >= ${schema.min}`);
          }
          if (schema.max !== undefined && num > schema.max) {
            errors.push(`${field} must be <= ${schema.max}`);
          }
        }
      }
      
      if (schema.type === 'string') {
        if (typeof value !== 'string') {
          errors.push(`${field} must be a string, got: ${typeof value}`);
        } else if (schema.enum && !schema.enum.includes(value)) {
          errors.push(`${field} must be one of: ${schema.enum.join(', ')}`);
        }
      }
      
      if (schema.type === 'boolean') {
        if (typeof value !== 'boolean') {
          errors.push(`${field} must be a boolean, got: ${typeof value}`);
        }
      }
    });
    
    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }
  
  /**
   * Create a clean profile with defaults applied
   * @param {Object} input - Raw input object
   * @returns {Object} Sanitized profile
   */
  function createProfile(input = {}) {
    const profile = {};
    
    Object.entries(PROFILE_SCHEMA).forEach(([field, schema]) => {
      const value = input[field];
      
      // Apply defaults for missing values
      if (value === undefined || value === null || value === '') {
        if (schema.default !== undefined) {
          profile[field] = schema.default;
        }
        // Otherwise leave as undefined (don't force null/zero/false)
        return;
      }
      
      // Type coercion
      if (schema.type === 'number') {
        const num = Number(value);
        profile[field] = Number.isFinite(num) ? num : undefined;
      } else if (schema.type === 'string') {
        profile[field] = String(value).trim();
      } else if (schema.type === 'boolean') {
        profile[field] = Boolean(value);
      } else {
        profile[field] = value;
      }
    });
    
    return profile;
  }
  
  /**
   * Check if profile has sufficient data for route matching
   * @param {Object} profile - Profile object
   * @returns {Object} { sufficient: boolean, missing: string[] }
   */
  function checkProfileCompleteness(profile) {
    const missing = [];
    
    // Core requirements for meaningful route matching
    const coreFields = ['passportCountry', 'goal'];
    
    coreFields.forEach(field => {
      const value = profile[field];
      if (!value || value === '' || value === 'any') {
        missing.push(field);
      }
    });
    
    return {
      sufficient: missing.length === 0,
      missing
    };
  }
  
  /**
   * Get human-readable field labels
   */
  const FIELD_LABELS = {
    passportCountry: 'Passport/Nationality',
    age: 'Age',
    goal: 'Migration Goal',
    purpose: 'Specific Purpose',
    destinationCountry: 'Target Country',
    currentVisa: 'Current Visa Status',
    budget: 'Available Budget',
    monthlyIncome: 'Monthly Income',
    familySize: 'Family Size',
    occupation: 'Occupation',
    experienceYears: 'Work Experience',
    hasJobOffer: 'Job Offer',
    hasSponsorship: 'Employer Sponsorship',
    educationLevel: 'Education Level',
    hasAdmissionOffer: 'Admission Offer'
  };
  
  // Export to GlobalRoute namespace
  if (typeof window.GlobalRoute === 'undefined') {
    window.GlobalRoute = {};
  }
  
  window.GlobalRoute.ApplicantProfile = {
    SCHEMA: PROFILE_SCHEMA,
    FIELD_LABELS,
    validate: validateProfile,
    create: createProfile,
    checkCompleteness: checkProfileCompleteness
  };
  
  // Also export for Node.js (for tests)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      PROFILE_SCHEMA,
      FIELD_LABELS,
      validateProfile,
      createProfile,
      checkProfileCompleteness
    };
  }
  
})(typeof window !== 'undefined' ? window : this);
