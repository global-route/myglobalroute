/**
 * Adsterra adapter — disabled during Google AdSense policy review.
 *
 * Native ads and social bar scripts are intentionally paused to comply with
 * Google Better Ads Standards and prevent provider conflicts with AdSense.
 */
(function (root) {
  'use strict';

  const adapter = Object.freeze({
    mount() {
      return false;
    }
  });

  root.GlobalRoute = root.GlobalRoute || {};
  root.GlobalRoute.AdsterraAdapter = adapter;
    container.id = NATIVE_CONTAINER;
    host.hidden = false;
    host.replaceChildren(container);
  }

  function init() {
    const analytics = root.GlobalRoute?.Analytics;
    if (analytics?.getAdvertisingConsentState?.() !== 'granted') return;
    if (loaded) return;
    loaded = true;
    mountNative();
    loadScript(SOCIAL_BAR_SCRIPT, { cfasync: 'false' });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  root.addEventListener('gr:consent:advertising:granted', init);
})(typeof window !== 'undefined' ? window : globalThis);
