/**
 * Monetag adapter — consent-aware, mirrors admob-loader.js pattern.
 *
 * Zones active:
 *   MultiTag (auto-serves best format): 12486902–12486905 via quge5.com/88/tag.min.js
 *   In-Page Push standalone:  12486955  nap5k.com
 *   Vignette Banner standalone: 12486956  n6wxm.com
 *   OnClick standalone:       12486949  al5sm.com
 *   Push SW:                  12486905  sw.js
 */
(function (root) {
  'use strict';

  const MULTITAG_SRC  = 'https://quge5.com/88/tag.min.js';
  const MULTITAG_ZONE = '323892';

  const INPAGE_SRC    = 'https://nap5k.com/tag.min.js';
  const INPAGE_ZONE   = '12486955';

  const VIGNETTE_SRC  = 'https://n6wxm.com/vignette.min.js';
  const VIGNETTE_ZONE = '12486956';

  const ONCLICK_ZONE  = '12486949';
  const ONCLICK_SRC   = 'https://al5sm.com/tag.min.js';

  const AD_SLOTS = new Set([
    'ad_article_top', 'ad_article_mid', 'ad_article_end',
    'ad_country_mid', 'ad_pathway_after_core',
    'ad_calculator_result', 'ad_homepage_secondary'
  ]);

  let loaded = false;

  function loadAll() {
    if (loaded) return;
    loaded = true;

    // MultiTag — auto-serves highest-paying format per visitor
    const mt = document.createElement('script');
    mt.src = MULTITAG_SRC;
    mt.dataset.zone = MULTITAG_ZONE;
    mt.async = true;
    mt.dataset.cfasync = 'false';
    document.head.appendChild(mt);

    // In-Page Push
    (function(s) {
      s.dataset.zone = INPAGE_ZONE;
      s.src = INPAGE_SRC;
    })([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')));

    // Vignette Banner
    (function(s) {
      s.dataset.zone = VIGNETTE_ZONE;
      s.src = VIGNETTE_SRC;
    })([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')));

    // OnClick (Popunder)
    (function(s) {
      s.dataset.zone = ONCLICK_ZONE;
      s.src = ONCLICK_SRC;
    })([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')));
  }

  const adapter = {
    mount(host, { slotId }) {
      if (!AD_SLOTS.has(slotId)) return false;
      loadAll();
      return true;
    }
  };

  function init() {
    const M = root.GlobalRoute?.Monetization;
    if (!M) return;
    const analytics = root.GlobalRoute?.Analytics;
    const consentGranted = analytics?.getAdvertisingConsentState?.() === 'granted';
    if (!consentGranted) return;
    M.setAdProvider(adapter);
    M.mountSlots({ consentGranted: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  root.addEventListener('gr:consent:advertising:granted', init);

  root.GlobalRoute = root.GlobalRoute || {};
  root.GlobalRoute.MonetagAdapter = Object.freeze(adapter);
})(typeof window !== 'undefined' ? window : globalThis);
