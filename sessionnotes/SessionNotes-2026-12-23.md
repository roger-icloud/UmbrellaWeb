# Session notes — 2026-12-23

## Tooling built today (all local, ~/.local/bin + SessionArchive)

- **devin-export fixed for multi-day sessions** — it only walked the
  current conversation chain; days that ended on side branches were
  silently lost (the 12-19→12-22 marathon exported as 54 msgs = one
  day). Now walks ALL nodes in time order; retry copies still removed
  by content dedupe; day separators inserted. impartial-physician
  re-exported: 364 msgs, 4 days.
- **devin-export now emits a readable .html beside the .md** — rendered
  markdown, reading font, Roger/Devin colour-coded speakers, day
  markers. Roger's route to verbatim reading without the IDE's
  scrollback. Marked 2 (~$14) mentioned if he wants a dedicated
  markdown reader; browser page suffices for now.
- **Full archive taken**: all 71 sessions exported to
  `SessionArchive/` (back to June 2026; ambitious-reading = 1,181
  msgs). Plus `sessions-db-backup-2026-12-23.db` (1.4GB sqlite .backup
  snapshot) in the same folder — upgrade insurance, his call.
- **uw-serve replaces `python3 -m http.server 8000`** — same port,
  tunnel untouched, adds `POST /diary-drop` → writes
  `SessionArchive/diary/<stamp>-<tag>.json` on the Mac. diary.html
  gained a "send it to Devin" button (prompts for a character tag,
  remembered per device; falls back to the old clipboard copy when
  not served by the tunnel). Roger's new sitting route: play → Diary →
  send → tag once. Verified end-to-end through the tunnel.

## The experiment — first character read ("unsure", desktop Safari)

- ~18-min sitting, 323 events: 3 ball-lab + 14 puzzle rounds. Reads
  true: ×2 nearly clean, ×5 wobbly, ×10 drowning (more refusals than
  answers, 77→×6 tried 5× = wrong conviction not guessing).
- **Ladder verified against the diary**: misses=0 → +2/+3 rungs,
  1–2 misses → +1, ≥3 (ROW_BACK) → −1. His "not promoted as much as
  usual" is the instrument working — promotion is keyed purely to
  misses/hesitations.
- **Findings for the design ledger**: rung is ONE global dial —
  the ×10 collapse would demote a following ×2 deal too (morale dial
  vs defect — design chat owed); ROW_BACK=3 is sharp (1–2 misses still
  promote); parked pages contaminate `ms` (~24h values — needs a
  ceiling at write or read).
- **The "blank diary" mystery solved**: not a wipe — the diary lives
  per browser per ORIGIN (tunnel vs anynumberoftimes.com = different
  notebooks), same rule as uw_guest. The 3 old events were never gone;
  he'd checked a different shelf. The ~24h ms = a parked mid-round tab,
  not a zombie write.
- Practical: clear the diary before each new character's sitting.
- DATA-MAP.md gained a **field glossary** (v/at/s/game envelope,
  per-verb fields, uw_guest fields, UW.completed disambiguation).
  Also corrected: guest.js header's stored `avail`/`decoys` fields
  never existed.

## Bug found & fixed — the post-demo ×3 hang (Roger's field report)

- Symptom: after the once-only demo, a completed snake hangs — wiggle
  plays, no travel home; on iPad later vanished to white + chrome.
- **Mechanism**: in heads mode `beginLeave`/`beginEnter` look the
  played table's station up in `stations()` (offer = UWG.avail()
  active+topped). The demo restores `table = d.keep` = the boot
  default `let table = 3`; on records where ×3 isn't offered, the
  station lookup → undefined → `station.x` throws inside draw() →
  frame-loop try/catch swallows → celebrate guard re-fires every
  frame → frozen celebration. Depends on the record's offer state —
  hence "difficult to replicate" (his worn devices offer ×3).
