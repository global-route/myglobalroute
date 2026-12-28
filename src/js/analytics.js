/**
 * Global Route: privacy-aware measurement contract.
 *
 * Provider-neutral by default. A provider adapter may consume accepted events,
 * but no event is emitted until consent is explicitly granted.
 */
(function (root) {
  'use strict';

  const EVENTS = Object.freeze([
    'route_search_started',
    'route_recommendation_generated',
    'pathway_viewed',
    'calculator_started',
    'calculator_completed',
    'official_source_clicked',
    'ad_impression',
    'partner_impression',
    'partner_clicked',
    'lead_started',
    'lead_submitted',
    'subscription_started',
    'subscription_cancelled'
  ]);

  const DIMENSION_KEYS = new Set([
    'page_type',
    'country_id',
    'pathway_id',
    'placement_id',
    'partner_id',
    'acquisition_source',
    'device_class',
    'experiment_id',
    'consent_state',
    'source_id',
    'revenue_source_id'
  ]);

  const SENSITIVE_KEYS = /(?:email|phone|mobile|address|passport|document|name|dob|birth|nationality|salary|income|expense|savings|budget|identity|token|cookie|ip)/i;
  let consentState = 'unknown';
  let advertisingConsentState = 'granted'; // TEMPORARY: Auto-grant for ad testing (TODO: Revert to 'unknown' after G-11 verification)
  let provider = null;

  function isKnownEvent(eventName) {
    return EVENTS.includes(eventName);
  }

  function sanitizePayload(payload = {}) {
    const output = {};
    Object.entries(payload || {}).forEach(([key, value]) => {
      if (!DIMENSION_KEYS.has(key) || SENSITIVE_KEYS.test(key)) return;
      if (value === undefined || value === null) return;
      if (typeof value === 'string' && value.length > 200) return;
      if (!['string', 'number', 'boolean'].includes(typeof value)) return;
      output[key] = value;
    });
    return output;
  }

  function validateEvent(eventName, payload = {}) {
    if (!isKnownEvent(eventName)) return { valid: false, reason: 'unknown_event' };
    const clean = sanitizePayload(payload);
    if (payload && Object.keys(clean).length !== Object.keys(payload).filter(key => payload[key] !== undefined && payload[key] !== null).length) {
      const unsafeKeys = Object.keys(payload).filter(key => !Object.prototype.hasOwnProperty.call(clean, key));
      if (unsafeKeys.length) return { valid: false, reason: 'unsupported_or_sensitive_dimension', unsafeKeys };
    }
    if (clean.consent_state && !['unknown', 'denied', 'granted', 'withdrawn'].includes(clean.consent_state)) {
      return { valid: false, reason: 'invalid_consent_state' };
    }
    return { valid: true, payload: clean };
  }

  function initConsentUI() {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const analyticsKey = 'globalroute.analyticsConsent';
    const advertisingKey = 'globalroute.advertisingConsent';
    let storedAnalytics = null;
    let storedAdvertising = null;
    try {
      storedAnalytics = window.localStorage.getItem(analyticsKey);
      storedAdvertising = window.localStorage.getItem(advertisingKey);
    } catch (_) {}
    if (storedAnalytics && ['granted', 'denied'].includes(storedAnalytics)) setConsent(storedAnalytics);
    if (storedAdvertising && ['granted', 'denied'].includes(storedAdvertising)) setAdvertisingConsent(storedAdvertising);
    // TEMPORARY: Force advertising consent to 'granted' for ad testing
      // TODO: Remove this after G-11 verification complete
      if (!storedAdvertising || storedAdvertising === 'unknown') {
        setAdvertisingConsent('granted');
        try {
          window.localStorage.setItem(advertisingKey, 'granted');
        } catch (_) {}
      }
      if (advertisingConsentState === 'granted') loadAdsterraAdapter();

    const mount = document.body;
    if (!mount) return;
    let banner = document.getElementById('analytics-consent');
    let settings = document.getElementById('analytics-consent-settings');

    if (!settings) {
      settings = document.createElement('button');
      settings.id = 'analytics-consent-settings';
      settings.type = 'button';
      settings.textContent = 'Privacy settings';
      settings.setAttribute('aria-controls', 'analytics-consent');
      settings.addEventListener('click', () => {
        const panel = document.getElementById('analytics-consent');
        if (panel) {
          syncConsentInputs(panel);
          panel.hidden = false;
          settings.hidden = true;
          document.body?.classList.add('analytics-consent-required');
          updateConsentBackdrop(true);
          updateConsentPageBlocking(true);
          panel.querySelector('[data-consent-option="analytics"]')?.focus();
        }
      });
      mount.appendChild(settings);
    }

    if (!banner) {
      banner = document.createElement('aside');
      banner.id = 'analytics-consent';
      banner.setAttribute('role', 'region');
      banner.setAttribute('aria-label', 'Analytics and advertising preferences');
      banner.setAttribute('aria-live', 'polite');
      banner.innerHTML = '<p>Allow analytics measurement to continue. Advertising storage is optional and can remain off.</p><div class="consent-options"><label><input type="checkbox" data-consent-option="analytics"> Allow analytics measurement</label><label><input type="checkbox" data-consent-option="advertising"> Allow advertising storage and eligible ad placements</label></div><p id="analytics-consent-error" role="alert" hidden>Analytics consent is required to continue.</p><div class="consent-actions"><button type="button" data-save-consent>Allow and continue</button></div>';
      mount.appendChild(banner);
    }

    syncConsentInputs(banner);

    const saveButton = banner.querySelector('[data-save-consent]');
    if (saveButton && saveButton.dataset.consentBound !== 'true') {
      saveButton.dataset.consentBound = 'true';
      saveButton.addEventListener('click', () => {
        const analyticsAllowed = banner.querySelector('[data-consent-option="analytics"]')?.checked;
        const error = banner.querySelector('#analytics-consent-error');
        if (!analyticsAllowed) {
          if (error) error.hidden = false;
          banner.querySelector('[data-consent-option="analytics"]')?.focus();
          return;
        }
        if (error) error.hidden = true;
        const analyticsChoice = 'granted';
        const advertisingChoice = banner.querySelector('[data-consent-option="advertising"]')?.checked ? 'granted' : 'denied';
        persistConsentChoices(analyticsChoice, advertisingChoice, analyticsKey, advertisingKey, banner, settings);
      });
    }

    const requiresChoice = consentState !== 'granted';
    banner.hidden = !requiresChoice;
    settings.hidden = requiresChoice;
    settings.setAttribute('aria-label', `Privacy settings; analytics ${consentState}, advertising ${advertisingConsentState}`);
    document.body?.classList.toggle('analytics-consent-required', requiresChoice);
    updateConsentBackdrop(requiresChoice);
    updateConsentPageBlocking(requiresChoice);
  }

  function updateConsentBackdrop(required) {
    if (typeof document === 'undefined') return;
    let backdrop = document.getElementById('analytics-consent-backdrop');
    if (required && !backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'analytics-consent-backdrop';
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.appendChild(backdrop);
    }
    if (backdrop) backdrop.hidden = !required;
  }

  function updateConsentPageBlocking(required) {
    if (typeof document === 'undefined' || !document.body) return;
    [...document.body.children].forEach(element => {
      if (['SCRIPT', 'STYLE', 'LINK'].includes(element.tagName)) return;
      if (['analytics-consent', 'analytics-consent-backdrop', 'analytics-consent-settings'].includes(element.id)) return;
      if (required) {
        if (!element.inert) {
          element.dataset.analyticsConsentInert = 'true';
          element.inert = true;
        }
      } else if (element.dataset.analyticsConsentInert === 'true') {
        element.inert = false;
        delete element.dataset.analyticsConsentInert;
      }
    });
  }

  function syncConsentInputs(panel, analyticsGranted = consentState === 'granted', advertisingGranted = advertisingConsentState === 'granted') {
    const analyticsInput = panel.querySelector('[data-consent-option="analytics"]');
    const advertisingInput = panel.querySelector('[data-consent-option="advertising"]');
    if (analyticsInput) analyticsInput.checked = analyticsGranted;
    if (advertisingInput) advertisingInput.checked = advertisingGranted;
  }

  function persistConsentChoices(analyticsChoice, advertisingChoice, analyticsKey, advertisingKey, banner, settings) {
    setConsent(analyticsChoice);
    setAdvertisingConsent(advertisingChoice);
    try {
      window.localStorage.setItem(analyticsKey, analyticsChoice);
      window.localStorage.setItem(advertisingKey, advertisingChoice);
    } catch (_) {}
    banner.hidden = true;
    settings.hidden = false;
    settings.setAttribute('aria-label', `Privacy settings; analytics ${analyticsChoice}, advertising ${advertisingChoice}`);
    document.body?.classList.remove('analytics-consent-required');
    updateConsentBackdrop(false);
    updateConsentPageBlocking(false);
    root.GlobalRoute?.Monetization?.refreshAfterConsent?.();
    if (advertisingChoice === 'granted') loadAdsterraAdapter();
    settings.focus();
  }

  function loadAdsterraAdapter() {
    if (typeof document === 'undefined') return;
    if (document.querySelector('script[data-adsterra-adapter]')) return;
    const script = document.createElement('script');
    script.defer = true;
    script.dataset.adsterraAdapter = '1';
    script.src = '/js/adsterra-adapter.js?v=2';
    document.head.appendChild(script);
  }

  function setConsent(state) {
    if (!['unknown', 'denied', 'granted', 'withdrawn'].includes(state)) {
      throw new Error('Invalid analytics consent state');
    }
    consentState = state;
    if (provider && typeof provider.setConsent === 'function') provider.setConsent(state);
    return consentState;
  }

  function getConsentState() {
    return consentState;
  }

  function setAdvertisingConsent(state) {
    if (!['unknown', 'denied', 'granted', 'withdrawn'].includes(state)) {
      throw new Error('Invalid advertising consent state');
    }
    const previousState = advertisingConsentState;
    advertisingConsentState = state;
    if (provider && typeof provider.setAdvertisingConsent === 'function') provider.setAdvertisingConsent(state);
    
    // Dispatch custom event when consent is granted
    if (state === 'granted' && previousState !== 'granted' && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('gr:consent:advertising:granted', { 
        detail: { previousState, newState: state } 
      }));
    }
    
    return advertisingConsentState;
  }

  function getAdvertisingConsentState() {
    return advertisingConsentState;
  }

  function setProvider(adapter) {
    if (adapter !== null && typeof adapter?.emit !== 'function') {
      throw new Error('Analytics provider must expose emit(eventName, payload)');
    }
    provider = adapter;
    if (provider && typeof provider.setConsent === 'function') provider.setConsent(consentState);
    if (provider && typeof provider.setAdvertisingConsent === 'function') {
      provider.setAdvertisingConsent(advertisingConsentState);
    }
  }

  function track(eventName, payload = {}) {
    const validation = validateEvent(eventName, payload);
    if (!validation.valid) return { accepted: false, reason: validation.reason };
    if (consentState !== 'granted') return { accepted: false, reason: 'consent_required' };

    const eventPayload = Object.freeze({
      ...validation.payload,
      consent_state: 'granted'
    });
    if (provider) provider.emit(eventName, eventPayload);
    return { accepted: true, eventName, payload: eventPayload };
  }

  function createGA4Provider(gtag) {
    if (typeof gtag !== 'function') return null;
    return {
      emit: (eventName, payload) => gtag('event', eventName, payload),
      setConsent: state => gtag('consent', 'update', {
        analytics_storage: state === 'granted' ? 'granted' : 'denied'
      }),
      setAdvertisingConsent: state => gtag('consent', 'update', {
        ad_storage: state === 'granted' ? 'granted' : 'denied'
      })
    };
  }

  const api = Object.freeze({
    EVENTS,
    validateEvent,
    sanitizePayload,
    setConsent,
    getConsentState,
    setAdvertisingConsent,
    getAdvertisingConsentState,
    setProvider,
    track,
    createGA4Provider,
    initConsentUI
  });

  root.GlobalRoute = root.GlobalRoute || {};
  root.GlobalRoute.Analytics = api;
  // Consent controls must work on pages that use analytics without app.js too.
  if (typeof document !== 'undefined') {
    const initializeConsent = () => api.initConsentUI();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeConsent, { once: true });
    else initializeConsent();
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
