# Data map — what the family creates, keeps, and interprets
(traced 2026-12-16, at Roger's request)

## The guest record — `guest.js` → localStorage `uw_guest` (PERSISTS)

The only cross-session achievement store. Shape: per table — runs,
clears, and per-multiplicand facts {median ms, n, wrongs}, rolling
window of 7 readings, intervals capped at 20s (longer = interruption,
not evidence). Demo/attract loops are spectator-gated: the machine
playing itself is never evidence. Cross-tab invalidation handles wipes.

**Writes into it:** honeycomb, snake-puzzle, tables-twist, tilt-snake,
skier (facts and round completions).
**Reads it:** uw-record.html (the Records viewer), progress-flags.html
(the pennant display), nav.js pennant.
**NOT wired at all:** the merged snake.html, tilt-ball.html,
mix-patterns, pattern-snake, patterns — the newest work records nothing.

## The ladder — snake-puzzle sessionStorage `snakePuzzleRung` / `snakePuzzleMade` (SESSION-ONLY)

The puzzle's progression rung (how many blanks, single/duo) and which
tables were made — SESSION ONLY, per tab: closing the tab forgets the
ladder entirely. (Correction issued 2026-12-16: yesterday's answer
wrongly said the ladder persists across sessions.) Roger 2026-12-16:
"the rungs of a ladder in puzzle are in urgent need of revision."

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
- `game` — `puzzle` · `ball` (the lab's finished lines); ball-lab
  question lines omit it (bench shorthand — the fields tell you anyway)

### Per-verb fields

`asked` — the question, kept with the offer:
- `n` — the number in play (ball value / puzzle piece)
- `open` — what was open for it (puzzle: blank slots as multiplicands;
  ball: open hole tables)
- `for` — puzzle: the home slot (n ÷ t) · `t` — its table
- `rung` — ladder rung the deal sat at · `duo` — two-snake round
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

`passed` — `n` — a hole that closed untaken (ball lab)

`finished` — the round summary:
- `t`, `t2` — table(s) played · `rung` — ladder position reached
- `blanks` — gaps dealt · `misses` — refusals · `hesit` — pieces left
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
