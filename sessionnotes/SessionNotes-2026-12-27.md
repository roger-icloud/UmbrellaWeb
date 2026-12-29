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
