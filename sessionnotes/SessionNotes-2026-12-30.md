# Session notes — 2026-12-30

## Glitch fixes (commit e890472)

- Diary "won't clear" in DDG: a suspended game tab misses the storage
  event entirely; its in-memory copy rewrote the cleared diary on the
  next note. evidence.js now invalidates on resume (visibilitychange,
  pageshow, focus) — same zombie-record fix family as guest.js.
- Twist portrait→landscape→portrait left a shrunken comb: the turn's
  last resize carries old-facing dims (iOS lies mid-flip), no later
  event fires. Settle re-measure at +350/+700ms in twist, puzzle,
  patterns, honeycomb (tilt-snake already had it).
- OPEN: honeycomb has NO orientation guard at all — oversight or
  intent? Same family; decide whether the Turn-upright overlay
  belongs there too.

## Roger's morning batch — design ideas (2026-12-30)

1. **Puzzle three-pose rounds**: round = three consecutive poses of a
   table, each with ~4 blanks; a filled pose does a small circle,
   re-poses, new blanks; third pose filled → fold-home. 12 answers/
   round levels puzzle's yield with the other games. Machinery exists:
   beginDance already tours the board (the circle), deal() already
   makes poses. OPEN QUESTIONS: blanks-per-pose fixed 4 or varied;
   same table all three poses or a trio; what the rung ladder varies
   if the count is fixed (pose difficulty? which slots blank?).
2. **Dual clock**: all games stamp first-touch/tilt; finished carries
   a work-time alongside ask→finish ms, so commencement premium and
   work time compare. Cheap: a firstAct stamp + one field on finished.
   Per-answer entries unchanged (ms is already act-to-act).
3. **Steering mode on diary entries**: `steer:` on tilt-game entries
   (asked/finished enough — mode rarely changes mid-round), then a
   record view comparing times per steering kind. Tap games don't
   carry it (no empty boxes).
4. **Honeycomb mid-table start** (more-able rung): run's seed cell
   mid-table, path traverses both directions — counting down the
   table is the harder skill. Small rule change: accept taps at
   either unfilled end.
5. **Accuracy heat-map**: a multiplication square with each cell
   shaded by recent accuracy (white = no data … 100% opaque green),
   rolling last-10 results per cell. Derived from the diary at view
   time — no new fields, pure reader. QUESTION: "100 square" vs the
   games' ×12 reach — a 10×10 truncates ×11/×12; 12×12 (or 11×12)
   is the faithful grid. Cell semantics need settling: score the
   value's entries (first:true + refusals-as-failures) cross-game.
   Home: the record page, probably.
6. **Tilt-ball two-tier**: big-heads intro game + the lab's harder
   layout gated behind earning (earn rule TBD). Tunables + a lock
   flag + second tile — moderate.
7. **X-ray heads + full-set mouths**: translucent heads show the
   collected set inside (numbers-are-objects, the mouth holds them).
   Bigger change: heads each want a FULL first-12 table; judicious
   serving order so a value only ever fits one still-hungry mouth —
   dissolves the commutative ambiguity (24 ∈ ×2,×3,×4,×6) rather
   than adjudicating it. Serving scheduler + per-head remaining sets.
   The factoring judgement stays — it's the player's call who eats;
   the deal just never offers an unfair choice.

Field note: "games now very playable and really seem more cohesive
particularly with a common completion which is now tidy".

Settled (Roger, same sitting): the map is 12×12 — the games' real
reach, not the 10×10 "hundred square" form. Refusals score against
the held value (n), not the socket's wanted — convention written
into DATA-MAP.md so future readers and adults meet it acknowledged.
