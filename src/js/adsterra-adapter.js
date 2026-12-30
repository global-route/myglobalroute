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
})(typeof window !== 'undefined' ? window : globalThis);
