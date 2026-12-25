# Tunables and agreed rules — the reference card

*One page, current as of 2026-12-09. When a constant or rule changes,
change it here too — this file is the answer to "what have we agreed",
not the dialogue archive. **The law is complete or it is nothing**
(Roger 2026-12-09): if a rule exists in the code but not here, it is
either a bug or an undocumented rule — both get fixed. Sources:
guest.js, the game files, and ADAPTIVE-PACING-DRAFT.md (full reasoning).*

## How a flag rises — general rules in plain language

*These apply to every screen. Per-screen additions follow below.*

1. The flag rises ONLY on clear rounds. Five clears in at least two
   different games fly it at the top. Nothing else moves it — not
   speed, not effort, not time played.
2. A clear round means: finished the round, made zero mistakes
   (refusals), and never asked for a hint. Speed never matters.
3. Hints the machine offers on its own — breathing sockets, glowing
   targets, pulsing cells — never affect clear, whether the child
   uses them or not. The child cannot control what the machine
   offers, so it cannot cost them.
4. The machine watches and learns (how fast each fact is answered,
   which facts are slowest) and quietly shapes what the next round looks
   like — but it can never block a flag, veto a clear, or change
   what counts. It shapes the journey, never the counting.
5. The record is per-device and private to it. Nothing is sent
   anywhere.
   The spectator rule: the index page's animated tiles run the real
   games as attract loops — a machine playing itself is NOT evidence
   and never enters the record (guest.js spectator gate, 2026-12-10).
6. The jigsaw cloth shows reliably-recalled facts: twelve pieces, one
   per multiple, filled in the table colour or not at all — no half
   measures. A piece fills when the fact is fluent against the child's
   own typical AND inside the absolute ceiling (FLUENT_CEILING). The
   child can count what they have earned; the uncertain middle stays
   in the adult record, off the flag.
   THE LATCH (2026-12-10): once earned, a piece is permanent — earned
   isn't deductible (Roger). The rolling measurement flutters at its
   boundaries, but nothing visible ever goes backwards. Support for
   genuine gaps takes the form of extra support/extension work at the
   next level, never subtraction — strategies held in anticipation,
   not yet built, pending real-world testing.

## Per-screen rules — what a round is, and what clear means there

