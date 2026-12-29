/* rail.js — the shared station-head rail (2026-12-25).

   The family grammar Roger settled: one row of table heads along the
   foot of the screen; the head you wake is the table you play. Chosen
   or active heads simply grow — no coloured ring, no bounce — while
   unchosen heads wait dormant, dimmed or absent as each page's
   pedagogy dictates. An active table stays present and enlarged while
   its snake is out: the rail is the picker and the receiver, never a
   literal empty house.

   What lives here (the things five copies used to drift apart on):
     - layout: even spacing along the bottom reserve, radius caps
     - the per-head blink clock, carried across relayouts
     - hit-testing, with the shared forgiveness radius
     - drawing one head + its numeral: sizing, gaze, blink, alpha
     - LIVING_HEAD_SCALE, the single dormant-to-awake ratio

   What stays in each page (its own pedagogy): which tables are
   offered, which are awake or dimmed and why, the decorations —
   invitation riffs, wake sweeps, reveal rings, receiver docking.

   Depends on anim.js (Anim.stationHead) loaded first. Include with a
   ?v=N cache-buster like nav.js and bump it on every change. */
window.Rail = (() => {
  'use strict';

  /* the family ratio: an awake head is this much larger than its
     dormant station — one constant, no longer five copies */
  const LIVING_HEAD_SCALE = 1.22;

  /* the pick is a concentric swell, never a jump (Roger 2026-12-29):
     the chip is either rack size or snake-head size and every
     transition eases between them in place — grow on pick, contract
     on reunion or deselect. Like the blink clock the state rides on
     the head so layout() carries it through refits. */
  const WAKE_SECS = 0.45;
  function wake(h) { if (h) h.wake = true; }
  function sleep(h) { if (h) h.wake = false; }
  /* the head's current diameter: dormant (h.r*2) → living (livingD)
     eased over WAKE_SECS. Call each frame; un-woken heads return
     dormant forever. */
  function size(h, livingD, now) {
    if (h.wk === undefined) h.wk = h.wake ? 1 : 0;
    if (h.wLast === undefined) h.wLast = now;
    const step = Math.max(0, (now - h.wLast) / 1000) / WAKE_SECS;
    h.wLast = now;
    h.wk = h.wake ? Math.min(1, h.wk + step) : Math.max(0, h.wk - step);
    const e = h.wk * h.wk * (3 - 2 * h.wk);
    return h.r * 2 + (livingD - h.r * 2) * e;
  }

  /* one blink clock per head. The state (b0/bA) rides on the head
     object itself, so layout() carries it across relayouts and a
     refitted board never makes every head blink in unison */
  function blink(h, now) {
    if (h.bA === undefined) h.bA = now + Math.random() * 5000;
    if (h.b0 === undefined || h.b0 < 0) {
      if (now < h.bA) return 1;
      h.b0 = now;
    }
    const k = (now - h.b0) / 280;
    if (k >= 1) {
      h.b0 = -1;
      h.bA = now + 2400 + Math.random() * 3600;
      return 1;
    }
    return 1 - Math.sin(k * Math.PI) * 0.88;
  }

  /* a picked head answers with a blink (Roger's wake-the-animal
     feedback) — the pages used to set b0 by hand */
  function wink(h) {
    if (h) h.b0 = performance.now();
  }

  /* layout — one evenly spaced row.
     o: {
       W, H            canvas css-px size (H unused if y passed)
       offer           array of table numbers, or of {t, ...extras};
                       extras (e.g. reach) are carried onto the heads
       edge            left margin px (default 8); the right margin
                       defaults to the same, pass `right` to override
                       (Snake Puzzle reserves space for its pause button)
       rCap            dormant radius ceiling px (default 22)
       botReserve      if given, radius is also capped inside it and
                       y defaults to its centreline
       y               explicit centreline, or a function of r
       prev            previous heads array — blink state carried over
     }
     Returns [{t, x, y, r, ...extras}] in offer order. */
  /* the row's geometry on its own — for pages that need the radius
     or spacing without the heads themselves (Snake Puzzle's travel
     fallbacks). Takes layout()'s options plus `n` in place of offer */
  function geom(o) {
    const n = Math.max(1, o.n || (o.offer ? o.offer.length : 1));
    const edge = o.edge === undefined ? 8 : o.edge;
    const right = o.right === undefined ? edge : o.right;
    const span = Math.max(120, o.W - edge - right);
    const spacing = span / n;
    let r = Math.min(o.rCap === undefined ? 22 : o.rCap, spacing / 2 - 1.5);
    if (o.botReserve) r = Math.min(r, o.botReserve / 2 - 10);
    const y = typeof o.y === 'function' ? o.y(r)
      : o.y !== undefined ? o.y
      : o.H - (o.botReserve || 116) / 2;
    return { edge, spacing, r, y };
  }

  function layout(o) {
    const offer = o.offer.map(it => typeof it === 'number' ? { t: it } : it);
    const g = geom(Object.assign({}, o, { n: offer.length }));
    const prev = o.prev || [];
    return offer.map((it, i) => {
      const h = Object.assign({}, it, {
        x: g.edge + g.spacing * (i + 0.5), y: g.y, r: g.r
      });
      const pv = prev.find(p => p.t === h.t);
      if (pv) { h.b0 = pv.b0; h.bA = pv.bA;
        h.wake = pv.wake; h.wk = pv.wk; h.wLast = pv.wLast; }
      return h;
    });
  }

  /* hit test — the forgiveness radius is shared (1.6×): small screens
     and small fingers get the same slop everywhere */
  function hit(heads, x, y) {
    return heads.find(h => Math.hypot(x - h.x, y - h.y) <= h.r * 1.6) || null;
  }

  /* draw one head with its numeral.
     o: {
       d          diameter px — default dormant (h.r * 2); the page
                  passes its creature size for an awake head
       pos        {x, y} override — a receiver covering its docking
                  snake; default the station
       now        timestamp for Anim.stationHead
       alpha      default 1 — the page's dimming grammar
       look       gaze angle, default -π/2 (resting upward)
       sq         lid openness, default 1 (pass Rail.blink(h, now) for
                  the shared clock, or a scripted value)
       fac        optional eye/face overrides for Anim.stationHead
       ink        numeral colour — default the table's ink
       weight     numeral font weight, default 600
       numeral    false to draw the bare head
       numeralAlpha  default 1 — extra fade for the stamp alone
     } */
  function head(ctx, h, now, o) {
    o = o || {};
    const d = o.d || h.r * 2;
    const pos = o.pos || { x: h.x, y: h.y };
    const sizeK = d / (h.r * 2);
    ctx.save();
    if (o.alpha !== undefined) ctx.globalAlpha = o.alpha;
    Anim.stationHead(ctx, d, pos, null, h.t, now, 0, o.fac,
      o.look === undefined ? -Math.PI / 2 : o.look,
      o.sq === undefined ? 1 : o.sq);
    if (o.numeral !== false) {
      if (o.alpha !== undefined)
        ctx.globalAlpha = o.alpha * (o.numeralAlpha === undefined ? 1 : o.numeralAlpha);
      ctx.fillStyle = o.ink ||
        (window.PAL ? PAL.tableColour(h.t).ink : 'rgba(240,246,255,0.85)');
      ctx.font = (o.weight || 600) + ' ' +
        Math.round(Math.max(10, h.r * 0.55 * sizeK)) +
        'px Andika, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('×' + h.t, pos.x, pos.y + h.r * 0.42 * sizeK);
    }
    ctx.restore();
  }

  return { LIVING_HEAD_SCALE, WAKE_SECS, blink, wink, wake, sleep,
    size, geom, layout, hit, head };
})();
