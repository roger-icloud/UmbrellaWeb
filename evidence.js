/* evidence.js — the diary writer (ADAPTIVE.md page three, 2026-12-19;
   refactored 2026-12-29: the diary is now THE record, not a stream
   beneath one — uw_guest and its judgements are gone).
   One door into the diary: a game calls UW.note(kind, fields) and
   nothing else touches the store. Entry kinds — asked, answered,
   refused, helped, passed, finished, settings. Every line gets the
   wall-clock time and which visit it belongs to; the rest is only
   what occurred — no empty boxes, no interpretation: raw fields
   only, judgements are derived by readers. The machine playing
   itself is never evidence (the spectator rule). */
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