**Snake puzzle.** A round is one snake assembled: all its blanks
filled. Clear = zero wrong placements, plus the SUBSTANCE rule:
at least five blanks must have been missing (a two-blank round
proves little, so it fills the jigsaw but doesn't raise the flag).
Duo rounds (two snakes at once) are exempt from the substance rule
for now — their counting rule is undecided. Hint landscape: the
machine's quiet hint (home socket breathes after stillness) is
machine-offered, so it never affects clear. There is currently no
way for the child to ASK for a hint in this game.

**Tilt snake.** A round is collecting all twelve multiples in order.
Clear = zero wrong numbers touched. The target glow is machine-
offered (appears on its own), so it never affects clear. Every round
is inherently substantial (all twelve facts), so no substance rule
is needed.

**Honeycomb.** A round is finding all the runs of the chosen table(s).
Clear = zero wrong cells tapped AND never opening the lens — the
lens is user-invoked (the child presses-and-drags it open), so it
IS a asked-for hint and breaks clear. With several tables in one
round, each table is scored on the round as a whole (shared misses —
a known imprecision, since a wrong tap can't always be blamed on one
table).

**Tables twist.** A round is completing the path(s) of the chosen
table(s). Clear for each table = zero refusals charged to that table.
The idle pulse (next cells shimmer after stillness) is machine-
offered, so it never affects clear. Every round inherently covers
all twelve multiples per table.

**The one hint grammar — final form (Roger 2026-12-09).** The hint
IS the refusal's sibling: same form — the shape's own background
gently washing — silver-grey where the refusal is gentle amber.
No rings, no halos, no blue pulses anywhere. Help is a circle
quietly greying; a mistake is a circle gently ambering. Shapes
follow the game (circles in snake/tilt, hexcells in twist, the
elliptical mouth in tilt-ball) — colour and timing are the shared
law, geometry is the game's own. The desklamp is the ONE exception —
user-invoked, a different species — but it too wears silver-grey.
Tilt's target numeral never recolours at all; help waits WAIT_BASE
8s+ before speaking, fading with wins (hint.js holds the timing law).
Twist hints one table at a time in rotation; puzzle's ambient
waiting rings are retired — the larger circle is touch/drag's
own vocabulary.

**Skier.** Not a practice game — the fixed assessment. Not adaptive,
deliberately: it is the instrument the adaptive games are read
against. WIRED 2026-12-09: when a flag tops out with the breadth
requirement met (5 clears in 2+ games), the pole's finial turns
silver-grey and pulses softly — the invitation. Tapping the pole
opens the test for that table. A FIRST-TIME clear run (the full
celebration, not the repaired quiet salute) is the pass: the table
is graduated, the finial turns table-coloured and still. Graduation
is recorded in the guest record (r.grad timestamp).

## The agreed rules (not numbers)

- **Clear round** — no user-invoked hints AND zero refusals. Speed
  irrelevant. Machine-offered nudges never break clear at all, whether
  the child uses them or not — the child cannot control what the
  machine offers. Only a hint the child ASKED FOR breaks clear.

  Nudges, the full picture (pinned 2026-12-09 after Roger's question
  exposed the fuzz): when the machine's quiet hint appears (the home
  socket breathing in the puzzle), the child's next move is read as
  one of four things —
    TAKEN: correct placement soon after the hint (within a window
           scaled to the child's own typical speed) — probably used it
    IGNORED: correct placement but only after much longer than that
           window — they were thinking, not waiting for help; the
           deep thought the design protects
    DIDN'T HELP: a wrong placement after the hint — evidence of
           confusion despite support
    UNKNOWN: the middling timings where taken vs ignored is genuinely
           undecidable — the record admits it rather than guessing
  All four are inference from timing, never certain knowledge — the
  grain exists for the readiness picture only, and none of them
  affects whether a round is clear. NOT YET RECORDED: the nudge
  machinery is visual only; wiring it into the record is part of the
  hint-ladder work.
- **Summit rule** — five clear rounds in at least TWO different
  activities. The flag tops out; the skier test follows. This is the
  WHOLE rule — no hidden clauses; the adaptive machinery never gates
  the summit and never vetoes a clear.
- **Substance rule (puzzle)** — a round only counts as "clear" toward
  the summit if the child actually placed at least five missing
  numbers. A round with only two or three blanks is too small to prove
  anything, however perfectly played — so it fills the readiness
  jigsaw but does not raise the flag. Duo rounds exempt pending their
  own rule (open question — Roger).
- **Three-table restriction** — at most three tables in play at once:
  the first three non-graduated tables in school order. Graduated
  (topped) tables stay playable forever; unlocking never blocks.
- **School order** — 2, 5, 10, 3, 4, 6, 8, 9, 7, 11, 12.
- **Evidence is per-table, never per-child** — no ability label exists.
  Fluency is self-referenced: a fact's speed is judged against the
  child's own typical for that table, never a clock or another child.
- **Count constant, challenge travels in placement** — support never
  reduces the number of blanks; it reshapes where they are. Nothing
  visible ever goes backwards.
- **One decision per round, sized by the evidence** — a stride for the
  clearly fluent, a step for the probably-ready; support is a silent
  reshaping, not a step.

## guest.js — the record + interpretation layer

| constant | value | meaning |
|---|---|---|
| CLEARS_FOR_TOP | 5 | clear rounds to fly the flag at the summit |
| CAP_MS | 20000 | longer intervals are interruptions, not evidence |
| MIN_READINGS | 4 | readings before a fact's median means anything |
| THREE_ACTIVE | 3 | tables offered at once |
| FLUENCY_BAND | 1.3 | med within 1.3× typical = fluent |
| BLIND_BAND | 1.8 | med beyond 1.8× typical = slowest |
| FLUENT_CEILING | 3000 ms | a fact whose median lies beyond this is never "reliably recalled", whatever its company — absolute anchor, same for everyone; provisional pending calibration |

Fact states: **silent** (< MIN_READINGS), **fluent**, **middling**,
**slowest** — all self-referenced against the table's own typical.
Round verdicts: **fluency** (fast+clean), **guessing** (fast+messy),
**thinking** (slow+clean — protected, deep thought), **struggle**
(slow+messy — attracts support).

## snake-puzzle.html — the proving ground

| constant | value | meaning |
|---|---|---|
| MIN_BLANKS_CLEAR | 5 | blanks a round needs for its clear to count |
| PRACTICE_BIAS | 0.6 | chance a blank prefers a silent/slowest fact |
| STRUGGLE_MAXRUN | 1 | consecutive-blank-run cap after a struggle verdict |
| BIG_FROM | 7 | "large multiplicand" means ×7 and above |
| LADDER | 8 rungs | gaps/big/run per rung — the crude pre-adaptive
  progression; **awaiting the joint overhaul** |

## The four-way split (settled 2026-12-11, in pencil)

- Measurements are for the machine — present readings, provisional by
  nature, used only to shape what comes next. Never published as
  levels; capability is a tide, not a high-water mark.
- History is for the child — things done, plainly countable,
  verifiable by the child themselves. The past doesn't revise itself,
  so it can be displayed without a qualm.
- Direction is for the parent — "better than last week", "×7 still
  needs practice": factual, present-tense, verdict-free. Never a
  score, a level, a comparison or a prediction.
- Certificates are for nobody. No gold coins — the founding law.
- Nothing here is stone: what works now, with what we know, is the
  best we can say — amendment by evidence is the practice, not the
  exception (Roger, this morning, in full).

## Parked / open questions (the red-pen pile)

- **Pennant/flags display retired from public view (2026-12-11)** —
  performance data is for guidance only; until a good form of
  communicating is found, nothing publishes. The machinery keeps
  gathering; the pages survive unlinked for calibration (nav.js v34;
  ?pennant restores the button for our own use).

- **Joystick option for tilt snake (logged 2026-12-10, unbuilt)** —
  possibly worth reinstating for the standalone version; the standalone
  itself waits until motion is truly perfected (Roger).

- **Install hint, once only (logged 2026-12-10, unbuilt)** — iOS
  permits no programmatic Add-to-Home-Screen; the page may only teach
  the two taps (share → Add to Home Screen), once, quietly, and never
  again. Build with the tilt-snake manifest identity work.

- **Refusals belong to rounds, never facts (agreed 2026-12-10)** — a
  wrong touch in a motion game is in principle undecidable: cognitive,
  motor or circumstantial look identical in the data, and motor error
  is commonest in exactly the youngest learners. No path-recording
  finesse fixes this — it is not a hard problem but an impossible one.
  Refusals count toward the round verdict and clear, attach to no
  fact, and the record viewer says so plainly. FOR ROGER'S PARENTS
  TEXT: worth saying — mistakes are information, not failure; the
  machine never judges a single error.
- **FOR ROGER'S PARENTS TEXT: Add to Home Screen** — "for the
  cleanest experience, add to home screen" strips the browser chrome,
  ending stray-knuckle dialogs and edge-gesture interruptions (raised
  2026-12-10).

- **Per-game evidence (agreed direction, 2026-12-10)** — a fact's
  timings currently pool across games and input methods, but puzzle
  flight-time, tilt travel-time, mouse and touch are different
  instruments measuring the same recall. The clean version: evidence
  kept per game (and, in time, per device class), fluency judged
  within its own context. A significant record-shape change — agreed
  in direction, deliberately not rushed; more use will inform it.
- **No input, no motion (2026-12-11)** — the idle creep (IDLE_DRIVE
  as a floor even with no input) was what carried the snake to the
  bottom wall and set it wandering there hands-off, "amusing but
  unnecessary" (Roger). A cessation in tilt now halts the snake until
  new input; IDLE_DRIVE survives only as minimum creep while an input
  genuinely steers. Round-start is now still — the snake waits for
  the player, which also sharpens the ×1 timing question.

- **One colour specification (Roger's joinery 2026-12-11: "use many
  times, specify once")** — palette.js is the ONLY specification of
  table colours, both coats. anim.js and the four games no longer
  carry private copies of the drifted rainbow; dark-mode shades moved
  onto the palette's copies (slight brightness shift in the legacy
  coat — the price and point of specifying once). Residue honestly
  noted: derived accents (alpha rings, pale tints) still compute hue
  arithmetic locally — candidates for the next sweep, not blockers.

- **?steer=direct audition (2026-12-11)** — the SimpleSnake museum
  comparison: the ancestor's head had no vehicle heading (velocity =
  input vector, instant), proving snake-ness lives in the trail body,
  not a rotating head. Tilt snake gained refusal grammar, wall
  character, tilt steering, celebrations, evidence — but may have
  LOST instant directional response and raw pace (museum: ~1 board
  width/s vs ours 0.4). steer=direct snaps heading to manual input
  instantly (machinery keeps finite turning); audition, then decide
  the model, not just the calibration.

