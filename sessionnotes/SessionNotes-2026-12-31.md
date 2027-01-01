# Session notes — 2026-12-31

## Catch vs stretch — the hints frame settled (Roger's)

"Hints exist to stop the learner **falling**; extras are there to
challenge, make knowledge more secure and broaden the conceptual
appreciation." Every mechanism gets the litmus: does it catch
(reactive, fires because the child is struggling now) or stretch
(proactive, schedules practice ahead of need)? The raffle is
squarely stretch — it never answers a question, it schedules them.

- **slopTax is a corrective, not a mercy** — Roger's correction:
  a wrist-slap to make the child think more carefully, used with
  restraint. It sits with feedback, not catching.
- **askedFor dropped from `helped`** — Roger hopes the trigger is
  tuned well enough that hints always fire unasked; the record
  lives "in the amber" and nowhere else. The lens (child-invoked
  help) goes with it.
- **Falling signals** — hesitation is the raw material: gaps
  between taps. Puzzle's HESITATE_SECS is the embryonic version;
  the real design wants per-game ms distributions (8s in tilt-snake
  is a think, 8s in honeycomb is a hunt). Not built.
- **Current state:** no game writes `helped` — socket-breathe and
  the lens went with the December simplification. Surviving catch-
  side: commencement borders (passive signage), slopTax
  (corrective). The verb, the DATA-MAP spec and the weight reader's
  handling all remain — plumbing ready for hints' return.

## The 12×12 map is live (fd42f3e)

`map.html` — unlinked page, reads the device's own diary.
Each cell = one fact (table × place, twins separate), split
diagonally by the record: green clean / amber flawed (second-
chance, refusal, hint). Corner numeral = touch count while under
six touches, then vanishes — "still counting, not yet trusted".
Plain-English method printed underneath. `?paste` renders
grid-tonight-data.js as a snapshot (reads `DIARY` global — `const`
doesn't attach to `window`; and never writes the store — paste
must not clobber a real diary).

evidence.js: `UW.cells()` joins `UW.weights()` — both readers sit
on one `census()` so the scoring convention lives in one place;
both accept an explicit entries array. Bumped ?v=4 everywhere.

Verified on tonight's paste: green sea, amber wedges on exactly
the two refusal cells (32, 36). Roger checked it live on the iPad:
a different, thinner diary — all green, all numerals showing →
no cell over six touches → the raffle correctly does nothing.

## The guest's brief (Roger will play a flawed persona)

Suggested shortcomings, chosen to exercise the machinery:
1. One consistently weak table (×7) — amber should pool and the
   raffle should visibly concentrate there.
2. One commutative asymmetry (fluent 4×7, fumble 7×4) — the
   empirical test of cell-keyed twins.
3. Scattered second-chance answers — tests amber slivers at low
   fractions (visibility at cell size is the open question).
4. Long pauses before a few answers — hesitation seed-data for
   the falling-signal work.
5. Same weak facts across games — weights are cross-game; a ×7
   fumbled in honeycomb should weigh on puzzle's deals.
Fluent elsewhere — the green sea is the control group.

## Coda — overnight into 1 Jan (Roger testing on the iPad)

- **Two deal defects found by the 12x12 map, both fixed and pushed:**
  flat-raffle repeats could skip cells with no weak cell to justify
  them (3917192 — repeats must be EARNED: weight > 1 to re-draw);
  then a cleared-diary test showed even 2 flawed touches earned
  repeats — the "gate" was a ramp in code, now a true hard gate at
  W_FULL=6 (e8fa877). **Roger flags for later discussion: the gate
  may have been coded ahead of the design settling — revisit.**
- **Twist refused was unfilable** — wants held values not cells;
  gained wantCells ('t:m') so the census can amber the wanted fact
  (56e4211). Old lines stay unfiled.
- **Roger's seat-10 hunt resolved:** honest data — pre-fix noise
  plus earned repeats resting flat cells. The map was right twice.
- **Single-stain agreed in principle (unimplemented):** refused +
  first:false currently files two flawed touches for one mistake.
- **100-ticket scheme re-examined by Roger:** lone blind spot gets
  89% of draws — donate-version monopoly. Code already grades, not
  donates (raw weights, max ~21% prominence). Prominence ceiling =
  W_SPAN, a named dial for later.
- **lottery.md written** (local, uncommitted) — the verbatim raffle
  discussion for Roger to revisit.
