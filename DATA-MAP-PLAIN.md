# Data map in plain words — what the games create, keep, and read

*A rewording of DATA-MAP.md (written 2026-12-27 at Roger's request).
Same content, plainer names; the established terms sit in brackets so
each renaming can be accepted or refused on its own. When we've
decided, one file replaces the other.*

## The running totals — `guest.js` → `uw_guest` in the browser's storage (PERSISTS)

*(was: "the guest record")*

The only store that survives between visits. One entry per times
table, holding:

- **rounds played** and **clean rounds** (`runs`, `clear`) — a clean
  round means no refused tries and no hint the child asked for
- **per-game breakdown** (`by`) — which games those rounds happened in,
  so a flag can't be topped by one game alone
- **days played** (`days`) — does the child come back
- **per-number readings** (`facts`) — for each answer (e.g. 8×7): the
  middle of the last seven times (`med` over `w`), how many readings
  (`n`), how many wrong tries along the way (`wrong`)
- **earned numbers** (`earned`) — once a number answers both fast-for-
  this-child AND inside 3 seconds, it's permanent (was: "the latch" —
  "earned isn't deductible")
- **graduated** (`grad`) — the skier pass: the table's exam passed

A reading layer sits on top, always derived, never stored: the child's
typical time for a table, each number's state (not enough readings /
fluent / middling / slowest), the round verdict (fluency / guessing /
thinking / struggle), and the summit rules (five clean rounds in at
least two games → the flags page offers the skier test).

The demo rule stands: the games running themselves on the index tiles
write nothing — a machine playing itself is not evidence (was:
"spectator gate").

## The till-roll — `evidence.js` → `uw-diary` in storage (PERSISTS, keeps the newest 1500)

*(was: "the diary". Why till-roll: it is the replayable account the
running totals could be re-read from — the record of what actually
happened, in order, not a summary.)*

Every line is an entry saying something that happened, stamped with
wall-clock time and the sitting it belongs to. There are **six kinds
of entry** (was: "verbs"):

- **offered** (`asked`) — the question put in front of the child:
  the number, and what was open for it
- **answered** (`answered`) — the choice that landed: which option,
  how long it took, whether it was never refused in hand
- **refused** (`refused`) — a wrong try, kept as a pair: what was
  tried against what was wanted — the mistake's shape, not a scolding
- **helped** (`helped`) — a hint taken, and whether the child asked
  for it or it was offered
- **passed** (`passed`) — an offer that expired untaken
- **finished** (`finished`) — what the round added up to: which
  table(s), refusals, hesitations, clean or not, how long

Games write these at their own honest moments — the mapping below.
The child's device keeps the newest 1500 lines; older lines fall off
the roll (it's this term's exercise book, not the archive — the
running totals are what lasts).

## The visit memory — `progress.js` (THIS VISIT ONLY, in memory)

*(was: "the visit record")*

Which tables this visit has completed on each page. Paints the table
chips: a faint ring in the table's colour for done, a warm edge for
the suggested next one, dimmed for tables open but ahead of the
suggestion. Tilt ball also reads it to skip stages a table has already
proven elsewhere this visit (`doneAcross`). Forgets everything when
the tab closes — persistence returns when names and progress are
stored properly (the consent pill was retired 2026-11-19).

## The puzzle's ladder — `snakePuzzleRung` / `snakePuzzleMade` (VISIT ONLY)

How many blanks the current puzzle round deals, and which tables were
made. Closing the tab forgets the ladder entirely — flagged for
revision (Roger 2026-12-16).

## Small furniture

- `snake-mode` — input mode. `mixPatternsDemoSeen`, `snakePuzzleDemoSeen`
  — the one-time openings don't replay. `uw-settings` — settings page.
  `nf_veil` / gate.js `mika` — the soft curtain. `nf-fs` — fullscreen
  preference.

## Who writes what (2026-12-27, when the diary went family-wide)

