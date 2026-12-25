# Session notes — 2026-12-25

## 10:55 — Puzzle/Twist bottom rails

Roger, away from his desk and using the iOS version, asked first for the
completion behaviour of Snake Puzzle and Tables Twist to be considered,
then narrowed the immediate task: their bottom table chips/heads differ
slightly and should be made the same before turning to Tilt Snake.

The comparison found one deliberate difference and several accidental
ones. The deliberate difference is the offer: single-table Snake Puzzle
shows active plus topped tables only, while multi-table Tables Twist
also shows the protected reach. That rule is recorded in TUNABLES
(2026-12-18) and has been preserved.

The accidental visual differences have been aligned in Snake Puzzle:
station heads now use the Twist radius cap and bottom-rail height;
numerals use the same `×n` form and table-ink colours; and the pause /
watch controls share one bottom-right corner, with the disabled control
hidden rather than occupying the rail's last station. Verified by
headless phone-sized and iPad-sized screenshots: the heads match Twist's
size and presentation and no longer sit beneath the show controls.

Next design thread, when Roger is ready: Tilt Snake's family appearance
and completion. The merged Tilt Snake currently has no completion
behaviour beyond setting `isComplete`; the pre-rewrite museum version
had table colours, eyes, refusals, and a home run.

## 11:02 — selected-head grammar

Roger examined the first alignment and was plain about Tables Twist:
selected tables had circles round them while the snake heads inside
bounced and looked misaligned. His preferred grammar: **selected tables
should simply have enlarged heads — no ring, no bounce**.

Tables Twist now follows that directly. The same grammar has also been
applied to Snake Puzzle's partner-waiting head, which had the same
ring/body separation problem in embryo. Completion rings and the rail's
wake sweep remain: those are not selection marks.

Roger then asked whether the stationary head chip could enlarge to match
the moving snake head, so the moving head appears to merge with it. The
receiver already had the beginnings of that behaviour, but the new 22%
selection growth was being applied again after the morph, so the chip no
longer ended at the travelling head's diameter. The receiver now morphs
from its displayed size directly to the travelling head's exact diameter
— growing on iPad, potentially shrinking on a small phone — and its
numeral scales and travels with the head during the handover. Verified
with fast-forwarded iPad-sized completion stills.

## 11:40 — one size, not a sequence of size changes

Roger saw the intermediate morphs and suggested the simpler grammar:
on selection the chip should go straight to the travelling snake-head
size; it is simply bigger while chosen and smaller again after the
snake's return is complete. This exposed a small-screen complication:
on iPhone 8 the existing completion head could be smaller than the
unchosen rail chips. The resolution under test is therefore to give the
travelling snake itself a minimum head diameter (`TRAVEL_HEAD_MIN = 50`)
while leaving larger iPad/desktop sizes untouched. Selection then jumps
straight to the exact animation size; there is no later swelling or
shrinking during the merge. Fast-forwarded iPhone-8 stills show the
grammar working; the completion snakes are necessarily chunkier there,
and Roger should judge whether that is a benefit or too much theatre.

## 12:15 — implementing the family grammar

Roger widened the step-by-step rail work into the real objective: one
consistent grammar across the existing decorated pages and screen sizes,
then one later application of that grammar to Tilt Snake. He authorised
implementation without further guidance, after confirming the existing
state was safely committed (`b002b86`).

The implementation now treats size as a state grammar rather than a
collection of local adjustments:

- `LIVING_HEAD_SCALE = 1.22` names the awake/dormant proportion.
- In Snake Puzzle, Honeycomb and Patterns a chosen rail head simply
  grows to that awake size — no ring and no bounce — while its numeral
  scales with the face.
- Honeycomb's station-head cap is brought down to the shared 22px and
  its daylight numerals use table ink.
- In Tables Twist the travelling snake diameter is whichever is larger:
  the board's own travelling size, or the dormant rail diameter × 1.22.
  A chosen rail head jumps directly to exactly that travelling size.
- `anim.js` now accepts `birthD`. Tables Twist passes the lattice-circle
  diameter, so the small path circles visibly thicken into snake beads
  during the settle-in instead of being replaced by a large snake in a
  single jump.

Verified with headless iPhone-8 and iPad stills: the transformation is
visible rather than instantaneous, the receiver and returning snake meet
at one size, Honeycomb shows enlarged ringless selected heads correctly
on both sizes, and Patterns shows the same enlarged/no-bounce behaviour
inside its existing dark presentation.

The replacement of the arbitrary `TRAVEL_HEAD_MIN = 50` is important:
the floor is now derived from the dormant rail head rather than a fixed
pixel number. This is the grammar Tilt Snake should inherit when its
family appearance and completion are rebuilt.
