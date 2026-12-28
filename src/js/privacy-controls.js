/**
 * PT-6.2 — Data Minimization: Privacy Controls
 * 
 * Provides user-facing controls for managing stored profile data:
 * - Clear all profile data
 * - View what's stored
 * - Auto-expiry after 30 days of inactivity
 */

(function() {
  'use strict';
  
  const PROFILE_KEYS = [
    'mp2g_fmp_inputs',      // Find MyPathway form state
    'mp2g_wizard_state',    // Visa Wizard state
    'mp2g_waa_state'        // Work Abroad Agent state
  ];
  
  const CACHE_KEYS = [
    'goif_pathways_v1'      // Pathway cache (24h TTL already)
  ];
  
  const CONSENT_KEYS = [
    'globalroute.analyticsConsent',
    'globalroute.advertisingConsent'
  ];
  
  const EXPIRY_DAYS = 30;
  const EXPIRY_KEY_SUFFIX = '_lastUsed';
  
  /**
   * Mark profile data as recently used
   */
  function touchProfileData(key) {
    try {
      const expiryKey = key + EXPIRY_KEY_SUFFIX;
      window.localStorage.setItem(expiryKey, Date.now().toString());
    } catch (e) {
      // Storage blocked or full
    }
  }
  
  /**
   * Check if profile data has expired (>30 days since last use)
   */
  function isExpired(key) {
    try {
      const expiryKey = key + EXPIRY_KEY_SUFFIX;
      const lastUsed = window.localStorage.getItem(expiryKey);
      
      if (!lastUsed) {
        // No expiry timestamp - check if data exists
        const data = window.localStorage.getItem(key);
        if (data) {
          // Data exists but no timestamp - set it now (migration)
          touchProfileData(key);
          return false;
        }
        return true; // No data, no timestamp
      }
      
      const lastUsedTime = parseInt(lastUsed, 10);
      const now = Date.now();
      const daysSinceLastUse = (now - lastUsedTime) / (1000 * 60 * 60 * 24);
      
      return daysSinceLastUse > EXPIRY_DAYS;
    } catch (e) {
      return false; // If we can't check, assume not expired
    }
  }
  
  /**
   * Remove expired profile data automatically
   */
  function cleanExpiredData() {
    PROFILE_KEYS.forEach(key => {
      if (isExpired(key)) {
        try {
          window.localStorage.removeItem(key);
          window.localStorage.removeItem(key + EXPIRY_KEY_SUFFIX);
          console.log(`[Privacy] Removed expired profile data: ${key}`);
        } catch (e) {
          // Ignore errors
        }
      }
    });
  }
  
  /**
   * Clear all profile data (user-initiated)
   */
  function clearAllProfileData() {
    let cleared = 0;
    
    PROFILE_KEYS.forEach(key => {
      try {
        window.localStorage.removeItem(key);
        window.localStorage.removeItem(key + EXPIRY_KEY_SUFFIX);
        cleared++;
      } catch (e) {
        // Ignore errors
      }
    });
    
    return cleared;
  }
  
  /**
   * Get summary of stored data (for privacy dashboard)
   */
  function getStorageSummary() {
    const summary = {
      profile: [],
      cache: [],
      consent: []
    };
    
    PROFILE_KEYS.forEach(key => {
      try {
        const data = window.localStorage.getItem(key);
        if (data) {
          const expiryKey = key + EXPIRY_KEY_SUFFIX;
          const lastUsed = window.localStorage.getItem(expiryKey);
          const lastUsedDate = lastUsed ? new Date(parseInt(lastUsed, 10)) : null;
          const daysUntilExpiry = lastUsed 
            ? Math.max(0, EXPIRY_DAYS - ((Date.now() - parseInt(lastUsed, 10)) / (1000 * 60 * 60 * 24)))
            : EXPIRY_DAYS;
          
          summary.profile.push({
            key,
            size: data.length,
            lastUsed: lastUsedDate,
            daysUntilExpiry: Math.round(daysUntilExpiry),
            expired: isExpired(key)
          });
        }
      } catch (e) {
        // Ignore errors
      }
    });
    
    CACHE_KEYS.forEach(key => {
      try {
        const data = window.localStorage.getItem(key);
        if (data) {
          summary.cache.push({ key, size: data.length });
        }
      } catch (e) {
        // Ignore errors
      }
    });
    
    CONSENT_KEYS.forEach(key => {
      try {
        const value = window.localStorage.getItem(key);
        if (value) {
          summary.consent.push({ key, value });
        }
      } catch (e) {
        // Ignore errors
      }
    });
    
    return summary;
  }
  
  /**
   * Render privacy control panel
   */
  function renderPrivacyPanel() {
    const panel = document.getElementById('privacy-controls-panel');
    if (!panel) return;
    
    const summary = getStorageSummary();
    
    let html = '<div class="privacy-panel-content">';
    html += '<h3>Your Stored Data</h3>';
    
    if (summary.profile.length === 0) {
      html += '<p class="privacy-no-data">No profile data stored.</p>';
    } else {
      html += '<div class="privacy-section">';
      html += '<h4>Profile Data (expires after 30 days)</h4>';
      html += '<ul class="privacy-data-list">';
      summary.profile.forEach(item => {
        const label = item.key.replace('mp2g_', '').replace('_', ' ');
        const status = item.expired ? ' <span class="privacy-expired">(expired)</span>' : ` (expires in ${item.daysUntilExpiry} days)`;
        html += `<li>${label} &mdash; ${item.size} bytes${status}</li>`;
      });
      html += '</ul>';
      html += '</div>';
    }
    
    if (summary.cache.length > 0) {
      html += '<div class="privacy-section">';
      html += '<h4>Cache (expires automatically)</h4>';
      html += '<ul class="privacy-data-list">';
      summary.cache.forEach(item => {
        const label = item.key.replace('goif_', '').replace('_', ' ');
        html += `<li>${label} &mdash; ${item.size} bytes</li>`;
      });
      html += '</ul>';
      html += '</div>';
    }
    
    if (summary.consent.length > 0) {
      html += '<div class="privacy-section">';
      html += '<h4>Consent Preferences</h4>';
      html += '<ul class="privacy-data-list">';
      summary.consent.forEach(item => {
        const label = item.key.replace('globalroute.', '').replace('Consent', '');
        html += `<li>${label}: ${item.value}</li>`;
      });
      html += '</ul>';
      html += '</div>';
    }
    
    html += '<div class="privacy-actions">';
    if (summary.profile.length > 0) {
      html += '<button type="button" id="clear-profile-data-btn" class="btn btn-secondary">Clear All Profile Data</button>';
    }
    html += '<p class="privacy-note">Profile data is stored locally in your browser. It is never transmitted to our servers. Consent preferences control analytics and advertising only.</p>';
    html += '</div>';
    html += '</div>';
    
    panel.innerHTML = html;
    
    // Wire clear button
    const clearBtn = document.getElementById('clear-profile-data-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        const confirmed = confirm('Clear all saved form data? This will remove your saved inputs from Find MyPathway, Visa Wizard, and Work Abroad Agent. Consent preferences will not be affected.');
        if (confirmed) {
          const count = clearAllProfileData();
          alert(`Cleared ${count} saved form(s).`);
          renderPrivacyPanel(); // Re-render
        }
      });
    }
  }
  
  /**
   * Initialize privacy controls
   */
  function init() {
    // Clean expired data on page load
    cleanExpiredData();
    
    // Touch profile data when user interacts with forms
    // (This extends the expiry by 30 days)
    document.addEventListener('change', (e) => {
      const form = e.target.closest('form');
      if (!form) return;
      
      // Find MyPathway
      if (form.id === 'route-form' || form.id === 'filter-panel') {
        touchProfileData('mp2g_fmp_inputs');
      }
      
      // Visa Wizard (detect by step class)
      if (form.closest('.wizard-step')) {
        touchProfileData('mp2g_wizard_state');
      }
      
      // Work Abroad Agent (detect by step class)
      if (form.closest('.waa-step')) {
        touchProfileData('mp2g_waa_state');
      }
    });
    
    // Render privacy panel if it exists on page
    if (document.getElementById('privacy-controls-panel')) {
      renderPrivacyPanel();
    }
  }
  
  // Export to GlobalRoute namespace
  if (typeof window.GlobalRoute === 'undefined') {
    window.GlobalRoute = {};
  }
  
  window.GlobalRoute.PrivacyControls = {
    init,
    clearAllProfileData,
    getStorageSummary,
    touchProfileData,
    cleanExpiredData
  };
  
  // Auto-init on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
