# Adaptive pacing — draft for red pen (Devin, 2026-12-08)

*Status: discussion document. Nothing here is built. Every number is a
proposed tunable default, not a decision.*

## 1. What the system is for

Each activity adjusts its challenge to the individual child, per table,
using evidence the games already record — so that the fluent are never
bored and the modest are never stranded, with no adult configuration
and nothing visible that reads as judgement. Roger: "an automatic
gearbox instead of a manual one."

## 2. Principles (agreed in dialogue, 2026-12-08)

1. **Per-table, never per-child.** The system estimates the current
   relationship between this child and this table. The same child is
   fluent at ×2 and a beginner at ×7 the same afternoon. No ability
   label exists anywhere in the machine.
2. **The baseline is rolling and self-referenced.** The child's own
   recent typical interval is the only clock. It drifts with the child
   automatically; it is never compared across children.
3. **Speed is read with accuracy, never alone** — the four readings:
   - fast + clean → fluency: deepen
   - fast + messy → guessing: harder decoys, not easier work
   - slow + clean → thinking: leave well alone — this is the deep
     thought the design wants
   - slow + messy → struggle: support along the placement axis
4. **Count constant, challenge travels in placement** (Roger's
   resolution of the visible-retreat problem). Support shortens the
   consecutive runs of blanks and chooses friendlier positions while
   the total count never drops. Nothing reads as backwards.
5. **One decision per round, sized by the evidence.** A stride for the
   clearly fluent, a step for the probably-ready; support is not a step
   at all but a silent reshaping. Acceleration wants sustained evidence
   (two consecutive clean-fluent rounds — one good round can be luck).
6. **Hints are the third leg: self-referenced timing, graded strength,
   fading with fluency.** Taking a hint is evidence, not failure.
   A child-invoked hint breaks "clear"; a machine-offered nudge does
   not. A declined hint followed by success is thinking — protected.
7. **Cold start is gentle exploration, not steering.** Early rounds
   vary the challenge slightly and gather; the fine per-fact analysis
   assembles over days and weeks, which is the correct timescale —
   blind spots are only meaningful once a baseline genuinely exists.
8. **Everything tunable at the top of the file.** Behavioural change
   should be a constant-edit, never a logic-edit.
9. **No hidden clauses (Roger, 2026-12-08).** Any rule the child can
   form expectations about must be exactly true. The adaptive
   machinery never gates the summit and never vetoes a clear — it
   shapes the journey, never the counting. Legibility lives in visible
   causality: the flag rises when a clear completes, every time, so a
   rule-based mind can verify the rule by testing it.

## 3. The evidence flow

Per round, per table, the record already holds:

- per-fact rolling medians (window of 7 readings, capped at CAP_MS)
- refusals per fact and per round
- clear rounds (zero user-invoked hints, zero refusals)
- run counts and recency

The interpretation layer adds four derived quantities:

- **typical(t)** — the child's rolling typical interval for table t:
  the median of per-fact medians that have enough readings.
- **fluentFacts(t)** — the proportion of the table's facts whose
  medians sit within FLUENCY_BAND of typical(t), given MIN_READINGS.
- **blindSpots(t)** — facts whose medians sit beyond BLIND_BAND above
  typical(t), with enough readings. These brake acceleration and
  attract practice weighting — silently, never labelled.
- **roundVerdict** — the four-way reading of the round just finished.

## 4. Per-activity challenge levels

### Snake puzzle
Deepening axes (in order): blank placement (runs lengthen) → blank
count (4 up toward bald) → the second snake (graduation-level
challenge) → skier confirmation.
Support axis: runs shorten, positions friendlier, count constant.
Hint ladder: home socket breathes faintly → pulses clearly → piece
leans toward home. (Existing idle-hint machinery is the seed.)

### Tilt snake
Deepening axes: numeral spread/density, speed of drift, obstacles.
Support: same axes reversed — but see Roger's dexterity caveat:
tilt performance is contaminated by manual skill, so its evidence
feeds fluency judgements weakly. Strong in its own currency,
never compared cross-activity.
Hint: the existing target-glow breathing is the natural hint ladder.