- **THE STEERING DAY, REVERTED (2026-12-11, evening)** — a morning of
  rapid audition iterations (recalibration, steer=direct, steer=raw,
  rest detection, anchored stick, hysteresis) changed too many
  interacting variables to reason about; Roger's call, agreed: revert
  to the pre-experiment baseline and work forward slowly. The file is
  now the morning's original steering (TURN_RESPOND 6, TURN_RATE 5,
  FULL_TILT 3.5, TOUCH_FULL 120, SMOOTHING 0.18, autopilot/feints/
  bump machinery all intact) PLUS exactly one keeper: no input, no
  motion (the halt — the idle creep had carried the snake downhill
  to wander at the wall). Lessons that survive the revert: (1) the
  breadcrumbs were never the lag — input filtering and calibration
  were; (2) instant reversal teleports the head onto its own body;
  (3) a control relationship the player can't see doesn't exist;
  (4) one variable at a time, self-tested before shipping. The
  pre-revert experiments live in git history if ever wanted.

- **Tilt-snake steering calibration (2026-12-11)** — felt lag was
  input filtering and conservative curves, NOT the breadcrumb trail:
  SMOOTHING 0.18→0.30 (~270ms→~140ms to register a tilt change),
  TURN_RESPOND 6→9, TURN_RATE 5→6 (finite turning stays — cornering
  is the snake's character), FULL_TILT 3.5→2.6 (full speed ~15° not
  ~21°), TOUCH_FULL 120→80 (a short finger-lead now gives full pace).
  All remain named tunables for audition seasoning.

- **×1 is never evidence — RESOLVED BY EXCLUSION (2026-12-11)** —
  the round-start artefact (first collection timed from round start,
  carrying snake-wake-up and orientation time) prompted the deeper
  question: what does a ×1 reading ever tell us? Everyone knows 1×t.
  It is the least informative fact in any table — all cost, no
  benefit. ×1 is excluded from evidence in every game. IMPORTANT
  DESIGN ELEMENT (Roger: must not be overlooked later): this is a
  deliberate principled exclusion, not a gap — do not "fix" its
  absence. roundMs still includes it so verdicts see the round's true
  shape; only per-fact evidence excludes it.
- The MIN_READINGS cliff: evidence counts for nothing below four
  readings, then everything at once — fluent% can jump 0→100 in a
  single round (observed 2026-12-10). Honest but abrupt; softening
  reintroduces half measures, so the cliff may be the price of binary
  honesty. Noted as a known property, not yet a decision.

- Duo counting rule: three blanks per snake is by design — how should
  duo rounds count toward the summit? (Roger flagged 2026-12-08)
- The ladder overhaul — replace single-round jump logic with
  consecutive-round evidence readings. Joint work, Roger's call when.
- Flag acknowledgement flutter / jigsaw-piece fleeting prominence —
  logged garnish, parked until the mechanism proves itself (2026-12-09).
- Help button: question mark, possibly appearing only where help
  exists. Parked awaiting feedback.
- Evidence decay: a fact fluent in October and untouched since still
  reads fluent — should medians decay? Open.
- Whether twist and honeycomb share one evidence pool or keep
  separate currencies (draft §4).
- The checkerboard / expanding-stars completion transitions — logged
  candidates for the completion moment.
- Timely delivery flight (completed snake travels to the flag button)
  — logged awaiting implementation.
- Named users upgrade: cross-device identity, export/sharing of
  records, sync questions — all deferred until named users exist
  (Roger 2026-12-09). Guest record stays per-device-per-browser,
  keyed to the exact site address, and can be evicted by the browser.

## Scaling law — simple snake (2026-12-12)

All object sizes in simple-snake.html are specified at a 600px reference
board and scale proportionally with the real board (`this.scale =
boardWidth / 600`): snake and ball radii, segment spacing, collision
padding — and movement speed, so pace is constant in board-widths per
second on every device, not pixels. Consequence: a phone board is
smaller but never denser — same game, scaled down. Fonts scale with
the balls. Audition knob `?size=N` (0.5–1.6) multiplies object sizes
only, for wrist-judged density tuning. The joystick throw now derives
from its element's real size rather than a hardcoded 120px assumption
(the CSS already shrank the stick on narrow screens; the geometry now
follows it). Phones are a first-class medium — kids 'on the go'
(Roger); haptics arrive with the Swift port.

