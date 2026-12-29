# Session notes — 2026-12-27

## Morning — stock-take and a direction, at Roger's request

Session continued locally on the Mac mini from a cloud conversation.
Roger's assessment (verbatim gist): "we have been tinkering and not
very successfully — it is time for a clearout of dead code, redundant
ideas and legacy stuff of all sorts." Strengths named: the games
themselves are stable and good; completions still differ despite the
recent effort to render them identical; the standing priority is
**data collection, interpretation and adaptive**.

### The audit (what's collected, as of today — full matrix in chat)

- Three shared stores: `uw_guest` (persists: runs/clear/by-game/days/
  facts{med,n,wrong,w7}/earned/grad + derived layer), `uw-diary`
  (persists, 1500 lines, six verbs), visit memory (session-only chips).
- Writers today: facts from puzzle/twist/honeycomb only; diary from
  puzzle + ball-lab only (live tilt-ball doesn't even include
  evidence.js); verdict from puzzle/twist/honeycomb; run from all.
- Sharpest inconsistencies: "clear" has six different definitions;
  "ms" means carry-time (puzzle) vs between-finds gap (twist/honeycomb);
  live tilt-ball reads `doneAcross` where everything else reads
  `UWG.avail()`.
- DATA-MAP.md (traced 2026-12-16) is stale — claims tilt-ball and
  patterns record nothing; both now write runs (since 2026-12-18).
- Private per-game transcripts (`logEvent`/`logEvt`) are a fourth,
  unshared stream — dev flight-recorders, not evidence.

### Roger's directions (game by game, as given)

- **Tilt snake** — simple table progression in line with other games;
  refusal ripe for development in line with tilt ball; possible decoy
  numbers (tests selection, not just sequence) and obstacles (slow
  down, encourage reflection and care).
- **Snake puzzle** — "best understood 'cos it's simple". Duo halted
  pending rethink; three-snake idea parked (snakes = tables, one each —
  converges puzzle toward tables-twist).
- **Honeycomb & tables-twist** — comparatively simple; need good data
  collection and a review of hints.
- **Tilt ball** — needs most work, starting with good data collection;
  candidate adjustments: head size, head position, numbers delivered,
  holes offered, obstacles, refusal. Most attractive and playable game,
  currently too many unknowns.
- Order of work Roger set: **data collection first**.

### Other threads he named (parked, recorded so they don't evaporate)

- Completion celebrations still divergent across games.
- Snake size not consistently implemented across games.
- Refusal grammar contrast: tilt-snake's zero-penalty roaming vs
  tilt-ball's cling+speed-tax+stillness (three refusals can park a game).
- New game seed: tilt-ball-style collisions that *amend* the ball's
  number (+ − × ÷) toward a specified target. Needs coherent basics
  first; do not build yet.
- Clearout appetite: dead code, redundant ideas, legacy (candidates:
  redirect stubs, museum/, labs, retired lattice remnants, DATA-MAP
  staleness itself).

## Session note — the work started below

Uniform diary coverage is the first concrete step (the verb glossary
in DATA-MAP.md is the spec). Plan: include evidence.js on every game,
add UW.note calls at each game's natural event sites using the
glossary's fields, `game` field on every line.

## Afternoon — vocabulary and the framework discussion (Roger, thinking aloud)

Roger found "verbs" and "grammar" hard to attach meaning to — asked
for better words. DATA-MAP-PLAIN.md drafted as a parallel document
(established terms in brackets) pending his per-word verdicts.

Then the deeper session: the three-category framework — measure /
interpret / decide — sharpened by Roger into:

