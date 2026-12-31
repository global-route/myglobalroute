/* AdSense adapter — wires Google AdSense into GlobalRoute.Monetization */
(function () {
  'use strict';

  const PUBLISHER_ID = 'ca-pub-8077583188666813';

  // Populate these only from numeric ad-slot IDs created in the AdSense dashboard.
  // Empty values deliberately prevent invalid/non-numeric ad requests.
  const AD_UNIT_MAP = Object.freeze({
    ad_article_top: '7764467887',
    ad_article_mid: '5666642958',
    ad_article_end: '1667688191',
    ad_country_mid: '',
    ad_pathway_after_core: '',
    ad_calculator_result: '',
    ad_homepage_secondary: ''
  });

  // Load the AdSense script once, async, after consent check
  function loadScript() {
    if (document.querySelector('script[data-adsense]')) return;
    const s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUBLISHER_ID}`;
    s.dataset.adsense = '1';
    document.head.appendChild(s);
  }

  // Adapter: mount() is called by monetization.js mountSlots() for each visible slot
  const adsenseAdapter = {
    mount(host, { slotId }) {
      const numericSlotId = AD_UNIT_MAP[slotId];
      if (!/^\d{10,}$/.test(numericSlotId || '')) return false;
      // Clear any previous content
      host.replaceChildren();
      loadScript();
      const ins = document.createElement('ins');
      ins.className = 'adsbygoogle';
      ins.style.display = 'block';
      ins.dataset.adClient = PUBLISHER_ID;
      ins.dataset.adSlot = numericSlotId;
      ins.dataset.adFormat = 'auto';
      ins.dataset.fullWidthResponsive = 'true';
      host.appendChild(ins);
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) { /* script not yet loaded — AdSense queues the push */ }
      return true;
    }
  };

  function init() {
    const M = window.GlobalRoute?.Monetization;
    if (!M) return;
    const analytics = window.GlobalRoute?.Analytics;
    const consentGranted = analytics?.getAdvertisingConsentState?.() === 'granted';
    if (!consentGranted) return;
    M.setAdProvider(adsenseAdapter);
    M.mountSlots({ consentGranted: true });
  }

  // Run after consent may have been set (analytics.js fires consent events)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Also re-run if consent is granted after page load
  window.addEventListener('gr:consent:advertising:granted', init);
})();
