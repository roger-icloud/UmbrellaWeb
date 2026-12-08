/* guest.js — the guest record (Roger & Devin, designed 2026-12-07).
   One localStorage blob, every field optional, absence means no
   evidence. Writes are small and event-driven; nothing mid-round.

   Shape v1:
   { v:1, tables: { "2": { avail, runs, clear, last, decoys,
                           facts: { "7": { med, n, wrong } } } } }

   Reading rules (SessionNotes 2026-12-07):
   — clear = zero user-invoked hints AND zero refusals; the flag
     rises on clear alone, CLEARS_FOR_TOP of them to the summit
   — fluency is self-referenced: a fact's med vs the table's own
     median; silent until MIN_READINGS
   — intervals capped at CAP_MS so interruptions aren't evidence
   — at most THREE_ACTIVE tables offered at once, school order */
(function () {
  'use strict';
  /* tunables */
  const CLEARS_FOR_TOP = 5;    // clear rounds that fly the flag at the top
  const CAP_MS = 20000;        // longer intervals are interruptions, not evidence
  const MIN_READINGS = 4;      // readings before a median means anything
  const THREE_ACTIVE = 3;      // tables offered at once
  const KEY = 'uw_guest';

  const SCHOOL = [2, 5, 10, 3, 4, 6, 8, 9, 7, 11, 12];

  let mem = null;
  function load() {
    if (mem) return mem;
    try {
      const raw = localStorage.getItem(KEY);
      const d = raw ? JSON.parse(raw) : null;
      mem = d && d.v === 1 && d.tables ? d : { v: 1, tables: {} };
    } catch (e) { mem = { v: 1, tables: {} }; }
    return mem;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {}
  }
  function tab(t) {
    const d = load();
    return d.tables[t] || (d.tables[t] = { facts: {} });
  }

  /* a fact reading: multiplicand m of table t answered in ms;
     wrong = refusals along the way. Rolling median by insertion —
     cheap and good enough at this sample size */
  function fact(t, m, ms, wrong) {
    if (!(ms > 0) || ms > CAP_MS) return;
    const f = tab(t).facts[m] || (tab(t).facts[m] = { med: ms, n: 0, wrong: 0, w: [] });
    f.n++;
    /* a true median over a small rolling window — the odd slow reading
       (a question from the sofa) never drags the typical answer */
    f.w = (f.w || []).concat(ms).slice(-7);
    const sorted = f.w.slice().sort((a, b) => a - b);
    f.med = sorted[Math.floor((sorted.length - 1) / 2)];
    if (wrong) f.wrong += wrong;
    save();
  }

  /* a completed round: clear iff no user-invoked hints and no
     refusals anywhere in it */
  function run(t, opts) {
    const r = tab(t);
    r.runs = (r.runs || 0) + 1;
    if (opts && opts.clear) r.clear = (r.clear || 0) + 1;
    r.last = Date.now();
    save();
  }

  /* available tables: at most THREE_ACTIVE in school order; a table
     leaves the active set when its flag tops out, freeing its place
     for the next in school order (Roger 2026-12-08) */
  function avail() {
    const d = load();
    const active = [];
    for (const t of SCHOOL) {
      const r = d.tables[t];
      const topped = r && (r.clear || 0) >= CLEARS_FOR_TOP;
      if (topped) continue;
      if (active.length < THREE_ACTIVE) active.push(t);
    }
    /* topped tables stay visible/playable — unlocking never blocks */
    const topped = SCHOOL.filter(t => {
      const r = d.tables[t];
      return r && (r.clear || 0) >= CLEARS_FOR_TOP;
    });
    return { active, topped };
  }

  window.UWG = {
    fact, run, avail, load,
    CLEARS_FOR_TOP, CAP_MS, MIN_READINGS, SCHOOL,
    clears(t) { const r = load().tables[t]; return r ? r.clear || 0 : 0; },
    height(t) {
      const r = load().tables[t];
      return r ? Math.min(1, (r.clear || 0) / CLEARS_FOR_TOP) : 0;
    },
  };
})();
