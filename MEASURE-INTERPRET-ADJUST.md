# The evidence groundwork — measure, interpret, adjust, re-measure

*Drafted 2026-12-27, in dialogue with Roger, as the reference the
adaptive work answers to. Status: thinking document, for review at
length — nothing here gates the games. Plain words throughout; the
stored field names appear in brackets where the code needs them.*

## The frame

The child's acts are the only true measurements. The game never acts —
it **biases the field** the child acts within (deals, offers, layouts,
speeds, hints). Decisions about attainment are **guesses**, and every
adjustment the system makes changes the field the next measurements
arrive under. So:

**observe** (acts *and inaction*, always with the field-state attached)
→ **interpret** (guess attainment, honestly)
→ **adjust** the field (display and challenge together)
→ **observe again under the new bias**

The recurring question the loop must always be able to ask:
**did the child change, or did the field?** A time improving under
8 blanks is not the same evidence as the same time under 3. The only
defence is the rule this document states once and relies on
everywhere: **no measurement without the field-state it was measured
under.**

And the honest bound (Roger 2026-12-27): some influences are real but
unrecorded — gravity, target proximity, head positions, the tilt path
taken. We may choose not to record them; we may not pretend they were
absent when we interpret.

## Table 1 — what each game lets the child do (the complete measurables)

| input kind | games | what it yields | in the diary today? |
|---|---|---|---|
| **tilt** (continuous lean) | snake, ball | heading + speed demand over time | no — only its outcomes |
| **tap** | patterns, twist, honeycomb cells; ball rack/hole/table; skier bank + socket; chips everywhere | a discrete choice: where + when | yes |
| **drag / drag-drop** | puzzle piece→seat; ball carry; honeycomb lens | pick-up, carry time, release point | yes (release→empty = quiet return, unrecorded) |
| **collision** | ball→hole, snake→ball, piece→seat | physics meeting intent — accept or refuse | yes, as answered/refused |
| **inaction** | everywhere | pieces waiting >5s (`hesit`), the parked spawn ball, idle gaps, untaken holes, parked tabs | partially — `hesit`, `passed`; idle untracked elsewhere |
| **non-occurrence** | everywhere | the offer that expired | `passed` (ball lab only) |

## Table 2 — the adjustable field, by category and game

*These are the knobs. Every measurement is made under some setting of
them, so the state of these IS the field-state the entries must carry.*

| category | snake-puzzle | tilt-ball | tilt-snake | twist | honeycomb | patterns | skier |
|---|---|---|---|---|---|---|---|
| **questions offered** | blanks count (rung), duo, one-at-a-time spawn | hole sets (STAGES), rack contents, "?" hole | the table | 1–3 tables dealt | tables dealt | the table | five multiplicands |
| **positions / spatial bias** | pose, which seats blank | head rows (near easy / far hard), spawn point | ball layout | path shapes, crossover cells | run placement, seams | fixed square | slope layout, gate spacing |
| **content difficulty** | which tables | school-order window | school-order window | school-order window | distractors fill non-members | school-order window | question order scrambled |
| **pace / time** | HESITATE_SECS, spawn gap | BALL_SPEED, TURN_RATE, SPEED_STAGE, SLOP_TAX, stillness-after-3 | movementSpeed, 4s hint clock | FLASH_SECS | FLASH_SECS | FLASH_SECS | run pacing |
| **hints (what we show)** | socket-breathe | — | earned halo after 4s | kin glow | wandering lens | — | — |
| **feedback register** | shake + seat flash | cling, eject, speed tax, amber rim | *none — inert scenery* | cell flash | cell flash + vibrate | cell flash | fallen banners |
| **obstacles / decoys** | — | *planned* | *planned* (Roger 2026-12-27) | decoy cells exist | distractors | non-members | — |

## Table 3 — what qualifies an achievement

*"They got 4×3 right" is a fact — but were 3×3 and 5×5 visible at the
time? The qualifiers below are what must ride with every measurement
so a later reader can correct for the field.*

