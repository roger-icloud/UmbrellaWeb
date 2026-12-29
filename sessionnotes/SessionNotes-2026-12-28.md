# Session notes — 2026-12-28

## Morning: topology settled + store decisions (Roger)

- `raw-baseline` fast-forwarded INTO `main` — the branch already
  contained all of main; nothing lost. One line now: this folder,
  this server (:8000 unchanged for the iPad). 4 commits unpushed;
  live site still serves pre-diary code — pushing is now a
  deliberate decision, not a side-effect.
- Refactor work happens on `main`. REFACTOR-SURVEY.md inventoried:
  write-sites, the three stores, assist taxonomy, nomenclature
  debt, defects, open decisions.

**Store verdict (Roger, verbatim-ish):**
- `uw-diary` — the keeper. The raw stream is the record.
- `uw_guest` — can go: "think what we lose we can re-create on
  need, and it has lots of baggage we don't" (earned latch, flag/
  summit/verdict machinery — the interpretation layer dies with it).
- in-memory transcripts — unclear; removal will reveal any real
  loss, and at this stage it won't be much.
- FLAGGED caveat (Devin): the diary rolls at 1500 lines — a week
  of family play rolls the oldest events away. Keeping only the
  diary means either lifting the cap, archiving evicted lines, or
  accepting a rolling evidence horizon. Decision parked.
- Knock-on costs of dropping uw_guest: avail() still needed
  (trivial — returns all tables); uw-record.html + progress-flags
  go dark (viewers to be rebuilt anyway); games' UWG.* calls
  become no-ops or get removed.

- **ms verdict (Roger):** keep the common field — the four games'
  clocks all start at "the moment the user could next act", as near
  a shared anchor as the mechanics allow; stay aware of what fills
  the interval. Patterns + skier excluded from data collection
  (skier may return as the assessment instrument later). The set:
  puzzle, twist, honeycomb, snake (+ ball pending its ranges).
- **Naming (Roger):** the lens/wash/dest-lamp mechanism is renamed
  "desklamp" — unambiguous and unique. Goes in the nomenclature
  pass. Version-stamping of entries deferred — "visibility is an
  issue for later".
- **Desklamp categorised (Roger):** "truly an added hint in
  different clothes" — stays OFF in raw alongside the offered
  nudges; the child's-tool question is parked for later builds.
- **Commencement circles — BUILT (Roger's spec, "simple, not
  clever, consistent"):** honeycomb marks each run's first cell
  (t×1) with a table-coloured ring while unfound — a start, the
  way twist's paths have one. Tunables COMMENCE/COMMENCE_ALPHA
  ready for the settings object. A shared commencement wears both
  rings at slightly different radii.
- Commencement borders verified by Roger on desktop (2/4/6 board):
  "yes" — all three runs show their start borders. Mechanism is
  live and accepted; remains a COMMENCE tunable for the settings
  object.
