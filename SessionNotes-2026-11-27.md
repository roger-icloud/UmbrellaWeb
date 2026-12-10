# SessionNotes — 2026-11-27 (session recovery; archive tooling; "keep me in the picture")

## What happened tonight

Roger pressed ⌘N expecting the start page (as savory-glitter had
advised for finding the session list); it spawned a new cloud
session. He switched to local himself. The actual loss feared —
"the instructions I had in savory-glitter" — was nothing: the whole
thread was intact in the local session database and was read back.
This session (`miniature-neutral`) is housekeeping/meta, not product
work.

## Where the work stands

- `basalt-reindeer` (Wed 25th → crashed tonight 20:06) is the real
  work session: `mix-demo` branch, 14 commits ahead of origin, clean
  tree. tilt-snake-test.html products game done — swallow/disgorge
  loop verified end-to-end.
- **One loose thread:** `ballCreased` (the flag that renders a
  returned ball "creased") isn't cleared when a round ends.
  Cosmetic; the session's own closing note flagged it.
- Also open from 11-25: Twist celebration judders in DuckDuckGo on
  desktop Mac — discrimination tests noted but unrun.

## Built tonight — `devin-export` + SessionArchive

- `devin-export` on PATH (`~/.local/bin/devin-export`): exports any
  session from `sessions.db` to readable markdown. `devin-export
  <id-fragment>` (or no arg to list). Walks `main_chain_id` so retry
  branches/duplicates are dropped; user + assistant text only.
- Output goes to **`UmbrellaWeb/SessionArchive/`** — git-ignored
  (verified absent from `git status`), so on-Mac only, never
  published. Named `YYYY-MM-DD-<id>.md`, sorts chronologically.
- Exported so far: basalt-reindeer, savory-glitter,
  miniature-neutral (tonight).

## The principle Roger laid down (recorded in global AGENTS.md)

- He delegates file-location choices to the Devins but must be
  **kept in the picture**: anything landing somewhere untold is
  announced in the same breath; things made *for him* live where he
  already looks (the workspace), not dot-dirs or Documents.
- Telling him a UI affordance is **gone** is nearly as useful as
  having it — he then knows to make alternative arrangements.
- Upgrades are a real hazard: two data-loss/confusion incidents on
  record, corroborated by the changelog ("Failed to list sessions
  after an update", db migrations, cognition→devin rename). App
  stores = perishable; files in his folders = durable.

## For the next session

- Offer `devin-export` at the end of any session worth keeping.
- If morning finds sessions missing post-upgrade: check
  `sessions.db` and `SessionArchive/` before concluding loss.
- Candidate work when Roger returns: `ballCreased` cleanup, DDG
  judder tests — or wherever he steers.
