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
