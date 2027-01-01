# Any Number of Times

A family of small exploratory activities about number. Static site —
no build — served at **https://anynumberoftimes.com** (GitHub Pages,
deploys from `main`).

**This file is the map.** One line per file or folder — what it holds
and why you'd open it. Detail lives inside the files themselves; if a
line here and a file disagree, the file is right — fix the line.
Every new file earns a line when it's added (Roger, 2026-01-01: a
core file that survives content edits is the documentation that
stays current).

## Activities

- `index.html` — landing + activity tiles
- `snake-puzzle.html` — assemble a table on a posed snake; drag values home
- `tables-twist.html` — connected paths of multiples in a hex comb, 1–3 tables
- `honeycomb.html` — word-search runs of a table's multiples on a hex board
- `tilt-snake.html` — tilt/drag snake collects a table in order
- `tilt-ball.html` — bar-billiards factors game
- `patterns.html` — hundred-square multiples
- `skier.html` — slalom gates lab (outside the adaptive evidence so far)
- `mika.html`, `mix-patterns.html`, `pattern-snake.html` — pattern-family variants
- Labs — proving grounds, not games: `carroll-lab.html`, `face-lab.html`,
  `venn-lab.html`, `tiltball-lab.html` (+ `tiltball-lab-log.html` transcript)
- Redirect stubs for retired names: `snake.html`, `search.html`,
  `ball.html`, `search-lab3.html`

## The evidence system

- `evidence.js` — diary readers + the per-cell census (weights over the
  newest-ten window)
- `map.html` — the 12×12 evidence map (`?paste` renders a pasted snapshot)
- `diary.html`, `uw-record.html` — diary viewers (the trail / the adult record)
- `grid-tonight.html` + `grid-tonight-data.js` — a pasted-diary snapshot
- `DATA-MAP.md` — what every diary line and field means;
  `DATA-MAP-PLAIN.md` — the same in plain English

## Design reasoning

- `DESIGN.md` — the reasoning ledger: decisions by topic, dated entries,
  annotate don't rewrite
- `mistakes.html` — the response taxonomy: kinds of answer, detection,
  resolution (vocabulary under construction)
- `MEASURE-INTERPRET-ADJUST.md` / `measure-interpret-adjust.html` — the
  measure→interpret→adjust loop, written up
- `lottery.md` — the raffle discussion, verbatim
- `ADAPTIVE.md`, `ADAPTIVE-PACING-DRAFT.md` — earlier adaptive drafts
- `CONTRAPTIONS.md` — the mechanical-universe design embryo
- `TUNABLES.md` — the named knobs, reference card
- `THREADS.md` — session texture and field reports
- `REFACTOR-SURVEY.md`, `UmbrellaWeb-inventory-2026-11-13.md` — one-off surveys
- `sessionnotes/` — dated session diaries; `SessionArchive/` — exported
  transcripts (git-ignored, on-disk only)

## Shared code

- `nav.js` — snake menu + the corner version stamp (`NAVSTAMP`, MM-DD —
  bumped on every push; a stale stamp on a fresh deploy means the cache
  is lagging). Every nav.js change bumps `?v=` in all pages.
- `settings.js` — `UWS` (SCHOOL order, settings), `palette.js` — table
  colours, `rail.js` — table-chip rail, `anim.js` — shared motion,
  `snake.js`, `touchdrag.js`, `evidence.js` — see above,
  `gate.js`, `hint.js`, `progress.js`

## Adult-facing pages

- `intro.html` — Roger's introduction; `rationale.html`, `help.html`,
  `feedback.html` — the explaining pages
- `settings.html`; `progress-flags.html` — retired, kept

## The sibling

`~/Developer/Umbrella` — the Swift app. The web exists to test
mechanics cheaply; ideas that survive graduate to Swift with their
semantics settled.
