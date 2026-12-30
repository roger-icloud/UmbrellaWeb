# Session notes — 2026-12-29

## The refactor executed — all six steps landed

Roger's instruction: "start at 1 and continue to 6 at your own pace
and please ask if there are any matters arising." Commits:

- `b996f81` — steps 1–2: desklamp rename end-to-end, sharedCount
  corpse removed, evidence.js "entry kinds" vocabulary; **settings.js**
  born — the switchboard naming every mechanism (socketBreathe,
  earnedHalo, riff, chipSuggest, desklamp, tableWindow, commence,
  slopTax). Games read `UWS.SETTINGS`, never their own constants.
  The diary stamps a `settings` entry at each page load — every
  stretch of data carries its field-state (Roger's reservation,
  built in). Verified headless: fresh visit writes the stamp.
- `3a46a57` — step 3: **uw_guest deleted** (862 lines out). avail()
  re-homed to settings.js. uw-record + progress-flags retired to
  notice pages; nav's "Records" link still lands on the retired
  notice (self-explaining — kept deliberately, easy to drop).
- `291faef` — steps 4–6: stored `clear` gone from every finished
  line (interpretation, never fact); twist misses double-count
  fixed (one refused tap → one miss; `wants` carries which tables
  were waiting); ball `choice`→`t`; logEvent transcripts retired;
  evidence.js documents per-game `ms` meanings.

## Casualties to report to Roger (matters arising)

- **Puzzle's two adaptive steers died with the record** — PRACTICE_BIAS
  (blanks over-serving silent/slowest facts) and STRUGGLE_MAXRUN
  (spreading runs when struggling). Both were derived assistance;
  blanks now deal by the ladder alone. Restoration path: a derived
  view over the diary, when one is designed.
- **Skier's graduation** went with the summit machinery — the
  first-time-clear assessment pass now only writes its finished
  line (`misses: 0|1`); nothing acts on it.
- **'school' tableWindow is shelved machinery** — settings.js's
  avail() returns the old 3+3 opening if switched, but the real
  window needs a clean-rounds count, which is a derived view not
  yet built.

## The strip-down (Roger: "nothing of the fancy stuff")

`faff1dc` — hints, window, and progression excised entirely rather
than gated: desklamp, riffs, socket-breathe, earned halo, chip
suggestions, school window/avail(), puzzle's unlock+reveal,
progress.js's suggest/far vocabulary all deleted (git history
holds them verbatim — "no parked code" is free). Rails offer all
eleven tables; the user picks the difficulty. settings.js stripped
to commence + slopTax + SCHOOL + the diary stamp. Kept:
commencement borders (start markers), made rings on chips
(session feedback, gates nothing), ball untouched.

Roger on the three step-3 casualties: puzzle's adaptive steers
"needed a clean rework"; skier's graduation "unimportant —
candidate for complete rethink"; school window explained and
parked correctly.

`3105563` — uw-record rebuilt as a diary reader: per-fact matrix
(readings · median ms) + per-table summary with the first-answer
premium as its own column (Roger's standing request — orientation
cost visible, not folded into medians). Game filter + latest
field-state shown. Verified headless with seeded entries.

## Roger's framing (verbatim, the design brief going forward)

"what is needed is simple and plain and consistent upon which to
build new and better and sparingly." Tilt ball is SECOND PHASE —
"so dependent on other games" (its ladder reads cross-game
evidence); slopTax itself he flags as needing refining or removal,
but parked with the ball revision. The current build is the
foundation: four games, all tables, no assists, one raw record,
one honest reader. Future mechanisms are named additions measured
against this baseline — never baked in.

## Still standing

- 9 unpushed commits on main; live site still pre-diary.
- Uncommitted docs (deliberate): DATA-MAP-PLAIN.md,
  MEASURE-INTERPRET-ADJUST.md, measure-interpret-adjust.html.
- Server :8000 serving the working tree — iPad homework continues.

## iPad diary examined (Roger's paste)

- The `undefined` Roger saw: **diary.html's** ask column read `e.n`;
  honeycomb/twist/snake ask by `t` (table), not `n` — a viewer gap,
  not bad data. Fixed 3a64f49 (asks by table render `×3 ×6 ×9`;
  ball's post-rename `t` hole shows in ans; finished arrays print
  readably).
- The diary itself is healthy — and the field-state stamps visibly
  mark the build transition: old entries carry the eight-flag
  settings stamp + old fields (clear, misses array, choice, rung,
  open, duo); post-strip entries the two-flag stamp + new fields
  (scalar misses, no clear). Like-with-like is readable straight off.
