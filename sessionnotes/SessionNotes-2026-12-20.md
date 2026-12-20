# Session notes — 2026-12-20 (the diary is born)

*Following the 2026-12-19 marathon "tilt ball and adaptive design". A
design conversation became a data architecture, became first
instrumentation, became an experiment. Roger reads code rarely and
by preference — all reports are his window; verified-vs-unverified
flagging is a standing duty.*

## Settled in conversation (now ADAPTIVE.md page three)

- **The charter**: "interpretation may adjust the meal, never grade
  the diner." Part statistician, part psychologist, part astrologer
  — Roger's own diagnosis, adopted. Blunt instrument → only
  blunt-compatible jobs: provision yes, gates/grades never.
- **Two stores**: the diary (append-only events, sparse fields, the
  truth) and the record (folds into aggregates, recomputable — our
  current best reading, never the evidence itself).
- **Six verbs**: asked, answered, refused, helped, passed, finished.
  The question must be kept — answers mean nothing without offers.
- **Refusals as pairs**: store what-was-tried vs what-was-wanted;
  name the mistake at read time, never at write time. Confusion
  pairs prescribe their own remedy (conflated tables get seated
  side by side).
- **Patterns prove, singles don't** — noise never lands on the same
  fact twice; and kind responses make weak inference safe.
- **Fleeting holes retired before running** (Roger): temporariness
  is better said by repurposing an existing hole (the offering's
  grammar). `fleeting:` machinery earmarked for the next clear-out.
- **Thinking time**: unsolved by design — steering contaminates ms;
  time-to-first-commitment vs time-held-still remain lab candidates.
  Raw times collected meanwhile.

## Built and pushed (mix-demo)

- `evidence.js` — the diary writer: `UW.note(verb, fields)` →
  `uw-diary` localStorage, newest 1500, visit-stamped, spectator-gated
  (URL params AND `window.UW_SPECTATOR` for internal demos).
- `tiltball-lab.html` — speaks the verbs (feed→asked, sink→answered,
  refusal→refused, bonus-open→asked, finished).
- `snake-puzzle.html` — fully wired: asked/answered/refused(wants,
  atT)/helped/finished, with `pieceTable()` fixing a real defect:
  duo rounds wrote fractional multiplicands (facts["5.25"]) into
  uw_guest by attributing table2 values to table.
- `diary.html` — the reader, now a real table (time/ask/open/ref/
  ans/took/notes — Roger's FoxPro spec), grouped by sitting then
  game, with a "copy it for Devin" button for off-device analysis.
- `gate.js` — trycloudflare origins admitted (Roger's own serving
  needs no key). Menu gains Diary + Ball lab. NAVSTAMP 2026-12-20a,
  nav.js?v=48 across pages.
- Hint wash lands on its socket (segD/2, was ×0.62).

## The experiment now running

Three devices = three children: Roger plays a *character* per device
(iPad Air, iPhone 8, desktop DDG — casting kept secret), pastes each
device's diary via the copy button; inference scored blind against
revealed casting. THE question: can a human tell the children apart
from the transcript alone? Diaries cleared first for clean sittings.

## Open threads

- **UNFIXED BUG (Roger's screenshot, parked):** duo rounds can
  softlock — `extra()` blanks are picked without excluding shared
  values, so tables 2+3 (common members 6·12·18·24) can blank the
  same value on both snakes. A plain spawn fills EVERY expecting
  seat, starving its twin spawn: a piece with no home and a round
  that can't end. Fix sketch: `extra()` should exclude positions
  whose expected value is blank on the other snake — or treat all
  common multiples as crossover-typed.
- Snake still has no refusal — attendance-only clears; its weight in
  the proposal is therefore in question. Decision pending.
- Tilt ball's STAGES still plays the real game while the lab
  composes — the ladder/composer swap is the lab's phase 2.
- Fold into skill columns + adaptive composer — deferred by rule:
  rules derived no sooner than evidence exists.
- Flagpoles shelved (subverted into a scoreboard — Roger's verdict;
  await the cumulative-construction grammar).
- iOS eviction risk on `uw-diary`/`uw_guest` — perishable on idle
  devices; export later if it bites.
