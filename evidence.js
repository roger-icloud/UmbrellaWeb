/* evidence.js — the diary writer (ADAPTIVE.md page three, 2026-12-19;
   refactored 2026-12-29: the diary is now THE record, not a stream
   beneath one — uw_guest and its judgements are gone).
   One door into the diary: a game calls UW.note(kind, fields) and
   nothing else touches the store. Entry kinds — asked, answered,
   refused, helped, passed, finished, settings. Every line gets the
   wall-clock time and which visit it belongs to; the rest is only
   what occurred — no empty boxes, no interpretation: raw fields
   only, judgements are derived by readers. The machine playing
   itself is never evidence (the spectator rule).

   ms — one clock, per-game meanings (Roger 2026-12-28). Every game's
   ms starts from the same anchor in spirit: "your turn again". What
   fills the interval differs because the acts differ — compare ms
   within a game freely, across games only knowing what fills it:
     puzzle    carry time  — piece spawned → dropped home (the haul
                           across the board is inside it)
     snake     errand      — last ball collected → this one collected
                           (work out what comes next, find it, steer)
     twist     tap rhythm  — previous tap → this tap (eyes run ahead;
                           400ms means the decision was already made)
     honeycomb find gap    — previous find → this find (hunt + tap)
     ball      the shot    — ball dealt → sunk (aim + steer + wall
                           travel — mostly physics, not thinking)
     patterns  answer gap  — previous tap → this tap on the square
     skier     answer gap  — previous gate → this gate's answer
   Within a finished line, ms is simply the round's duration. */
(function () {
  'use strict';
  const KEY = 'uw-diary';
  const KEEP = 1500;            /* the diary keeps its newest N lines —
      it is this term's exercise book, not the archive; the summary
      is what lasts */
  const SPECTATOR = /[?&](demo|play)=1/.test(location.search);

  let mem = null;
  function load() {
    if (mem) return mem;
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || '[]');
      mem = Array.isArray(d) ? d : [];
    } catch (e) { mem = []; }
    return mem;
  }
  /* cross-tab invalidation — the same zombie-record fix as guest.js:
     a wipe in a reader tab must reach open game tabs */
  window.addEventListener('storage', e => {
    if (e.key === KEY) mem = null;
  });
  /* …and the same on waking. A suspended tab can miss the storage
     event entirely (iOS drops events to frozen tabs); without this a
     clear made while the game slept is resurrected whole the next
     time it notes — the "won't clear" report (Roger, 2026-12-30) */
  const invalidate = () => { mem = null; };
  document.addEventListener('visibilitychange',
    () => { if (!document.hidden) invalidate(); });
  window.addEventListener('pageshow', invalidate);
  window.addEventListener('focus', invalidate);

  /* a visit = one tab's sitting: stamped once, so "same session"
     can be read off the diary without inventing session machinery */
  let visit = 'x';
  try {
    visit = sessionStorage.getItem('uw-visit') || '';
    if (!visit) {
      visit = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
      sessionStorage.setItem('uw-visit', visit);
    }
  } catch (e) { /* storage denied — lines still write, visit just reads 'x' */ }

  function note(kind, fields) {
    /* the URL gate covers attract loops (?demo=1/?play=1); pages with
       an INTERNAL demo (the puzzle's one-time opening) raise
       window.UW_SPECTATOR while the machine performs — same rule:
       a machine playing itself is never evidence */
    if (SPECTATOR || window.UW_SPECTATOR) return;
    const e = Object.assign({ v: kind, at: Date.now(), s: visit }, fields || {});
    const d = load();
    d.push(e);
    try { localStorage.setItem(KEY, JSON.stringify(d.slice(-KEEP))); } catch (_) {}
    return e;
  }

  window.UW = window.UW || {};
  UW.note = note;
})();
