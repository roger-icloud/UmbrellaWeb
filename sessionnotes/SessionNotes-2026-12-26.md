# Session notes — 2026-12-26

## 02:50 — Tables Twist rotation bug (LOGGED, no action yet — Roger)

Roger, on iPad: moving from portrait to landscape during the completion
phase changes the size of a snake; rotating back to portrait does not
restore the original size. He suspects orientation locking during a
game would help, and asks whether the problem disappears in the Swift
port.

### Root cause (investigated at report time, no fix yet)

Not one bug but a small cascade, all in how geometry meets rotation:

1. **A running completion cannot be re-fitted.** `startCircuit` computes
   `livingPlan().segD` once and bakes it — with the board rect and the
   rail target — into `Anim.begin`. `resize()` refits the comb and the
   rail on every viewport change, but the in-flight performance keeps
   the geometry of the world it started in. Rotating back changes
   nothing because nothing recomputes a performance already running.
2. **The pause is input-only.** The orientation guard's `paused` blocks
   taps and shows the "Turn upright" overlay, but it does not freeze the
   animation clock — the performance runs on underneath the overlay,
   and each circuit begun while landscape gets landscape sizing.
3. **The meeting-of-equals can break.** The rail's chosen heads resize
   live with the viewport (`livingPlan` re-derived every frame), while
   the snake travelling to meet them does not — so even without a
   circuit boundary the homecoming sizes can disagree mid-rotation.
4. iOS reports intermediate dimensions during a rotation, so even a
   quick portrait→landscape→portrait flap can bake wrong geometry
   without the user ever "settling" in landscape.

### Why locking is not available on the web

Browsers cannot truly lock orientation (the Screen Orientation API's
lock is unreliable-to-absent on iOS Safari). The overlay is the polite
approximation — but as this bug shows, pausing input is not the same as
pausing the world. Options when this is acted on: freeze the completion
clock while paused, re-fit (or restart) a performance across rotations,
or simply accept the overlay as sufficient and let the round re-deal.

### Will Swift make it disappear? (answer to Roger's question)

Mostly yes, for two reasons:

- **Native can really lock.** A SwiftUI/UIKit screen can declare
  portrait-only (`supportedInterfaceOrientations`); the rotation simply
  never happens, so this whole class of bug cannot occur during play.
- **Layout is recomputed, not measured once.** SwiftUI re-evaluates
  layout declaratively when the environment changes rather than our
  canvas pattern of measuring a settling viewport and freezing the
  measurement into a one-shot animation.

The honest caveat: one design question survives the port — should a
completion performance re-fit if the world changes underneath it? In
Swift the question becomes moot in practice because locking is real,
but the web version will still need its own answer (most likely: freeze
the performance while paused, since the overlay already hides it).

### Porting shape (Roger's follow-up, same night)

Roger asked whether the overlay solution would need "unpicking" in a
Swift port. It will not: the overlay is self-contained scaffolding (one
div, one orientation check, one input gate) that simply is not ported.
What travels is the **policy** — orientation fixed during play — which
in Swift is a one-line declaration done properly. Mechanism discarded,
policy kept.

### Open design question for the Swift version

Whether portrait-only is right **on iPad** at all. On a phone it is
obviously correct; on iPad, landscape is a natural way to hold the
device (case, keyboard, lap). The web guard treats all handhelds
identically because the browser offers no better option; Swift allows a
per-device answer. Not decided — recorded so the question is not lost.

### Status

LOGGED ONLY — no action taken or planned until Roger says otherwise.
Filed here rather than TUNABLES because it is a defect, not a dial.

## 03:30 — the placement grammar is settled: difficult at the front

The design conversation that opened tonight (Roger, ~02:50): seven
holes are feasible and playable even on a small phone, so it is time
to consider the screen developing — 3, 4, 5, then 7 holes as number
skills grow — plus the tuning of which holes are offered and how they
are placed.

Key positions established in discussion:

- **Progression sizes**: simple layouts progressing 3 → 4 → 5 → 7
  holes, Roger's proposal, endorsed. Recommended principle (his, in
  spirit, and he did not dissent): growth by accretion, never
  rearrangement — a hole once placed never moves when a new one
  arrives, so the screen's development is itself the cumulative
  construction reward.
- **Placement grammar — SETTLED**: "the overriding principle is more
  difficult at the front — shorter distance = better answer" (Roger,
  verbatim). Hard mouths near the spawn: a hard ball fails cheaply and
  retries quickly; the difficulty lives in the reading, not the
  voyage. Easy balls make the long voyages — steering practice, not
  test. Roger was surprised the lattice/seven distinction had survived
  at all; it is now dead.
