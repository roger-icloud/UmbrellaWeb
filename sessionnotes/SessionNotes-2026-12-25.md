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

## 12:55 — Tilt Snake receives the family grammar

The grammar established in the morning has now been applied to Tilt
Snake in one pass rather than as another sequence of local adjustments.
The old DOM chips are retired. The picker is drawn inside the board's
bottom strip, using the same dormant/awake proportion as the other
decorated pages: dormant heads are smaller, the chosen head is exactly
the moving snake-head diameter, and the `×n` numeral scales with it.
There is no ring and no bounce.

The board itself now reserves that strip honestly: balls are dealt above
it and the moving snake is clamped above it. This means the rail can be
part of the creature's world without becoming part of the obstacle
field. A table in play always has a home in the rail, including a `?t=`
audition outside the ordinary offer.

Completion is no longer absent. On the twelfth collection the snake's
existing body is handed to `anim.js`; the reinforcement beat runs, then
the new `homeDirect` script swims directly home. There is deliberately
no victory lap — this snake has been swimming throughout play, so the
lap would be repetition rather than revelation. The returning head meets
its station at one size. The restless glance is treated as part of the
return; only when the engine reaches `gone` does the head become small
and dormant. Re-selecting a rail head afterwards starts the next round,
verified by synthetic mouse input.

One engine repair came out of the audit stills: a hidden home seek could
turn beyond the canvas edge and vanish before docking. Home seeks now
respect the same bounded world as play; they may brush a wall and turn
along it, but do not swim out of view. The audit hook itself was also
made to wait until the resize ladder has settled before completing, so
fast-forwarded stills are not measuring a mid-layout artefact.

Verified locally with phone-sized stills at 375×667 and iPad-sized
stills at 768×1024: initial play shows the chosen rail head at moving
snake size; completion travels home; the receiver remains large through
the glance; and after `gone` it becomes dormant. The remaining known
design difference is that wrong balls are still inert rather than
refusing amber, so Tilt Snake's `clear` evidence remains structural
rather than discriminatory.

## 13:40 — the active-head grammar is settled

Roger noticed the remaining inconsistency: Snake Puzzle blanked the
head of the table in use to a faint ghost numeral, while the newly
decorated Tilt Snake kept its active head enlarged in the rail. He first
chose the ghost grammar, then immediately reconsidered: **the enlarged,
present head has more possibilities and is the stronger, clearer
indicator**. No ghosting change was made in Tilt Snake.

Instead Snake Puzzle has been brought into the enlarged-and-present
grammar. While a snake is entering, playing, celebrating, dancing or
returning, its rail station remains visible and enlarged; in a duo both
active tables do so. Unchosen heads recede while the board is in play,
making the active table clearer by contrast. When the round is home and
the page returns to `choose`, the head is dormant again. The old ghost
numeral and its fade bookkeeping are removed.

This does not yet create the single shared rail component discussed with
Roger. It settles the policy that component should encode. The practical
shape remains: shared layout/hit-testing/head-and-numeral drawing in a
`rail.js`, with page-specific state supplied as hooks. Patterns and
Honeycomb are the easiest migrations, Twist and Tilt next, Snake Puzzle
last because of its reveal, wake, partner and travel states.

Verified locally on phone-sized and iPad-sized stills. Solo ×2 play now
keeps the ×2 rail head present and enlarged while the board snake is
out; `?duo=2,5` enlarges both active rail heads while ×10 recedes.

## 14:15 — rail.js: the shared rail component exists

Roger asked whether the blanking/enlarging inconsistency proved there
was not yet one piece of code serving all pages, and whether a single
component was possible — then chose the grammar it should encode
(enlarged and present) and approved the extraction: "it makes sense
while fresh in your head."

The survey found the duplication was exactly where suspected: three
near-identical copies of `layoutHeadSt` and `headBlinkSq` (Patterns,
Honeycomb, Tables Twist), plus variants in Tilt Snake and Snake Puzzle
— five implementations of layout, blink clocks, hit-testing and
head-plus-numeral drawing, with real drift: hit forgiveness 1.5× in
three pages and 1.6× in two, Honeycomb's numeral not scaling with its
riff while Twist's did, Puzzle drawing through a scaling transform the
others didn't use.

`rail.js` now owns the machinery: `Rail.layout`/`Rail.geom` (even
spacing, radius caps, blink-state carryover), `Rail.blink`/`Rail.wink`
(the per-head clock), `Rail.hit` (shared 1.6× forgiveness),
`Rail.head` (the head and its numeral with size, alpha, gaze and lid
hooks), and the single `LIVING_HEAD_SCALE` constant. Pages keep their
pedagogy as hooks: the offer composition, awake/dim policy, and all
decorations — riffs, ripples, reveals, wake sweeps, made rings,
receiver docking. Snake Puzzle keeps its own shared-with-the-creature
gaze and blink clock and passes them in, which the hook surface was
designed to allow.

Migration order was easiest-first as planned: Patterns + Honeycomb
(e49f6b7), then Tables Twist + Tilt Snake + Snake Puzzle (f12e85c).
Verified per stage: all five hit tests pass with real synthetic taps
(chosen tables respond correctly), Twist's receiver covering during
homecoming confirmed in advanced-completion stills (per-head blink
visible — one head caught mid-blink), Puzzle's active ×2 stays
enlarged and present through celebrate and leave, and phone + iPad
stills across all five pages render as before. Net effect: −128/+96
lines in the three later pages alone, and the grammar now has exactly
one home.

The answer to Roger's morning question is therefore now yes in fact
as well as in principle: there is one piece of code serving all five
pages. Future rail changes — a new selection behaviour, a different
dimming grammar — are made once in `rail.js`, and a page that needs
an exception must now say so explicitly in its own file.