### Open items (noted, not yet scheduled)

- simple-snake/touch-snake: rotating to landscape mid-game is not a
  suitable play area; reverting to portrait retains the landscape board
  size; and rotation bunches the balls into a corner cluster — positions
  are never rescaled when the board re-fits (Roger, 2026-12-12, both
  files). Needs: positions scaled proportionally on re-fit, or the
  family standard — polite rotate-back overlay while landscape.
  Deferred until touch/tilt are settled; portrait-first matches the
  real users.
- simple-snake ball radius: reference value raised 24 → 28.8 (+20%
  diameter, Roger 2026-12-12) for phone legibility; revert if crowding
  returns at small scales.

## Touch snake — the ring experiment (2026-12-12)

touch-snake.html: sibling of simple-snake.html for auditioning touch
steering, integration deferred. Direction reads head-to-finger so the
finger works beside the head, not on it. Tunables (fractions of board
width): TOUCH_DEAD_FRAC 0.07 (dead zone — head stays visible and
unjittered), TOUCH_FULL_FRAC 0.30 (distance for full speed),
speed cap raised then REPLACED by the puzzle-drag chase same day: the head tracks the finger with high gain — gap closes in ~GLUE_MS 90ms, ceiling CHASE_MAX 3.0 board-widths/sec — glued like a spawned puzzle piece (Roger: responsiveness is 'the heart of the touch control issue'). Verified: gap settles to dead-zone size within 400ms and holds while dragging. No joystick
in this file — uncontaminated audition; keyboard kept for desktop.
Honest limit (Roger): touch minimises occlusion, never eliminates it —
the hand covers targets wherever it is; only off-board controls solve
that. Landscape deferred: if viable, keep board size/scale and move the
joystick beside rather than beneath.

### Finger smoothing — TOUCH_LERP (2026-12-12)

iOS samples finger positions discretely; the stiff glue reproduced each
sample as a visible step — invisible on phones, jerky on iPad where each
step covers more pixels (Roger). Fix: smooth the FINGER position only
(never the snake) — TOUCH_LERP 0.4/frame ≈ 25ms time constant. Cost:
~6px extra tracking lag while circling, accepted. 1.0 disables.

### Version tags + time-based smoothing (2026-12-12, v2026-12-12.4)

