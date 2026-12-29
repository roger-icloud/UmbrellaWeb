# Refactor survey — data collection & hints (2026-12-28)

What exists today, inventoried before any tidying. Facts first;
proposals marked as proposals. Written for review at length — margins
welcome.

## A. The raw stream — who writes what

Every game writes the same entry kinds (`asked`, `answered`,
`refused`, `helped`, `finished`) through `evidence.js` → `UW.note` →
the `uw-diary` localStorage tail (1500-line rolling).

| game | asked | answered | refused | helped | finished |
|---|---|---|---|---|---|
| puzzle | ✓ (t,n,for,open,rung,duo) | ✓ (slot,ms,first,rung) | ✓ (n,tried,wants) | socket-breathe | ✓ (rung,blanks,misses,hesit,clear,ms) |
| twist | ✓ (t[]) | ✓ (t,n,slot,ms) | ✓ (n,tried,wants[]) | — | ✓ (t[],misses[],clear,ms) |
| honeycomb | ✓ (t[]) | ✓ (t,n,slot,ms) | ✓ (n,tried,t[]) | lens | ✓ (t[],misses,helped,clear,ms) |
| snake | ✓ (t) | ✓ (t,n,slot,ms) | *(can't — inert scenery)* | *(halo never noted)* | ✓ (t,clear,ms) |
| ball | ✓ (n,open[]) | ✓ (n,choice,others[],ms,first) | ✓ (n,tried,wants,ms) | — | ✓ (fed,dealt,clean,ms) |
| patterns | ✓ | ✓ | ✓ | — | ✓ |
| skier | ✓ (t,n,slot) | ✓ | ✓ | — | ✓ |

**Field inconsistencies to harmonise or consciously keep:**
- `ms` starts a different clock per game: puzzle = since piece born
  (carry time); snake = gap since last collect (produce+search+steer);
  twist/honeycomb = since previous answer (rhythm, not per-fact time);
  ball = since asked (steer-to-hole); patterns/skier = since asked.
- Outcome fields differ in name: ball `choice`/`others` vs
  twist/honeycomb `slot`; refusals use `tried`/`wants` vs `t:[..]`.
- `clear` (in `finished`) means different coverage per game:
  puzzle = the dealt blanks only, snake = all 12 in order,
  twist = 12/path × 1–3 tables, honeycomb = 10/path × 1–3.
- twist `misses[]` counts a refusal once per table it offended —
  one `refused` event can add 2 to the array (seen live: wants [3,63]).

## B. The three stores

| store | persistence | contents | role |
|---|---|---|---|
| `uw-diary` (localStorage) | persistent, rolling 1500 | the raw event stream | **the stream — single source** |
| `uw_guest` (localStorage) | persistent | runs, clear, days, by, facts{med,n,wrong,w}, earned, grad, lastVerdict | derived cache + interpretation |
| progress.js | session only | done-marks, chip suggestions | view state, not evidence |
| in-memory `logEvent` | per tab | lab transcripts | mostly superseded by the diary |

**The structural smell:** `guest.js` mixes measurement and judgement —
`factStates()` is a read that *writes* (`earned` latch updates, a
crystallised interpretation stored as if it were a measurement —
Roger's own catch). `verdict()`, `typical()`, `breadth()`,
`summitReady()` are all derived — rightly — but live in the same
module as the record.

## C. The assist mechanisms — a taxonomy

Three categories emerged from Roger's raw-baseline discussion:

| mechanism | game | category | raw state now |
|---|---|---|---|
| socket-breathe | puzzle | **offered** (10s stillness) | off (HINT_IDLE 1e15) |
| earned halo | snake | **offered** (4s wait) | off (hintDelayMs ∞) |
| pick-me riff | twist, honeycomb | **offered** (selection nudge) | off |
| chip suggest ring | all | **offered** (steering) | off (suggest→0) |
| wandering lens | honeycomb | **invoked tool** (child's own act; costs clear) | off — but arguably format: "nearly unplayable without it" (Roger) |
| SLOP_TAX slowdown | ball | **offered** (post-refusal ease) | **ON** — ball untouched |
| new-hole halo | ball | **offered** (arrival marker) | **ON** — ball untouched |
| guaranteed-a-home, "?" hole, ordinal lock, distractors | various | **field** — IS the game | on, correctly |
| school-order window (avail) | all | **field policy** | all tables open (raw) |
| kin glow | twist | dead code — `sharedCount` never called | remove |

## D. Nomenclature debt

- The lens has four names: wandering lens / desk lamp / `lens` /
  `?wash`+`WASH`. Pick one (Roger's word to choose).
- "flag", "breadth", "summit" in the record viewer — Roger's plain-
  English verdicts pending.
- "verbs" → "entry kinds" (already agreed informally).
- `clear` is an interpretation wearing a measurement's coat.

## E. Known defects (not just untidiness)

1. ~~`helped` phantom~~ — FIXED (was: any drag wrote helped on
   honeycomb; braced 62e7118).
2. `misses[]` double-count on shared refusals (twist).
3. `factStates()` writes while reading (the earned latch).
4. Dead code: `sharedCount` (twist); possibly more — worth one
   dedicated pass.

## F. Decisions and open questions (Roger, 2026-12-28)

**Decided:**
- **Stores:** `uw-diary` is THE record — the raw stream. `uw_guest`
  goes (the interpretation layer — earned latch, flag/summit,
  verdicts — dies with it; anything worth keeping is re-derivable
  from the stream on need). In-memory transcripts: removal will
  reveal any real loss; expected small.
  *Caveat logged:* the diary rolls at 1500 lines — old events are
  evicted, so "re-derive on need" only reaches back to the horizon.
  Lift the cap, archive evicted lines, or accept the horizon —
  parked.
- **`ms`:** keep the single common field — every game's clock
  starts at "the moment the user could next act", which is as near
  a shared anchor as the different mechanics allow. Document the
  per-game meaning; do NOT harmonise onto one clock. A common
  measurement, knowingly flawed, with the differences understood.
- **Scope:** patterns and skier are OUT of data collection — skier
  may return later as the assessment instrument (the tables-test
  idea). The comparison set is puzzle, twist, honeycomb, snake
  (+ ball when its ranges are set).

- **Rawness = central control (Roger):** one SETTINGS object naming
  every mechanism — socketBreathe, desklamp, halo, riff,
  tablesWindow, slopTax... Settings are THE place a change is
  effected. Reservation (Roger's, the clever part): **the diary
  records the settings in effect** — a `settings` entry on page
  load / setting change, so every stretch of data carries its
  field-state and epochs are self-describing. (Also answers the
  deferred version-stamp question.)
- **Nomenclature:** the lens is renamed **desklamp** — Roger's
  word, unambiguous and unique.
- **`clear`:** interpretation, NOT a raw fact — stops being stored.
  `finished` keeps raw fields (misses, helped); "clean" becomes
  derived vocabulary. Single-meaning issue parked: a clean puzzle
  round ≈ 4 facts, not 12 — "clean round" vs "demonstrated the
  table" must become two different derived claims when the
  records table is designed. Nomenclature resolves with it.
- **Version-stamping:** deferred (Roger) — the settings entry
  covers most of the need anyway.

**Still open:**
1. The desklamp's category: offered-assist or child's-tool/format?
   (Roger's own instinct leans tool — "nearly unplayable without".)