- Inaction is a datum ("falling is a consequence of inaction and
  gravity").
- Everything the child DOES is the sum total of measurables.
- **What the game "does" is not an ACTION — it is influence or bias**
  introduced by design or mid-play adjustment. "Offered" is the word.
- Some influences are recognised but unrecorded (gravity/tilt, head
  position, proximity — space and speed linked). Not a proposal to
  collect more; a bound on what interpretation may claim.
- Game responses to the child (adaptation) are a third species —
  neither user acts nor static design; worth recording somehow.
- Hints belong with the variables — an adjustable "what we show" AND
  a qualifier on achievement.

His loop: **measure → interpret display and user input → decide
(guess!!) attainment → adjustments in display and challenges →
re-measure**. The reflexive clause is the point: "what we see and
measure, what we think, what we decide to do, then re-measure the
consequences of our changes." The standing question it implies:
*did the child change, or did the field?* — and its rule: no
measurement without the field-state it was measured under.

His example that made it concrete: "they got 4×3 right is a fact —
but were 3×3 and 5×5 visible at the time?"

Compiled into **MEASURE-INTERPRET-ADJUST.md** (the groundwork doc —
tables for review at length, per Roger: "you can carry enormous
amounts of data in your head, I can't — I need it in a table").

Also pending Roger's decisions: DATA-MAP-PLAIN vs DATA-MAP per-word
verdicts; the significance list (§ "what we decide in advance is
significant"); whether the framework doc becomes the reference for
the adaptive work.

## Raw-baseline branch — late additions (2026-12-27)

Branch `raw-baseline` cut, commit `fa1d4b7` (local only, not pushed).
Every table open (avail() returns all SCHOOL), every episodic assist
off: socket-breathe, earned halo, wandering lens, both pick-me riffs,
chip "next table" suggestion. Fixed field bias stays (it IS the
format). tilt-ball untouched — its number ranges to be set later
from observed performance in the other activities. Served locally
on :8000 over plain HTTP (touch/drag input — no tilt/HTTPS needed).
Found while dimming: twist's kin glow was already dead code
(sharedCount defined, never called) — noted for the clearout.

**Breadth, revised (Roger, in the guest-record review):** the current
breadth = count of activities with ≥1 *clear* — an interpretation.
Better raw starting point: a simple spread of activities *attempted*
(no clear qualifier, no judgement). The clear-conditioned breadth
can be derived later from the raw events if it's ever wanted.
Same principle as the earned-latch critique: store the measurement,
compute the judgement afterwards.

**Attend later (Roger, observed on raw-baseline):** snake-puzzle's
completion — the snake's return to its table chip — has sizing and
unsmoothed edges in the animation. Cosmetic, not blocking; noted for
a polish pass.

**Twist completion (Roger, observed):** twist's table-selection chip
is a different size from the travelling snake's head — the chip
jumps when the snake begins to gather behind it, and yet the
completion reads *smoother* than puzzle's. Verdict: no morph between
the two sizes is necessary; the jump is acceptable. (Useful contrast
with the puzzle sizing note above — two different answers to the
same transition.)

**`clear` is interpretation, not a bare fact (Roger):** two rounds of
puzzle is not a complete test of a table — each round exercises only
its dealt blanks (4 of 12 facts) — yet the record counts a clean
round as a `clear` toward the flag. The bare fact is "this round
completed with no refusals and no asked-for hints"; "clear" as a
count toward attainment is a judgement layered on it — and the
judgement means different coverage per game (puzzle ≈ 4 facts,
snake = all 12 in order). Same species as the earned-latch critique
and the audit's six-definitions finding, now seen live.

**Also for later (Roger):** the twist chip snaps back to chip size
abruptly at the END of the completion animation — the gather-in
jump is accepted, but the return jump needs attention. Same polish
bucket as the puzzle sizing note.

**For the record (Roger, with screenshot):** a twist round where the
×6 and ×8 paths crossed TWICE — shared cells at 24 and 72 both
claimed by both tables. Possible in twist's dealing; structurally
impossible in honeycomb. A nice specimen of the weave doing what
only it can do.

Roger on the collaboration, verbatim: "What I do not mention often
enough is positive aspects — I simply take them for granted. You get
lots of corrections and revisions without feedback about what works
well. This is an example of our collaboration at its best."

**For the record (Roger, with screenshot):** a honeycomb board where
three paths crossed pairwise — ×3/×9 shared 9, ×9/×6 shared 36,
×3/×6 shared 18 — a "three-way double" the hexagon geometry permits
(the word-search runs interleave; impossible on a square grid).

## First raw data — preliminary assessment + Roger's annotations

Session my7z3q72roi (Roger, mouse, Mac mini): 8 rounds, ~36min.
Findings: pace differs ~3x across formats (puzzle carry ~2.6s vs
twist/honeycomb taps ~0.9-1.0s vs snake gaps ~1.2s); a clean
first-event premium (slot-1 systematically ~2-4x slower — orientation
cost, wants its own column); 3 honest refusals, all near-value
distractor taps; crossover cells write TWO answered entries per tap
(count events != count taps); ms = time-since-previous-answer in
tap games (rhythm, not per-fact thinking time).

**The big catch:** honeycomb's helped/lensUsed write sat OUTSIDE the
lens-arming condition (unbraced) — any held drag wrote "helped" and
broke clear. True on main as well as the branch — `clear` secretly
meant "no drags". Braced on the branch; a fix owed to main.

**Roger's annotations:**
- The two long outliers (202s, 92s) were NOT interruptions — he
  paused before the completion animation to capture screenshots.
- Honeycomb runs are TEN values (×1–×10), not twelve — coverage
  differs per game: snake 12, twist 12/path, honeycomb 10, puzzle
  the dealt blanks only. Matters for any cross-game completeness
  comparison.
- Field report on raw difficulty: "without the lens the lines in
  the honeycomb are extremely difficult to spot" — the lens is
  nearer to load-bearing than a nudge. Question parked: in raw
  terms it may belong with FORMAT (a child-invoked tool, already
  honest — it costs clear) rather than with OFFERED assists.
- Next venture: the same session on a touch device (this was
  mouse on the mini) — ms semantics shift again (press vs click).

**Touch vs mouse — Roger's iPad session (my81jdv0wrx, 12 rounds):**
touch ~2x faster in honeycomb taps (~0.45s vs ~0.95s), ~30% faster
elsewhere — but SAME accuracy profile (refusals: near-miss
distractors both sessions). The time saved was travel, not
cognition; search (first-cell premium) unchanged. Confound noted:
second-session practice tangled with device. Roger: "begins to
confirm something I have suspected for years — direct interaction
reduces encumbrance... certainly faster." First ball data in the
wild (3 rounds, all clean, ambiguous-ball `others` choices are new
evidence); twist refusal `wants:[3,63]` counted twice in misses[]
— minor double-count to fix later.
