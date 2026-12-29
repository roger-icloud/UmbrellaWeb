/* anim.js — the shared completion engine (pose-lab graduate, 2026-10-20).

   One snake, one motion model: the head writes a trail of breadcrumbs,
   the body reads it back twelve segments behind. A page hands over its
   assembled snake; Anim runs the reinforcement beat, then a departure.
   (macOS used to be routed to the still path — compositing rendered
   the ring phrase incoherently; lifted 2026-10-21 once `wind` proved
   clean on the devices that corrupted. ?motion=0 still forces still.)

     Anim.begin({
       ctx, W, H,                    // canvas 2d context + viewport px
       board: { x, y, w, h },        // the playfield rect (css px)
       segD,                         // segment diameter (css px)
       table,                        // 2..12 — colour + numeral come from it
       segs,                         // [{x,y,expected,blank}] head-first, N=13
       kind,                         // 'tour' | 'lap' | 'spin' | 'dive' |
                                     // 'edge' | 'still' | 'random' | 'den'
       target,                       // optional {x,y} — a coil's centre
                                     // or the den seek's destination
       onFade:  () => …,             // the numeral's terminal dim begins —
                                     // the moment for an end-card to fade
                                     // up over it (fires once)
       onDone:  () => …              // everything over — state 'gone'
     });
     Anim.frame(now) — call from the page's rAF; safe to call always.
     Anim.state — 'off' | 'beat' | 'depart' | 'gone'

   Lab-style overrides honoured here, on any page:
     ?depart=kind   pin the exit        ?motion=0|1  force either path
     ?seed=N        deterministic rng   ?departAt=N  jump N s in (skips beat) */
