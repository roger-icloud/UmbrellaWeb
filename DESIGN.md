# DESIGN — the reasoning, kept

Roger's standing ask (2026-01-01): a coherent home for architecture
and *reasoning* — more than the MD reference files, kept growing with
regular additions. Decisions that shape the future (like honeycomb's
10-vs-12 members and what it means for adaptive) must be findable
later with their "why" intact.

**How this file works**

- Organised by **topic**, not date — `sessionnotes/` already holds the
  day-by-day diary; this file is where a reader comes to learn how a
  piece of the system thinks.
- Entries are **dated and appended** under their topic. When a
  decision changes, annotate the old entry rather than rewriting it —
  the trail of reasoning is the asset.
- Written when a decision *lands or turns*, not per commit. Each entry
  names the commit that carries it where one exists.
- Audience: Roger, future sessions, and curious third parties — plain
  English, code identifiers glossed.

## Adaptive — evidence, voice, and the gate

### 2026-01-01 — hard gate at six touches, quiet ramp pre-wired

Each fact (table × slot cell) collects its own evidence — every answer
and every refusal is a *touch*; the newest ten per cell decide its
colour and weight. Below six touches a cell's weight is exactly 1:
flat, inaudible, no repeats earned. At six, the verdict gains its full
voice at once — weight up to ×3 proportional to the flawed fraction.

The loud step was chosen *for diagnostics* (Roger): a visible change
is verifiable; a whispered one only shows across many rounds. The
quiet alternative — fading voice in across touches 6–10 — is pre-wired
as `TRUST_SPAN` in evidence.js: raising it from 1 turns the step into
a slope without a rewrite. Behaviour today is identical to the step;
the option exists because sudden changes are loved while proving
principles, subtle ones once proved (`55d18ae`).

### 2026-01-01 — the gate was nearly a whisper

Cleared-diary play exposed that the first build faded voice in from
touch one — a single fumble earned repeats. The ramp formula was
correct maths applied to the wrong regime: trust must *precede* any
slope. `e8fa877` installed the hard gate. Caught by the 12×12 map's
dark-cell invariant (a played row must light all twelve) — the map
auditing the implementation, not just the learner.

### Weights are graded, not donated

A cell's ticket pile is set by its own record alone (flat=1, max ~3).
Nobody donates spare tickets — a lone weak cell caps around 21% of
draws, not the ~89% a fixed 100-ticket remainder pool would hand it
(Roger's own arithmetic found the pool's monopoly failure; the fixed
purse is picturable but donates). Full discussion: `lottery.md`
(local, uncommitted).

## Honeycomb — comb size and run length

### 2026-01-01 — roomy screens earn the bigger comb

`min(W,H) ≥ 700px` (iPad Air, desktop) deals a side-8 comb and
**twelve-member** runs; phones keep the proven side-7 / first-ten
weave (`472ee05`). The gate is applied at *deal time* — geometry reads
`SIDE` live every frame, so a dealt board keeps the comb it was woven
on; a mid-round resize can't corrupt it. `?side=`/`?members=` always
win.

**Reasoning trail:** the ten-member limit was never about numeral
legibility — it was weave health. Side-6 combs were retired after
four iPhone deals produced zero crossovers; ten members already
squeeze a phone's slots. Roger's framing settled it: *let the small
screen's limit be visible where it's real*, not everyone's cap. A
phone's runs plainly stop at ten; a roomy board feeds all twelve.

**Forward implications for adaptive:** map cells 11–12 of each row
are fed by honeycomb only on roomy screens. A phone-heavy player's
map will show those cells thin — honest evidence scarcity, not a
collection fault. The per-cell six-touch gate absorbs it (each cell
trusts only its own record), but whole-table judgements downstream
must remember which device class fed the row. Mixed-device play
mixes regimes — the second time regime-mixing has mattered (the
first: pre-/post-earned-repeats draws in the ×2 anomaly).

### ×11 stays thin — separately from ×12

