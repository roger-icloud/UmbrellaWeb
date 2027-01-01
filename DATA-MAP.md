# Data map — what the family creates, keeps, and interprets
(traced 2026-12-16, at Roger's request; updated 2026-12-27 when the
diary went family-wide — the "writes into" lists below are today's)

## The guest record — `guest.js` → localStorage `uw_guest` (PERSISTS)

The only cross-session achievement store. Shape: per table — runs,
clears, and per-multiplicand facts {median ms, n, wrongs}, rolling
window of 7 readings, intervals capped at 20s (longer = interruption,
not evidence). Demo/attract loops are spectator-gated: the machine
playing itself is never evidence. Cross-tab invalidation handles wipes.

**Writes into it:** every game writes `run` (patterns and tilt-ball
since 2026-12-18); **facts come only from snake-puzzle, tables-twist
and honeycomb** — tilt-ball and tilt-snake abstain deliberately
(steering time is driving, not knowing), patterns has no per-tap
timing yet, skier doesn't need them (the run is the mark).
**Reads it:** uw-record.html (the Records viewer), progress-flags.html
(the pennant display), nav.js pennant.
**NOT wired at all:** mix-patterns, pattern-snake — and nothing in the
museum/, labs or redirect stubs (deliberate: benches aren't evidence).

## The puzzle — sessionStorage `snakePuzzleMade` (SESSION-ONLY)

`snakePuzzleRung` and the whole ladder are GONE (2026-12-31): a round
is now always the whole table — three poses of four blanks each —
with no progression. What remains is `snakePuzzleMade` (which tables
were made this session — the rail's faint rings). The duo/crossover
machinery is parked, reachable only by `?duo`, pending rethink.

## The visit record — progress.js (SESSION-ONLY, in-memory)

Chip vocabulary (made/suggest/far) for honeycomb, patterns,
snake-puzzle, tables-twist, tilt-snake. In-memory only; deliberately
so since 2026-11-19 (the consent pill retired; "persistence returns
when names & progress are stored properly").

## Small furniture
- `snake-mode` (localStorage, persists): the merged snake's input mode.
- `mixPatternsDemoSeen`, `snakePuzzleDemoSeen` (localStorage): the
  one-time openings don't replay.
- `uw-settings` (localStorage): settings page preferences.
- `nf_veil` / gate.js `mika` key: the soft curtain.
- `nf-fs` (nav.js): fullscreen preference.

## The honest summary

Three tiers coexist incoherently: the guest record (persists, rich,
but only half the games write to it), the ladder (session-only, so
the one progression a child builds evaporates at tab-close), and
small furniture (persists, trivial). Any cross-screen awareness —
"tilt snake aware of achievement elsewhere" — must draw on uw_guest,
which means first wiring the games that don't yet write to it.

## Field glossary — reading raw diary lines and record blobs
(written 2026-12-23, when Roger became the diary's primary reader)

### Every diary line carries (written by evidence.js)

- `v` — the verb: `asked` `answered` `refused` `helped` `passed` `finished`
- `at` — wall-clock timestamp (ms since epoch)
- `s` — sitting stamp: one random id per tab's visit; a parked tab
  keeps its stamp overnight, so one "sitting" can span days
- `game` — `puzzle` · `ball` · `twist` · `honeycomb` · `patterns` ·
  `snake` · `skier` (family-wide since 2026-12-27; ball-lab's older
  question lines omit it — bench shorthand, the fields tell you anyway)

### Per-verb fields

`asked` — the question, kept with the offer:
- `n` — the number in play (ball value / puzzle piece)
- `open` — what was open for it (puzzle: blank slots as multiplicands;
  ball: open hole tables)
- `for` — puzzle: the home slot (n ÷ t) · `t` — its table
- `pose` — puzzle: which pose of the round (1–3) · `duo` — two-snake round
- `arr` — ball arrangement (`latt` `rack` `wide` `pyr` `seven`)
- `opened`, `host` — ball bonus-open: a hole opened mid-ball, over `host`

`answered` — the choice that landed:
- `choice` — ball: the hole taken · `slot` — puzzle: ordinal slot
- `others` — ball: the other holes that would also have fit
- `first` — true if it was never refused while carried
- `ms` — thinking time in milliseconds

`refused` — the pair (what was tried, what was wanted — the mistake is
named at read time, never at write):
- `tried` — ball: the hole refused · `wants` — puzzle: the value the
  refused seat actually wanted · `atT` — which table's seat (in duo
  it may be the second snake's)
- `ms` — time held before the refused attempt

`helped` — `how` (e.g. `socket-breathe`) · `n`, `t` — which piece ·
`askedFor` — false = offered unasked, true = the child asked

`passed` — `n` — a hole that closed untaken (ball lab only)

### Verb mapping per game (family-wide wiring, 2026-12-27)

The verbs keep one meaning — what the child was offered, chose, was
refused, was helped toward, skipped, or finished — but each game
poses its questions differently:

- **snake-puzzle** — asked: piece spawn (`open` = blank slots). answered:
  piece homed (`slot` = ordinal, `first` = never refused in hand).
  refused: wrong seat (`wants` = the value the seat wanted). helped:
  socket-breathe (`askedFor`). finished: blanks/poses/misses/hesit.
- **tilt-ball** (live now matches the lab) — asked: ball fed or
  swap-launched (`open` = live hole values, `via:'swap'` when the rack
  trade dealt it). answered: sink (`choice` = hole, `others` = other
  fitting holes, `first` = never refused). refused: wrong-hole bounce
  (`tried`). finished: `fed` `dealt` `clean` `ms`.
- **tables-twist** — asked: deal (`t` = array of 1–3 tables). answered:
  path cell claimed, one line per table served (a crossover writes two
  lines, same tap — `slot` = that table's ordinal). refused: decoy/
  out-of-order/twin tap (`wants` = each unfinished table's next value;
  `wantCells` = the same as `t:m` cell keys, so the amber can be filed
  even when the tried value belongs to no offered table).
  finished: `misses` `ms`.
- **honeycomb** — asked: deal (`t` = array). answered: member found
  (per table served, `slot` = multiplicand). refused: non-member tap
  (`t` = dealt tables — the pair is the value against the offer).
  helped: `lens` (`askedFor:true` — the wandering lens is child-invoked).
  finished: `misses` `helped` `clear` `ms`.
- **patterns** — asked: table dealt. answered: member cell tapped
  (`slot` = multiplicand, `ms` = gap since previous find). refused:
  non-member tap. finished: `misses` `clear` `ms`.
- **tilt-snake** — asked: table dealt. answered: ball collected in
  order (`slot` = ordinal, `ms` = gap since previous collect — steering
  time, coarse evidence). No refused yet: wrong balls are inert
  scenery (decoys are the planned change, Roger 2026-12-27). finished:
  `clear` always true — attendance, not discrimination.
- **skier** (EQ mode only — bare-slope dress-up poses no questions) —
  asked: a gate becomes the amber-ringed question (`n` = product,
  `slot` = multiplicand). answered: bank numeral dispatched to a gate
  (`choice` = numeral value). refused: a fallen banner — the run is
  the marking (`tried` = numeral placed, 0 = unanswered). finished:
  `clear` = first-time clean run.

`finished` — the round summary:
- `t`, `t2` — table(s) played
- `blanks` — gaps dealt · `poses` — puzzle: poses exercised (3) ·
  `misses` — refusals · `hesit` — pieces left
  waiting past 5s (HESITATE_SECS) · `clear` — misses === 0
- `dealt` — balls dealt · `fed` — which hole tables were fed ·
  `clean` — clean sink count (ball lab) · `ms` — round duration
- NB `ms` is a stopwatch left running: a parked page reports elapsed
  real time, so overnight tabs produce ~24h values — real noise,
  interpret with a ceiling

### The guest record (`uw_guest`, per table)

- `runs`, `clear` — rounds played, and clean ones (no hints, no refusals)
- `by` — per-game breakdown `{game: {runs, clear}}` — the breadth evidence
- `last`, `lastVerdict` — last played, and its verdict
- `days` — `{date: rounds}` — the rhythm of play
- `facts[m]` — per multiplicand: `med` rolling median ms over the last
  ≤7 readings (`w`), `n` readings, `wrong` refusals
- `earned[m]` — latched fluent facts ("earned isn't deductible")
- `grad` — graduated timestamp (the skier pass)
- Reading layer (derived, never stored): `typical`, `fluentFacts`,
  `slowestFacts`, `verdict` readings (fluency / guessing / thinking /
  struggle / cold), `breadth`, `summitReady`, `height`
- Stale: the v1 header comment still lists `avail`/`decoys` as stored
  fields — they never were; `avail()` is a computed function.

### Not the diary: `UW.completed(game, [tables])` (progress.js)

A separate, older system — per-visit "made/suggest/far" chips and the
guest record's run/clear writes. Verbs there are page names
(`puzzle` `search` `comb` `patterns` `tilt-ball` `snake`), not diary
verbs. Two recorders, one event — deliberately, for now.

## The standing principle (Roger, 2026-12-16 — verbatim)

**"Punishment never, deprivation never, constructive support always."**

The maxim the whole adaptive design answers to. Worked out in dialogue
same day: the child's choice of table is sovereign — never refused,
never locked; struggle is met by provision, never judgement — the deal
adjusts within their choice (known facts first), hints unfold more
generously on thin ice, the exit is always open and never shameful,
and afterwards the offerings quietly favour the supporting facts.
Silence is structural: the child only ever experiences being offered
things they can succeed at. Evidence flows generously downward
(mastery in one game can ease introductions elsewhere) and the record
stays truthful (a hint-used round is not clear — bookkeeping honesty,
not penalty).

### Reader convention: scoring a value's accuracy (agreed 2026-12-30)

For the 12×12 accuracy map (rolling last-10 touches per product,
opacity = accuracy — see SessionNotes-2026-12-30 idea 5): every diary
line naming a value is a touch. `answered` with `first:true` scores
clean; `first:false` and `refused` score flawed. One acknowledged
reading, not an obvious one: a refusal names TWO values — `n`/`tried`
(what the child held) and `wants` (where they put it). The flaw
scores against the HELD value (`n`): the fact being exercised was
"where does 32 belong", not "what goes in 40's seat". Recondite but
chosen (Roger); the alternative — scoring the socket's wanted value —
would penalise a fact the child may never have tried to use.
Out-of-range touches (e.g. honeycomb `tried:132`) score against the
value as tapped and simply don't land on the square.
