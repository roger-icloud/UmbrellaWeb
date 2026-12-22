/* touchdrag.js — the family's shared finger-drag grammar (Roger
   2026-12-16: "is there a single function in a common file for this —
   if not I suggest it would be a good idea").
   The grammar, born in snake-puzzle, proven in the merged snake:
     · a finger down anywhere grabs the object WHERE IT IS — the drag
       mirrors the finger's movement 1:1 from the grab point;
     · the object rides one diameter ABOVE the finger — a coin the
       finger pushes from beneath, never hidden under it;
     · the FINGER position is smoothed (tau ~40ms), never the object —
       iOS delivers finger positions in discrete samples and smoothing
       bridges them; invisible as lag, visible as calm;
     · the doughnut ring is drawn at the finger while held;
     · a quick still down-up is a TAP, reported to the game — anything
       moved is a drag and never taps.
   Consumers supply the coordinate mapping, the object's diameter and
   position, and drive the object toward the want each frame. */
window.TouchDrag = (function () {
  function attach(canvas, opts) {
    const tauMs = opts.tauMs || 40;
    const liftShare = opts.lift !== undefined ? opts.lift : 1.0;
    const ringShare = opts.ring !== undefined ? opts.ring : 0.95;
    const tapMove = opts.tapMove || 10;
    const tapMs = opts.tapMs || 300;
    const st = {
      active: false, x: 0, y: 0, sx: 0, sy: 0,
      grabX: 0, grabY: 0, objX: 0, objY: 0,
      moved: false, downT: 0, lastT: 0
    };
    function evtPoint(evt) {
      const e = evt.touches && evt.touches.length ? evt.touches[0] : evt;
      return opts.toBoard(e.clientX, e.clientY);
    }
    function down(evt) {
      if (opts.enabled && !opts.enabled()) return;
      if (evt.cancelable) evt.preventDefault();
      const p = evtPoint(evt);
      st.active = true; st.moved = false;
      st.x = st.sx = st.grabX = p.x;
      st.y = st.sy = st.grabY = p.y;
      const o = opts.getPos();
      st.objX = o.x; st.objY = o.y;
      st.downT = performance.now();
      st.lastT = 0;
      st.vx = st.vy = 0;   /* the lead starts life empty-handed */
      st.plx = st.ply = undefined; st.plift = 0;   /* livePos anchors */
      if (opts.onGrab) opts.onGrab(p.x, p.y);
    }
    function move(evt) {
      if (!st.active) return;
      if (evt.cancelable) evt.preventDefault();
      const p = evtPoint(evt);
      st.x = p.x; st.y = p.y;
      if (Math.hypot(st.x - st.grabX, st.y - st.grabY) > tapMove) st.moved = true;
    }
    function up() {
      if (!st.active) return;
      st.active = false;
      if (!st.moved && performance.now() - st.downT < tapMs && opts.onTap)
        opts.onTap(st.grabX, st.grabY);
    }
    canvas.addEventListener('touchstart', down, { passive: false });
    canvas.addEventListener('touchmove', move, { passive: false });
    canvas.addEventListener('touchend', up, { passive: false });
    canvas.addEventListener('touchcancel', up, { passive: false });
    canvas.addEventListener('mousedown', down);
    document.addEventListener('mousemove', (e) => { if (st.active) move(e); });
    document.addEventListener('mouseup', up);

    /* smooth the finger and compute where the carried object should be:
       mirrored 1:1 from the grab, riding lift diameters above it.
       Returns null while no finger is down. */
    function update(now) {
      if (!st.active) return null;
      const dtMs = st.lastT ? Math.min(now - st.lastT, 100) : 16;
      st.lastT = now;
      const lerp = 1 - Math.exp(-dtMs / tauMs);
      const psx = st.sx, psy = st.sy;
      st.sx += (st.x - st.sx) * lerp;
      st.sy += (st.y - st.sy) * lerp;
      /* predictive lead (Roger 2026-12-18): smoothing costs a constant
         few pixels of trailing at speed — but the finger's velocity is
         knowable, so aim one tau AHEAD of the smoothed position. The
         lead cancels the trailing exactly at steady motion and dies
         away at rest, where jitter would live. Velocity itself is
         smoothed so a single wild sample can't throw the aim */
      const dtSec = Math.max(dtMs / 1000, 0.001);
      const nvx = (st.sx - psx) / dtSec, nvy = (st.sy - psy) / dtSec;
      st.vx = (st.vx || 0) + (nvx - (st.vx || 0)) * lerp;
      st.vy = (st.vy || 0) + (nvy - (st.vy || 0)) * lerp;
      const leadS = tauMs / 1000;
      const lx = st.sx + st.vx * leadS, ly = st.sy + st.vy * leadS;
      /* the lift engages only as the finger TRAVELS (Roger 2026-12-18):
         a mere tap must not hop the object — the rise is earned by
         movement, fading in over the first liftRamp of travel
         (liftRamp defaults to tapMove; tiltball spreads it wider so
         the hop can't jerk the ball up into a face, 2026-12-22) */
      const dist = Math.hypot(st.sx - st.grabX, st.sy - st.grabY);
      const ramp = opts.liftRamp !== undefined ? opts.liftRamp : tapMove;
      const liftFrac = Math.max(0, Math.min(1, (dist - tapMove) / ramp));
      const lift = opts.objectDiameter() * liftShare * liftFrac;
      if (opts.livePos) {
        /* self-anchoring carry (tiltball 2026-12-22): the object moves
           by the finger's per-frame delta and the lift's delta, never
           snapped to the grab-time anchor — a touch that lands while
           the object can't be held (mid-flight, clung, sinking) no
           longer teleports it the frame the hand becomes able */
        const o = opts.getPos();
        st.want = {
          x: o.x + (lx - (st.plx === undefined ? lx : st.plx)),
          y: o.y + (ly - (st.ply === undefined ? ly : st.ply))
               - (lift - st.plift)
        };
        st.plx = lx; st.ply = ly; st.plift = lift;
      } else {
        /* the lift and the mirror measure from the smoothed finger as
           before; only the aim is led */
        st.want = {
          x: st.objX + (lx - st.grabX),
          y: st.objY + (ly - st.grabY) - lift
        };
      }
      return { x: st.want.x, y: st.want.y, dtMs: dtMs };
    }
    /* the doughnut, riding with the carried object where it is being
       held — the same ring everywhere */
    function draw(ctx) {
      if (!st.active) return;
      const w = st.want || { x: st.sx, y: st.sy };
      ctx.beginPath();
      ctx.arc(w.x, w.y, opts.objectDiameter() * ringShare, 0, Math.PI * 2);
      ctx.lineWidth = opts.ringWidth ? opts.ringWidth() : 2.5;
      ctx.strokeStyle = 'rgba(255,255,255,.55)';
      ctx.stroke();
    }
    /* the game may take the object out of the hand (a face grabbing a
       ball mid-drag, 2026-12-21) — ends the drag without a tap */
    function release() { st.active = false; }
    return { state: st, update: update, draw: draw, release: release };
  }
  return { attach: attach };
})();