- **Fix**: `stationOf(st, tv)` — unoffered played tables park
  mid-rail (`W*0.5`) instead of crashing; used by both beginEnter
  and beginLeave. Live on the tunnel. Retest: `?demo=1&x=1`, play
  the dealt ×3 through.
- **Design observation flagged (his call)**: the post-demo deal is
  always default ×3 regardless of offer — now non-crashing but odd
  as a first real round (unoffered table, no rail head). Alternative:
  deal from the offer (first active, usually ×2).
- White-screen-on-resume: secondary, likely iOS discarding suspended
  canvas state; watch on fixed build.
- Demo re-trigger for testing: `?demo=reset` (forgets flag) or
  `?demo=1` (play on demand).

## Aside ledger (his questions, answered)

- Machines on vs off: sleep is the real answer (~1W, scheduled tasks
  still run, instant resume); SSD power-cycle wear is myth; weekly
  restart plenty. Keep awake when devices need the lab door.
- Guest-record columns interpreted (rounds/clears/flag%/fluent%/
  slowest/last verdict/breadth). 'flag' thinning confirmed: it's
  just clears÷5 — the real lifecycle is climbing / summit-ready /
  graduated; offered to render state instead of % when wanted.

## Uncommitted at end of day

- snake-puzzle.html (stationOf fix), diary.html (send button),
  DATA-MAP.md (glossary), SessionNotes-2026-12-23.md (this file).
  Local-only (never committed): ~/.local/bin/devin-export,
  ~/.local/bin/uw-serve, SessionArchive/*.

## Evening tail — the demo handover built (PC granted)

Roger's consensus spec, implemented in snake-puzzle.html:

- **Breathing frame** `#demoRing` during the demo only — green, 2.4s
  period (`BREATH_SECS`), never amber; DOM + CSS, strictly demo-scoped.
- **The show ends like a round**: pause → `beginLeave()` → the demo
  snake travels home on the real machinery; the handover hooks where a
  real leave completes. Old dark→up erase kept only for `?heads=0`.
- **No auto-deal** — post-demo state is `choose`; the child picks.
  Retires the ×3-needs-a-station problem by design.
- **Wake sweep** (`wakeT`): each offered head carries a breathing ring
  left→right, `TWINKLE_CYCLES`=2 × `TWINKLE_SECS`=0.55/head, on every
  leave→choose arrival (`WAKE_TWINKLE`); repeats after `WAKE_IDLE`=14s.
- **Show controls, bottom-right** (the lab's corner; family rule now:
  top-right = doors, bottom-right = show controls): `pauseBtn` (❚❚/▶,
  veil + "▶ Play" — same vocabulary as tiltball-lab) and `eyeBtn`
  (profile eye, iris glancing board-ward — ▶ rejected, it means
  "resume MY action" per the pause veil). Pause freezes the frame and
  shifts every live clock base on resume (`shiftClocks`). Both chips
  dim to inert when unusable (eye: only on the rail; pause: not in
  choose). `stations()` span narrowed 0.86→0.79 so the rail keeps its
  right edge clear of the corner.
- **Touch-skip rework**: any touch during the show fills the seats
  instantly and the snake still goes home — no abrupt cut.
- **duoNext guarded**: a duet at first sight would teach the wrong
  lesson — saved (`duoKeep`) and restored at handover.
- Eye replay calls `startDemo()` — the permanent on-page trigger,
  retiring `?demo=reset` typing on iPad keyboards.

Verification: `node --check` clean; headless probes confirmed demo
start (chips hidden, ring armed, controls gated) and mid-show
rendering (border + asleep rail). Full handover eyeball: on Roger.

## Lab door fix (tiltball-lab)

- Menu picks were rebuilding the URL as `?arr=X`, dropping `face` and
  every other param — Roger's "?face=40 keeps reverting" was this, not
  him. arrPick now merges `location.search`.
- 8-face layout = `arr=deepfit` (2,3,4,5,6,8,9,10). Layout itself fine —
  three symmetric rails; the "scattered" look at face=40 is full-size
  socket rings around shrunken faces (cosmetic scale ≠ hitbox: shots
  still accept at HOLE_R — noted for balanced-testing).
- Tilt denied on iPhone (`grant:denied events:0`): iOS caches denial
  per origin — re-enable via aA → Website Settings → Motion & Orientation.
  Found: `tiltOn` sets even when denied — silent dead tilt; worth an
  explicit fallback line later.
- Params: `?` opens the list, `&` joins; face>2 reads as percent.

## iPhone persona sitting (drop: 2026-12-23-165620-Iphone.json)

- 170 events, two sittings (16:20–16:37 puzzle, 16:51–16:55 ball).
- "Adept but not perfect" reads true: 6 clean puzzle rounds straight,
  rung 1→8 in ~3 min; 3 ball rounds 6→8→8 sinks accelerating 144→96→42s;
  89% first-try, median 2.5s; 10 refusals all near-answers (35→10,8;
  44→6,3; 96→9). Splits cleanly from unsure on every axis.

## Holiday handover (Roger away, iPad + cloud Devin)

- Mac powered down for the break — tunnel/uw-serve die with it; the
  iPad's test rig is the public site. mix-demo merged → main, pushed.
- On iPad the diary "send to Devin" falls back to clipboard (no server
  to catch POSTs) — Cmd+A/C/V into the cloud session, as before.
- Cloud session: clone repo, work on main (== mix-demo now); durable
  context lives in AGENTS.md + sessionnotes/ + THREADS.md as always.

## Late evening — iPad tilt root cause (cloud session)

- Roger's iPad screenshot showed `motion:y ask:y grant:- events:0` on a
  fresh tunnel origin. Not a cached denial this time: the ball pages were
  still listening to `devicemotion` / `DeviceMotionEvent`, while the lean
  angles arrive as `beta`/`gamma` on `deviceorientation` — the exact
  zeros lesson of 2026-12-12 had not been ported into Tilt Ball.
- Fixed in both `tiltball-lab.html` and `tilt-ball.html`: permission now
  asks `DeviceOrientationEvent.requestPermission`; steering reads
  `deviceorientation`; TILT_DEAD/FULL_TILT are degrees (4/25, matching
  the snake). The main game's tap-override threshold became 9° (the old
  1.5 m/s² equivalent). Scripted spec-shaped events verified the chain:
  lean values reach `smX/smY`, heading follows, and the ball velocity
  goes right/down for positive gamma/beta.
- The auto-starting lab had a second silent gate: it asked on
  `touchstart`, but WebKit's transient activation counts `touchend`
  (or mouse down), not `touchstart`; the request was rejected before any
  dialog, leaving `grant:-`. It now asks on `touchend` and mouse down,
  with a re-entrancy guard. `tilt-snake.html`'s retry listener moved to
  `touchend` too (its pause-button ask had already proven the activation
  difference). CDP touch input verified the request fires and the
  diagnostic reaches `grant:granted`; the event counter only counts
  events carrying finite beta/gamma. The diagnostic now shows `asking`
  synchronously and the rejection name if WebKit refuses the gesture;
  pointerup/click are belt-and-braces listener paths.
- Once Pages caught up, the stable audition address became the public
  one: `https://anynumberoftimes.com/tiltball-lab.html?arr=seven&face=40&key=mika&v=tiltfix3`.
  Prefer that over further quick tunnels: one origin, no curtain churn,
  and any existing motion permission for the live site can carry over.
  The visible nav stamp was also advanced to `2026-12-23b` and the three
  tilt pages to `nav.js?v=49` after the repair series.
- Separate curtain fault found the same evening: the trycloudflare
  exemption compared `slice(-17)` with `.trycloudflare.com`, which is 18
  characters — fresh tunnel hosts were never exempt. Fixed; keyed URLs
  still belt-and-braces while any already-running server is stale.
- Roger is evaluating on an iPad, not an iPhone 8. Editing URL query
  strings there is hard; hand him one complete URL with parameters
  already attached.