### Honeycomb
Deepening axes: table count per round (1→2→3), board size,
near-miss density of distractors (the decoy levels).
Support: fewer tables per round, distant distractors.
Hint: the desk lamp is the user-invoked hint par excellence —
already recorded. Automatic leg: a found pair could glow the
line direction faintly after long overdue (proposal only).

### Tables-twist
Deepening axes: as honeycomb — these two share the lattice family.
Open question for Roger: whether twist and honeycomb should share
one evidence pool or keep separate currencies.

### Skier (the assessment)
Not adaptive — deliberately. It is the fixed instrument against
which the adaptive games are read. Triggered at the summit,
pass marks the table graduated.

**The summit rule (Roger, 2026-12-08): five clear rounds, in at least
two different activities.** The breadth requirement is a legitimacy
condition, not a number — a table is not known until it is known in
more than one shape; fluency that lives only in one game's mechanic
may be fluency at the mechanic, not the table. This is the
cross-activity validation the measurement always needed. The rule is
the WHOLE rule — no hidden clauses, no evidence-layer veto.

### The nurture-to-objectivity taper (Roger, 2026-12-08)
Props withdraw gradually, never at the gate: hint escalation rungs
rise and delays lengthen as fluency evidence grows, so by the time a
child nears the summit they have in practice been playing unaided for
rounds. The skier confirms what is already true rather than testing
it cold. Objectivity seeps in along the way. Hints are recorded as
two kinds: nudge-FIRED (the machine offered) and nudge-TAKEN (the
child followed it — a placement shortly after the nudge). An ignored
nudge is noise, not support, and costs nothing. Only child-invoked
hints break clear, but the taken/fired grain stays in the record for
the readiness picture. The fade rate is load-bearing for this taper —
too slow delays summits, too fast recreates the cliff — so it is a
first-class tunable, not an implementation detail.

## 5. The progression outcomes (fluent path)

1. Within-table deepening: placement then count.
2. Advanced tables enter the active three as summits are reached.
3. Two snakes at once as the table's hardest game-level.
4. Flag ascends on clear rounds alone; the skier confirms at the top;
   graduation unlocks the next school-order table.

## 6. Tunables (proposed defaults)

    CLEARS_FOR_TOP   5      clear rounds to the summit (exists)
    CAP_MS           20000  interval cap — interruptions (exists)
    MIN_READINGS     4      readings before a median means anything
    FLUENCY_BAND     1.3    fluent: med within 1.3× typical
    BLIND_BAND       1.8    blind spot: med beyond 1.8× typical
    ACCEL_ROUNDS     2      consecutive clean-fluent rounds to deepen
    STRIDE_FACTOR    2-3    gaps a stride adds vs a step's one
    HINT_OVERDUE     2.0    hint after 2× the child's own typical
    HINT_GAP_S       20     minimum seconds between escalations
    COLDSTART_ROUNDS 2      rounds discounted as interface-learning
    WEIGHT_BLIND     2×     blind-spot facts this much more likely
                            to be posed when the round allows choice
    SUMMIT_BREADTH   2      activities that must contribute clears
    HINT_FADE        1.5    escalation threshold stretches this much
                            per fluent round — the taper's gearbox

## 7. Deliberately undecided

- The guessing-child problem (fast + messy as habit) — parked per
  Roger: this is a little tables app, not a reform-the-child machine.
  Harder decoys is the only consequence for now.
- Cross-activity evidence sharing: each activity keeps its own
  currency; only the skier arbitrates across them.
- DuckDuckGo/Safari storage durability: the record is localStorage;
  eviction policies on some browsers may wipe it. Noted, unmeasured.
- Baseline across sessions within a day vs across weeks — the rolling
  window doesn't care, but the first reading of a returning session
  may be rusty. Warm-up readings may deserve discounting. Unproven.
