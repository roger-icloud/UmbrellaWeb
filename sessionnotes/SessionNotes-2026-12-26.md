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
