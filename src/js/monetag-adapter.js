/**
 * Monetag adapter — disabled during Google AdSense policy review.
 *
 * Popunder (OnClick), Vignette Banner, In-Page Push, and MultiTag scripts are
 * intentionally paused to comply with Google Better Ads Standards and prevent
 * provider conflicts with GlobalRoute.Monetization.setAdProvider().
 */
(function (root) {
  'use strict';

  const adapter = Object.freeze({
    mount() {
      return false;
    }
  });

  root.GlobalRoute = root.GlobalRoute || {};
  root.GlobalRoute.MonetagAdapter = adapter;
})(typeof window !== 'undefined' ? window : globalThis);
