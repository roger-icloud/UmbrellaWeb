# Session notes — 2026-12-22

## Implemented (all live on mix-demo / tunnel)

- **Whole-face capture (grammar 3, Roger's choice)**: a fitting face
  claims the ball on ANY face contact, not just the mouth — the
  sink's pull slides the catch to the gullet. One measurement
  (face centre, edges, no buffer), two answers: wrong fit clings,
  right fit claims. CAPTURE_IN retired. A multi-home ball caught by a
  shallow fit is a valid home — "better declined", never a wrong;
  deeper options are offered as nearer, no extra incentive yet.
- **Fed by hand**: a carried ball meeting a fitting face is taken
  from the fingers and eaten — the take-the-ball rule runs both ways.
  Feeding a face by hand is now a real gesture.
- **Refusal amber moves to the FACE**: veil over the cloth + amber
  rim; the gullet keeps its dark. The offence is contact with the
  head's space, so the head owns the flash.
- **Gentler spawn**: LAUNCH_SECS 0.32→0.9 — the rack-pick entrance
  was a cross-table zip; now a gentle roll, noticed and catchable on
  landing. (Mid-flight interception by finger remains unbuilt — a
  possible follow-up if catching on the wing is wanted.)
- **Vanished-faces armour** (cause still unproven): frame loop
  try/catch + flight recorder (error → transcript event once per
  distinct message + localStorage 'uw-lab-lasterr'); a NaN-positioned
  hole is skipped, not fatal; layOut can't die — over-full rows
  spread evenly, strays parked on a fallback row and logged.

## Parked

- **Corridor question**: geometry findings logged in the 12-21 file
  (K_MAX=1.8 → world is 375 design-px only on narrow phones; iPad
  ~455, desktop wider — corridors DO vary). Options tabled; Roger is
  resigned to it being a longer thread, not a quick fix.
- **Obstacle walls** (Roger's knob): if sizing/distributing can't
  open fair gaps, walls/obstacles could fill dead side-space and
  discourage shortcuts. Idea logged, nothing built.
- **Velocity-tax review**: Roger — "double penalty whammy, leave on
  the shelf for now." The cling's time cost and the SLOP_TAX speed
  bleed BOTH remain live; deferred deliberately.
- **Welcoming glow** (fitting face hints as a fitting ball nears):
  "keep it simple" — not now.

## Device access settled

- **anynumberoftimes.com/lab** — permanent redirect stub on main
  (public site) → today's tunnel URL; forwards all params. Update
  TARGET each morning after restarting the tunnel. Bookmark once per
  device; ~10min Cloudflare lag per retarget.
- QR codes via python3 -m segno; iPad lacks QR camera scan — Control
  Center Code Scanner or Universal Control paste work; DuckDuckGo is
  the iPad's browser and lab runs fine in it.

## Later additions (same day)

- **Ball readability at rest**: the presenting ease now runs during
  the coast-down (d < 1.2px/frame) — a gentle roll arrives at rest
  face-out. Parked wait 600→350ms. Spawn itself already presents
  face-first (flight holds the number to the viewer).
- **Drag jerk fixed — two sources**: (a) the lift rose a full diameter
  in ~20px of finger travel — a short drag hopped the ball up into
  faces for undeserved clings; new `liftRamp` opt (tiltball = 4×
  tapMove). (b) stale grab anchor: a touch landing mid-flight/cling
  teleported the ball when it became holdable; `livePos` mode moves
  it by per-frame finger delta instead. touchdrag.js stays
  backward-compatible — snake-puzzle gets neither change.
- **Obstacle walls** logged above as the corridor-thread knob.

## Evening design talk (unbuilt)

- **Roger's verdict**: likes the lattice, the faces, the gameplay and
  the "mild rebukes" — the game may outrank tilt-snake for players,
  though milking it for subtle measurement may be harder (esp. if
  hole values ever morph).
- **face= dial as single adaptation lever** — promising at first
  sight; wants a proper chat + detailed plan before committing.
- **Animated reward for the BEST hole** (Roger's idea): a correctly
  swallowed ball should earn a more animated response — lip-lick,
  blink, eye-roll — *varied*, so the child anticipates which one
  comes. Fits the animation grammar's feedback register and the
  "honest reward" rule (the face itself reacts; no coins/confetti).
  Rarity keeps it wanted — like the deepest-choice chime, perhaps
  not every sink. Candidate workflow: build the reaction vocabulary
  in face-lab first, judge as stills/auditions, port on approval.
