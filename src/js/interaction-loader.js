(function (root) {
  'use strict';

  function loadAfterInteraction(doc, win, src) {
    if (!doc || !win || !src) return;

    var script = null;
    var events = ['pointerdown', 'keydown', 'touchstart'];

    function load() {
      if (script) return;
      events.forEach(function (eventName) {
        win.removeEventListener(eventName, load);
      });

      script = doc.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = function () {
        win.dispatchEvent(new win.Event('mp2g:related-content-loaded'));
      };
      doc.head.appendChild(script);
    }

    events.forEach(function (eventName) {
      win.addEventListener(eventName, load, {
        once: true,
        passive: eventName !== 'keydown'
      });
    });
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = loadAfterInteraction;
  }

  var currentScript = root.document && root.document.currentScript;
  if (currentScript && currentScript.dataset.src) {
    loadAfterInteraction(root.document, root, currentScript.dataset.src);
  }
})(typeof window !== 'undefined' ? window : globalThis);
