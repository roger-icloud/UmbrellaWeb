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