| game | number readings (`facts`) | diary entries | round verdict | round record (`run`) | reads the table window (`avail`) |
|---|---|---|---|---|---|
| snake-puzzle | ✓ per piece placed | ✓ five kinds | ✓ | ✓ (×2 in duo) | ✓ |
| tables-twist | ✓ gap since last find | ✓ | ✓ | ✓ per table | ✓ |
| honeycomb | ✓ gap since last find | ✓ | ✓ | ✓ | ✓ |
| patterns | ✗ | ✓ | ✗ | ✓ | ✓ |
| tilt-snake | ✗ (steering time is driving, not knowing) | ✓ | ✗ | ✓ clean always — attendance | ✓ |
| tilt-ball | ✗ (same reason) | ✓ | ✗ | ✓ per fed table | via doneAcross |
| skier | ✗ (the run is the mark) | ✓ EQ mode | ✗ | ✓ + graduation | ✗ |
| tiltball-lab | ✗ | ✓ | ✗ | ✓ | ✓ |

Not wired at all: mix-patterns, pattern-snake, museum/, labs, stubs.

## Entry kinds, game by game (was: "verb mapping")

Same six kinds, but each game poses questions its own way:

- **snake-puzzle** — offered: a piece spawns. answered: piece homed.
  refused: dropped on the wrong seat (keeps what the seat wanted).
  helped: socket-breathe. finished: rung, blanks, misses, hesitations.
- **tilt-ball** — offered: a ball feeds (or arrives by rack-swap).
  answered: a sink — which hole, which others would have fit.
  refused: a wrong-hole bounce. finished: tables fed, dealt, clean
  sinks, duration.
- **tables-twist** — offered: the deal (1–3 tables). answered: a path
  cell claimed — a crossover cell writes one entry per table it serves.
  refused: decoy, out-of-order, or twin tap (keeps each table's next
  wanted value). finished: per-table misses.
- **honeycomb** — offered: the deal. answered: a member found.
  refused: a non-member tap. helped: the wandering lens (always
  child-invoked). finished: misses, helped, clean, duration.
- **patterns** — offered: the table. answered: a member tapped.
  refused: a non-member tap. finished: misses, clean, duration.
- **tilt-snake** — offered: the table. answered: a ball collected in
  order. No refused entries yet — wrong balls are inert scenery;
  decoys are the planned change. finished: always clean.
- **skier** (equation mode only) — offered: a gate becomes the
  amber-ringed question. answered: a bank numeral dispatched.
  refused: a fallen banner — the run is the marking. finished:
  clean = first-time clean.

## Reading a raw line

- `v` — the entry kind · `at` — wall-clock ms · `s` — sitting stamp
  (a parked tab keeps its stamp overnight; one "sitting" can span days)
- `ms` — the time measurement: piece-in-hand (puzzle), ball carried
  (ball), gap since the previous find (twist/honeycomb/patterns),
  gate focus (skier) — **same field name, different meanings still;
  harmonising them is an open question, deliberately collected first**
- `open` — what was open for the question · `choice` / `tried` — what
  was picked · `wants` — what was actually wanted · `others` — other
  holes that would also have fit · `slot` — the ordinal position
- `first` — never refused while carried · `clear` — clean round ·
  `misses` — refused count · `hesit` — pieces left waiting past 5s ·
  `helped` — a hint was taken · `via:'swap'` — dealt by rack exchange
- NB `ms` on `finished` is a stopwatch left running: parked tabs
  produce ~24h values — real noise, read with a ceiling

## The honest summary

Three tiers coexist: the running totals (persist, rich — but only
three games write number-readings), the till-roll (persists, now
family-wide as of today), and the visit memory (gone at tab-close —
including the puzzle ladder, the one progression a child builds).
"Clean round" (`clear`) still means something different in each game —
six definitions in one currency. Same for `ms`. Collecting the same
entries everywhere came first, deliberately; harmonising the
definitions is the open design question after it.

## The standing principle (Roger, 2026-12-16 — verbatim)

**"Punishment never, deprivation never, constructive support always."**

The child's choice of table is sovereign — never refused, never
locked; struggle is met by provision, never judgement — the deal
adjusts within their choice (known facts first), hints unfold more
generously on thin ice, the exit is always open and never shameful,
and afterwards the offerings quietly favour the supporting facts.
Silence is structural: the child only ever experiences being offered
things they can succeed at. Evidence flows generously downward
(mastery in one game can ease introductions elsewhere) and the record
stays truthful (a hint-used round is not clean — bookkeeping honesty,
not penalty).