window.Anim = (function () {
  'use strict';

  /* ---------- tunables (same names as the lab) ---------- */
  const N = 13;               // head + twelve body segments
  const SPACING_K = 0.78;     // adjacent centre spacing / segD
  const CRUMB_STEP = 3;       // px of head travel per breadcrumb
  const BEAT_STAGGER = 0.11;  // s between member highlights, head → tail
  const BEAT_HOLD = 0.45;     // each highlight lingers this long
  const SETTLE_SECS = 0.45;   // per-segment ease onto the trail at handover
  const SETTLE_STAGGER = 0.05;
  const DEPART_SPEED = 3.2;   // segD per second along the trail
  const DEPART_AMP = 0.5;     // sway grows to this while departing
  const DEPART_FREQ = 3.4;    // faster wriggle while departing
  const DEPART_RAMP = 0.7;    // s for sway to reach DEPART_AMP
  const HOLE_TURN = 210;      // max steering rate (deg/s) while seeking
  const HOLE_GAIN = 4.5;      // steering eagerness per radian of error
  /* driver A's hands (Roger 2026-11-24 — 'changing drivers mid
     journey'): the tilt-snake swim, the motion Roger calls superb,
     is proportional steering `err × respond` capped at a turn rate —
     the seek adopts that exact law so the run home is driven the
     same way the play swim is */
  const SWIM_RESPOND = 6;     // /s proportional approach (TURN_RESPOND)
  const SWIM_TURN = 5.0;      // rad/s heading cap (TURN_RATE)
  const HOLE_ORBIT = 2.6;     // segDs out where the vortex catches the head
  const DIVE_LEN = 1.3;       // segDs of trail over which a member sinks
  const SINK_LEN = 2.4;       // whirlpool version — a slide, not a gulp
  const LAP_INSET = 0.55;     // segD — the lap track sits this far in-board
  const LAP_LOOKAHEAD = 2.2;  // segD — the carrot's lead along the track
  const LAP_TURN = 170;       // deg/s steering onto and around the track
  const LAP_GAIN = 4.0;       // steering eagerness per radian of error
  const SHRINK_RATE = 90;     // px/s the wind's track contracts inward
  const SHRINK_TO = 1.0;      // stop when perimeter ≈ body length × this
  const WIND_TURNS = 3;       // circuits of the closed loop before rest
  const WIND_ACCEL = 2.18;    // bell-curve speed boost across WIND_TURNS (3 turns in ~1.5-turn time)
  const GLOW_SECS = 1.1;      // coil holds at full bloom
  const FADE_SECS = 1.8;      // then the slow fade
  const STILL_FADE = 0.9;     // s for the body to fade on the still path
  const NUM_RISE = 0.8;       // s for the numeral to rise as the glow fades
  const NUM_LINGER = 0.7;     // it outlives the ring's fade by this much
  const NUM_FADE = 1.0;       // then dims in its own time
  const BLINK_MIN = 2.4, BLINK_MAX = 6, BLINK_SECS = 0.28;
  const FIDGET_AMP = 0.33;    // segD — how far a restless segment shows
  const FIDGET_DUR = 1.1;     // s for one fidget out and back
  const FIDGET_MIN = 2.4, FIDGET_SPAN = 8;   // s per-segment lull
  const HEAD_BOB = 0.05;      // segD — the head's resting bob
  const TWIST_MAX = 1.3;      // rad the restless head may turn either way
  const TWIST_MIN = 1.8, TWIST_SPAN = 5;  // s between turns
  const TWIST_EASE = 0.12;    // per-frame approach of a turn
  const LEAN_AMP = 0.08;      // segD — weight shift into a turn
  /* the run.pile: twelve run.seats in three rows behind the head, centres
     closer than a disc so the body overlaps and reads as a heap.
     Row 0 tucks behind the head; the tail takes the last back seat.
     Seats fill centre-out so the mound grows symmetrically. */
  const PILE_ROWS = [3, 4, 5];        // seat counts, front → back
  const PILE_U = [0.55, 1.15, 1.78];  // row distance behind head, ×segD
  const PILE_GAP = 0.58;              // lateral seat spacing, ×segD
  const PILE_JIT = 0.12;              // seat jitter, ×segD
  const PILE_ORDERS = { 3: [1, 0, 2], 4: [1, 2, 0, 3], 5: [2, 1, 3, 0, 4] };
  const SEAT_SECS = 0.35;             // s — the hop from head to seat
  const ROOST_SECS = 2.4;             // s — glance both ways at home
  /* the melt run.pile (Roger's remembered collapse, 2026-11-04): at home
     the body's momentum continues — every segment keeps pressing
     toward the head until it meets resistance, then accommodates
     sideways. The heap forms by compression, irregular by nature:
     "a bunch of ice cubes part melted" is what the SEATS version
     looked like — this is the elastic run.pile-up instead. */
  const MELT_MIN = 0.62;              // ×segD — closest centres may sit
  const MELT_SETTLE = 2.4;            // s after arrival → counted piled

  /* departure sentences — each a list of phrases the head performs in
     order. A phrase is {extent, turn, deg, speed, seek, dive, spin,
     laptrack, ring, glow, still, calm}:
       extent:  segDs of arc to run     turn: deg/s of steering wheel
       seek:    steer toward the hole   dive: body shrinks through the hole
       spin:    orbit the hole, radius decaying to centre
       laptrack: join the edge track, `laps` circuits (default 1), leave
                 at the join; `speed` scales the head's pace this phrase
       ring:    wind onto a circle of the body's own length
       glow:    head parked — the halo blooms then fades
       still:   the no-motion ending — body fades, halo+numeral in place
       calm:    suppress the wriggle for this phrase */
  const SCRIPTS = {
    spin: [
      { extent: 5 },
      { seek: true },
      { spin: true, turns: 3 },
    ],
    dive: [
      { extent: 5 },
      { seek: true },
      { dive: true, extent: 40, speed: 1.45 },
    ],
    edge: [
      { extent: 40 },
    ],
    lap: [
      { laptrack: true },
      { ring: true },
      { glow: true },
    ],
    tour: [
      { laptrack: true, calm: true, laps: 3, speed: 1.6 },
      { ring: true, calm: true },
      { glow: true, calm: true },
    ],
    still: [
      { still: true, calm: true },
    ],
    // the wind: circuit, then the track itself contracts until it can
    // hold only one body — the loop closes itself (head meets tail)
    // without the ring phrase's circular steering. Built for devices
    // where the ring wind renders incoherently (iPhone 6/8-era WebKit)
    wind: [
      { laptrack: true, calm: true, laps: 1, speed: 1.6 },
      { shrinktrack: true, calm: true, speed: 1.2 },
      { glow: true, calm: true },
    ],
    coil: [
      { shrinktrack: true, calm: true, speed: 1.2 },
      { glow: true, calm: true },
    ],
    // home to the den: one straight seek at a given point — nothing
    // else. The den journey's first piece.
    den: [
      { seek: true, speed: 1.15 },
    ],
    // home to the head row (tilt games, 2026-11-22): a lap of the
    // board to say the table is whole, then a seek to the station and
    // the run.roost collapse — body feeds into the head until it stands
    // alone, glances both ways, and goes still. calm: the play swim
    // bakes no wobble — pure steering is the whole of its grace
    home: [
      { laptrack: true, calm: true, laps: 1, speed: 1.6 },
      { seek: true, calm: true, speed: 1.15 },
    ],
    /* a snake that has been swimming throughout play needs no victory
       circuit: reinforcement beat, then straight home into the same
       roosting collapse (Tilt Snake, 2026-12-25) */
    homeDirect: [
      { seek: true, calm: true, speed: 1.15 },
    ],
  };
  // the pool 'random' draws from — one engine, varied goodbyes
  const EXITS = ['tour', 'lap', 'spin', 'dive'];

  /* ---------- environment ---------- */
  // IS_MAC kept for diagnostics — iPadOS reports MacIntel too, so touch
  // is the discriminator. Motion is now on everywhere by default.
  const IS_MAC = navigator.platform === 'MacIntel' &&
    navigator.maxTouchPoints <= 1;
  const qs = new URLSearchParams(location.search);
  let MOTION = true;
  if (qs.get('motion') === '0') MOTION = false;
  if (qs.get('motion') === '1') MOTION = true;
  // how the body piles at home: 'melt' = momentum collapse (default),
  // 'run.seats' = fixed mound slots. ?run.pile=run.seats keeps the variant alive.
  const PILE = qs.get('run.pile') || 'melt';
  let rng = Math.random;
  if (qs.get('seed')) {
    let s = (parseInt(qs.get('seed'), 10) >>> 0) || 1;
    rng = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  }

  /* ---------- pose grammar (the lab's heading walk) ----------
     From the head, count-1 steps of exactly one spacing, each step's
     heading given by the family — equal step length by construction, so
     the body is always continuous AND the pose is trail-ready: seeding
     it as the trail loses nothing, the celebration lifts it as-is.
     The lab fit-scaled its walks to the margins (which bent the step
     length); here a walk that doesn't fit is rejected outright —
     folding families fit boards a straight diagonal can't, and the
     coil always does. */
  const POSE_MARGIN = 0.14;   // square fraction kept clear on every side
  const POSE_CLEAR = 1.0;     // min centre distance between NON-ADJACENT
  //   segments, ×segD — adjacent members overlap by design (0.78·segD);
  //   anyone else must clear a full disc or the pose reads as a knot
  const POSE_HT = 4.0;        // min head↔tail distance, ×segD — the
  //   openness gate: open poses hold ≥5.5; a folded block sits ~3.5
  //   (measured per family)
  const POSE_TRIES = 90;
  const POSE_FAMILIES = {
    diagonal: () => Math.PI / 4,
    wave: i => Math.PI / 4 + 0.6 * Math.sin(i * 0.85),
    zigzag: i => Math.PI / 4 + (i % 2 ? -0.6 : 0.6),
    scurve: (i, n) => Math.PI / 4 +
      0.7 * Math.sin(i * 2 * Math.PI / (n - 1)),
    coil: i => Math.PI / 2 + 0.45 + i * 0.28,
    // the compact guarantee: three-step legs alternating direction with
    // TWO-step drops, so the rows stand a full disc apart — extent ~3×4
    // spacings whatever the board; also the fallback when nothing fits
    serpentine: i => {
      const c = i % 5;
      if (c < 3) return Math.floor(i / 5) % 2 ? Math.PI : 0;
      return Math.PI / 2;
    },
    // a hook: tight at the head, opening toward the tail — rounded and
    // compact, the small-board fallback (Roger, 2026-11-14)
    hook: i => Math.PI / 4 + 0.55 * i - 0.02 * i * i,
  };
  /* the poses a deal draws from — flowing curves only. diagonal, zigzag
     and serpentine stay above for ?pose= auditions but aren't dealt:
     the straight line and the up-down step read as "military" (Roger,
     2026-11-14) */
  const POSE_DRAW = ['wave', 'scurve', 'coil', 'hook'];

  function walkPose(fam, n, sp, r) {
    const pts = [{ x: 0, y: 0 }];
    for (let i = 0; i < n - 1; i++) {
      const h = POSE_FAMILIES[fam](i, n);
      const last = pts[pts.length - 1];
      pts.push({
        x: last.x + Math.cos(h) * sp, y: last.y + Math.sin(h) * sp
      });
    }
    if (r() < 0.5) pts.forEach(p => p.x = -p.x);
    if (r() < 0.5) pts.forEach(p => p.y = -p.y);
    if (r() < 0.5) pts.reverse();
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    return pts.map(p => ({ x: 0.5 + p.x - cx, y: 0.5 + p.y - cy }));
  }

  /* Anim.pose({ board:{x,y,w,h}, segD, count?, family?, seed? })
     → {fam, rail}
     rail is normalized 0..1 over a square of side min(board.w, board.h)
     centred on the board — the page maps it in its own layout(). Deal
     → play → Anim.begin all read the same positions: nothing rearranges
     at the handover. `seed` gives the walk its own rng — one number
     reproduces one pose exactly (for sharing a deal's shape). */
  function pose(o) {
    const n = o.count || N;
    const sq = Math.min(o.board.w, o.board.h);
    const sp = SPACING_K * o.segD / sq;
    let r = rng;
    if (o.seed !== undefined) {
      let s = (o.seed >>> 0) || 1;
      r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    }
    const names = o.family && o.family !== 'any' ? [o.family] : POSE_DRAW;
    const clear = POSE_CLEAR * o.segD / sq;   // normalized min pair distance
    // two margin tiers: full clearance first, then nearly edge-to-edge —
    // on small boards the strict margin leaves only the hook, so
    // loosen before surrendering variety. No pose is accepted where
    // any two segments sit close enough to crowd a numeral (the lab's
    // PAIR_MIN) — falling back to the least crowded that fit.
    let best = null, bestD = 0, bestFam = 'hook';
    for (let pass = 0; pass < 2; pass++) {
      const m = pass ? POSE_MARGIN * 0.35 : POSE_MARGIN;
      for (let a = 0; a < POSE_TRIES; a++) {
        // the hook waits for the loosened margin — it fits almost
        // anywhere, so drawn first it would crowd out the others
        const pool = pass || names.length < 2 ? names
          : names.filter(f => f !== 'hook');
        const fam = pool[Math.floor(r() * pool.length)];
        const rail = walkPose(fam, n, sp, r);
        let worst = Infinity;
        for (let i = 0; i < n; i++)
          for (let j = i + 2; j < n; j++)   // neighbours are meant to touch
            worst = Math.min(worst, Math.hypot(
              rail[i].x - rail[j].x, rail[i].y - rail[j].y));
        const fits = rail.every(p => p.x >= m && p.x <= 1 - m &&
          p.y >= m && p.y <= 1 - m);
        const ht = Math.hypot(rail[0].x - rail[n - 1].x,
          rail[0].y - rail[n - 1].y);        // openness, ×segD-normalized
        if (fits && worst >= clear && ht >= POSE_HT * o.segD / sq)
          return { fam, rail };
        if (fits && worst > bestD) { bestD = worst; best = rail; bestFam = fam; }
      }
    }
    return best ? { fam: bestFam, rail: best }
      : { fam: 'hook', rail: walkPose('hook', n, sp, r) };
  }

  /* ---------- handed over by the page ---------- */
  let ctx = null, W = 0, H = 0;
  let bX = 0, bY = 0, bW = 0, bH = 0;
  let segD = 48, table = 0, segs = [];
  let birthD = 0;              // optional diameter the handover grows from
  let onFade = null, onDone = null, fadeFired = false;
  let onPhrase = null;        // opts.onPhrase — fires at each phrase
                              // boundary with the incoming phrase's key
  let pageKind = null;        // the page's chosen exit; ?depart= outranks it
  let coilTarget = null;      // optional {x,y} centre for a coil
  let doClear = true;         // false when page draws its own backdrop/coils
  let holdCoil = false;       // true when the finished coil should remain visible
  let lastSnap = null;        // snapshot of the most recently completed coil

  /* ---------- engine state ---------- */
  let state = 'off';           // off | beat | depart | gone
  let dockPt = null;         // live pos[0] while a 'home' run is roosting —
                             // the page pins its swollen receiver head here

  /* ?mtime=1 (Roger 2026-11-23): a clock the screen recording can read
     against console events, so a jerk on video can be matched to the
     engine moment that made it */
  const MTIME = /[?&]mtime\b/.test(location.search);
  let mT0 = 0;
  const mlines = [];           // last few events, painted on the canvas
                               // so a screen recording IS the log —
                               // no console needed (iPad has none)
  function mlog(tag) {
    if (!MTIME) return;
    const line = ((performance.now() - mT0) / 1000).toFixed(2) +
      's  ' + tag;
    mlines.push(line);
    if (mlines.length > 6) mlines.shift();
    console.log('[mtime]', line);
  }
  function mclock(c) {
    if (!MTIME || !c) return;
    c.save();
    c.font = '700 14px ui-monospace, monospace';
    c.textAlign = 'left'; c.textBaseline = 'bottom';
    const y0 = c.canvas.height / (window.devicePixelRatio || 1);
    mlines.forEach((l, i) => {
      c.fillStyle = 'rgba(255,220,120,' + (0.45 + 0.09 * i) + ')';
      c.fillText(l, 8, y0 - 24 - (mlines.length - 1 - i) * 16);
    });
    c.fillStyle = 'rgba(255,220,120,0.9)';
    c.fillText(((performance.now() - mT0) / 1000).toFixed(1) + 's',
      8, y0 - 6);
    c.restore();
  }
  let beatT = 0, departT = 0, prevNow = 0;
  let trail = [], headPos = { x: 0, y: 0 }, heading = 0;
  let script = [], phraseArc = 0, tipArc = 0;
  let hole = null, holeArc = null, holeShowArc = 0;
  let spinning = false, whirlpool = false, spinProg = 0;
  let stillK = 1, ring = null, glowT0 = -1;
  let beginN = 0, doneN = 0;             // begin/onDone call counters (debug)
  /* all per-run flags live in one object created fresh in begin() —
     "new run = new object", so no leftover can survive between runs
     (the lesson of the second-completion blank, 2026-11-22). Fields:
     denHome/denDone: the seek reached its target; roost/roostT: the
     'home' absorb-into-head ending; gather: arc the body has caught
     up; denHomeT: arrival clock; seats: mound layout; pile: melt
     positions; fidgets: restless-in-bed schedule; twistSt: the
     head's scanning turns. */
  let run = null;
  let gaze = 0, nextBlinkAt = 0, blinkT0 = -1;
  let from = [], settleT = 0;  // positions the page handed over + when —
  //   segments ease from there onto the trail (a page's pose spacing is
  //   arbitrary; trail spacing is fixed — the settle hides the gap)

  function tableColour(t) {
    /* palette.js is the ONE specification, both coats — Roger's
       joinery: use many times, specify once (2026-12-11). The literal
       survives only for lab pages without the palette — never add
       colour arithmetic here again */
    if (window.PAL && window.PAL.tableColour)
      return window.PAL.tableColour(t).a;
    return 'hsl(' + ((t * 31 + 200) % 360) + ',60%,45%)';
  }
  function wrapAngle(d) {
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    return d;
  }

  /* ---------- the trail ----------
     The head's position history as a polyline of breadcrumbs (oldest →
     newest). The body samples back along it at fixed arc spacing — every
     segment retraces the head's exact path. At rest the trail is simply
     the pose itself, so the celebration needs no mode switch. */
  function pushHead(p) {
    const l = trail[trail.length - 1];
    const prev = trail[trail.length - 2];
    if (trail.length < 2 || Math.hypot(p.x - prev.x, p.y - prev.y) >= CRUMB_STEP)
      trail.push({ x: p.x, y: p.y });
    else { l.x = p.x; l.y = p.y; }
    if (trail.length > 4000) trail.splice(0, trail.length - 4000);
  }
  function sampleTrail(d) {
    let acc = 0;
    for (let i = trail.length - 1; i > 0; i--) {
      const a = trail[i], b = trail[i - 1];
      const seg = Math.hypot(a.x - b.x, a.y - b.y);
      if (acc + seg >= d) {
        const f = seg ? (d - acc) / seg : 0;
        return {
          x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f,
          tx: (a.x - b.x) / (seg || 1), ty: (a.y - b.y) / (seg || 1)
        };
      }
      acc += seg;
    }
    const t0 = trail[0], t1 = trail[1] || t0;
    const seg = Math.hypot(t1.x - t0.x, t1.y - t0.y) || 1;
    return { x: t0.x, y: t0.y, tx: (t1.x - t0.x) / seg, ty: (t1.y - t0.y) / seg };
  }

  /* ---------- hole + lap-track geometry ---------- */
  function rayToBoard(x, y, a) {
    const cx = Math.cos(a), sy = Math.sin(a);
    let t = Infinity;
    if (cx > 0) t = Math.min(t, (bX + bW - x) / cx);
    if (cx < 0) t = Math.min(t, (bX - x) / cx);
    if (sy > 0) t = Math.min(t, (bY + bH - y) / sy);
    if (sy < 0) t = Math.min(t, (bY - y) / sy);
    return t;
  }
  function coneHole(px, py, half) {
    if (px === undefined) { px = headPos.x; py = headPos.y; }
    if (half === undefined) half = 1.75;
    for (let k = 0; k < 30; k++) {
      const a = heading + (rng() - 0.5) * 2 * half;
      const r = segD * (4 + rng() * 5);
      const p = { x: px + Math.cos(a) * r, y: py + Math.sin(a) * r };
      const m = Math.max(bW * 0.12, HOLE_ORBIT * segD * 0.5);
      const my = Math.max(bH * 0.12, HOLE_ORBIT * segD * 0.5);
      if (p.x > bX + m && p.x < bX + bW - m &&
        p.y > bY + my && p.y < bY + bH - my)
        return p;
    }
    return null;
  }
  function pickHole() {
    const c = coneHole();
    if (c) return c;
    for (let k = 0; k < 30; k++) {
      const p = {
        x: bX + bW * (0.2 + rng() * 0.6),
        y: bY + bH * (0.2 + rng() * 0.6)
      };
      if (Math.hypot(p.x - headPos.x, p.y - headPos.y) > segD * 3.5)
        return p;
    }
    return { x: bX + bW / 2, y: bY + bH / 2 };
  }
  /* the lap track: a sharp-rect guide inset inside the board; the
     head's finite turn rate is what rounds the corners */
  function lapGeom(inset) {
    const in0 = inset === undefined ? LAP_INSET * segD : inset;
    // the track is at most a centred square — on wide screens the
    // circuit shouldn't hug the far edges of the window
    const sq = Math.min(bW, bH);
    const x0 = bX + (bW - sq) / 2 + in0, y0 = bY + (bH - sq) / 2 + in0;
    const x1 = x0 + sq - 2 * in0, y1 = y0 + sq - 2 * in0;
    if (x1 <= x0 || y1 <= y0) return null;
    const w = x1 - x0, h = y1 - y0;
    if (w < segD * 3 || h < segD * 3) return null;
    return { x0, y0, x1, y1, w, h, P: 2 * (w + h) };
  }
  function lapPt(t, s) {
    s = ((s % t.P) + t.P) % t.P;
    if (s < t.w) return { x: t.x0 + s, y: t.y0 };
    s -= t.w;
    if (s < t.h) return { x: t.x1, y: t.y0 + s };
    s -= t.h;
    if (s < t.w) return { x: t.x1 - s, y: t.y1 };
    s -= t.w;
    return { x: t.x0, y: t.y1 - s };
  }
  function lapNearest(t, p) {
    let x = Math.min(Math.max(p.x, t.x0), t.x1);
    let y = Math.min(Math.max(p.y, t.y0), t.y1);
    const c = [
      { s: x - t.x0, d: Math.abs(p.y - t.y0) + Math.abs(p.x - x) },
      { s: t.w + (y - t.y0), d: Math.abs(p.x - t.x1) + Math.abs(p.y - y) },
      { s: t.w + t.h + (t.x1 - x), d: Math.abs(p.y - t.y1) + Math.abs(p.x - x) },
      { s: 2 * t.w + t.h + (t.y1 - y), d: Math.abs(p.x - t.x0) + Math.abs(p.y - y) }
    ];
    c.sort((a, b) => a.d - b.d);
    return c[0].s;
  }

  /* ---------- the script drive ---------- */
  function startDepart(kind, now) {
    state = 'depart';
    departT = now !== undefined ? now : performance.now();
    const a = trail[trail.length - 1], b = trail[trail.length - 2];
    heading = Math.atan2(a.y - b.y, a.x - b.x);
    phraseArc = 0;
    kind = kind || qs.get('depart') || pageKind || 'tour';
    if (kind === 'random') kind = EXITS[Math.floor(rng() * EXITS.length)];
    if (!MOTION) kind = 'still';
    hole = null; holeArc = null;
    ring = null; glowT0 = -1; stillK = 1;
    spinning = false; whirlpool = false; spinProg = 0;
    run.roost = kind === 'home' || kind === 'homeDirect';
    // 'den'/'home' seek a given point (opts.target), not a hole — hide
    // marks it so the sandy burrow isn't drawn; no target → corner
    if (kind === 'den' || kind === 'home' || kind === 'homeDirect') {
      const t = coilTarget || { x: bX + segD * 1.2, y: bY + bH - segD * 1.2 };
      hole = { x: t.x, y: t.y, hide: true };
    }
    let cruiseCap = Infinity;
    if (kind === 'spin' || kind === 'dive') {
      const room = rayToBoard(headPos.x, headPos.y, heading);
      const cruiseArc = Math.min(
        (SCRIPTS[kind][0].extent || 0) * segD,
        Math.max(0, room - segD * 1.5));
      cruiseCap = cruiseArc;
      const px = headPos.x + Math.cos(heading) * cruiseArc;
      const py = headPos.y + Math.sin(heading) * cruiseArc;
      hole = coneHole(px, py) || coneHole(px, py, 2.8);
      if (!hole) kind = 'edge';
    }
    script = (SCRIPTS[kind] || SCRIPTS.spin).map(p => ({
      ...p,
      arc: p.deg
        ? DEPART_SPEED * segD * (p.speed || 1) * Math.abs(p.deg) / Math.abs(p.turn || 1)
        : (p.extent || 0) * segD
    }));
    if (isFinite(cruiseCap)) script[0].arc = Math.min(script[0].arc, cruiseCap);
  }

  function driveHead(dt, depAge) {
    let budget = dt, guard = 32;
    while (budget > 1e-9 && guard--) {
      const ph = script[0];
      /* one motion law (Roger, 2026-11-24): phrase speeds used to step
         instantly at every joint — lap 1.6x snapped to seek 1.15x and
         the tempo change read as a seam. Glide the head's speed toward
         each phrase's pace like the turn-rate smoother does for
         steering, so the whole run is a single unjarring motion */
      const vT = DEPART_SPEED * segD * ((ph && ph.speed) || 1);
      /* a run also eases INTO its first pace — the free snake was
         already moving at its own tempo, so a scripted start that
         jumps to phrase speed reads as a lurch (the tilt-snake
         homecoming's "speeding up out of keeping", Roger 2026-11-24) */
      if (run.vSm === undefined) run.vSm = vT * 0.55;
      run.vSm += (vT - run.vSm) * Math.min(1, dt * 3);
      const v = run.vSm;
      if (ph && ph.spin) {
        if (ph.r0 === undefined) {
          const rx = headPos.x - hole.x, ry = headPos.y - hole.y;
          ph.r0 = Math.hypot(rx, ry);
          ph.ang = Math.atan2(ry, rx);
          ph.dir = hole.spinDir || 1;
          ph.done = 0;
          ph.total = ph.turns * Math.PI * 2;
          spinning = true; whirlpool = true;
        }
        let r = ph.r0 * Math.max(0, 1 - ph.done / ph.total);
        let dth = v / Math.max(r, segD * 0.25) * budget;
        dth = Math.min(dth, ph.total - ph.done);
        const spent = dth * Math.max(r, segD * 0.25) / v;
        ph.done += dth;
        ph.ang += ph.dir * dth;
        spinProg = ph.done / ph.total;
        r = ph.r0 * Math.max(0, 1 - ph.done / ph.total);
        headPos.x = hole.x + Math.cos(ph.ang) * r;
        headPos.y = hole.y + Math.sin(ph.ang) * r;
        tipArc += v * spent;
        budget -= spent;
        if (ph.done >= ph.total - 1e-9) {
          headPos.x = hole.x; headPos.y = hole.y;
          holeArc = tipArc;
          script.shift(); phraseArc = 0; spinning = false;
        }
        continue;
      }
      if (ph && ph.laptrack) {
        if (ph.t === undefined) {
          ph.t = lapGeom();
          if (!ph.t) { script.shift(); phraseArc = 0; continue; }
          ph.s = lapNearest(ph.t, headPos);
          const tp = lapPt(ph.t, ph.s + 4), tm = lapPt(ph.t, ph.s - 4);
          ph.dir = (Math.cos(heading) * (tp.x - tm.x) +
            Math.sin(heading) * (tp.y - tm.y)) >= 0 ? 1 : -1;
          ph.prog = 0;
        }
        const sNew = lapNearest(ph.t, headPos);
        let dlt = sNew - ph.s;
        if (dlt > ph.t.P / 2) dlt -= ph.t.P;
        if (dlt < -ph.t.P / 2) dlt += ph.t.P;
        ph.prog += Math.max(0, ph.dir * dlt);
        ph.s = sNew;
        let c = lapPt(ph.t, ph.s + ph.dir * LAP_LOOKAHEAD * segD);
        /* the goal slides, it never swaps (Roger 2026-11-24: "why do
           there need to be joins at all"): when the next phrase is a
           seek, the carrot leaves the track during the last stretch
           and travels to the home point, so the head follows one
           continuously moving target off the circuit and into the
           approach — there is no joint */
        let blendU = 0;
        let cTooClose = false;
        if (script[1] && script[1].seek && hole) {
          const lapLen = ph.t.P * (ph.laps || 1);
          blendU = Math.max(0, Math.min(1,
            (ph.prog - lapLen * 0.55) / (lapLen * 0.35)));
          const e = blendU * blendU * (3 - 2 * blendU);
          c = { x: c.x + (hole.x - c.x) * e,
                y: c.y + (hole.y - c.y) * e };
          /* ×3's tight circles (Roger, 17:26): when home sits near the
             lap's path the blended carrot can collapse onto the head
             itself — a head steering at a point on itself just orbits.
             If the carrot arrives, the goal has: hand the dock over */
          cTooClose = blendU > 0 &&
            Math.hypot(c.x - headPos.x, c.y - headPos.y) < segD * 1.3;
        }
        const err = wrapAngle(Math.atan2(c.y - headPos.y,
          c.x - headPos.x) - heading);
        /* same turn-in ramp as the seek: from a posed start (the
           honeycomb coils) the lap-join heading error can be ~180°,
           and full steering on frame one snaps a corner the whole
           body then visibly jumps through (Roger's 2026-11-23 clip) */
        const lapRamp = Math.min(1, phraseArc / (v * 0.35));
        const w = lapRamp * Math.max(-LAP_TURN, Math.min(LAP_TURN,
          err * LAP_GAIN * 180 / Math.PI)) * Math.PI / 180;
        run.wSm += (w - run.wSm) * Math.min(1, dt * 6);
        heading += run.wSm * budget;
        const step = v * budget;
        headPos.x += Math.cos(heading) * step;
        headPos.y += Math.sin(heading) * step;
        tipArc += step; phraseArc += step;
        budget = 0;
        if (blendU >= 1 || cTooClose) {
          /* the carrot IS the home point now — hand the seek the
             approach and dock. Steering target, rate and heading are
             unchanged at the handover; only the phrase label moves.
             phraseArc seeds open the seek's own turn-in ramp — that
             ramp guards a fresh goal-swap, and nothing swapped */
          script.shift(); phraseArc = run.vSm * 0.35;
          mlog('lap blended -> ' + (script[0] ? Object.keys(script[0])[0] : 'end'));
          onPhrase && onPhrase(script[0] ? Object.keys(script[0])[0] : 'end');
          continue;
        }
        if (ph.prog >= ph.t.P * (ph.laps || 1) * 0.985) {
          script.shift(); phraseArc = 0;
          mlog('lap done -> ' + (script[0] ? Object.keys(script[0])[0] : 'end'));
          onPhrase && onPhrase(script[0] ? Object.keys(script[0])[0] : 'end');
        }
        continue;
      }
      if (ph && ph.shrinktrack) {
        // same carrot-on-track steering as the lap, but the track is
        // the thing that moves: it contracts until it holds just one
        // body-length, then the snake keeps circling until the body
        // fills the loop — the ring without the ring machinery
        const bodyLen = (N - 1) * SPACING_K * segD;
        if (ph.t === undefined) {
          if (coilTarget || pageKind === 'coil') {
            const cx = coilTarget ? coilTarget.x : bX + bW / 2;
            const cy = coilTarget ? coilTarget.y : bY + bH / 2;
            const rTarget = (bodyLen * SHRINK_TO) / (2 * Math.PI);
            const d0 = Math.hypot(headPos.x - cx, headPos.y - cy);
            const rInit = Math.max(rTarget * 1.25, Math.min(d0, rTarget * 2.2));
            const a0 = Math.atan2(headPos.y - cy, headPos.x - cx);
            const tanX = -Math.sin(a0), tanY = Math.cos(a0);
            ph.dir = (Math.cos(heading) * tanX + Math.sin(heading) * tanY) >= 0 ? 1 : -1;
            ph.circ = { x: cx, y: cy, r: rInit, a0 };
            ph.t = { P: 2 * Math.PI * rInit };
            ph.s = 0;
            ph.fill = 0;
          } else {
            ph.inset = LAP_INSET * segD;
            ph.t = lapGeom(ph.inset);
            if (!ph.t) { script.shift(); phraseArc = 0; continue; }
            ph.s = lapNearest(ph.t, headPos);
            const tp = lapPt(ph.t, ph.s + 4), tm = lapPt(ph.t, ph.s - 4);
            ph.dir = (Math.cos(heading) * (tp.x - tm.x) +
              Math.sin(heading) * (tp.y - tm.y)) >= 0 ? 1 : -1;
            ph.fill = 0;
          }
        }
        // the track: a rect while there's room, then a circle inscribed
        // at its floor — lapGeom stops at ~3 segD sides, but the body
        // is ~9 segD long and needs a loop it can actually fill
        if (ph.t.P > bodyLen * SHRINK_TO) {
          if (ph.circ) {
            // contract only while the head is riding the boundary —
            // the loop shrinks under the snake, never out from under it
            const rMin = (bodyLen * SHRINK_TO) / (2 * Math.PI);
            const r2 = Math.max(rMin,
              ph.circ.r - SHRINK_RATE * budget);
            if (Math.abs(Math.hypot(headPos.x - ph.circ.x,
              headPos.y - ph.circ.y) - r2) <= segD * 1.2) {
              ph.circ.r = r2;
              ph.t.P = 2 * Math.PI * r2;
            }
          } else {
            const nt = lapGeom(ph.inset + SHRINK_RATE * budget);
            if (nt) {
              const dIn = Math.min(headPos.x - nt.x0, nt.x1 - headPos.x,
                headPos.y - nt.y0, nt.y1 - headPos.y);
              if (dIn <= segD * 1.2) {
                ph.inset += SHRINK_RATE * budget; ph.t = nt;
              }
            }
            else {
              const cx = (ph.t.x0 + ph.t.x1) / 2,
                cy = (ph.t.y0 + ph.t.y1) / 2;
              ph.circ = {
                x: cx, y: cy, r: Math.min(ph.t.w, ph.t.h) / 2,
                a0: Math.atan2(headPos.y - cy, headPos.x - cx)
              };
              ph.t.P = 2 * Math.PI * ph.circ.r;
            }
          }
        } else ph.fill += v * budget;   // track fixed — body winds on
        const ptOf = s => ph.circ
          ? {
            x: ph.circ.x + Math.cos(ph.circ.a0 + ph.dir * s / ph.circ.r)
              * ph.circ.r,
            y: ph.circ.y + Math.sin(ph.circ.a0 + ph.dir * s / ph.circ.r)
              * ph.circ.r
          }
          : lapPt(ph.t, s);
        const nearOf = p => {
          if (!ph.circ) return lapNearest(ph.t, p);
          let d = ph.dir > 0
            ? Math.atan2(p.y - ph.circ.y, p.x - ph.circ.x) - ph.circ.a0
            : ph.circ.a0 - Math.atan2(p.y - ph.circ.y, p.x - ph.circ.x);
          d = ((d % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
          return d * ph.circ.r;
        };
        const sNew = nearOf(headPos);
        let dlt = sNew - ph.s;
        if (dlt > ph.t.P / 2) dlt -= ph.t.P;
        if (dlt < -ph.t.P / 2) dlt += ph.t.P;
        ph.s = sNew;
        const look = ph.circ
          ? Math.min(LAP_LOOKAHEAD * segD, ph.circ.r * 1.2)
          : LAP_LOOKAHEAD * segD;
        const c = ptOf(ph.s + (ph.circ ? look : ph.dir * look));
        const err = wrapAngle(Math.atan2(c.y - headPos.y,
          c.x - headPos.x) - heading);
        /* same turn-in ramp as the seek: from a posed start (the
           honeycomb coils) the lap-join heading error can be ~180°,
           and full steering on frame one snaps a corner the whole
           body then visibly jumps through (Roger's 2026-11-23 clip) */
        const lapRamp = Math.min(1, phraseArc / (v * 0.35));
        const w = lapRamp * Math.max(-LAP_TURN, Math.min(LAP_TURN,
          err * LAP_GAIN * 180 / Math.PI)) * Math.PI / 180;
        run.wSm += (w - run.wSm) * Math.min(1, dt * 6);
        // once on the final loop, accelerate smoothly into the middle of
        // the three circuits and ease back down so 3 turns take ~1.5× time
        let pace = 1;
        if (ph.t.P <= bodyLen * SHRINK_TO) {
          const prog = ph.met !== undefined
            ? bodyLen + ph.met
            : Math.min(bodyLen, ph.fill);
          const u = Math.max(0, Math.min(1,
            prog / (bodyLen + ph.t.P * (WIND_TURNS - 1))));
          pace = 1 - 0.25 * u + WIND_ACCEL * Math.sin(Math.PI * u);
        }
        const step = v * pace * budget;
        heading += run.wSm * pace * budget;
        headPos.x += Math.cos(heading) * step;
        headPos.y += Math.sin(heading) * step;
        tipArc += step; phraseArc += step;
        if (ph.t.P <= bodyLen * SHRINK_TO) ph.fill += step - v * budget;
        budget = 0;
        // the loop "closes" when the head comes home to the tail —
        // actual meeting, not distance travelled. From there the head
        // winds WIND_TURNS-1 more circuits of the loop, then rests.
        // (fill is a failsafe cap if the meeting never registers)
        let done = ph.fill >= bodyLen * 4;
        if (ph.t.P <= bodyLen * SHRINK_TO) {
          if (ph.met === undefined && ph.fill >= bodyLen) {
            const tl = sampleTrail(bodyLen);
            if (Math.hypot(headPos.x - tl.x, headPos.y - tl.y)
              < segD * 0.45) ph.met = 0;
          }
          if (ph.met !== undefined) {
            ph.met += step;
            done = ph.met >= ph.t.P * (WIND_TURNS - 1);
          }
        }
        if (done) {
          // hand the glow its circle — the loop's own geometry
          if (!ring) ring = {
            x: ph.circ ? ph.circ.x : (ph.t.x0 + ph.t.x1) / 2,
            y: ph.circ ? ph.circ.y : (ph.t.y0 + ph.t.y1) / 2,
            r: ph.t.P / (2 * Math.PI), dir: ph.dir, ang: 0, arc: 0,
            orbiting: true
          };
          script.shift(); phraseArc = 0;
        }
        continue;
      }
      if (ph && ph.ring) {
        if (!ring) {
          const L = (N - 1) * SPACING_K * segD;
          ring = {
            x: bX + bW / 2, y: bY + bH / 2,
            r: Math.min(L / (2 * Math.PI), Math.min(bW, bH) * 0.38),
            dir: 0, ang: 0, arc: 0, orbiting: false
          };
        }
        const dx = headPos.x - ring.x, dy = headPos.y - ring.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (!ring.orbiting) {
          if (ring.dir === 0) {
            const ox = dx / dist, oy = dy / dist;
            ring.dir =
              (ox * Math.sin(heading) - oy * Math.cos(heading)) > 0 ? -1 : 1;
          }
          const ox = dx / dist, oy = dy / dist, s = ring.dir;
          const ax = ring.x + (s > 0 ? -oy : oy) * ring.r;
          const ay = ring.y + (s > 0 ? ox : -ox) * ring.r;
          const err = wrapAngle(Math.atan2(ay - headPos.y,
            ax - headPos.x) - heading);
          const ringRamp = Math.min(1, phraseArc / (v * 0.35));
          const w = ringRamp * Math.max(-LAP_TURN, Math.min(LAP_TURN,
            err * LAP_GAIN * 180 / Math.PI)) * Math.PI / 180;
          run.wSm += (w - run.wSm) * Math.min(1, dt * 6);
          heading += run.wSm * budget;
          const step = v * budget;
          headPos.x += Math.cos(heading) * step;
          headPos.y += Math.sin(heading) * step;
          tipArc += step; phraseArc += step;
          budget = 0;
          if (dist <= ring.r) {
            ring.orbiting = true;
            ring.ang = Math.atan2(dy, dx);
          }
          continue;
        }
        const dth = v / ring.r * budget;
        ring.ang += ring.dir * dth;
        ring.arc += v * budget;
        headPos.x = ring.x + Math.cos(ring.ang) * ring.r;
        headPos.y = ring.y + Math.sin(ring.ang) * ring.r;
        heading = ring.ang + ring.dir * Math.PI / 2;
        tipArc += v * budget; phraseArc += v * budget;
        budget = 0;
        if (ring.arc >= (N - 1) * SPACING_K * segD) {
          script.shift(); phraseArc = 0;
          glowT0 = depAge;
        }
        continue;
      }
      if (ph && ph.glow) {
        if (glowT0 < 0) glowT0 = depAge;
        budget = 0;
        break;
      }
      if (ph && ph.still) {
        // the no-motion ending: the body fades where it lies, then the
        // usual halo + numeral fade up at board centre — the ring exists
        // as halo geometry only, no body ever winds it
        if (!ring) {
          const L = (N - 1) * SPACING_K * segD;
          ring = {
            x: bX + bW / 2, y: bY + bH / 2,
            r: Math.min(L / (2 * Math.PI), Math.min(bW, bH) * 0.38),
            dir: 0, ang: 0, arc: 0, orbiting: false
          };
        }
        if (ph.t0 === undefined) ph.t0 = depAge;
        stillK = 1 - Math.min(1, (depAge - ph.t0) / STILL_FADE);
        if (stillK <= 0 && glowT0 < 0) glowT0 = depAge;
        budget = 0;
        break;
      }
      let w = ((ph && ph.turn) || 0) * Math.PI / 180;
      let step;
      if (ph && ph.seek) {
        if (!hole) { hole = pickHole(); holeShowArc = tipArc; }
        const dx = hole.x - headPos.x, dy = hole.y - headPos.y;
        const dist = Math.hypot(dx, dy);
        let ax = hole.x, ay = hole.y;
        if (script[1] && script[1].spin) {
          if (hole.spinDir === undefined) {
            const ox = -dx / dist, oy = -dy / dist;
            hole.spinDir =
              (ox * Math.sin(heading) - oy * Math.cos(heading)) > 0 ? -1 : 1;
          }
          const ox = -dx / dist, oy = -dy / dist;
          const s = hole.spinDir, R = HOLE_ORBIT * segD;
          ax = hole.x + (s > 0 ? -oy : oy) * R;
          ay = hole.y + (s > 0 ? ox : -ox) * R;
        }
        const err = wrapAngle(Math.atan2(ay - headPos.y, ax - headPos.x) - heading);
        /* driver A's law replaces the ramp+gain steering: proportional
           turn `err × respond` capped at a rate — gentle by construction
           on any error, so no ramp is needed; wSm is left parked so the
           shared integrate adds nothing on top */
        run.wSm = 0;
        w = 0;
        const swimStep = Math.max(-SWIM_TURN * budget, Math.min(SWIM_TURN * budget,
          err * Math.min(1, SWIM_RESPOND * budget)));
        heading += swimStep;
        if (script[1] && script[1].spin && dist <= HOLE_ORBIT * segD) {
          script.shift(); phraseArc = 0;
          continue;
        }
        /* tilt-style approach (Roger, 2026-11-24): the free snake
           eases its speed as the goal nears (drive falls with
           distance) — the seek does the same so docking is a
           settling-in, not a constant-speed dash that pops to a stop */
        const approach = Math.max(0.32, Math.min(1, dist / (segD * 3.5)));
        step = Math.min(dist, v * approach * budget);
        /* close counts as arrived: a capped turn rate orbits a near
           target forever at r = v/HOLE_TURN (~0.87·segD at departure
           speed) — so a one-disc capture is enough to dock. A NaN
           distance can never dock — snap home rather than chase a
           phantom forever (blank-screen lesson, 2026-11-22) */
        if (!isFinite(dist) || step >= dist || dist <= segD) {
          headPos.x = hole.x; headPos.y = hole.y;
          tipArc += dist; budget -= dist / v;
          holeArc = tipArc;
          script.shift(); phraseArc = 0;
          if (hole.hide && !script.length) {
            run.denHome = true;
            mlog('denHome');
            run.denHomeT = depAge;   // arrival time on the depart clock —
            // baked runs (departAt) count it the same as live frames
          }
          continue;
        }
      } else if (!ph) {
        if (run.denHome) {
          // the head is home; the body keeps coming — each segment's
          // read distance shortens to zero, then it hops onto its seat
          // (the last seatArc of run.gather is the hop itself)
          run.gather = Math.min((N - 1) * SPACING_K * segD +
            DEPART_SPEED * segD * 1.15 * SEAT_SECS,
            run.gather + v * budget);
          break;
        }
        if (holeArc !== null) {
          const back = tipArc - holeArc;
          const pace = 1 + 0.45 * Math.min(1, back / (segD * 2));
          tipArc += v * pace * budget;
          break;
        }
        step = v * budget;
      } else {
        step = Math.min(ph.arc - phraseArc, v * budget);
      }
      const dtStep = step / v;
      /* the shoulder jerk (Roger, 2026-11-23): a phrase joint can hand
         the steering a large error instantly, and the turn rate snaps —
         the head corners hard and every segment hops the kink. Smooth
         the rate itself so each joint is an S-bend, not a corner */
      run.wSm += (w - run.wSm) * Math.min(1, dt * 6);
      heading += run.wSm * dtStep;
      const preX = headPos.x, preY = headPos.y;
      headPos.x += Math.cos(heading) * step;
      headPos.y += Math.sin(heading) * step;
      /* a homecoming target lives inside the same bounded world the
         game did: the seek may brush a wall and turn along it, but it
         must never swim out of the canvas and vanish before docking */
      if (ph && ph.seek && hole && hole.hide) {
        const pad = segD * 0.55;
        headPos.x = Math.max(pad, Math.min(W - pad, headPos.x));
        headPos.y = Math.max(pad, Math.min(H - pad, headPos.y));
      }
      const moved = Math.hypot(headPos.x - preX, headPos.y - preY);
      tipArc += moved;
      phraseArc += moved;
      budget -= dtStep;
      if (ph && !ph.seek && phraseArc >= ph.arc - 1e-6) {
        script.shift(); phraseArc = 0;
        mlog('phrase -> ' + (script[0] ? Object.keys(script[0])[0] : 'end'));
        onPhrase && onPhrase(script[0] ? Object.keys(script[0])[0] : 'end');
      }
    }
    // the wriggle is baked into the trail: the head swims, the body
    // retraces the wiggly path — nothing to add at draw time
    const amp = (DEPART_AMP * Math.min(1, depAge / DEPART_RAMP)) * segD;
    let wob = Math.sin(depAge * DEPART_FREQ) * amp;
    /* a calm phrase runs straight — but easing, not a switch: when
       the lap hands to the (wriggling) seek, an instant wob on/off
       steps the trail sideways half a segment and every member then
       travels over the pothole (Roger's 17:12 clip, 2026-11-24) */
    const calmT = (script[0] && script[0].calm) ? 0 : 1;
    if (run.calmSm === undefined) run.calmSm = calmT;
    run.calmSm += (calmT - run.calmSm) * Math.min(1, dt * 4);
    wob *= run.calmSm;
    if (hole && hole.hide)
      // the swim keeps its sway until the last couple of segDs, so the
      // arrival reads as settling, not as a switch-off
      wob *= Math.max(0, Math.min(1,
        (Math.hypot(headPos.x - hole.x, headPos.y - hole.y)
          - segD * 0.8) / (segD * 2.2)));
    else if (hole)
      wob *= Math.max(0, Math.min(1,
        1 - (tipArc - holeShowArc) / (segD * 1.2)));
    if (ring && ring.orbiting)
      wob *= Math.max(0, 1 - ring.arc / (segD * 1.2));
    pushHead({
      x: headPos.x - Math.sin(heading) * wob,
      y: headPos.y + Math.cos(heading) * wob
    });
  }

  /* table head shading: dark (and pages without palette.js) keep the
     drifted rainbow arithmetic exactly; daylight takes the rod cloth
     shades from palette.js — one source file, per Roger 2026-12-07 */
  function tblShade(tbl) {
    /* no table yet (Tilt Snake's free pick, 2026-12-29): the creature
       keeps the family snake green until a head assigns it one */
    if (!tbl)
      return { hi: '#4fd6a8', lo: '#2aa178', edge: '#238a66', ink: '#fff' };
    /* same unification: the palette's specification in every mode —
       dark's head shades shift slightly onto the palette's copies,
       which is the price and point of specifying once */
    if (window.PAL && window.PAL.tableColour) {
      const c = window.PAL.tableColour(tbl);
      return { hi: c.a, lo: c.b, edge: c.edge, ink: c.ink };
    }
    const hue = (tbl * 31 + 200) % 360;
    return {
      hi: 'hsl(' + hue + ',62%,64%)',
      lo: 'hsl(' + hue + ',56%,28%)',
      edge: 'hsl(' + hue + ',58%,40%)',
      ink: '#fff'
    };
  }

  /* ---------- head grammar (same as the games) ---------- */
  function blinkScale(now) {
    if (blinkT0 < 0) {
      if (now < nextBlinkAt) return 1;
      blinkT0 = now;
    }
    const k = (now - blinkT0) / 1000 / BLINK_SECS;
    if (k >= 1) {
      blinkT0 = -1;
      nextBlinkAt = now + (BLINK_MIN + rng() * (BLINK_MAX - BLINK_MIN)) * 1000;
      return 1;
    }
    return 1 - Math.sin(k * Math.PI) * 0.88;
  }
  function drawHead(s, facing, now, sc) {
    const r = segD / 2 * (sc === undefined ? 1 : sc);
    const sh = tblShade(table);
    const g = ctx.createRadialGradient(
      s.x - r * 0.33, s.y - r * 0.33, r * 0.2, s.x, s.y, r);
    g.addColorStop(0, sh.hi);
    g.addColorStop(1, sh.lo);
    ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, 7);
    ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = sh.edge;
    ctx.stroke();
    gaze += wrapAngle(facing - gaze) * 0.14;
    const ex = Math.cos(gaze), ey = Math.sin(gaze);
    const px = -ey, py = ex;
    const sq = blinkScale(now);
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(s.x + ex * r * 0.38 + px * side * r * 0.36,
        s.y + ey * r * 0.38 + py * side * r * 0.36,
        r * 0.16, Math.max(r * 0.16 * sq, r * 0.03), gaze, 0, 7);
      ctx.fillStyle = '#101418'; ctx.fill();
    }
  }
  /* the interactive head — the one canvas head for station/rail and
     celebration contexts (ported verbatim from snake-puzzle's drawHead
     2026-11-22; the engine's own drawHead stays for departures — a
     simpler register). Pure renderer: the page computes `look` (its
     gaze target, e.g. watching the piece in hand) and `sq` (lid
     openness — the page owns its blink clock: a scripted wink must
     never collide with a random blink).
     face: 0 = eyes on the heading, 1 = turned to look out at you;
     fac: the repertoire recipe — {l,r} lids, bob, yaw, gx, gy. */
  function stationHead(c, sd, s, nxt, tbl, now, face, fac, look, sq) {
    nxt = nxt || { x: s.x, y: s.y + 1 };
    fac = fac || { l: 1, r: 1 };
    if (sq === undefined) sq = 1;   // lid openness — the page owns its
    // blink clock (a scripted wink must never collide with a random one)
    const ang = Math.atan2(s.y - nxt.y, s.x - nxt.x);
    const r = sd / 2 * (1 + 0.1 * face);   // 0.1 = LOOK_GROW
    const sh = tblShade(tbl);
    c.save();
    c.translate(0, (fac.bob || 0) * r * 2);

    const g = c.createRadialGradient(
      s.x - r * 0.33, s.y - r * 0.33, r * 0.2,
      s.x, s.y, r);
    g.addColorStop(0, sh.hi);
    g.addColorStop(1, sh.lo);
    c.beginPath(); c.arc(s.x, s.y, r, 0, 7);
    c.fillStyle = g; c.fill();
    c.lineWidth = 1.5;
    c.strokeStyle = sh.edge;
    c.stroke();

    const ex = Math.cos(look), ey = Math.sin(look);
    const px = -ey, py = ex;
    // each eye eases from its place on the heading to the front of the
    // face — the left-hand eye stays the left-hand eye, so none cross
    const eyes = [-1, 1].map(side => ({
      x: s.x + ex * r * 0.38 + px * side * r * 0.36,
      y: s.y + ey * r * 0.38 + py * side * r * 0.36
    })).sort((a, b) => a.x - b.x);
    /* pupils clipped to the head's rim — the yaw sends them round
       one edge and back round the other, as on the lab's obverse */
    c.save();
    c.beginPath(); c.arc(s.x, s.y, r, 0, 7); c.clip();
    eyes.forEach((e, k) => {
      const fx = s.x + (k ? 1 : -1) * r * 0.34, fy = s.y - r * 0.06;
      const x = e.x + (fx - e.x) * face + (fac.gx || 0) * r +
          Math.sin(fac.yaw || 0) * r * .5,
        y = e.y + (fy - e.y) * face + (fac.gy || 0) * r;
      const er = r * (0.16 + 0.03 * face);
      const lid = Math.min(sq, k ? fac.r : fac.l);
      c.beginPath();
      c.ellipse(x, y, er, Math.max(er * lid, r * 0.03),
        look * (1 - face), 0, 7);
      c.fillStyle = '#101418'; c.fill();
    });
    c.restore();
    c.restore();
  }

  function numeral(v, cx, cy, size, colour) {
    ctx.font = '700 ' + size + 'px Andika, -apple-system, system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = colour;
    ctx.fillText(v, cx, cy);
  }

  /* ---------- the chip journey ----------
     The shared path a snake travels between its rail station and the
     board (Roger's unified completion, 2026-12-29 — the chip is the
     snake's home): emerge = station → spine tail→head, so the head
     pours out first and each segment lands on its own dealt spot;
     return = spine head end → station, nose-first, the body feeding
     in behind until only the head remains. Pages drive the journeys
     themselves (their state machines differ); this is the geometry. */
  function travelPath(list, station) {
    const pts = [{ x: station.x, y: station.y }];
    for (let i = list.length - 1; i >= 0; i--)
      pts.push({ x: list[i].x, y: list[i].y });
    const cum = [0];
    for (let i = 1; i < pts.length; i++)
      cum.push(cum[i - 1] + Math.hypot(
        pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    // sI[i] = the arc distance where segment i must land
    const sI = list.map((_, i) => cum[cum.length - 1 - i]);
    return { pts, cum, sI, D: cum[cum.length - 1] };
  }
  function travelPathHome(list, station) {
    const pts = [];
    for (let i = list.length - 1; i >= 0; i--)
      pts.push({ x: list[i].x, y: list[i].y });
    pts.push({ x: station.x, y: station.y });
    const cum = [0];
    for (let i = 1; i < pts.length; i++)
      cum.push(cum[i - 1] + Math.hypot(
        pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    const sI = list.map((_, i) => cum[cum.length - 2 - i]);
    return { pts, cum, sI, D: cum[cum.length - 1] };
  }
  /* the point + forward tangent at arc s along a travel path */
  function travelAt(m, s) {
    const { pts, cum, D } = m;
    s = Math.max(0, Math.min(D, s));
    let i = 1;
    while (i < cum.length - 1 && cum[i] < s) i++;
    const span = cum[i] - cum[i - 1] || 1;
    const k = (s - cum[i - 1]) / span;
    return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k,
             y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * k,
             tx: (pts[i].x - pts[i - 1].x) / span,
             ty: (pts[i].y - pts[i - 1].y) / span };
  }

  /* ---------- begin ---------- */
  function begin(opts) {
    ctx = opts.ctx; W = opts.W; H = opts.H;
    bX = opts.board.x; bY = opts.board.y; bW = opts.board.w; bH = opts.board.h;
    segD = opts.segD; table = opts.table; segs = opts.segs;
    birthD = opts.birthD || 0;
    onFade = opts.onFade || null; onDone = opts.onDone || null;
    onPhrase = opts.onPhrase || null;
    beginN++;
    pageKind = opts.kind || null;
    coilTarget = opts.target || null;
    doClear = opts.clear !== false;
    holdCoil = !!opts.hold;
    fadeFired = false;
    // the trail IS the pose, read tail→head — the celebration starts from
    // exactly where the game left the snake
    trail = segs.map(s => ({ x: s.x, y: s.y })).reverse();
    from = segs.map(s => ({ x: s.x, y: s.y }));
    const t0 = opts.now !== undefined ? opts.now : performance.now();
    mT0 = t0;
    mlog('begin ' + (pageKind || '?'));
    settleT = t0;
    headPos = { x: segs[0].x, y: segs[0].y };
    tipArc = 0; hole = null; holeArc = null; script = [];
    spinning = false; whirlpool = false; spinProg = 0;
    ring = null; glowT0 = -1; stillK = 1;
    /* new run = new object — the lesson of the second-completion blank
       (2026-11-22): run flags that reset only in startDepart let the
       roost block read game one's leftovers during 'beat' and satisfy
       the ending in one frame, the !denDone guard swallowing onDone —
       blank screen, locked row. begin() is the invariant: no
       leftovers, by construction. */
    run = { denHome: false, denDone: false, gather: 0, denHomeT: 0,
      roost: false, roostT: 0, seats: null, pile: null, wSm: 0,
      fidgets: null, twistSt: null,
      roostSecs: opts.roostSecs !== undefined ? opts.roostSecs : ROOST_SECS };
    dockPt = null;
    prevNow = t0;
    gaze = Math.atan2(segs[0].y - segs[1].y, segs[0].x - segs[1].x);
    nextBlinkAt = t0 + 2000 + rng() * 2000;
    blinkT0 = -1;
    const at = parseFloat(qs.get('departAt'));
    if (at > 0) {
      settleT = t0 - 2000;                  // a baked run pretends the
      state = 'depart';                     // settle already happened
      startDepart(undefined, t0);
      departT = t0 - at * 1000;
      const steps = Math.ceil(at / 0.016);
      for (let k = 0; k < steps; k++) driveHead(0.016, k * 0.016);
    } else if (opts.skipBeat) {
      startDepart(undefined, t0);
    } else {
      state = 'beat';
      beatT = t0;
    }
  }

  /* ---------- frame ---------- */
  function frame(now) {
    if (state === 'gone' && holdCoil && lastSnap) {
      if (doClear) {
        ctx.fillStyle = '#101418';
        ctx.fillRect(0, 0, W, H);
      }
      drawCoil(lastSnap, now);
      return;
    }
    if (state === 'off' || state === 'gone' || !segs.length) return;
    if (doClear) {
      ctx.fillStyle = window.PAL ? window.PAL.page : '#101418';
      ctx.fillRect(0, 0, W, H);
    }

    const dt = Math.min((now - prevNow) / 1000 || 0.016, 0.05);
    prevNow = now;
    const departAge = state === 'depart' ? (now - departT) / 1000 : 0;
    const settleAge = (now - settleT) / 1000;
    if (state === 'depart') driveHead(dt, departAge + dt);
    if (state === 'beat' &&
      now - beatT > (N - 1) * BEAT_STAGGER * 1000 + BEAT_HOLD * 1000 + 250)
      startDepart(undefined, now);

    // (home reporting lives in the run.pile block below — onDone fires
    // when the last seat is taken)

    // the hole, if there is one, under everything — a flat sandy circle
    if (hole && !hole.hide) {
      const grow = Math.min(1, (tipArc - holeShowArc) / (segD * 0.8));
      const r = segD * 0.85 * grow;
      if (r > 0.5) {
        const g = ctx.createRadialGradient(hole.x, hole.y, 0,
          hole.x, hole.y, r);
        g.addColorStop(0, '#6e5f42');
        g.addColorStop(0.75, '#b7a273');
        g.addColorStop(1, '#d9c49a');
        ctx.beginPath();
        ctx.arc(hole.x, hole.y, r, 0, 7);
        ctx.fillStyle = g; ctx.fill();
        ctx.beginPath();
        ctx.arc(hole.x, hole.y, r * 0.97, 0, 7);
        ctx.strokeStyle = 'rgba(140,120,80,.45)';
        ctx.lineWidth = 2; ctx.stroke();
      }
    }

    // the glow ending: a warm glow fills the coil's inner circle, then
    // fades down as the numeral fades up; the numeral outlives the ring
    // by a beat (unless holdCoil is set, in which case the coil and
    // numeral stay visible)
    let fadeK = 1, numA = 0, haloR = 0, haloA = 0;
    if (glowT0 >= 0 && ring) {
      const ga = departAge - glowT0;
      // blooms in with a bright swell, settling to full by ~0.7 s
      const bloom = Math.max(0, Math.min(1, ga / 0.35))
        * (1 + 0.35 * Math.sin(Math.PI * Math.max(0, Math.min(1, ga / 0.7))));
      fadeK = holdCoil ? 1 : (ga <= GLOW_SECS ? 1
        : Math.max(0, 1 - (ga - GLOW_SECS) / FADE_SECS));
      const nk = Math.max(0, Math.min(1, (ga - 0.7) / NUM_RISE));
      const held = holdCoil || ga <= GLOW_SECS + FADE_SECS + NUM_LINGER;
      numA = nk * nk * (3 - 2 * nk) *
        (held ? 1 : Math.max(0, 1 -
          (ga - GLOW_SECS - FADE_SECS - NUM_LINGER) / NUM_FADE));
      haloR = innerGlowR(ring, segD);
      haloA = bloom * fadeK * (1 - nk * nk * (3 - 2 * nk));
      drawInnerGlow(ring.x, ring.y, haloR, haloA);
      if (!fadeFired && !held) {   // the numeral's terminal dim — the
        fadeFired = true;          // end-card fades up over it
        if (onFade) onFade();
      }
    }

    // body sampled back along the trail
    const sp = SPACING_K * segD;
    const pos = [];
    let allGone = true;
    for (let i = 0; i < N; i++) {
      const sm = sampleTrail(Math.max(0, i * sp - run.gather));
      let sc = 1;
      if (state === 'depart') {
        if (sm.x < -segD || sm.x > W + segD || sm.y < -segD || sm.y > H + segD) {
          pos[i] = null; continue;
        }
        if (whirlpool && hole) {
          let dx = sm.x - hole.x, dy = sm.y - hole.y;
          const d = Math.hypot(dx, dy) || 1;
          sc = Math.max(0, Math.min(1, d / (HOLE_ORBIT * segD)))
            * (1 - 0.7 * spinProg);
          if (holeArc !== null) {
            const a = (hole.spinDir || 1) * (tipArc - holeArc) /
              Math.max(d, segD * 0.35);
            const ca = Math.cos(a), sa = Math.sin(a);
            const rx = dx * ca - dy * sa, ry = dx * sa + dy * ca;
            dx = rx; dy = ry;
            const depth = (tipArc - holeArc) - i * sp;
            if (depth > 0) {
              const f = Math.min(1, depth / (SINK_LEN * segD));
              const s2 = 1 - f * f * (3 - 2 * f);
              sc = Math.min(sc, s2);
              dx *= s2; dy *= s2;
            }
            sm.x = hole.x + dx; sm.y = hole.y + dy;
          }
        } else if (holeArc !== null) {
          const depth = (tipArc - holeArc) - i * sp;
          if (depth > 0) {
            const f = Math.min(1, depth / (DIVE_LEN * segD));
            sc = Math.min(sc, 1 - f);
            sm.x += (hole.x - sm.x) * f * f;
            sm.y += (hole.y - sm.y) * f * f;
          }
        }
        if (sc <= 0.02) { pos[i] = null; }
        else allGone = false;
      }
      if (state !== 'depart') allGone = false;
      if (pos[i] === null && state === 'depart') continue;
      pos[i] = { x: sm.x, y: sm.y, sc, birth: 1 };
      // settle-in: ease from the position the page left each segment to
      // its trail spot — no visible rearrangement at the handover. If
      // the page also names a birth diameter, size rides the same ease:
      // lattice circles thicken into snake beads instead of being
      // replaced by them in a jump.
      if (settleAge < SETTLE_SECS + N * SETTLE_STAGGER) {
        const st = Math.max(0, Math.min(1,
          (settleAge - i * SETTLE_STAGGER) / SETTLE_SECS));
        const e = st * st * (3 - 2 * st);
        pos[i].x = from[i].x + (pos[i].x - from[i].x) * e;
        pos[i].y = from[i].y + (pos[i].y - from[i].y) * e;
        if (birthD) {
          const k = birthD / segD;
          pos[i].birth = k + (1 - k) * e;
        }
      }
    }
    // home — the run.pile gathers (Roger, 2026-11-04): the head scans and
    // bobs from the moment it parks. The body keeps walking the trail
    // until each segment reaches the tip, then takes a fixed seat in
    // an overlapping mound behind the head — the pack gathered one
    // card at a time, tail last. Settled, the heap stays restless:
    // a standing-still wriggle, small shifts out of place and back.
    if (run.denHome) {
      const tip = sampleTrail(0);
      const facing = Math.atan2(tip.ty, tip.tx);
      if (!run.seats && PILE === 'run.seats') {
        run.seats = [];
        PILE_ROWS.forEach((cnt, r) => {
          PILE_ORDERS[cnt].forEach(k => {
            run.seats.push({
              u: -PILE_U[r] * segD + (rng() - 0.5) * PILE_JIT * segD,
              p: (k - (cnt - 1) / 2) * PILE_GAP * segD +
                (rng() - 0.5) * PILE_JIT * segD
            });
          });
        });
      }
      if (!run.twistSt) run.twistSt = { a: 0, tgt: 0, next: now + 1400 + rng() * 2000 };
      if (now >= run.twistSt.next) {
        run.twistSt.tgt = (rng() * 2 - 1) * TWIST_MAX *
          (rng() < 0.22 ? 1.25 : 1);   // the odd bigger look-back
        run.twistSt.next = now + (TWIST_MIN + rng() * TWIST_SPAN) * 1000;
      }
      run.twistSt.a += wrapAngle(run.twistSt.tgt - run.twistSt.a) * TWIST_EASE;
      const la = facing + Math.PI / 2 * Math.sign(run.twistSt.a || 1);
      const lean = Math.min(1, Math.abs(run.twistSt.a) / TWIST_MAX)
        * LEAN_AMP * segD;
      if (pos[0]) {
        pos[0].x += Math.cos(la) * lean
          + Math.sin(now / 1500 + 1) * HEAD_BOB * 0.5 * segD;
        pos[0].y += Math.sin(la) * lean
          + Math.sin(now / 850) * HEAD_BOB * segD;
      }
      dockPt = pos[0] ? { x: pos[0].x, y: pos[0].y } : null;
      const ax = pos[0] ? pos[0].x : tip.x, ay = pos[0] ? pos[0].y : tip.y;
      if (!run.denHomeT) run.denHomeT = departAge;   // live-path fallback
      if (run.roost) {
        /* the row-homecoming: the body feeds into the head a disc at a
           time (nearest first, tail last) until the head stands alone —
           then a beat of the restless glance (run.twistSt, already running
           above) before it goes still and the page takes the head over
           as a row button */
        for (let i = 1; i < N; i++)
          if (pos[i] && i * sp - run.gather <= 0) pos[i] = null;
        if (!run.denDone && run.gather >= (N - 1) * sp) {
          mlog('denDone');
          run.denDone = true; run.roostT = now;
          if (onDone) { doneN++; onDone(now); } // the page fades the row up now —
          // the canvas head keeps glancing until 'gone'
        }
        if (run.denDone && now - run.roostT > run.roostSecs * 1000) {
          mlog('gone');
          state = 'gone';
          if (!fadeFired) { fadeFired = true; if (onFade) onFade(now); }
          return;
        }
      } else if (PILE === 'melt') {
        // momentum continues: every segment keeps pressing toward the
        // head at run.gather pace; accommodation happens by contact —
        // overlaps push apart, and the slide goes sideways. The heap
        // is never assigned shape — it jams where physics leaves it.
        const gv = DEPART_SPEED * segD * 1.15;
        const min = MELT_MIN * segD;
        const meltStep = st => {
          for (let i = 1; i < N; i++) {
            if (!run.pile[i]) continue;
            const dx = ax - run.pile[i].x, dy = ay - run.pile[i].y;
            const d = Math.hypot(dx, dy) || 1;
            run.pile[i].x += dx / d * gv * st;
            run.pile[i].y += dy / d * gv * st;
          }
          for (let pass = 0; pass < 4; pass++) {
            for (let i = 1; i < N; i++) {
              if (!run.pile[i]) continue;
              let dx = run.pile[i].x - ax, dy = run.pile[i].y - ay;
              let d = Math.hypot(dx, dy);
              if (d < min) {
                const push = (min - d) / (d || 1);
                run.pile[i].x += dx * push; run.pile[i].y += dy * push;
              }
              for (let j = 1; j < i; j++) {
                if (!run.pile[j]) continue;
                dx = run.pile[i].x - run.pile[j].x; dy = run.pile[i].y - run.pile[j].y;
                d = Math.hypot(dx, dy);
                if (d < min) {
                  const half = (min - d) / (d || 1) * 0.5;
                  run.pile[i].x += dx * half; run.pile[i].y += dy * half;
                  run.pile[j].x -= dx * half; run.pile[j].y -= dy * half;
                }
              }
            }
          }
        };
        if (!run.pile) {
          // seed from the body's natural arrival arrangement — the
          // trail as it lay when the head parked, NOT the gathered
          // sample (all-at-tip seeds coincide and can't separate)
          run.pile = segs.map((s, i) => {
            if (!i) return null;
            const p = sampleTrail(i * sp);
            return { x: p.x, y: p.y };
          });
          // a baked run pretends the melt already ran — step it forward
          // so stills show the settled heap, not its first instant
          const bake = Math.min(4, Math.max(0, departAge - run.denHomeT));
          for (let k = 0; k < bake / 0.016; k++) meltStep(0.016);
        }
        meltStep(dt);
        for (let i = 1; i < N; i++)
          if (run.pile[i]) pos[i] = { x: run.pile[i].x, y: run.pile[i].y, sc: 1 };
        if (!run.denDone && departAge - run.denHomeT > MELT_SETTLE) {
          run.denDone = true;
          if (onDone) { doneN++; onDone(now); }
        }
      } else {
        // 'run.seats': each arrived segment takes a fixed place in a
        // three-row mound behind the head, tail last
        const ux = Math.cos(facing), uy = Math.sin(facing);
        const px = -uy, py = ux;
        const seatArc = DEPART_SPEED * segD * 1.15 * SEAT_SECS;
        let allSeated = true;
        for (let i = 1; i < N; i++) {
          const d = i * sp - run.gather;
          if (d > 0) { allSeated = false; continue; }
          const k = Math.min(1, -d / seatArc);
          const e = k * k * (3 - 2 * k);
          const st = run.seats[i - 1];
          const tx = ax + ux * st.u + px * st.p;
          const ty = ay + uy * st.u + py * st.p;
          pos[i] = pos[i] || { x: ax, y: ay, sc: 1 };
          pos[i].x = ax + (tx - ax) * e;
          pos[i].y = ay + (ty - ay) * e;
          if (k < 1) allSeated = false;
        }
        if (!run.denDone && allSeated) {
          run.denDone = true;
          if (onDone) { doneN++; onDone(now); }
        }
      }
      if (run.denDone) {
        if (!run.fidgets) run.fidgets = segs.map((s, i) => ({
          t0: -1,
          next: now + (qs.has('fig') ? 200 + i * 60
            : 700 + rng() * FIDGET_SPAN * 1000 * (0.3 + i / N)),
          a: 0, amp: 0
        }));
        let act = 0;
        run.fidgets.forEach(f => {
          if (f.t0 >= 0 && now - f.t0 < FIDGET_DUR * 1000) act++;
        });
        run.fidgets.forEach((f, i) => {
          if (!i || !pos[i]) return;
          if (f.t0 < 0 && now >= f.next && act < 3) {
            f.t0 = now; act++;
            // stir outward from the seat, a touch sideways
            f.a = Math.atan2(pos[i].y - ay, pos[i].x - ax)
              + (rng() - 0.5) * 1.4;
            f.amp = (0.5 + rng() * 0.5) * FIDGET_AMP * segD;
          }
          if (f.t0 < 0) return;
          const k = (now - f.t0) / (FIDGET_DUR * 1000);
          if (k >= 1) {
            f.t0 = -1;
            f.next = now + (FIDGET_MIN + rng() * FIDGET_SPAN) * 1000;
            return;
          }
          const w = Math.sin(k * Math.PI);
          pos[i].x += Math.cos(f.a) * f.amp * w;
          pos[i].y += Math.sin(f.a) * f.amp * w;
        });
      }
    }

    if (qs.has('animdbg') && state === 'depart') {
      document.title = pos.map(p => p ?
        Math.round(p.x) + ',' + Math.round(p.y) : 'x').join(' ');
      ctx.fillStyle = '#9ab0c0'; ctx.font = '11px monospace';
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText('run.denHome=' + run.denHome + ' run.denDone=' + run.denDone +
        ' run.gather=' + Math.round(run.gather) +
        ' p1=' + (pos[1] ? Math.round(pos[1].x) + ',' + Math.round(pos[1].y) : 'null') +
        ' p12=' + (pos[12] ? Math.round(pos[12].x) + ',' + Math.round(pos[12].y) : 'null'), 8, 8);
    }
    /* watchdog (2026-11-22): a 'home' departure that outlives its
       whole script — lap ≈10s + dive + run.roost ≈6s — has lost its snake;
       failing safe beats a blank screen: finish the ending so the
       page gets its row back either way */
    if (run.roost && state === 'depart' && departAge > 30) {
      state = 'gone';
      if (!fadeFired) { fadeFired = true; if (onFade) onFade(now); }
      if (onDone) { doneN++; onDone(now); }
      return;
    }
    if (state === 'depart' && !holdCoil && (allGone || (glowT0 >= 0 &&
      departAge - glowT0 > GLOW_SECS + FADE_SECS + NUM_LINGER + NUM_FADE))) {
      state = 'gone';
      if (!fadeFired) { fadeFired = true; if (onFade) onFade(); }
      if (onDone) { doneN++; onDone(); }
      return;
    }
    const headTip = sampleTrail(0);
    const headFacing = Math.atan2(headTip.ty, headTip.tx);

    ctx.globalAlpha = fadeK * stillK;   // ring fade; stillK fades the body
    // early on the no-motion path (stays 1 everywhere else)
    ctx.beginPath();
    let started = false;
    for (let i = 0; i < N; i++) {
      if (!pos[i]) continue;
      if (!started) { ctx.moveTo(pos[i].x, pos[i].y); started = true; }
      else ctx.lineTo(pos[i].x, pos[i].y);
    }
    ctx.strokeStyle = 'rgba(90,110,130,.25)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // segments back-to-front; a celebrating snake is whole — blanks
    // draw as filled
    for (let i = N - 1; i >= 0; i--) {
      if (!pos[i]) continue;
      const s = segs[i], r = segD / 2;
      const birth = pos[i].birth || 1;
      if (i === 0) {
        drawHead(pos[0], headFacing + (run.twistSt ? run.twistSt.a : 0),
          now, pos[0].sc * birth);
        continue;
      }
      let pop = 0;
      if (state === 'beat') {
        const k = (now - beatT) / 1000 - i * BEAT_STAGGER;
        if (k > 0 && k < BEAT_HOLD) pop = Math.sin(k / BEAT_HOLD * Math.PI);
      }
      const rr = r * (1 + pop * 0.12) * pos[i].sc * birth;
      ctx.beginPath(); ctx.arc(pos[i].x, pos[i].y, rr, 0, 7);
      ctx.fillStyle = tableColour(table); ctx.fill();
      if (pop > 0) {
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.85 * pop) + ')';
        ctx.stroke();
      }
      numeral(s.expected, pos[i].x, pos[i].y, segD * 0.34 * pos[i].sc * birth,
        tblShade(table).ink);
    }
    ctx.globalAlpha = 1;

    // the numeral the ring resolved into — drawn last, on its own alpha
    if (numA > 0.01 && ring) {
      ctx.font = '800 ' + (segD * (table >= 10 ? 0.8 : 1.05)) +
        'px Andika, -apple-system, system-ui, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255,240,200,' + numA + ')';
      ctx.fillText(table, ring.x, ring.y);
    }

    if (state === 'depart' && holdCoil && glowT0 >= 0 &&
      departAge - glowT0 >= 0.7 + NUM_RISE + 0.1) {
      lastSnap = {
        table, segD,
        segs: segs.map(s => ({ ...s })),
        pos: pos.map(p => p ? { ...p } : null),
        headFacing,
        gaze,
        ring: ring ? { ...ring } : null,
        haloR, haloA,
        nextBlinkAt: now + 2000 + rng() * 2000,
        blinkT0: -1
      };
      state = 'gone';
      if (!fadeFired) { fadeFired = true; if (onFade) onFade(now); }
      if (onDone) { doneN++; onDone(now); }
    }
  }

  function snapshot() { return lastSnap; }

  // warm glow filling the coil up to the body's inner edge (segments have
  // radius segD / 2, and are drawn over the glow's rim)
  function innerGlowR(rg, sd) {
    return Math.max(sd * 0.3, rg.r - sd * 0.5);
  }

  function drawInnerGlow(x, y, r, a) {
    if (a <= 0.005 || r <= 0) return;
    const k = f => Math.min(1, f * a);
    // near-white heart into warm gold, added to the background as light
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,250,225,' + k(0.95) + ')');
    g.addColorStop(0.35, 'rgba(255,220,130,' + k(0.8) + ')');
    g.addColorStop(0.75, 'rgba(255,175,60,' + k(0.55) + ')');
    g.addColorStop(1, 'rgba(255,150,40,' + k(0.3) + ')');
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fillStyle = g; ctx.fill();
    ctx.restore();
  }

  function drawCoil(snap, now) {
    if (!snap || !ctx) return;
    const { table: tbl, segD: sd, segs: sgs, pos, ring: rg, haloR, haloA } = snap;
    if (rg) drawInnerGlow(rg.x, rg.y, haloR, haloA);
    ctx.beginPath();
    let started = false;
    for (let i = 0; i < sgs.length; i++) {
      if (!pos[i]) continue;
      if (!started) { ctx.moveTo(pos[i].x, pos[i].y); started = true; }
      else ctx.lineTo(pos[i].x, pos[i].y);
    }
    ctx.strokeStyle = 'rgba(90,110,130,.25)';
    ctx.lineWidth = 3;
    ctx.stroke();

    const r = sd / 2;
    const sh = tblShade(tbl);
    for (let i = sgs.length - 1; i >= 0; i--) {
      if (!pos[i]) continue;
      if (i === 0) {
        const s = pos[0];
        const g = ctx.createRadialGradient(
          s.x - r * 0.33, s.y - r * 0.33, r * 0.2, s.x, s.y, r);
        g.addColorStop(0, sh.hi);
        g.addColorStop(1, sh.lo);
        ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, 7);
        ctx.fillStyle = g; ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = sh.edge;
        ctx.stroke();
        let sq = 1;
        if (now !== undefined) {
          if (snap.blinkT0 < 0) {
            if (now >= snap.nextBlinkAt) snap.blinkT0 = now;
          }
          if (snap.blinkT0 >= 0) {
            const k = (now - snap.blinkT0) / 1000 / BLINK_SECS;
            if (k >= 1) {
              snap.blinkT0 = -1;
              snap.nextBlinkAt = now + (BLINK_MIN + rng() * (BLINK_MAX - BLINK_MIN)) * 1000;
            } else {
              sq = 1 - Math.sin(k * Math.PI) * 0.88;
            }
          }
        }
        const ex = Math.cos(snap.gaze), ey = Math.sin(snap.gaze);
        const px = -ey, py = ex;
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.ellipse(s.x + ex * r * 0.38 + px * side * r * 0.36,
            s.y + ey * r * 0.38 + py * side * r * 0.36,
            r * 0.16, Math.max(r * 0.16 * sq, r * 0.03), snap.gaze, 0, 7);
          ctx.fillStyle = '#101418'; ctx.fill();
        }
        continue;
      }
      ctx.beginPath(); ctx.arc(pos[i].x, pos[i].y, r, 0, 7);
      ctx.fillStyle = tableColour(tbl); ctx.fill();
      numeral(sgs[i].expected, pos[i].x, pos[i].y, sd * 0.34, sh.ink);
    }
    if (rg) {
      ctx.font = '800 ' + (sd * (tbl >= 10 ? 0.8 : 1.05)) +
        'px Andika, -apple-system, system-ui, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255,240,200,1)';
      ctx.fillText(tbl, rg.x, rg.y);
    }
  }

  return {
    begin,
    frame,
    pose,
    travelPath,
    travelPathHome,
    travelAt,
    snapshot,
    drawCoil,
    stationHead,
    dockPos() { return dockPt; },
    get docked() { return !!(run && run.denDone); },
    mclock,
    mlog,
    get state() { return state; },
    // live internals for the blank-screen hunt (the mstat line reads this)
    get _dbg() {
      return 'b:' + beginN + ' dn:' + doneN + ' k:' + pageKind +
        ' dH:' + (run && run.denHome ? 1 : 0) +
        ' dD:' + (run && run.denDone ? 1 : 0) +
        ' g:' + Math.round(run ? run.gather : 0) +
        ' r:' + (run && run.roost ? 1 : 0);
    }
  };
})();