The old "friendless" verdict lumped ×11 and ×12 together. In fact
×12 shares 2–4 cells with nearly every table (24, 36, 48, 60, 72…)
while ×11 pairs like (11,7) share only one (77). ×12 was swept up in
its sibling's exile; `?tables=` now accepts it, and the rail has
offered all eleven heads since 2026-12-29. ×11's one-crossing pairs
still make poor weave partners — the deal tells that story itself.

## Mistake filing — what a refusal names

### 2026-01-01 — the whole family surveyed

Roger's direction: refusals should conform to a common grammar — no
game may tell a different story with the same word. Survey of what a
wrong act writes today:

| Game | Validity model | Refused line carries | Census stains |
|---|---|---|---|
| Puzzle | piece → its seat | `t, n, wants` | piece's cell (determinate) |
| Twist | next member, any of 3 paths | `wantCells` = all waiting | **all** waiting cells (≤3) |
| Skier | gate's product | `t, n, tried, slot` | gate's cell (determinate) |
| Honeycomb | any unfound member | `n, t:[active]` | only if `n%t==0`, else **none** |
| Patterns | any unlit multiple | `n, t` | only if `n%t==0`, else **none** |
| Tilt-ball | ball → a fitting hole | `n:ball, tried:hole` | **none** — no `t` at all |
| Tilt-snake | collect in order | — | no refusal mechanic exists (wrong balls inert scenery — attendance, not discrimination) |

**Two mistake classes emerge:**

- **Class 1 — wrong answer to a known question.** The seat/gate/path
  names the fact under test; refusal = "didn't produce it" → stain
  that cell. Puzzle, twist, skier. Determinate.
- **Class 2 — false membership claim.** The child asserts v belongs
  where it doesn't; the intended fact is unknowable. Honeycomb
  distractors, patterns non-multiples, tilt-ball wrong holes. Today
  these file nothing (or a stray `n%t` cell like 4:11, possibly never
  offered). Sub-cases: *2a boundary* (44 is a true ×4 multiple, just
  outside the dealt run — right fact, wrong scope); *2b recognition*
  (v belongs to nothing — near-miss distractors were planted to
  catch exactly this); *2c re-tap* (already found — noise, no stain).

**The response taxonomy lives in `mistakes.html`** — Roger's
one-line-each list grown into a sortable working table (title /
description / detection / resolution, ordered by importance to the
picture's truth). Governing principle agreed 2026-01-01: the diary
logs observables; the census reads patterns into verdicts — a line
never guesses intent.

**Candidate grammar:** the refused line always carries the *pair* —
tried value and wanted fact(s) — the pair is the evidence (puzzle's
existing principle). Class 1 stains the wanted cell. Class 2 stains
only when a plausible intended fact exists — near-miss attribution:
file amber on the unfound member nearest the tried value within a
small delta ("reached for 24, grabbed 25"); otherwise the line stands
as an unnamed recognition failure — recorded, unfilled. Twist's
≤3-stain breadth sits in tension with the single-stain lean — under
review together.

### Forward note — multi-snake, uncoloured-spawn puzzle (mulling, not built)

Roger's seed: more snakes, spawns uncoloured so the child must decide
**which** snake as well as **where** (duo-snakes lesson), longer
blank runs, longer snakes. Grammar implications to hold:

- Uncoloured spawn makes membership the first question — a right-
  value/wrong-snake drop is Class 2 *inside* a Class-1 game. Note
  14 belongs to both ×2:7 and ×7:2 — grid facts can share the value;
  the *seat* still names the wanted fact, so staining stays
  determinate if the rule is "the wanted cell takes the amber, the
  tried pair explains the confusion direction".
- Longer snakes (slots > 12) exceed the 12×12 grid — cells outside
  the map need either a wider grid or an accepted no-file, decided
  when the variant is designed.

Also unresolved from 2025-12-31's sleep: **single-stain** — one fumble
currently files twice (the refused line + the `first:false` answer).
Agreed in principle, not implemented.