| qualifier | what it changes | recorded today? |
|---|---|---|
| **alternatives on offer** | a right choice among wrong options ≠ a right choice among none | yes: `open`, `others`, `t`, `wants` |
| **field difficulty at the time** | rung/blanks, stage, duo, arrangement | yes: `rung`, `blanks`, `arr`, `t` array |
| **help taken** | a hinted success is qualified achievement — `clear` already excludes child-invoked hints | yes: `helped`, `first`, lens flag in finished lines |
| **route taken** | refusals and hesitations in hand before the answer | yes: `first`, `wrong`, `hesit` |
| **sequence position** | early-vs-late in a round; ordinal answered | yes: `slot`, `ord`, timestamps |
| **spatial context** | proximity of the target, head positions, tilt path | **no** — acknowledged unrecorded influence |
| **physical ease of the input** | tap vs drag vs steer — each game's `ms` confounds differently | known, not corrected |

## Table 4 — the hint mechanisms (what we show, when, and what it costs)

*A hint is both an adjustable of the field (Table 2) and a qualifier
on achievement (Table 3) — hence its own inventory. The family rule
already encoded: an OFFERED nudge is free; an ASKED-FOR hint costs
clean. `askedFor` in the diary carries the difference. All hints wear
the family's silver-grey (`HINT_HUE`) — never refusal amber.*

| game | mechanism | armed by | what it shows | costs `clear`? | tunable |
|---|---|---|---|---|---|
| snake-puzzle | **socket-breathe** | 10s of stillness — the machine offers | the home socket of the piece in hand breathes | no — offered, not asked | `HINT_IDLE` = 10s, once per piece |
| tilt-snake | **earned halo** | 4s without collecting — "earned by waiting, not given" | the next ball glows silver-grey | no | `hintDelayMs` = 4000 |
| tables-twist | **kin glow** | always on — ambient steering, not an event | a chip glows when it shares ≥2 multiples with a selected table | n/a — no hint *event* to count | the ≥2 threshold |
| honeycomb | **wandering lens** | child-invoked (press-drag slop) | inside the circle: non-members amber, members glint; freezes on release | **yes** — `lensUsed` breaks clear | `SHADE_SLOP`, `LINGER_S` |
| tilt-ball | **none on demand** | — | nearest things: new-hole halo ("this one is new"), the "?" catch-all | — | — |
| patterns | **none** | — | — | — | — |
| skier | **none** | — | — | — | — |

*The gap this table exposes: three games offer no hint at all, and
the richest hint (the lens) lives in the game that arguably needs it
least. Whether hints should be a right in every game — same register,
same cost rule — is a decision for the scribble margin.*

## Table 5 — recorded decisions (what persists, and for how long)

| decision | where it lives | persistence |
|---|---|---|
| tables offered (3 active + 3 reach, school order) | recomputed from `clear` counts each load | derived — visible in `open`/`t` fields |
| puzzle rung + table + duo | `snakePuzzleRung`, `snakePuzzleMade` | session only — dies at tab close |
| ball stage + dealt rack | memory (`stage`, `dealtCount`) | transient; partially in `finished` |
| flag heights / summit | derived from `clear` counts | persistent record |
| graduation (`grad`) | the record | persistent — a decision stamped |
| `earned` ("the latch") | the record | persistent — an interpretation crystallised, not a measurement |
| encore | `cleanRacks` | transient |

## What we decide in advance is significant (proposal, for red pen)

Not all data deserves surfacing. Proposed as significant — Roger's
mark-up wanted:

1. **Refused pairs** — which values get mistaken for what, repeatedly.
   The single most actionable datum: it names misconceptions.
2. **First-try rate per table** — clean vs qualified achievement,
   hint-dependent success counted separately, never hidden.
3. **Hesitation pattern** — pieces/questions left waiting: thinking
   looks like hesitation but resolves; struggle doesn't.
4. **Return rhythm** — days played; do they come back.
5. **Refusal-dump moments** — clusters of refusals in one sitting
   (fatigue, or a hole in understanding).
6. **Cross-game common denominators only** — refused pairs, first-try
   rate, hints taken, round outcomes. **Timing is NOT comparable
   across games** until `ms` is harmonised — comparing snake seconds
   to puzzle seconds is comparing different quantities.

## Open questions this framework leaves parked

- `clear` — six definitions, one currency. Harmonise or rename per game?
- `ms` — carry-time vs find-gap vs gate-focus. Three quantities, one name.
- puzzle ladder persistence — the one progression that dies at tab-close.
- patterns facts — tap-gaps are discrete answers; should they feed `UWG.fact`?
- the reflexive display rule — every interpretation must ask
  "did the field change?" before "did the child?"
