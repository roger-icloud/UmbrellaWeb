# Session notes — 2026-12-21

## Faces: the committee gets its portrait

- **True Cuisenaire rods adopted for lab hole-faces** via palette.js —
  kills the drifted-rainbow green trio (old 8·9·10 ≈ hues 88/119/150,
  now brown/blue/orange). `?dark` on the lab URL keeps the old rainbow
  for comparison. Rod-1 white wears the palette's edge rim to read on
  pale ground.
- **The approved shading (face-lab winner)**: light from 10 o'clock —
  bright core upper-left, specular sheen (alpha .62) on the lit brow,
  soft shadow (.16) at 4 o'clock. Uniform dark eyes on EVERY cloth —
  the shading does the separation light eyes once did (light eyes read
  "vacant/spectre"). Mouth stays the dark gullet + a thin cup-rim in
  the face's own edge colour — a rimmed opening, never lips.
- **face-lab.html** built — the committee rendered at desktop + phone
  scale on demand. New workflow: face experiments render there FIRST,
  judged as PNGs, ported to games only on approval. Its draw recipe is
  a copy of the game's — keep in step or the lab lies.
- Eye spacing widened as tunable `EYE_DX` (0.30→0.38 of FACE_R).
- Morph (fed-transformation) now alpha-crossfades cloths rather than
  sweeping the hue wheel.

## Arrangements: the rack family (look-tests, all live via ?arr=)

- `rack` — 3 rows × 3, compressed, B offset (snooker huddle; too dense
  on phone portrait — mouths occluded)
- `wide` — 3×3 spread to margins + deeper row separation (Roger's
  "extra depth" = MORE separation) — the promising one
- `pyr` — 3-2-3-1 nested, lone apex below ("grape bunch")
- `seven` — 2-2-3: two rows of two + one of three (Roger's 7-face
  test — much less overwhelming, still real choice)
