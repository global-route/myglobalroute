/* Adsterra native and social-bar placements — consent-aware. */
(function (root) {
  'use strict';

  const NATIVE_SCRIPT = 'https://bauval.org/21/7cf6f927186abea0c8c7cbcc8ccd4195d';
  const NATIVE_CONTAINER = 'container-7cf6f927186abea0c8c7cbcc8ccd4195d';
  const SOCIAL_BAR_SCRIPT = 'https://bauval.org/14/c86cb227133a9244abcced169d5dbf8f';
  // Smartlink is intentionally not activated automatically: Adsterra Smartlinks
  // require a deliberate user-facing link placement.
  const SMARTLINK_URL = 'https://araphn.org/4/3d445bf5453280793a68e94bed64b823';
  let loaded = false;

  function loadScript(src, dataset) {
    if (document.querySelector(`script[src="${src}"]`)) return;
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    Object.entries(dataset || {}).forEach(([key, value]) => {
      script.dataset[key] = value;
    });
    document.head.appendChild(script);
  }

  function mountNative() {
    if (document.getElementById(NATIVE_CONTAINER)) return;
    const host = document.querySelector('[data-ad-slot="ad_article_top"]')
      || document.querySelector('[data-ad-slot]');
    if (!host) return;
    loadScript(NATIVE_SCRIPT, { cfasync: 'false' });
    const container = document.createElement('div');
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
