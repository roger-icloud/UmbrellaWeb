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

## Afternoon continuations

- **Puzzle three-pose — the transition is settled**: not a tour; a
  tight spin-dryer circle under a second, the re-pose happening
  inside the spin (costume change behind the pirouette). Twice per
  round; 3 poses × 4 blanks = all 12 multiples exercised. Dead-time
  reservation answered — it's punctuation, not a paragraph.
- **OPEN DESIGN Q (notebook, Roger): scoring games.** Am I against
  scores where the user competes mainly against their own? Contemplated:
  a tilt labyrinth with holes — high-value holes remote from the
  start, earning on numeric + fine-motor skill, the score as motive.
  Devin's take in-conversation: the family objection was never to
  measurement but to reward theatre (coins for attendance). A
  golf/self-best score in a game that IS a skill test is honest —
  the score is the game's content, not its applause. Watch-items:
  score must measure the intended skill honestly (else children
  optimise the score, not the learning); hole-value semantics TBD —
  where does the number live (position? factoring? the ball itself?) —
  that decides whether it's a math game with a score or a motor game
  with numbers.

## Three-pose round — BUILT (Roger: "by itself", duo suspended for rethink)

Solo rounds now run the whole table: the twelve numbered seats are
dealt into three disjoint sets of four; each fill completes a pose,
the snake does one tight sub-second spin-dryer whirl (ball-up knot,
polar morph about board centre — the costume change inside the
pirouette), unfurls into a fresh pose, and the next four gaps open.
Third pose fills → the usual celebrate → slink home. ~12 answers a
round — level with the other games.

- **New state `repose`** + `beginRepose`/`stepRepose`; tunables
  `POSES_PER_ROUND`, `REPOSE_SECS` (0.8), `REPOSE_TIGHT` (0.75).
- **Diary**: `asked` gains `pose:1|2|3` (absent in duo/demo);
  `finished` reports `blanks:12` + `poses:3`. Rung arithmetic
  untouched — ladder revision is a parked question (Roger).
- **Duo unchanged** — suspended pending rethink; its deal/finish
  path is the old one (`poseIdx 0` → no pose fields in its lines).
- **Demo unchanged** — still one pose (its own fixed-blanks deal).
- **Audit hooks**: `?repose` jumps to a just-filled pose and starts
  the spin; `&advance=N` bakes forward — works for `?done` and
  `?repose` alike. Verified headless: knot mid-spin, unfurl arc,
  landed pose + fresh sockets + spawned piece, all-12 celebration.
- Roger: rungs need revisiting anyway — the ladder's adaptive axis
  (gap count) is now structural, not adaptive.

## Puzzle shortened + de-progressed (Roger, morning verdict 2026-12-31)

"The three pose is great; the completion is now too long." Done:

- **Farewell rewritten**: the snake looks once in both directions
  (eyes sweep + a touch of head yaw, ~0.8s), gives one wake-up
  waggle (~1.1s), and goes home. FINI_LOOK/FINI_WAG/FINI_END are
  the tunables. The old arc — reinforcement beat (×1…×12 lighting),
  satisfied wiggle, face-turn, repertoire act, prompt — ran 5s+.
  All its constants (BEAT_*, CHEER_AT/SECS, LOOK_*, WINK_*, ASK_AT)
  and winAct are gone; `?expr` survives only for the cameo.
- **Rungs dumped**: LADDER, setRung, RUNG_KEY, ?rung, ROW_BACK,
  pickBlanks' adaptive branch — all gone. No `rung` field in diary
  lines any more. The earned-heads rail needed nothing: unlocked was
  already vestigial (all heads from the start).
- **Duo dance + two snakes parked, not deleted**: duoNext and its
  promotion are gone; beginDance/ghost unreachable. The crossover
  machinery (DUO_PAIRS, dealCrossover, segs2, pieceTable, split-bead
  draw) stays — `?duo=a,b` still auditions it. Roger: "the
  intersection and combination of two poses is worth keeping on the
  back burner" — discussion next session.
- **DATA-MAP updated**: rung field removed; pose/poses documented;
  the ladder section now records that it no longer exists.
- Verified headless: look phase, waggle sway, home by ~2.6s, rail
  back to "tap a snake"; boot emerge unaffected.

## The two registers — vocabulary and first build (Roger, same morning)

Roger's frame, settled: **level** (or position) = progression, counted
in *rounds* (finished lines) spread across games — breadth is the
point, a tilt specialist can't climb on tilt alone. **The weight
table** = per-cell exercise need from the per-fact lines — the
adaptive arm. Shape (how asked — gap-runs, swaps, mid-table starts)
is the third dial, orthogonal to which-facts.

Built: `UW.weights()` in evidence.js — the shared derived reader.
Per value, last-10 window: answered+first:true clean; first:false,
refused, helped flawed; weight 1 → 1+W_SPAN(2) with a 6-touch
confidence ramp (little evidence, little say). Untouched = 1.
Verified on tonight's real diary in node: 32/36 heaviest (the two
puzzle refusals), 132 counted (off-square), all else ~1.

First consumer: puzzle's pose partition now draws seats weighted —
a weak seat may rejoin a later pose while a strong one rests
(REUSE_W 0.4 damping keeps coverage mostly intact). No diary → all
weights 1 → near the old disjoint shuffle.

Landmarks noted for the map: the whole construct is diary → derived
views → three dials (offer/weight/shape) → play; only the diary is
stored. Level machinery (the offer dial) is the big unsettled piece.

## Cells, not values — commutation stays distinct (Roger's call)

Weights now key by (table, multiplicand) — 't:m' — the 12×12's own
census. Twins are separate facts until the data says otherwise:
verified, 8:4 reads 1 while 4:8 reads 1.5 (the refusal). Off-cell
touches (a value divisible by no offered table) are off-map.

Roger's thresholds, his words: adaptive when a cell passes ~5-6
touches (halfway between no data and the 10 kept); always-wrong
served more, always-right less, scaled by how securely known —
which is exactly the built formula (W_FULL=6 ramp, W_SPAN=2 peak).

Style note recorded in global AGENTS.md — "You present conclusions
cut and dried, I work towards them as my understanding develops":
reason aloud in design talks; let Roger arrive alongside.

## The raffle, in Roger's own formulation (keep verbatim)

"Every fact treated the same is where we start AND where we want to
arrive. Adaptation is the temporary deformation between those two
flats — and its disappearance is the evidence of learning."

The allocation settled verbally: 100-ticket pool per table; secure
cells hold 1 ticket each (the floor IS the retest — a fact that
never reappears can never re-prove its security); the remainder
splits among evidenced-weak cells proportional to flaw fraction.
The shared pool makes "how many weak facts" self-balancing — one
blind spot gets concentrated attention, many spread it thin. All
cells secure → the spare returns everyone to uniform: the system
correctly idles. Two nested raffles: a table-level lottery (which
table a deal offers) over a seat-level one (which multiples).
Constraints are ticket multipliers (unlocked = 0, position, biases);
hints stay on the evidence side — helped lines mark the record,
never the allocation. Roger's epistemology, recorded: "not trusting
what I don't understand and can picture" — the raffle survives
because it is picturable.
