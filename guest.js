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
  const FLUENCY_BAND = 1.3;    // med within this x typical = fluent
  const BLIND_BAND = 1.8;      // med beyond this x typical = slowest
  /* FLUENT_CEILING (ms): the absolute anchor — a fact whose median lies
     beyond this is not yet reliably recalled however it compares with
     the child's own typical. One number, same for everyone: a property
     of recall and the instrument, never a comparison of children.
     Provisional pending Roger's calibration run (2026-12-10) */
  const FLUENT_CEILING = 3000;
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
  /* cross-tab invalidation (Roger's zombie record, 2026-12-09): a wipe
     in the viewer tab must reach open game tabs — otherwise their
     in-memory copy is re-saved whole on the next write and the record
     resurrects itself. The storage event fires in every tab but the
     one that wrote, which is exactly the set that needs it */
  window.addEventListener('storage', e => {
    if (e.key === KEY) mem = null;
  });
  function tab(t) {
    const d = load();
    return d.tables[t] || (d.tables[t] = { facts: {} });
  }

  /* a fact reading: multiplicand m of table t answered in ms;
     wrong = refusals along the way. Rolling median by insertion —
     cheap and good enough at this sample size */
  /* spectator gate (Roger's phantom ×9, 2026-12-10): the index tiles
     run the REAL games as attract loops (?demo=1, honeycomb ?play=1),
     and a machine playing itself is not evidence. Nothing the demo
     does may enter the record — no facts, no rounds */
  const SPECTATOR = /[?&](demo|play)=1/.test(location.search);

  function fact(t, m, ms, wrong) {
    if (SPECTATOR) return;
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
    if (SPECTATOR) return;
    const r = tab(t);
    r.runs = (r.runs || 0) + 1;
    if (opts && opts.clear) r.clear = (r.clear || 0) + 1;
    /* per-game breakdown — the summit rule wants breadth: five clears
       in at least two different activities (Roger 2026-12-08). The
       total above still counts every legacy clear; `by` only knows
       what it has seen since this field existed. */
    if (opts && opts.game) {
      r.by = r.by || {};
      const g = r.by[opts.game] || (r.by[opts.game] = { runs: 0, clear: 0 });
      g.runs++;
      if (opts.clear) g.clear++;
    }
    if (opts && opts.verdict) r.lastVerdict = opts.verdict;
    r.last = Date.now();
    /* the rhythm of play — rounds per day, so the adult report can
       answer "do they come back" without a dialogue (Roger 2026-12-09) */
    const day = new Date().toISOString().slice(0, 10);
    r.days = r.days || {};
    r.days[day] = (r.days[day] || 0) + 1;
    save();
  }

  /* available tables: at most THREE_ACTIVE in school order; a table
     leaves the active set when its flag tops out, freeing its place
     for the next in school order (Roger 2026-12-08) */
  const REACH_STEPS = 3;    /* the protected reach (Roger 2026-12-18):
      multi-table games may offer this many tables beyond the active
      window — visible and selectable, but marked ahead-of-you */
  function avail() {
    const d = load();
    const active = [];
    const reach = [];
    for (const t of SCHOOL) {
      const r = d.tables[t];
      const topped = r && (r.clear || 0) >= CLEARS_FOR_TOP;
      if (topped) continue;
      if (active.length < THREE_ACTIVE) active.push(t);
      else if (reach.length < REACH_STEPS) reach.push(t);
    }
    /* topped tables stay visible/playable — unlocking never blocks */
    const topped = SCHOOL.filter(t => {
      const r = d.tables[t];
      return r && (r.clear || 0) >= CLEARS_FOR_TOP;
    });
    return { active, topped, reach };
  }

  /* ---- the interpretation layer (invisible first pass, 2026-12-08) ----
     Everything below is derived, never stored: the record stays the
     single source of truth and these read it. Nothing here gates the
     summit or vetoes a clear — principle 9, no hidden clauses. */

  /* the child's rolling typical interval for table t: the median of
     per-fact medians that have enough readings. null = no baseline
     yet, which is itself the correct answer early on */
  function typical(t) {
    const r = load().tables[t];
    if (!r || !r.facts) return null;
    const meds = Object.values(r.facts)
      .filter(f => (f.n || 0) >= MIN_READINGS && f.med > 0)
      .map(f => f.med).sort((a, b) => a - b);
    if (meds.length < 2) return null;
    return meds[Math.floor((meds.length - 1) / 2)];
  }

  /* per-fact states: silent (too few readings), fluent, middling,
     slowest — self-referenced against the table's own typical */
  /* the latch (Roger 2026-12-10, "earned isn't deductible"): once a
     fact reads fluent inside the ceiling, the piece is permanent —
     the rolling judgement may flutter at its boundaries, but nothing
     visible ever goes backwards. The latch lives in the record as a
     crystallisation of evidence already there, never new evidence;
     the adult view keeps the live rolling states, flutter and all */
  function factStates(t) {
    const r = load().tables[t];
    const out = {};
    if (!r || !r.facts) return out;
    const typ = typical(t);
    let dirty = false;
    for (const m of Object.keys(r.facts)) {
      const f = r.facts[m];
      let state = 'silent';
      if ((f.n || 0) >= MIN_READINGS && typ) {
        if (f.med <= FLUENCY_BAND * typ) state = 'fluent';
        else if (f.med >= BLIND_BAND * typ) state = 'slowest';
        else state = 'middling';
      }
      if (state === 'fluent' && f.med <= FLUENT_CEILING) {
        if (!(r.earned && r.earned[m])) {
          r.earned = r.earned || {};
          r.earned[m] = 1;
          dirty = true;
        }
      }
      out[m] = { med: f.med, n: f.n || 0, wrong: f.wrong || 0, state,
        earned: !!(r.earned && r.earned[m]) };
    }
    if (dirty) save();
    return out;
  }

  function fluentFacts(t) {
    const st = factStates(t);
    const vals = Object.values(st).filter(f => f.state !== 'silent');
    if (!vals.length) return 0;
    return vals.filter(f => f.state === 'fluent').length / vals.length;
  }

  /* graduation: the skier pass — the objective confirmation at the
     summit. summitReady = the flag is at the top AND the breadth
     requirement is met AND the table isn't already graduated */
  function breadth(t) {
    const r = load().tables[t];
    if (!r || !r.by) return 0;
    return Object.keys(r.by).filter(g => r.by[g].clear > 0).length;
  }
  function graduated(t) {
    const r = load().tables[t];
    return !!(r && r.grad);
  }
  function summitReady(t) {
    const r = load().tables[t];
    if (!r) return false;
    return (r.clear || 0) >= CLEARS_FOR_TOP && breadth(t) >= 2 && !graduated(t);
  }
  function graduate(t) {
    const r = tab(t);
    if (!r.grad) { r.grad = Date.now(); save(); }
  }

  function slowestFacts(t) {
    const st = factStates(t);
    return Object.keys(st).filter(m => st[m].state === 'slowest').map(Number);
  }

  /* the four-way round verdict: given the round's fact intervals,
     its refusal count and whether a user-invoked hint was taken.
     Pure — the games pass what they saw. speed is read WITH
     accuracy, never alone (principle 3) */
  function verdict(t, msList, wrongCount, hintUsed) {
    const typ = typical(t);
    const clean = wrongCount === 0 && !hintUsed;
    if (!typ || !msList.length) return { speed: 'unknown', clean, reading: 'cold' };
    const sorted = msList.slice().sort((a, b) => a - b);
    const med = sorted[Math.floor((sorted.length - 1) / 2)];
    const fast = med <= FLUENCY_BAND * typ;
    const reading =
      fast && clean ? 'fluency' :
      fast && !clean ? 'guessing' :
      !fast && clean ? 'thinking' : 'struggle';
    return { speed: fast ? 'fast' : 'slow', clean, reading, med, typ };
  }

  window.UWG = {
    fact, run, avail, load,
    typical, factStates, fluentFacts, slowestFacts, verdict,
    breadth, graduated, summitReady, graduate,
    CLEARS_FOR_TOP, CAP_MS, MIN_READINGS, FLUENCY_BAND, BLIND_BAND, FLUENT_CEILING, SCHOOL,
    clears(t) { const r = load().tables[t]; return r ? r.clear || 0 : 0; },
    height(t) {
      const r = load().tables[t];
      return r ? Math.min(1, (r.clear || 0) / CLEARS_FOR_TOP) : 0;
    },
  };
})();
