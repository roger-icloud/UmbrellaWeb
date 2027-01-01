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

  /* ---------- derived view: practice weights (2026-12-31) ----------
     UW.weights() — a reader, not a record: per CELL (table,
     multiplicand — 't:m' keys), how much extra exercise a fact
     deserves, recomputed from the diary on every call. Cells are
     the 12×12 grid's own census: commutative twins stay distinct
     because to the learner they often ARE different facts — the
     data itself settles the point (Roger 2026-12-31).
     Scoring (the DATA-MAP convention): an answered line is a clean
     touch when first:true, flawed when first:false; refused and
     helped lines count against the value handled (n in its own
     table t). A touch that lands on no cell (a value divisible by
     no offered table, e.g. 132 on a [2,4,8] board) is off-map.
     Weight is 1 with no evidence and rises toward 1+W_SPAN as a
     well-evidenced cell stays flawed — little evidence, little say. */
  const W_WIN = 10;        // per-cell window of newest touches
  const W_FULL = 6;        // the gate: touches before a verdict is heard
  const W_SPAN = 2;        // a fully-evidenced weak cell draws ×3
  const TRUST_SPAN = 1;    // touches over which the trusted voice
                         // fades in after the gate: 1 = arrives whole
                         // (the loud step, for development); raise it
                         // toward W_WIN-W_FULL+1 for the quiet ramp
                         // once the principles are proved (Roger,
                         // option D, 2026-01-01)
  /* the shared census: every diary line lands on a cell or off the
     map — the one place the scoring convention lives */
  function census(entries) {
    const cells = {};      // 't:m' -> [1 clean | 0 flawed, ...]
    const mark = (t, m, clean) => {
      if (t >= 2 && t <= 12 && m >= 1 && m <= 12 && m === (m | 0))
        (cells[t + ':' + m] || (cells[t + ':' + m] = [])).push(clean);
    };
    for (const e of (entries || load())) {
      if (e.v === 'answered' && typeof e.t === 'number')
        mark(e.t, typeof e.slot === 'number' ? e.slot : e.n / e.t,
             e.first === false ? 0 : 1);
      else if (e.v === 'refused' || e.v === 'helped') {
        /* twist names the wanted cells directly ('t:m' keys): the
           tried value may belong to no offered table, so the amber
           lands on the fact the seat was waiting for */
        if (Array.isArray(e.wantCells)) {
          for (const k of e.wantCells) {
            const p = String(k).split(':');
            mark(+p[0], +p[1], 0);
          }
          continue;
        }
        const ts = Array.isArray(e.t) ? e.t : [e.t];
        for (const t of ts)
          if (typeof t === 'number' && typeof e.n === 'number' &&
              e.n % t === 0)
            mark(t, e.n / t, 0);
      }
    }
    return cells;
  }
  /* UW.cells() — the map's raw material: per cell {c, f} clean and
     flawed touch counts over the window (for the diagonal split and
     the provisional numeral) */
  function cells(entries) {
    const raw = census(entries), out = {};
    for (const k of Object.keys(raw)) {
      const t = raw[k].slice(-W_WIN);
      let c = 0;
      for (const v of t) c += v;
      out[k] = { c, f: t.length - c, n: t.length };
    }
    return out;
  }
  function weights(entries) {
    const raw = census(entries), w = {};
    for (const k of Object.keys(raw)) {
      const t = raw[k].slice(-W_WIN);
      /* hard gate, not a ramp (Roger 2026-01-01): below W_FULL
         touches a cell is unknown — flat, no voice, no repeats.
         At W_FULL the verdict is heard; TRUST_SPAN decides whether
         its voice arrives whole or fades in over the window's tail */
      if (t.length < W_FULL) { w[k] = 1; continue; }
      const acc = t.reduce((a, b) => a + b, 0) / t.length;
      const trust = Math.min(1, (t.length - W_FULL + 1) / TRUST_SPAN);
      w[k] = 1 + W_SPAN * (1 - acc) * trust;
    }
    return w;
  }

  window.UW = window.UW || {};
  UW.note = note;
  UW.weights = weights;
  UW.cells = cells;
})();
