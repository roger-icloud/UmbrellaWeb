/* settings.js — the one place rawness lives (Roger 2026-12-28).
   Every mechanism the games can offer is declared here by name;
   games read flags, they never carry their own on/off constants.
   This file IS the switchboard — to change the build, change these
   values, nowhere else.
   The diary stamps the settings in effect at each page load (and a
   change would stamp again), so every stretch of data carries the
   field-state it was measured under — Roger's reservation, built in:
   like is compared with like, differences are visible. */
(function () {
  'use strict';

  const SETTINGS = {
    /* offered assists — the machine nudges (all off in the raw build) */
    socketBreathe: false,   // puzzle: idle piece's home socket breathes
    earnedHalo:    false,   // tilt-snake: next ball glows after 4s wait
    riff:          false,   // twist + honeycomb: unchosen heads pulse
    chipSuggest:   false,   // warm "next table" ring on chips/heads
    /* the child's own tools (a hint in different clothes — off) */
    desklamp:      false,   // honeycomb: press-drag reveal circle
    /* field policy — which tables stand open */
    tableWindow:   'all',   // 'all' (raw) | 'school' (3+3 window, shelved)
    /* mechanisms that are ON — free landmarks and ball's own grammar */
    commence:      true,    // honeycomb: border on each run's first cell
    slopTax:       true,    // ball: post-refusal slowdown (ball exempt
                          // from raw — Roger 2026-12-27)
  };

  const SCHOOL = [2, 5, 10, 3, 4, 6, 8, 9, 7, 11, 12];

  /* which tables stand open. 'all' = every table, the raw build:
     the user self-selects difficulty. 'school' is shelved for when
     the family build returns — its window needs a count of clean
     rounds, which is a derived view over the diary, not yet built */
  function avail() {
    if (SETTINGS.tableWindow === 'school')
      return { active: SCHOOL.slice(0, 3), topped: [], reach: [] };
    return { active: SCHOOL.slice(), topped: [], reach: [] };
  }

  window.UWS = { SETTINGS, SCHOOL, avail };

  /* stamp the field-state into the diary so every stretch of data
     carries the settings it was measured under */
  if (window.UW && UW.note)
    UW.note('settings', Object.assign({}, SETTINGS));
})();