touch-snake carries a VERSION constant shown grey beside the title so
screen captures are self-labelling (Roger's idea); bump on every change.
Finger smoothing is now time-based (TOUCH_TAU_MS 40) — the per-frame
lerp varied with frame rate, which mattered exactly where jerkiness
lived. Residual jerky perception at high chase speed is display
quantization (~30px/frame at full pace on iPad) — irreducible without
slowing the snake; the test is how it reads in the hand.

### Open items (addendum)

- Pencil users: some children may steer with an Apple Pencil rather than
  a finger (Roger, 2026-12-12). Implications unexplored — finer point,
  less occlusion, possibly different sample behaviour; also hover
  detection exists on Pencil-equipped iPads. Noted, not scheduled.

## Gyro snake — tilt steering audition (2026-12-12, v2026-12-12.1)

gyro-snake.html: third sibling, tilt-only. Direction downhill, speed
proportional to lean: TILT_DEAD_DEG 4 tremor dead zone, FULL_TILT_DEG
25, TILT_MAX 0.9 of movementSpeed. Neutral zero captured from the first
motion sample — which streams in right after the permission tap, i.e.
naturally at playing position. iOS mandatory confirmation: full-screen
gate with an enable button (DeviceMotionEvent.requestPermission needs a
user gesture). Verified by scripted motion events: lean right 20°
drives right at 0.69; return to neutral halts exactly, zero drift.
Portrait assumed — rotation remains the deferred family problem.

### Test fidelity lesson (2026-12-12)

The gyro zeros bug survived two "passing" self-tests because the tests
dispatched fake events carrying the properties I expected rather than
the ones the API actually sends — beta/gamma live on deviceorientation,
not devicemotion. Rule: scripted input must be built from the spec's
event shapes (real constructor, init dict), not from assumptions about
the implementation under test. A test that confirms your assumptions
is worse than no test — it certifies the bug.

## Orientation rule — family standard adopted (2026-12-12)

Each game declares its orientation (portrait for the snakes). Rotating
a handheld mid-game pauses behind a polite "Turn upright" overlay —
the game does NOT re-fit; the board, balls and calibration belong to
one geometry. Desktop landscape is legitimate and exempt (keyed on
ontouchstart). Re-fit resumes only when back in the declared
orientation. This dissolves the whole family of rotation defects
(bunching balls, stale sizes, tilt miscalibration) rather than fixing
each — Roger's bunch-solve. Swift will enforce natively; the web
rehearses it. Landscape as a CHOSEN orientation remains a per-game
design decision for later. Verified on all three snakes: overlay
shows in landscape, board size frozen, portrait return resumes clean.

### Logged ideas (2026-12-12)

- Open-mouth stripping (Roger): a long snake could travel through one
  of the open mouths (as in tilt ball's holes) and be stripped of all
  the numbers that were multiples of that open mouth — the mouth as
  divisor-sieve, the snake emerging diminished. Unexplored; kin to both
  tilt-ball holes and the snake's body-as-table.

### Momentum — gyro snake (2026-12-13, v2026-12-13.1)

MOMENTUM_TAU_MS 180: velocity spools toward the tilt ask rather than
equalling it — input heard instantly, mass answers at its own weight.
Rationale (agreed framing): a tilted device is a hand OFF the creature,
no finger on the brake, so the body honours input with physical grace;
touch (finger glued) permits instant obedience because the hand
provides the damping. Drive-type physics, not per-device exceptions.
Verified: full lean reaches ~63% at 180ms, ~90% by 800ms; level coasts
to rest in under a second, no creep at rest. Old tilt-snake untouched
pending its own revision day (Roger).

## Dual orientation — landscape accommodation (2026-12-13)

The three snake siblings are declared dual-orientation: landscape is
legitimate play, controls move beside the board rather than beneath.
The enabler is deeper than layout: positions now rescale
proportionally when the board size changes — since every size derives
from the board by the scaling law, the world is genuinely unchanged at
any size, rotation costs nothing mid-game, and the desktop-resize
bunching is fixed properly rather than worked around. The rotate
overlay is retired in these files (it remains the right answer for
portrait-only games). Board caps at 600px as ever; handheld landscape
reserves less chrome. Roger's original framing: retain gameboard size
and scale, joystick beside instead of underneath.

### Landscape gyro — PARKED (2026-12-13, v2026-12-13.4)

Rotating the lean vector into screen axes was reverted same-morning:
some iPads report their natural orientation as landscape, so the
orientation angle is unreliable even in portrait, and the correction
muddied correct portrait steering (Roger's testing confusion, exactly
right). Gyro reads device axes: correct in portrait, rotated in
landscape, honestly documented. Revisit only with authoritative
per-device documentation or a physical test matrix — poor value until
then. Touch and joystick keep dual orientation (no axes involved).

## Batch — 2026-12-14 (Roger's haul)

- Gyro snake is portrait-declared again: the polite rotate overlay
  pauses play in handheld landscape, same mechanism as the old tilt
  snake. Landscape gyro remains parked (see 2026-12-13 entry).
- Landscape layout (simple + touch): board keeps its PORTRAIT
  dimensions and proportions; chips array down the LHS in a compact
  column, joystick fixed RHS, reset shrunk small on the LHS (Roger's
  sketch, implemented as specified).
- Touch ring: TOUCH_DEAD_FRAC 0.07 → 0.091 (+30%) so the finger parks
  clear of the head on small screens; drawn as a true RING (annulus
  band) — inside it the head does not participate in steering.
- Head size: snakeRadius now equals ballRadius everywhere — one circle
  size for the whole snake (Roger). Side effect: collection slightly
  more forgiving since both radii sum into the catch distance.
- Hints: the instant orange highlight is GONE. The active ball wears
  no marker until hintDelayMs (4000) passes without collection, then a
  quiet silver-grey halo — the family's hint register. Tunable on the
  game object. Common code note: identical logic in all three sibling
  files until the integration consolidation.

### Touch steering — the spawn drag (2026-12-14, v2026-12-14.2)

Touch is now the puzzle spawn piece's own physics: the head mirrors
the finger exactly 1:1 from the grab point — the finger-to-head offset
at touchdown persists through the drag, so a finger parked beside the
head never covers it. No ring, no chase, no dead zone; the annulus
experiment is retired (Roger: the ring differed from his intention —
the spawn drag was always the intention). Finger smoothing
(TOUCH_TAU_MS 40) retained — it smooths the input samples, never the
snake. Verified: drags mirror to the pixel, re-grab re-anchors, zero
drift on straight lines.

### Touch — the puzzle doughnut (2026-12-14, v2026-12-14.3)

The drag is now the puzzle spawn's grammar exactly: on grab the head
lifts one head-diameter above the finger (TOUCH_LIFT = 1.0 — the
pick-up), then mirrors 1:1, and while the finger is down the doughnut
ring is drawn around the head (TOUCH_RING = 0.95 head-diameters, thin
white stroke — a coin the finger pushes from beneath). The head is
never under the fingertip by design of the lift, not by a dead zone.

### The merged snake (2026-12-14, snake.html v2026-12-14.4)

The three sibling auditions are one page: snake.html (the redirect stub
is retired — old tilt's redirect target no longer earns the canonical
name). One shared game core; three small input modules — touch (the
spawn drag with doughnut), tilt (momentum, portrait-only, gate),
stick (the joystick) — switched by three small mode chips on the page,
the choice persisted per device. Keyboard always live for desktop
testing. The rotate overlay belongs to tilt mode alone; touch and
stick stay dual-orientation. The menu carries one Snake entry; the
three sibling files remain in place as uncontaminated references but
leave the menu. Verified: modes switch live, each input drives, board
touch is inert outside touch mode, overlay logic per mode per
orientation.

### The small-board weed (2026-12-15, snake.html v2026-12-15.1)

Rotating back from the tilt landscape overlay sometimes left the board
sized for the mid-flip transition dimensions. Fix: measure
visualViewport where offered (innerWidth/innerHeight lie mid-rotation
on iOS) and re-measure on a settle ladder — immediate, +150ms, +450ms
— on resize, orientationchange, and visualViewport resize. Resizing is
idempotent so the ladder costs nothing. Verified in emulation; the
true court is Roger's iPad rotation.

### Reset retires into the chips (2026-12-15, snake.html v2026-12-15.2)

Reset Game button removed — re-tapping the ACTIVE table chip restarts
its round (the family lock is untouched: a DIFFERENT table still can't
be chosen mid-round). The "Complete!" text is removed — the completion
animation will speak for itself when it arrives. Height reserve
shrinks 210 → 165, buying back board height exactly where Safari's
chrome steals it.

### NEUTRAL IS HORIZONTAL — a MAJOR behaviour change (2026-12-15, v2026-12-15.3)

Tilt zero is no longer captured at grant time: zero lean now means the
device physically level — flat, screen up, the tray-carrier's zero
(Roger: "horizontal is horizontal... user will learn what level is,
which is a useful skill in carrying a tray"; the medium does not
adjust to the user). MAJOR CONSEQUENCE for play: resting play position
now means holding the device noticeably forward-tilted to move down
the board — dead-zone is 4°, full speed at 25° from TRUE LEVEL.
Roger's capitals rule logged same day: major behaviour changes are to
be flagged in CAPITALS because he is a self-confessed careless reader
in a hurry.

### Measure the chrome, never guess it (2026-12-15, snake.html v2026-12-15.5)

The fixed height reserve is gone: the board now measures what the
chrome actually uses (everything above it, plus the mode row below)
and takes what is honestly left — stable across devices and Safari's
moods, no per-device tweaking (Roger's rule). Layout economies in the
same pass: container gaps 16 → 10, padding 20 → 10, title 28 → 22px,
chips 30 → 28px. Verified fits at iP8-with-Safari-bars height (555px)
up to iPad Air. Floor of 200px board guards pathological cases.

### The board fits the furniture, whatever it is (2026-12-15, v2026-12-15.6)

Measurement now covers everything below the board — joystick included —
and mode switches re-trigger the fit (the joystick appearing after the
measurement was the residual clip). Roger wins back space with his own
suggestion: in stick mode the mode chips stack vertically beside the
joystick instead of costing a row. Honest consequence: in stick mode
on a Safari-dressed phone the board shrinks (283px at worst in
emulation) rather than obscuring anything — the visible price of the
joystick's 120px appetite. Touch and tilt unaffected everywhere.

### Tilt ball — rail retired, gentle spawn, light palette (2026-12-15)

FIX same hour: the feed defaulted to tap-to-release on the rail it
no longer has — balls never came. Feed is now always automatic.

Roger's simplification pass, ahead of any big change: (1) the rack
rail below the table is retired — the table takes the full height;
(2) balls materialise ON the table one at a time, puzzle-fashion —
the deal-fade pop is the entrance, the violent launch-arc gone;
the spawn point picks a spot clear of every mouth; (3) the palette
goes light (#f5f5f5 family). Dealing logic, stages, "?",
encore, gulp — all unchanged; heads-swallowing stays (Roger likes
it: "a bit set theory, no worse for that"). HONEST LEDGER: the
rack's pick-and-swap machinery (tap a waiting ball, exchange it
mid-play) is now unreachable — the code lies dormant behind the
simplification, not deleted, pending the verdict on whether
choosing ball order was gameplay or clutter. Dead-zone note for
snake confirmed same morning: rest is within 4° of TRUE level.

### Tilt ball — hole transformation, the fed-creature rule (2026-12-16)

Roger's design, corrected by him same day — "the number is retired,
the head remains": a hole counts successful deposits; at its appetite
it is FED, and the gulp swallowing the last deposit IS the change —
the mouth closes on the meal and reopens wearing a NEW number (the
first tables-order number not already on the board), the face colour
crossfading to match. Head count never changes; nothing leaves the
board. Tunables: HOLE_APPETITE 3 default, APPETITES per-hole
({2:5} — the 2 is a glutton since evenness is no challenge),
MORPH_XFADE 0.9s of colour crossfade. "?" never transforms. Hole
membership became object-based (h.live) so a transformed hole keeps
its seat whatever it wears. Verified: 2,10,3 → 5,10,3 in test, count
unchanged, no errors. Roger 2026-12-16 same day: idle ball coasts
to a genuine standstill — "no hand on the creature, no motion".

### Tilt ball — 6/9 base-line discriminator (2026-12-16)

Roger: keep the rolling number exactly as is ("the 3D effect works
well"); the 6/9 inversion is solved by an underline painted beneath
any numeral containing either digit, drawn in the print's own frame
so it rolls with the spot and always marks the true bottom. Same
line on the flat ?roll=0 face for consistency.
Refined same day, twice: underline only when the 180°-rotated reading
is a DIFFERENT valid number — 6,9,16,91,66,99 qualify; 69 and 96
rotate to themselves so carry no line; 49 is safe because no rotation
of a 4 reads as a digit. Stroke kept light (Roger: "happy if
underlining isn't too heavy").

### touchdrag.js — the shared finger-drag grammar (2026-12-16)

Roger: "is there a single function in a common file for this — if not
I suggest it would be a good idea". There is now: touchdrag.js holds
the whole family grammar — grab anywhere, object mirrored 1:1 from
the grab and riding one diameter above the finger, the FINGER smoothed
(tau 40ms) never the object, the doughnut ring riding with the carried
object, tap-vs-drag discrimination. snake.html migrated onto it (pure
refactor — the grammar was already exactly this; verified the head
still carries 1:1). tilt-ball.html adopted it NEW: drag now CARRIES
the ball rather than steering it — while carried the table's rules
are suspended (no captures, no refusals); releasing inside a mouth
is the dunk. Verified: ball carried 184px in test drag; tap-to-send
intact.

### Tilt ball — transformation collisions and orphans (2026-12-16)

Roger spotted two consequences of the fed-creature rule. First: two
mouths must never wear one number — morph targets are now early
promotions along CURRICULUM_ORDER [2,10,3,5,4,6,8,9,7,13,11,12],
and a stage arrival already worn is no arrival (the hole simply
doesn't duplicate). Second, his stranded 8: the rack is dealt for
the board as it WAS, so a transformation could orphan waiting balls
— at stages without "?" a ball could have NOWHERE to go. Fixed by
re-dealing orphans at the morph moment itself: the appetite-th
deposit consumes the live ball, so only waiting balls can ever be
orphaned, and each is swapped for a value the new board serves.
Verified: 8 morphs in one test session, zero orphans.

### Tilt ball — the eye-tap x-ray (2026-12-17)

Roger's reinforcement design, refined in conversation: tapping a
creature's eye fades its face to a shell (alpha 0.16) and reveals
what it has swallowed THIS ROUND inside the encompassing circle of
its own head — small balls in a ring, each wearing its number. A tap
on the open display closes it and returns to the game; an empty
stomach shows the faintest shimmer, "empty is information too". The
tongue variant is logged and parked ("whimsical but the wrong
vehicle"). This is deliberately the prelude grammar to the
end-of-round circles idea (balls resting in per-mouth circles,
overlap holding what shares both factors — the Venn piece, unbuilt).
Verified: eye-tap opens, display-tap closes, catch renders.

### Tilt ball — transformation SHELVED (2026-12-17)

Roger, seeing the x-ray: "the changing of numbers idea gets shelved —
a head retains its number and its contents; complexity increases with
other heads appearing, so integrity is maintained." The appetite
trigger is disarmed (the fed count keeps running — evidence costs
nothing); CURRICULUM_ORDER morph machinery remains but inert. The
orphan re-deal and no-duplicate guards are consequently unreachable
in play. The x-ray's integrity is now inherent: a head's catch always
belongs to its number, no filter needed.

### Tilt ball — grammar simplification (2026-12-18)

Roger's unified-gesture pass, three pieces in one commit. ONE: the
presenting rest — a ball left truly alone for 600ms gently settles a
number round to face the viewer (eased at 0.045/frame — "a settle,
never a snap"), chosen over shadow-numeral and extra print: "cleaner,
fewer extra numerals". Kindly theatre, honestly documented in code:
real balls don't self-orient but ours is a creature. TWO: the eye-tap
x-ray REMOVED — "clever but quirky... a gesture towards set theory",
which now lives in the labs. THREE: tap-steering REMOVED — tilt or
stick moves the ball, touch carries it, nothing else; tap-to-send
parked as a future accessibility possibility. Part of the wider
one-mode-at-a-time unification across screens.

## 2026-12-18 — the lift is earned by movement
A mere tap no longer hops the object: in touchdrag.js the rise above
the finger fades in over the first tapMove px of travel. Verified:
still finger 0.0 offset, 60px drag mirrors fully with lift. One file,
both games. Roger's release-only judgement grammar stands: nothing is
captured or refused while held.

## 2026-12-18 — tilt ball joins the shared record
First wire of unification. WRITE: at each round's end, the tables
actually FED (sunk in a numbered hole, not merely stood open) are
recorded via UW.completed('tilt-ball', …). READ: at game start the
ladder opens where the visit's other-screen evidence runs out — a
child who made 2/10/3 on the snake opens tilt ball at the stage where
5s join, not back at the beginning. Session-only evidence: fires only
when tilt ball isn't the visit's first stop. progress.js gains
UW.doneAcross(except). Verified: cross-page record correct, skip
logic 0/1/3/8 for none/2-10-3/+4-5/all.

## 2026-12-18 — tilt ball writes the guest record
One run per table actually FED in a round, clear iff that hole never
refused an offer; game tag 'ball' (breadth counts). Facts deliberately
NOT written: time-to-sink is steering noise, not fluency — the shared
medians stay clean for the games that measure answering. Holes only
ever refused (never fed) record nothing. Verified: ×2 clear+by.ball,
×3 run no clear, ×10 absent.

## 2026-12-18 — table availability binds, first screens
The guest record's offer rule now binds the merged snake: chips are
the active three in school order plus any topped table; unearned
tables simply absent (the puzzle's rule — never padlocked, never
grey). Snake writes runs tagged 'snake'; NOTE its clear is structural
(no refusal mechanic exists) — attendance evidence, not
discrimination. guest.js avail() gains `reach`: the next 3 school
tables beyond the active window, for the multi-table games' protected
reach (Roger: twist/honeycomb). Verified: fresh rail [2,5,10]; ×2
topped → rail [5,10,3,2], reach [4,6,8].

## 2026-12-18 — availability binds everywhere (step 2)
Single-table games (snake, puzzle — already — and now patterns) offer
only the record's active three plus topped graduates; unearned tables
absent. Multi-table games (honeycomb, tables-twist) offer the active
three PLUS the protected reach — the next three school tables up the
ladder, dimmed to 0.55 alpha and never pulsing their invitation riff:
selectable, but visibly ahead-of-you. Reach slides up as flags top
out. Patterns now writes runs too (clear = no refusal flash this
round). Verified fresh-visit rails: snake/patterns [2,5,10];
honeycomb/twist [2,5,10 + 3,4,6 reach]; after topping 2/5/10 the
comb offers 3,4,6 active + 8,9,7 reach + graduates. Skier exempt: it
has no picker (table arrives by ?t= audition param) — binding lands
when it graduates into the family.

## 2026-12-18 — predictive lead, pause, version stamp, coexistence
Four approved pieces. LEAD: touchdrag.js aims one tau ahead of the
smoothed finger using smoothed velocity — trailing cancelled at speed,
dead at rest. Verified: sweep trailing ~8px → ±3px. PAUSE: quiet
button bottom-right (or 'p' key) on snake and tilt ball — the table
stills, veil says paused. VERSION: small date stamp bottom-left of
every screen via nav.js — updated by hand at publish. COEXISTENCE
(smart snake): modes and chips retired — a finger owns the creature
(stick first, then free touch), tilt listens only when no finger is
on the glass. Tilt gate at boot only where iOS requires the tap, with
"carry on without tilt" the afterthought; the joystick appears only
when tilt data never arrives. modeRow removed; resizeCanvas no longer
measures it. Verified: no errors, drag moves head, chips absent.

## 2026-12-18 — snake display tidy; stick on request; museum copy
The h1 title retired (family screens carry no headings); gyro
diagnostics now a small fixed corner tag. The joystick is
request-ONLY: hidden always, toggled from the pause veil — touch and
tilt coexisting need no visible stick. CSS repaired after dead-rule
cleanup fused two selectors (joystick visible in portrait, rotate
overlay mis-scoped). Museum: snake-coexistence-2026-12-18.html
shelved with inventory entry — "very good indeed" preserved.

## 2026-12-19a — tilt gate retired, veil gains Play + Tilt toggle, version letters
- The tilt permission dialog is gone from both tilt games. iOS still requires its permission tap, but any tap qualifies: in the snake the request rides silently on the first touch of the game; in tilt ball it rides inside the existing Start tap. Granted or not, play begins — touch carries any slack.
- The pause veil is now the preference shelf: Play (centre, resumes), Joystick (snake, request-only stick), Tilt: on/off (both games — declines tilt as a preference without a dialog).
- Version stamps carry a letter suffix for same-day revisions (2026-12-19a): more than one publish a day is the norm.

## 2026-12-19b — steering preferences move to settings; the veil is Play alone
- Tilt and Joystick are now rows in settings (uw-settings, per device). Tilt defaults ON (a capability, declined as a preference); Joystick defaults OFF (request-only). The tilt row carries the tilting-car icon.
- Roger's two checks at boot: a tilt-capable device AND tilt wanted — only then is anyone troubled by the permission ask. Decline tilt in settings and the dialog never happens.
- The pause veil is radically simplified: a transparent button, the familiar triangle beside the word Play, nothing else. The "paused" word and the grey pill are gone; no steering options trouble the interruption.

## 2026-12-19e — the merged snake takes the tilt-snake name; orientation freed for touch-only players
- snake.html IS tilt-snake.html now: the merged snake (touch+tilt coexistence, shared grammar) moved onto the old file's name; the pre-unification original is shelved in museum/tilt-snake-original-2026-12-19.html. snake.html is a redirect stub. The Snake entry is gone from the snake menu — the tile on the home page is the door.
- The snake menu wears the light coat always.
- The rotate-to-portrait restraint exists for the gyroscope's sake alone: it now applies only when tilt is genuinely in play (tilt enabled AND permission resolved). Touch-only players are orientation-free in both tilt snake and tilt ball.

## 2026-12-25 — the family rail-size grammar
`LIVING_HEAD_SCALE = 1.22` is the shared awake/dormant proportion. A
chosen rail head simply takes its awake size: no selection ring, no
bounce, and its `×n` numeral scales and stays seated with the face.
Snake Puzzle, Honeycomb and Patterns use that rule directly. Honeycomb's
station-head cap is now the shared 22px.

Tables Twist adds the homecoming consequence: the living snake's diameter
is the larger of its board-derived travelling size and
`dormant rail diameter × LIVING_HEAD_SCALE`; a chosen station jumps
straight to that diameter and remains there until the return is complete.
`anim.js` accepts `birthD`: a completed lattice path grows from its
circle diameter into the living snake over the ordinary settle-in, so
size is an explicit coming-alive transformation rather than a replacement
jump. Tilt Snake should inherit this grammar whole rather than inventing
its own selection or completion sizes.

## 2026-12-25 — Tilt Snake inherits the grammar
Tilt Snake's picker is now drawn in the board's own bottom rail rather
than as DOM chips above it. The rail is proportional to the snake the
child is already steering: dormant heads are `living diameter / 1.22`,
the chosen head is exactly the living diameter, and the active table is
always present even when a `?t=` audition lies outside the record's
ordinary offer. Balls and the moving head stay out of the reserved rail
strip.

Completion uses `anim.js`'s new `homeDirect` script: reinforcement beat,
then straight home — no victory lap, because this snake has already been
swimming throughout play. The roosting glance counts as part of the
return; only when the engine reaches `gone` does the chosen head become
dormant. Hidden home seeks are confined to the canvas wall rather than
being allowed to swim out of view before docking.

## 2026-12-25 — active heads stay present
Roger settled the active-station grammar after considering the
alternative: while a snake is out, its table's rail head remains
**present and enlarged**. The rail is the picker and receiver, not a
literal empty-house indicator. Snake Puzzle now follows that rule; its
former faint ghost numeral is retired. While a round is out, unchosen
Puzzle heads recede so the active one is the stronger, clearer
indicator. This is the grammar a future shared rail component should
implement; page-specific effects (reach, reveals, wake sweeps, partner
availability) remain hooks around it.

## 2026-12-25 — rail.js: one rail, one grammar
The station-head rail is now a shared component (`rail.js`, included
with a `?v=N` cache-buster like nav.js — bump it on every change). What
moved in: layout geometry, the per-head blink clock carried across
relayouts, hit-testing with the shared 1.6× forgiveness radius, the
head-and-numeral drawing (size, alpha, gaze, lids, ink), and
`LIVING_HEAD_SCALE` itself — one constant now, not five copies. What
stays in each page is its pedagogy: the offer, who is awake or dimmed,
and the decorations (Honeycomb/Twist riffs and ripples, Puzzle's
reveals, wake sweeps, made rings and receiver docking).

Small unifications fell out of the merge: hit slop is 1.6× everywhere
(was 1.5× in three pages), numerals scale with the riff pulse in
Honeycomb as they already did in Twist, minimum numeral font is 10px,
and Snake Puzzle's rail heads draw at their true diameter rather than
through a scaling transform — rim width now matches the other pages.
The hit slop for Snake Puzzle's grammar is unchanged. Verified: hit
tests pass on all five pages (real synthetic taps), Twist's receiver
covering during homecoming, Puzzle's enlarged active head through
celebrate and leave, phone and iPad stills.