- `latt` — Roger's sketched lattice: 2-3-2 flat rows, no rack offsets,
  easy and deep tables mixed rather than depth-graded ("no need for a
  'rack' feel when we are spacing widely"). Row spacing needs ~0.28 of
  table-height for clear air (a face is ~123 design-px in a 480px-tall
  world — earlier attempts overlapped because 0.23 < a face).
- **Whole-face rejection** (Roger): a non-fitting hole now refuses with
  its ENTIRE face, not just the mouth — bounce when the ball has
  intruded half a ball-diameter (d < FACE_R). Deliberately applies
  during auto-drive too: a careless route to a tapped destination costs
  refusals. Fitting holes still capture only at the mouth ellipse.
- **face= dial**: `?face=80` or `0.8` scales the whole drawn head
  (face+eyes+mouth); capture physics still uses HOLE_R so small heads
  are slightly forgiving shots. Plus an ON-PAGE chip ("face 80% ▾"
  under the nav icon, top-right) cycling 100→90→…→50 live — URL params
  are near-impossible to edit on iPhone/iPad, on-page dials are the
  rule for lab tunables from now on. Numeral is a separate dial:
  shrinks at half the face rate so small heads keep legible answers.
- iPad Air verdict (Roger): lattice at face=80 "a much more acceptable
  feel for touch and tilt". Space was never the constraint — the
  overwhelm is; smaller heads reduce the committee's stare without
  destroying anything.

## The refusal debate — settled design (Roger, after much to-and-fro)

- **Whole-face bounce rejected as "pinball machine"** (Roger's verdict
  on the first build). Replaced by **stickiness**: contact at edges
  (d < FACE_R + BALL_R, no buffer) → ball CLINGS to the face ~1s →
  drops dead, zero velocity. An inappropriate collision costs TIME —
  the tilt-snake grammar — never dignity or pinball physics.
- **Travel-time compensation**: cling time accumulates into penaltyMs,
  subtracted from the diary's `ms` — the refusal taxes the player's
  wall-clock, not the thinking+steering evidence.
- **Tap-to-send REMOVED ENTIRELY** (Roger: "dump it"). Was already
  dead code since taps retired as steering on the 18th — the sweep
  removed auto/queuedAuto/tiltBase/AUTO_DRIVE/MANUAL_TILT/TOUCH_FULL/
  HOLE_PUSH/ejectUntil, the destination ring, and the broken ?demo
  loop. Rationale: it was a dev shortcut that shipped by accident, a
  guesswork-laziness oracle (tap-and-hope), and it deleted the
  thinking-while-travelling section that IS the pedagogy. Audience is
  the wandering learner, not the instantly-fluent (→TTRS). Taps
  remain for rack picks only.
- Field report fixes (same day, after Roger played it): contact was
  measured from the mouth centre not the face centre — the face sits
  0.35·faceR above hy, so the trigger ring hung ~30px below the
  visible face. Clings could also fire MID-FLIGHT (collision loop
  wasn't gated on flight) → balls stuck on launch. Released balls sat
  exactly on the boundary → float-slop re-stuck them instantly. And
  carried balls ghosted through faces while finger-rescue freed clung
  ones — zero resistance for touch players.
- New grammar that closed it: **the face takes the ball from the
  hand** — a carried ball meeting a wrong face is clung and the grab
  is broken (new `TouchDrag.release()`); a clung ball CANNOT be picked
  up (the face owns it till it lets go). Same terrain rules for
  finger and tilt.
- Design rule that emerged: the measurement is OURS not theirs —
  instrument cheaply now (events logged), judge the metrics later
  once the activity's shape settles.
- Open evidence thread carried: refusal ambiguity (aimed wrong vs
  steered careless) is reduced but not zero — a graze while routing to
  the right home still reads as a refusal. Route-directness analysis
  is a later question.
- Constraint discovered: lab world is 375 design-px, a face ≈123px —
  max 3 faces per row; a true 4-wide pyramid can't fit. Mouths need
  ~a face-height of vertical clearance — they sit in the lower third,
  so rows may only overlap the top third before answers get buried.
- Z-order quirk found by Roger's eye: faces paint in HOLES declaration
  order (2,10,5,3,4,6,8,9,7), so overlaps stack accidentally — not a
  defect, but if it ever wants to be deliberate the painter's rule is
  "back row first, front row last".

## The "?" — verdict (Roger, decided)

- Parked. A stray-catcher "?" teaches "there's always a bin" — worse
  than nothing. Rule: the deal simply never serves a ball no open hole
  fits (orphan-redeal already keeps this through morphs).
- ?'s true future: **the primes/sets lesson** — "why does 7 have no
  friends?" It must REFUSE balls that have homes... no — Roger ruled
  even that out: a refusing ? becomes a lazy child's oracle ("does it
  fit anywhere?" check for free). And ?'s only real value is
  inspectable contents (his x-ray/tongue idea — the belly you can
  read); that's where it earns a place. Parked with a named future.
- Rejected mid-path: ?-as-stray-home (Devin's suggestion; Roger saw
  the bin lesson), refusal-as-lesson (oracle hazard).

## Crazy golf — LOGGED, not built (Roger 2026-12-21, verbatim-ish)

- "Designing holes as a reward activity to complement the flag/machine
  assembly or even replace it." — a mini-golf hole DESIGNER as the
  cumulative reward: each success adds a component to a growing course
  the child plays. Fits the pose-lab "construction accumulates across
  rounds" axis (the flower +petal, machine +piece idea). Crazy golf =
  the child's own hazard vocabulary returned to them as authorship.
- Devin's homework (assigned, in progress): think about hazards —
  mushrooms/pegs, barriers, other-holes-as-traffic. Early threads:
  hazards must divert never punish (refusal-by-terrain, never a ball
  eaten); they only matter under tilt (touch-drag is too surgical);
  a guarded easy hole could make "route vs reach" a real decision —
  evidence of strategy, not just aim. Bar-billiards grammar corrected
  by Roger: same-size holes; value = remoteness + mushroom guards.

## Tomorrow's list (Roger's evening report, iPad play)

- **Middle-row corridor too tight** — at face=80 the clean gap
  between middle-row faces is ~29px vs the 52px ball. At face=60 the
  ball "just scrapes through". Either accept 60 as the working size,
  widen the row's spread, or drop the middle row to two faces.
- **Spawn is very energetic** — the ball's entrance too lively.
- **Mouth vs face amber rejection** — the amber flash currently paints
  the mouth; a face-contact refusal probably wants the FACE to flash.
- **Whole face as target, not just mouth** — should contact with a
  FITTING face feed it? (the inverse of the rejection rule)
- **Bug: screen lost all faces + mouth** — left only snake menu chip,
  pause chip, status text. Needs reproduction; suspect an exception
  in the draw path (frame loop survived but holes vanished).
- **Velocity loss as penalty — review** (Roger): the SLOP_TAX speed
  bleed still runs alongside the cling's time cost — is the refusal
  now double-taxed (time AND pace)? Decide whether the pause is the
  WHOLE cost or the tax stays.
- Day's verdict (Roger): "much debate progressed matters more than
  visible progress suggests — bad ideas cleared, decisions firmed."

## Open threads carried forward

- Which hole-set for a working 7-face board (mine is a placeholder:
  2·3·4·5·6·7·9).
- Smaller-faces dial: floor is touch-target + numeral legibility.
- Variable size = difficulty channel (size carries meaning; shape is
  still unassigned — reserved for the sets game, "tilt rectangle"
  ruled out by Roger).
- Duo softlock (from yesterday's notes) still parked.
- Adaptive: decision-time noise; the three-sitting experiment read
  well (fluent/clumsy/hesitant distinguishable, B-vs-C genuinely
  ambiguous — error intent isn't in the transcript yet).

## 2026-12-22 follow-up — corridor findings (parked, not solved)

- World width is NOT 375 design-px everywhere: K_MAX=1.8 caps the
  scale, so iPhone 8 → 375, iPad Air portrait → ~455, desktop
  landscape → wider still. Corridors grow with world width — Roger's
  three-device screenshots showed real variance.
- latt middle row (lb): faces at 0.22/0.50/0.78 → 105 design-px apart
  on 375. Refusal ring = 61.5·faceScale + 26. At face=60 the rings
  OVERLAP ~21px — no straight-through slot exists; the ball only
  passes diagonally (~35px vertical air needed at the midpoint).
  "Just scrapes" is literally a squeeze, not a gate.
- Options tabled: true slot via wider xs (0.14/0.50/0.86 → ~9px at
  60%); wider squeeze via more row separation; or 2-face middle row.
  A parameterised "corridor in ball-widths" rule could derive xs at
  layOut time so all devices get the same ball-width gate — parked.
- Frame loop armoured + flight recorder added (error → transcript +
  localStorage uw-lab-lasterr); NaN-positioned holes skipped/parked.
  Vanished-faces cause still unproven — awaiting recurrence.
