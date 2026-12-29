/**
 * PT-2.3 & PT-2.6 — Route Engine Safety Improvements
 * 
 * Implements:
 * - PT-2.3: Unknown nationality fails closed
 * - PT-2.6: Separate suitability from eligibility
 * 
 * These functions enhance route-engine.js without breaking existing behavior.
 */

(function(root) {
  'use strict';
  
  /**
   * PT-2.3: Unknown Nationality Fail-Closed
   * 
   * Ensures that if nationality eligibility is unknown or passport is not explicitly allowed,
   * the pathway is NOT recommended or is clearly flagged as "unverified".
   * 
   * @param {Object} pathway - Pathway object
   * @param {string} passportCountry - User's passport country code
   * @returns {Object} { canRecommend: boolean, nationalityStatus: string, reason: string }
   */
  function evaluateNationalityStrict(pathway, passportCountry) {
    const ne = pathway.nationalityEligibility;
    
    // No eligibility data = unknown = DO NOT RECOMMEND
    if (!ne || !passportCountry) {
      return {
        canRecommend: false,
        nationalityStatus: 'unknown',
        reason: 'Nationality eligibility has not been verified for this pathway. Confirm eligibility with the official source before applying.'
      };
    }
    
    const scope = ne.scope || 'unknown';
    const passport = String(passportCountry).toUpperCase();
    
    // Explicit "all" = safe to recommend
    if (scope === 'all') {
      return {
        canRecommend: true,
        nationalityStatus: 'eligible',
        reason: 'Open to all nationalities (verified).'
      };
    }
    
    // Allowlist: only recommend if passport is explicitly listed
    if (scope === 'allowlist') {
      const allowed = (ne.eligiblePassports || []).map(p => p.toUpperCase());
      
      if (!allowed.includes(passport)) {
        return {
          canRecommend: false,
          nationalityStatus: 'ineligible',
          reason: `${passport} passport is not on the verified eligible-country list for this programme.`
        };
      }
      
      // Check for conditions
      const cond = (ne.conditions || []).find(c => c.passport === passport || c.passport === 'all');
      if (cond) {
        return {
          canRecommend: true,
          nationalityStatus: 'conditional',
          reason: cond.note || 'Additional conditions apply to your passport.'
        };
      }
      
      return {
        canRecommend: true,
        nationalityStatus: 'eligible',
        reason: 'Your passport is on the verified eligible list.'
      };
    }
    
    // Blocklist: recommend if NOT blocked
    if (scope === 'blocklist') {
      const blocked = (ne.excludedPassports || []).map(p => p.toUpperCase());
      
      if (blocked.includes(passport)) {
        return {
          canRecommend: false,
          nationalityStatus: 'ineligible',
          reason: `${passport} passport is explicitly excluded from this programme.`
        };
      }
      
      return {
        canRecommend: true,
        nationalityStatus: 'eligible',
        reason: 'Your passport is not on the exclusion list (verified).'
      };
    }
    
    // Unknown scope = DO NOT RECOMMEND
    return {
      canRecommend: false,
      nationalityStatus: 'unknown',
      reason: 'Nationality eligibility scope not declared. Verify with the official source.'
    };
  }
  
  /**
   * PT-2.6: Separate Suitability from Eligibility
   * 
   * Eligibility = meets mandatory requirements (legal/financial/qualification minimums)
   * Suitability = fits applicant's goals, timeline, strengths (but may still be eligible)
   * 
   * @param {Object} pathway - Pathway object
   * @param {Object} profile - Applicant profile
   * @param {Object} countries - Countries data
   * @returns {Object} { eligibility, suitability }
   */
  function evaluatePathwaySuitability(pathway, profile, countries) {
    const eligibility = {
      status: 'unknown',  // 'eligible', 'ineligible', 'unknown'
      reasons: [],
      blockers: [],
      unknowns: []
    };
    
    const suitability = {
      score: 0,          // 0-100
      factors: [],
      warnings: []
    };
    
    // 1. Nationality Eligibility (PT-2.3)
    const nationalityCheck = evaluateNationalityStrict(pathway, profile.passportCountry);
    
    if (nationalityCheck.nationalityStatus === 'ineligible') {
      eligibility.status = 'ineligible';
      eligibility.blockers.push(nationalityCheck.reason);
      return { eligibility, suitability }; // Stop here, pathway is ineligible
    }
    
    if (nationalityCheck.nationalityStatus === 'unknown') {
      eligibility.unknowns.push(nationalityCheck.reason);
    } else if (nationalityCheck.nationalityStatus === 'eligible') {
      eligibility.reasons.push(nationalityCheck.reason);
    } else if (nationalityCheck.nationalityStatus === 'conditional') {
      eligibility.reasons.push(nationalityCheck.reason);
      suitability.warnings.push(nationalityCheck.reason);
    }
    
    // 2. Financial Eligibility
    const reqs = Array.isArray(pathway.requirements) ? pathway.requirements : [];
    const minFunds = reqs.find(r => r.field === 'minimum_funds' && r.kind === 'money');
    
    if (minFunds && profile.budget !== undefined && profile.budget !== null) {
      // For simplicity, assume USD comparison (PT-2.5 handles currency properly)
      const required = Number(minFunds.value) || 0;
      const available = Number(profile.budget) || 0;
      
      if (available < required) {
        eligibility.status = 'ineligible';
        eligibility.blockers.push(`Minimum funds required: ${minFunds.currency || 'USD'} ${required}. Your stated budget is below this threshold.`);
        return { eligibility, suitability };
      } else {
        eligibility.reasons.push(`Financial requirement met (${minFunds.currency || 'USD'} ${required}).`);
        
        // Suitability: how comfortable is the budget?
        const buffer = (available - required) / required;
        if (buffer > 0.5) {
          suitability.score += 20;
          suitability.factors.push('Strong financial buffer (50%+ above minimum).');
        } else if (buffer > 0.2) {
          suitability.score += 10;
          suitability.factors.push('Adequate financial buffer (20%+ above minimum).');
        } else {
          suitability.warnings.push('Budget is close to minimum requirement. Consider adding buffer for unexpected costs.');
        }
      }
    } else if (minFunds) {
      eligibility.unknowns.push(`Financial eligibility unknown: minimum funds ${minFunds.currency || 'USD'} ${minFunds.value} required, but your budget not provided.`);
    }
    
    // 3. Experience/Qualification Requirements
    const minExp = reqs.find(r => r.field === 'minimum_experience_years' && r.kind === 'number');
    if (minExp && profile.experienceYears !== undefined) {
      const required = Number(minExp.value) || 0;
      const actual = Number(profile.experienceYears) || 0;
      
      if (actual < required) {
        eligibility.status = 'ineligible';
        eligibility.blockers.push(`Minimum ${required} years of experience required.`);
        return { eligibility, suitability };
      } else {
        eligibility.reasons.push(`Experience requirement met (${required}+ years).`);
        
        // Suitability: extra experience is an advantage
        if (actual >= required * 1.5) {
          suitability.score += 15;
          suitability.factors.push('Well above minimum experience requirement.');
        }
      }
    } else if (minExp) {
      eligibility.unknowns.push(`Experience requirement: ${minExp.value}+ years required, but your experience not provided.`);
    }
    
    // 4. Goal Alignment (Suitability, not Eligibility)
    if (profile.goal && pathway.type) {
      if (profile.goal === pathway.type || profile.goal === 'any') {
        suitability.score += 30;
        suitability.factors.push(`Pathway type (${pathway.type}) matches your goal.`);
      } else {
        suitability.score -= 20;
        suitability.warnings.push(`Pathway is for ${pathway.type}, but your goal is ${profile.goal}.`);
      }
    }
    
    // 5. Timeline Suitability
    if (pathway.processingTime && profile.targetDate) {
      // Parse processing time (e.g., "6-12 months")
      const months = pathway.processingTime.match(/\d+/g);
      if (months && months.length > 0) {
        const maxProcessing = Math.max(...months.map(Number));
        const targetMs = new Date(profile.targetDate).getTime();
        const nowMs = Date.now();
        const availableMonths = (targetMs - nowMs) / (1000 * 60 * 60 * 24 * 30);
        
        if (availableMonths < maxProcessing) {
          suitability.warnings.push(`Processing time (${maxProcessing} months) may exceed your target timeline.`);
        } else if (availableMonths >= maxProcessing * 1.5) {
          suitability.score += 10;
          suitability.factors.push('Comfortable timeline for processing.');
        }
      }
    }
    
    // 6. Family Size Suitability
    if (profile.familySize && profile.familySize > 1) {
      const familyFunds = reqs.find(r => r.conditions && r.conditions.familySize === profile.familySize);
      if (familyFunds) {
        suitability.factors.push(`Pathway has specific guidance for family size ${profile.familySize}.`);
      } else {
        suitability.warnings.push(`Pathway requirements may not explicitly cover family size ${profile.familySize}. Verify requirements for dependents.`);
      }
    }
    
    // Final eligibility determination
    if (eligibility.blockers.length > 0) {
      eligibility.status = 'ineligible';
    } else if (eligibility.unknowns.length > 0) {
      eligibility.status = 'unknown';
    } else if (eligibility.reasons.length > 0) {
      eligibility.status = 'eligible';
    }
    
    // Clamp suitability score
    suitability.score = Math.max(0, Math.min(100, suitability.score));
    
    return { eligibility, suitability };
  }
  
  /**
   * Generate human-readable explanation for why pathway was/wasn't recommended
   */
  function explainRecommendation(pathway, profile, evaluation) {
    const { eligibility, suitability } = evaluation;
    
    let explanation = '';
    
    if (eligibility.status === 'ineligible') {
      explanation = `**Not Eligible:** ${eligibility.blockers.join(' ')}`;
    } else if (eligibility.status === 'unknown') {
      explanation = `**Eligibility Unverified:** ${eligibility.unknowns.join(' ')} `;
      explanation += 'Review the official source to confirm your eligibility.';
    } else if (eligibility.status === 'eligible') {
      explanation = `**Eligible:** ${eligibility.reasons.join(' ')} `;
      
      if (suitability.score >= 70) {
        explanation += `**High Suitability (${suitability.score}/100):** ${suitability.factors.join(' ')}`;
      } else if (suitability.score >= 40) {
        explanation += `**Moderate Suitability (${suitability.score}/100):** ${suitability.factors.join(' ')}`;
        if (suitability.warnings.length) {
          explanation += ` Note: ${suitability.warnings.join(' ')}`;
        }
      } else {
        explanation += `**Lower Suitability (${suitability.score}/100):** While you meet the minimum requirements, ${suitability.warnings.join(' ')}`;
      }
    }
    
    return explanation;
  }
  
  // Export to GlobalRoute namespace
  if (typeof window.GlobalRoute === 'undefined') {
    window.GlobalRoute = {};
  }
  
  window.GlobalRoute.RouteEngineSafety = {
    evaluateNationalityStrict,
    evaluatePathwaySuitability,
    explainRecommendation
  };
  
  // Also export for Node.js
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      evaluateNationalityStrict,
      evaluatePathwaySuitability,
      explainRecommendation
    };
  }
  
})(typeof window !== 'undefined' ? window : this);
