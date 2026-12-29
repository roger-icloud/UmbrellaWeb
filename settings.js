/* settings.js — the one place the field-state lives (Roger 2026-12-28;
   stripped 2026-12-29: no hints, no window, no progression — the
   offers are all eleven tables and the assists are in git history).
   The diary stamps the settings in effect at each page load, so every
   stretch of data carries the field-state it was measured under —
   Roger's reservation: like is compared with like, differences are
   visible. When the family build returns, mechanisms are designed
   against the diary, not resurrected wholesale. */
(function () {
  'use strict';

  const SETTINGS = {
    commence: true,   // honeycomb: border on each run's first cell
    slopTax:  true,   // ball: post-refusal slowdown (ball exempt from
                      // the assists question — its own grammar)
  };

  const SCHOOL = [2, 5, 10, 3, 4, 6, 8, 9, 7, 11, 12];

  window.UWS = { SETTINGS, SCHOOL };

  /* stamp the field-state into the diary so every stretch of data
     carries the settings it was measured under */
  if (window.UW && UW.note)
    UW.note('settings', Object.assign({}, SETTINGS));
})();