- **Membership — OPEN**: whether hole sets ride the family's shared
  guest record (active + reach + topped — my inclination, stated) or a
  fixed curriculum order like the original tilt-ball's STAGES. Roger
  has not yet decided.

Implemented immediately: **the seven is re-graded**. Rows now run
easy→hard, far→near: last-digit {2,5} far up-table, rule-based {3,4}
mid, and the front row {6,9,7} nearest the spawn — overlap,
digit-sum-big, real division. The lattice, wide and pyramid
arrangements are left untouched for now: they are look-tests due to be
superseded by the progression work, and re-grading them would only
muddy the comparison record.

## 03:55 — twelve labels, seven seats, and the adaptive sketch

The design conversation continued. Positions taken and facts established:

- Roger: seven holes is the right level of manual/number challenge (on
  iPad Air at least). What is missing: ×8, ×11, ×12 as holes, and "?".
  Numbered holes should remain constant in position. Seven holes with
  twelve possible labels "strongly leans to variable geography" — the
  occupied geography varies with the child because the subset varies.
- Fact check (correcting Roger's belief that "up to 12 was
  everywhere"): the shared record's school ladder IS the full
  [2,5,10,3,4,6,8,9,7,11,12] — and Patterns genuinely offers ×11/×12
  when the record reaches them. Honeycomb alone caps at ×10
  (T_MAX, "×11/×12 wait" — a local design decision, not a family one).
  So the lab vocabulary is the eleven tables plus "?" = exactly the
  twelve labels Roger intuited.
- Consequence noted: seven seats and twelve labels forces a sliding
  window — easy holes must retire for hard ones to arrive. That is a
  new event in the family (nothing has ever departed a table before)
  and reads naturally as graduation. The family record's avail() IS
  already such a window (active + reach + topped), so if holes are the
  record, joining/retiring need no new machinery. Recommendation
  hardened in discussion: the holes should be the record. Not yet
  settled by Roger.
- Roger's long-term sketch for the lab: "a complex mix of holes
  available determining range of numbers served, user ability, and
  adaptive considerations for both adjustables". Noted for the design:
  the ability signal already exists — the record stores per-fact
  median answer times, wrong counts, and computes typical() per table,
  with FLUENT_CEILING as the absolute anchor. The lab can read fluency
  rather than measure it afresh.
- Caution offered: two coupled adaptive adjustables (which holes,
  which numbers) are hard to evaluate even with diary evidence.
  Suggested order of works: fixed window geography first, then adapt
  the numbers served (the gentler dial — the original game already had
  EARLY_CEIL/MAX_CEIL/MULT_MAX as primitive versions), adapt hole
  membership last.
- Next implementable step when Roger says the word: the master
  position map — twelve canonical positions with difficult-at-the-front
  grading, drafted on paper (coordinates, no code) for his judgement
  before it touches the lab.

## 04:05 — a principle, verbatim (Roger)

"I never promised you an easy life!! … I think ergonomics for user
comes ahead of ease of recording."

Context: Devin had cautioned that two coupled adaptive adjustables
(which holes, which numbers) would be hard to evaluate even with diary
evidence. Roger's ruling: the child's ergonomics outranks the
instrument's convenience — the adaptive ambition stands at full.
Conceded in reply, and worth keeping honest: the caution was weaker
than it sounded, because the lab already logs everything needed to
reconstruct why any deal happened — holes open, ball served, record
state at that moment — so adaptation decisions can be replayed after
the fact. "Hard to evaluate" meant harder for the analyst, which is
exactly what was never promised protection from.

**Design direction settled this night:** seven seats (the iPhone
maximum), twelve labels (the eleven tables plus "?"), holes as the
record's sliding window, constant position per label, variable
geography, difficult at the front, both adjustables (membership,
numbers served) ultimately adaptive to ability. Recording copes.

## 12:35 — Roger's inventory decisions

Answering the morning's decision inventory, Roger ruled:

- **Spawn: fixed bottom-middle, constant** — the ball waits quietly
  for a touch or a tilt, number visible and oriented to the user. No
  lottery in where a number starts; runways become constants of the
  geography. IMPLEMENTED same hour (the orientation-at-rest behaviour
  already existed; the change is the fixed position).
- **Initial hole membership**: "much as honeycomb and tables twist
  with current tables + 2 next tables (is that correct?)". Answer
  given: the family reach is actually THREE tables deep
  (REACH_STEPS=3), so +2 is a small deliberate deviation, not the
  family default — but it fits the seven seats well: 3 active + 2
  reach leaves 2 seats for graduated tables. Not yet settled.
- **Refusal grammar**: as at present, for now.
- **Round shape**: unsure — suggested 6 balls for now. Tension flagged:
  the quota system promises every open hole at least one ball per
  rack, and 6 balls cannot cover 7 open holes; either the quota
  relaxes or 6 applies only while few holes are open. (Current:
  RACK_SIZE 10, three racks per game.) Open.
- **Evidence**: Roger relies on Devin's judgement — correct-first-time,
  refusals, distinguishing genuine difficulty from guessing, "pretty
  much all you consider valid to glean".
- **Timings and distance**: Roger's own question — do timings need to
  allow for distance from spawn? Answer given: yes but better — split
  the evidence. Decision latency (reveal → first purposeful movement)
  and first-approach correctness are the number evidence; voyage time
  is steering evidence and should not contaminate fluency readings.
  The fixed spawn makes per-hole distances constant, so correction is
  simple arithmetic if raw times are ever compared across holes.

## 17:00 — the window arrangement and one-rack games (IMPLEMENTED)

Roger settled two more inventory items and approved implementation
("I'm happy to see it implemented and make refinements to data when we
have some"):

- **Hole membership: the family reach it is, +3.** A new arrangement,
  `?arr=window`, computes its holes from the shared record at boot:
  active tables first, then the three deep protected reach, then
  graduated tables filling any seats left — seven at most. Seating
  grades difficulty toward the spawn in the seven's 2-2-3 geography:
  hardest three in the front row, next two mid, easiest far.
  Difficulty ranking mirrors guest.js's school-ladder order. Verified
  on a fresh record: holes 2,5,10,3,4,6 with the reach ×3×4×6 at the
  front and ×2 alone up-table. Known v1 limitation: read once at boot
  — a window sliding mid-sitting is evidence-phase refinement, as is
  the positional-constancy question (a hole's seat currently depends
  on the window's shape at boot, so the master position map remains
  open work).
- **Round shape: one rack of ten.** GAME_RACKS is now 1 — "quick with
  touch, slow enough with tilt steering" (Roger). The encore follows
  the first clean rack. Note for the evidence phase: an unclean rack
  still doesn't count, so game length varies with performance —
  whether that gatekeeping is right is exactly the kind of thing the
  diary will show.

## 17:15 — the window's first bug: holes that weren't there (FIXED)

Roger's first audition screenshot showed holes overlapping in pairs at
the top and the difficult-at-front row empty. Reproduced exactly once
his record was inferred: with ×3 topped, the window's reach includes
×11 — and ×11/×12 had NO entries in the lab's HOLES table at all
(the original game's curriculum never used them; only ×13 sits beyond
×9). The chain of consequences: the ×11 hole silently didn't exist →
the front row deflated from three holes to two → the two-count seat
map for that row was an empty array (truthy but indexless) → both
front holes read position undefined → the lost-hole parking spread
them at the top of the table in overlapping pairs next to the far row.
Three fixes, one per link: ×11 and ×12 joined HOLES; the front row's
one- and two-count positions are filled in; an empty xs entry now
falls through to the even spread instead of parking. Verified against
the inferred record — active [4,6,8], reach [9,7,11]: ×7×9×11 at the
front, ×6×8 mid, ×2×4 up-table, exactly the grammar intended. The
silver lining: ×11 has now made its first appearance anywhere in the
family as a playable hole, at the front, where it belongs.

## 27th 08:30 — the window graduates to the snake menu (Roger)

"Works well" — so the snake menu's Ball lab entry now goes straight
into the window arrangement at face=40, the game Roger auditioned,
replacing the door-of-arrangements as the entry point. The door still
exists behind the in-game label top-right, so lattice, pyramid and the
rest remain auditionable — but the lab is no longer an experiment you
navigate to, it is the ball game. A small graduation worth noticing:
this is the first arrangement to earn the menu.

## 27th 10:30 — ball feel: inertia and +20% (Roger)

"The ball rolling appears to glide." The spawn grammar was already as
requested (rest, numeral facing) — the glide's real cause was deeper:
the driven ball had no mass. Velocity snapped instantly to the drive
speed and held exactly constant — mechanically perfect, visually a
hovercraft. Now velocity eases toward the drive target (BALL_ACCEL
tunable, 4/s) so the ball gathers speed and carries momentum through
turns. Plus the asked-for 20%: BALL_SPEED 200 → 240. Delivered via the
new named tunnel for instant audition — exactly what it was built for.

## 27th 10:45 — the glide reviewed (Roger)

Headless drag frames showed the rotation mechanism working — the
numeral tilts mid-drag and re-presents at rest. The glide read had a
simpler root: the ball floats in empty whitespace with NO contact
shadow, and a floating object reads as gliding however correct the
rotation. Now a soft elliptical contact patch rides beneath it, in
both painters. Note for the next look: the lower-third "skid" zone is
where the ball still accelerates (the new inertia) — rotation there is
genuinely slow, physically correct; if it still reads wrong, the next
lever is surface detail rather than speed.

## 27th 11:00 — the glide's true cause, and an apology owed (Roger)

Roger, deeply frustrated: rectify as requested or go back to the
motion of three weeks ago. He was right twice over. The inertia was
an unwarranted assumption — he had asked for normal motion plus 20%,
not a physics redesign — and it is out. And the glide itself was never
about speed or shadows: the coast-down presenting added 2026-12-22
re-flattened the numeral whenever per-frame movement fell below 1.2
design-px (~70px/s at 60fps) — so through all slow steering the ball
slid face-forward, which IS a skid. Three weeks ago none of it
existed; his reference point was exact. The threshold is now 0.25 —
near-stationary only — and the genuine rest-presenting (350ms true
standstill) still keeps the spawn grammar. Verified with slow-drag
frames: the numeral now swings round the sphere limb as it should
even at careful steering speeds. The contact shadow stays for now —
cosmetic only, one line to remove if unwanted.

## 27th 11:15 — faster, sharper, presenting out (Roger)

"The ball needs to be faster and more responsive to tilt. There would
seem to be still a complement to normal motion which moves the number
full face when I pause motion." So: BALL_SPEED 240 → 290, FULL_TILT
25° → 20°, TURN_RESPOND 6 → 8, TURN_RATE 5 → 6.5 — and the presenting
is out entirely, both the rest-settle and the coast-down. Normal
motion keeps whatever cheek it stopped on; a fresh spawn faces the
viewer anyway, which is all the spawn grammar ever needed. The
presenting is thus confirmed as the whole of the glide episode —
added 12-18/12-22 as kindly theatre, removed 12-27 as a complement
to normal motion. Motion is now exactly three-weeks-ago plus speed.

## 27th 11:25 — the spawn hold (Roger)

"We have lost the stationary spawned ball number facing … reverted to
a shot-out spawn rolling rapidly number rarely visible." The drive had
always engaged instantly in the hand — a held device is never level —
but at the new speeds it read as a launch. Now the ball parks at
spawn, facing, until the player makes a FRESH tilt (lean changed
PARK_TILT=12° from what it was at spawn) or touches it. Neutral is
untouched: nothing recalibrated — the start is simply gated on
evidence of a deliberate steering gesture. Touch mode was already
correct and is unchanged in feel.

## 27th 11:45 — HANDOVER to local Devin (Roger's request)

State at handover — everything committed and pushed to main:

**The lab**: the window arrangement is the snake menu's Ball lab entry
(arr=window&face=40). Holes = the family record's offer (active, then
reach +3, then topped filling spare seats, max 7), seated difficult-
at-the-front in the 2-2-3 geography. One rack of ten per game. ×11/×12
joined HOLES for it. Motion today: BALL_SPEED 290, FULL_TILT 20,
TURN_RESPOND 8, TURN_RATE 6.5. The spawn hold: ball waits facing until
a FRESH tilt (PARK_TILT=12° of lean change) or a touch — neutral still
physically level. The presenting (rest-settle + coast-down) is OUT
entirely — it was the whole of the "glide" episode. Contact shadow is
IN (cosmetic; Roger has not yet judged it — one line to remove).

**UNVERIFIED BY ROGER**: everything from roll4 onward — he has not yet
played the spawn hold, the speed, or confirmed the roll reads right.
First job when he reports: listen, reproduce before touching anything.

**Durable lessons (this session's scars, binding going forward)**:
- REPRODUCE FIRST, prescribe second. A defect report is answered by
  headless reproduction (CDP drag frames — harness pattern in use all
  session), never by confident theory. Theories cost an hour; the
  reproduction that mattered took five minutes.
- Implement EXACTLY what Roger asks, nothing more. Extras are offered
  separately, never bundled (the inertia redesign is the cautionary
  tale — he asked for "normal motion + 20%").
- Cloud-VM cloudflared tunnels are UNRELIABLE infrastructure (egress
  kills long-lived connections every few minutes regardless of
  protocol/keepalive/replicas). Named tunnel lab.anynumberoftimes.com
  exists and self-heals in stretches, but the dependable loop is
  push-to-live + fresh ?v= letters. Don't sell Roger tunnels again.
- His symptom reports are the most accurate data in the loop. Trust
  them over analysis.

**Open threads, in rough priority**: Roger verifies the spawn hold and
roll feel → tune PARK_TILT / speed constants by his feedback → shadow
keep-or-drop → evidence refinement once diary data exists (decision
latency vs voyage time split is agreed) → the master position map
(canonical per-label positions) remains undesigned → adaptivity of
holes/numbers served is the long-term direction, both adjustables.
