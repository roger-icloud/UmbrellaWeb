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

### 2026-01-01 — three games, three answers (one open)

The games' validity models differ, and so must the meaning of a
refusal:

- **Puzzle** (posed, seat-known): a refused drop stains the piece's
  own cell — determinate, single stain.
- **Twist** (sequential, three paths): a wrong tap stains *every*
  still-waiting next cell (up to three) — intent is unknowable, so
  all candidates take the mark. Widest interpretation; sits in
  tension with the single-stain lean — flagged for review.
- **Honeycomb** (any-order): a refused tap on a value divisible by no
  active table stains **nothing** — unfiled, same disease twist had
  before `56e4211`, but structural: with any order legal, there is no
  unique "the cell you meant". Divisible taps stain `t : n/t`, which
  may be a slot outside the dealt run (tapping 44 on a ×4/10-member
  phone board stains cell 4:11 — a fact never offered).

**Open design question:** how should an any-order refusal name its
target? Candidate: near-miss attribution — the planted distractors
(`NEAR_P`) sit beside real members, so a refused tap within a small
value-delta of an unfound member means "reached for that member,
grabbed its neighbour" — file amber there; a tap matching nothing
files nothing (recognition failure without a named fact). See the
chat this day for the option space before implementing.

Also unresolved from 2025-12-31's sleep: **single-stain** — one fumble
currently files twice (the refused line + the `first:false` answer).
Agreed in principle, not implemented.