- First-answer premium, real: per-chain firsts ran 2–13s while
  follows held ~0.4s. Extremes: a 30s hunt for ×2's first cell in a
  [2,5,10] round including a refused 49 — the case commencement
  borders exist for. Twist refused 64 with wants [3,63] — a
  transposition near-miss, refusal-as-information.
- Shared-cell writes verified live: n:10 answered for t:2 (slot 5)
  AND t:5 (slot 2) at identical ms — one tap, two facts, both
  recorded.
- Minor quirk noted, not chased: tilt-snake writes `asked` twice per
  round (reset() fires on layout settle AND setTable) — harmless to
  finished-counted reads; revisit if a reader ever counts asked.

## Deferred refinement (Roger, later)

On table selection (tilt-snake, then as a common structure for other
pages): the deal should fade in — the table's colour arrives gently
and the numbers appear randomly during the fade rather than all at
once. Less abrupt; part of a new common structure to build elsewhere
later. Data work takes precedence now — park for the family build.

## The chip is the snake's home — unified completion (Roger's spec)

One lifecycle for tilt-snake, puzzle, twist — shared routine in
anim.js, case branches only where a game truly differs:

- Pick: chip grows to living-snake-head size in place — concentric
  scaling, no sideways motion. Snake emerges at pick (puzzle pours
  out and forms its pose; tilt-snake same act, no pose).
- Round: chip stays head-sized — the open home.
- Completion: snake returns, folds in behind its head segment by
  segment; last segment in → chip contracts to rack size, same
  concentric motion. Ready for another pick.
- Twist: three awake heads/snakes — ALL hold until round end (shared
  cells' split-colour wedges are live evidence for paths still
  playing — an early departure would dismantle the emphasis), then
  sequential returns, no flourish; each head contracts on its own
  reunion.
- REPLACES current exits (homeDirect, puzzle departure, twist's) —
  not an additional mode. Pose-lab vocabulary stays in the lab.
- OPEN: deselect (tap an awake head to put it back before the deal)
  — assumed: chip quietly contracts, no snake.
- Deselect CONFIRMED quiet-contract (Roger) — spec complete.

## Built: chip-as-home (commit 5e93b39)

rail.js Rail.wake/sleep + eased Rail.size (state carried through
layout like the blink clock); anim.js travelPath/travelPathHome/
travelAt (the station↔spine journey geometry), roostSecs opt, docked
flag. Per-game wiring as spec'd; twist = homeDirect ×3 sequential.
Verification stills caught the chip riding dockPos mid-flight — a
sideways motion — removed; the chip holds station now. Puzzle got
the ?done&advance=N audit hook (virtual-time budgets don't advance
the animation clock). anim.js v40, rail.js v2 bumped.

## iPad diary, morning haul (Roger's paste 2026-12-30?)

Data clean throughout: one asked per snake round (phantom boot-ask
gone), complete asked→answered→finished chains, stripped settings
stamp (commence/slopTax) marking the epoch.

Notables:
- Snake never writes refused — by mechanics not oversight: only the
  target ball is collidable, a wrong-ball touch is a non-event.
  Whether it SHOULD refuse is a design question for later.
- ms:16 on the last ball of a ×2 round — head carried through two
  balls nearly simultaneously. Honest collision timing.
- Refusal has three field signatures across games: twist wants:
  [array of live cells]; puzzle wants:<socket value> + atT; honeycomb
  just t:[tables]. One verb, three shapes — flag for DATA-MAP.
- Puzzle near-miss refusals: 32 dropped on 40's socket, 36 on 28's —
  plausible-multiple-wrong-socket. answered.first:false correctly
  marks second-chance drops.
- Rung arithmetic visible in data: clean+unhesitant round +3
  (rung 1→4 on first ×4), one-miss rounds +1 (4→5, 5→6).
- The 114.6s honeycomb answer ([3,5,10] ×10 slot 1): wall-clock
  act-to-act — tea break or hunt, diary can't tell. Honest but an
  interpretation caveat for the record page.
- Twist no shared-cell double-writes this batch (honeycomb's keep
  landing: 27→×3+×9, 15→×3+×5, 30→×5+×10) — deal-dependent, not
  a gap. Path play order is free (4→6→2, 10→5→2, 4→12→8…) — the
  child drives whichever path's next cell shows first.
- Two settings stamps 18s apart = one reload mid-visit (cache ghost
  or manual refresh); stamps mark page loads, not sessions.
