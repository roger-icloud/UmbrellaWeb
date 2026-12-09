# Tunables and agreed rules — the reference card

*One page, current as of 2026-12-09. When a constant or rule changes,
change it here too — this file is the answer to "what have we agreed",
not the dialogue archive. Sources: guest.js, snake-puzzle.html, and
ADAPTIVE-PACING-DRAFT.md (which holds the full reasoning).*

## The agreed rules (not numbers)

- **Clear round** — no user-invoked hints AND zero refusals. Speed
  irrelevant. A machine-offered nudge the child ignores costs nothing;
  only a hint actually USED (either kind) breaks clear.
- **Summit rule** — five clear rounds in at least TWO different
  activities. The flag tops out; the skier test follows. This is the
  WHOLE rule — no hidden clauses; the adaptive machinery never gates
  the summit and never vetoes a clear.
- **Substance rule (puzzle)** — a puzzle round counts as clear only if
  it had five or more blanks. Readiness still grows from the first
  round; proof requires substance. Duo rounds exempt pending their
  own rule (open question — Roger).
- **Three-table restriction** — at most three tables in play at once:
  the first three non-graduated tables in school order. Graduated
  (topped) tables stay playable forever; unlocking never blocks.
- **School order** — 2, 5, 10, 3, 4, 6, 8, 9, 7, 11, 12.
- **Evidence is per-table, never per-child** — no ability label exists.
  Fluency is self-referenced: a fact's speed is judged against the
  child's own typical for that table, never a clock or another child.
- **Count constant, challenge travels in placement** — support never
  reduces the number of blanks; it reshapes where they are. Nothing
  visible ever goes backwards.
- **One decision per round, sized by the evidence** — a stride for the
  clearly fluent, a step for the probably-ready; support is a silent
  reshaping, not a step.

## guest.js — the record + interpretation layer

| constant | value | meaning |
|---|---|---|
| CLEARS_FOR_TOP | 5 | clear rounds to fly the flag at the summit |
| CAP_MS | 20000 | longer intervals are interruptions, not evidence |
| MIN_READINGS | 4 | readings before a fact's median means anything |
| THREE_ACTIVE | 3 | tables offered at once |
| FLUENCY_BAND | 1.3 | med within 1.3× typical = fluent |
| BLIND_BAND | 1.8 | med beyond 1.8× typical = blind spot |

Fact states: **silent** (< MIN_READINGS), **fluent**, **middling**,
**blind** — all self-referenced against the table's own typical.
Round verdicts: **fluency** (fast+clean), **guessing** (fast+messy),
**thinking** (slow+clean — protected, deep thought), **struggle**
(slow+messy — attracts support).

## snake-puzzle.html — the proving ground

| constant | value | meaning |
|---|---|---|
| MIN_BLANKS_CLEAR | 5 | blanks a round needs for its clear to count |
| PRACTICE_BIAS | 0.6 | chance a blank prefers a silent/blind fact |
| STRUGGLE_MAXRUN | 1 | consecutive-blank-run cap after a struggle verdict |
| BIG_FROM | 7 | "large multiplicand" means ×7 and above |
| LADDER | 8 rungs | gaps/big/run per rung — the crude pre-adaptive
  progression; **awaiting the joint overhaul** |

## Parked / open questions (the red-pen pile)

- Duo counting rule: three blanks per snake is by design — how should
  duo rounds count toward the summit? (Roger flagged 2026-12-08)
- The ladder overhaul — replace single-round jump logic with
  consecutive-round evidence readings. Joint work, Roger's call when.
- Flag acknowledgement flutter / jigsaw-piece fleeting prominence —
  logged garnish, parked until the mechanism proves itself (2026-12-09).
- Help button: question mark, possibly appearing only where help
  exists. Parked awaiting feedback.
- Evidence decay: a fact fluent in October and untouched since still
  reads fluent — should medians decay? Open.
- Whether twist and honeycomb share one evidence pool or keep
  separate currencies (draft §4).
- The checkerboard / expanding-stars completion transitions — logged
  candidates for the completion moment.
- Timely delivery flight (completed snake travels to the flag button)
  — logged awaiting implementation.
- Named users upgrade: cross-device identity, export/sharing of
  records, sync questions — all deferred until named users exist
  (Roger 2026-12-09). Guest record stays per-device-per-browser,
  keyed to the exact site address, and can be evicted by the browser.
