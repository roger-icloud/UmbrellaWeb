# Session notes — Saturday 5 December 2026

Continuation of the flagpole session (archive:
`SessionArchive/mavis-beacon-and-the-flagpole-economy-2026-12-04_05.md`
— verbatim transcript of the 4–5 Dec design review: the flagpole
economy, Mavis Beacon north star, notation-as-vocabulary, privacy
line. That discussion is still to be distilled into THREADS.md —
offered, awaiting Roger's word.)

## ?light — a daylight palette for 2-flag (committed ebaa05d)

- Roger asked for a lighter-colour try-out, inspired by SimpleSnake's
  pale register (`#f5f5f5` page, `#e8e8e8` board, `#34c759` green).
- All scene colours now live in one `PAL` block near the tunables —
  sky, ground, horizon, pole, wheel, weight, rope, tray, green man,
  halo, breath, dust. `?light` in the URL swaps the whole set; dark
  stays the default. Adjusting a colour = one line.
- Light-mode translations that mattered: white-ish things vanish on
  pale sky → breath curls went slate `rgba(120,150,170)`, the in-hand
  halo went charcoal `rgba(60,72,82)`, rope deepened to hemp
  `#8f7346`, green man → Apple `#34c759`, tray → warm paper
  `rgba(233,229,221,.92)`.
- **Flag keeps its table colour in both modes** — grammar, not
  weather. Refusal amber `#e0a53a` also unchanged.
- **Sun decision (delegated to Devin, made)**: the rise stays in
  light mode too — it's the completion beat and it gates the wind
  face; a pre-risen sun would leak the second surprise before the
  flag flies. Dawn poetry softens; reward structure intact.
- Not linked anywhere; try-out on `mix-demo`. iPad test pending
  Roger's eyes: `http://192.168.0.228:8000/2-flag.html?light`.

## palette.js + daylight becomes the register (committed b44ad34)

- **Roger approved light** — "much less of a brooding dark". And
  surfaced that **dark was never chosen**: it accreted. His register
  line, worth keeping: dark is "late night poker sessions or Guy
  Fawkes"; the project is "letting light illuminate the neglected
  corners". AGENTS.md's "`#101418` is the page dark" should be amended
  when the grammar section next gets attention.
- **`palette.js` created** — shared include (nav.js pattern, `?v=`
  buster), `PAL` object + `tableColour(t)` globals. **Daylight is now
  the default on 2-flag** (`?dark` preserves the night; `?light`
  still works, redundantly). Other pages haven't been migrated —
  stepwise introduction, wrinkles expected.
- **Cuisenaire reinstated in daylight**: `tableColour(t)` returns
  {a, b, edge, ink} — true rods 1–10, house extras 11 teal /
  12 violet. Rod 7 is black, 8 brown — they only read on a pale
  ground, so dark mode keeps the drifted `(t*31+200)` rainbow.
  That formula still lives in the other flag files + honeycomb;
  migration pending.
- **Numeral ink is per-table now** — dark ink on white/yellow/light
  flags, white on dark ones.
- **Wind face backed by a cloudlet** (`PAL.cloud`) — four overlapping
  arcs behind the 🌬️; a faint puff on dark, a proper cloud on light.
  Suggested next step if wanted: draw the face outright (platform-
  independent, cheeks could swell with the gust envelope).

## The existing flag overlay — design preserved (Roger's request)

Before any rework, the current overlay's principles are recorded
here (it lives in `nav.js`, git history holds the code):

- **A milestone window, not a page.** A small pennant icon sits
  beside the burger; tapped, it *grows from the icon's own bounds*
  into a centred floating frame over whatever page you're on —
  geometry animated so the border is real and visible throughout
  the morph. Taps lift it away again. It visits you; you don't
  navigate to it.
- **The window wears the machine's sky from the first pixel** —
  `pennantWin` is midnight blue before the iframe loads, so the
  grow never flashes bare chrome.
- **The machine is fetched lazily** — `flagpole.html` loads into
  the iframe only if the pennant is ever tapped.
- **Quiet signalling**: a new milestone can `ping` the icon (border
  pulse, no badge count). Inside any iframe, nav draws no chrome —
  one set of icons lives on the host, else two layers superimpose.
- Its stated intent at birth: "a window onto the flagpole" —
  milestones made visible without leaving the game.

## Nav chrome goes light-aware + flag overlay mock (e33731b)

- nav.js burger/pennant chips and menu panel read `PAL.mode` when
  palette.js supplies it — light chips on daylight pages, dark
  elsewhere. All pages unified to `nav.js?v=28` (was drifted 20/27).
- **flag-overlay.html** — mock of the double duty Roger described:
  bunting of earned flags (rod colours + numerals; ghost pennants
  for unearned tables so the whole journey shows), the flagpole+
  fans machine live in an iframe beneath, five ghost sockets
  gesturing at the unspecified "earned pieces" strand. `?won=2,5,10`
  auditions which flags are earned.
- Note for the real version: the iframed machine is still the OLD
  dark `flagpole.html` — which machine the overlay should host
  (rung-dependent) is an economy decision, and flagpole.html itself
  awaits palette migration.
- **Pennant overlay now hosts the mock** (4d8cc8f): `PENNANT_URL`
  points at flag-overlay.html so the reveal auditions the new design.
- **Terminology settled (Roger)**: the wind-collector that drives the
  hoist is a **pinwheel** (toy register, mechanically honest — the
  fan blows at it, it spins, drives the cord). Code rename and a
  drawn pinwheel image deliberately deferred — Roger: doing it now
  delays development that's going well; "as well as the wind and
  other apparatus" signals a future apparatus-drawing pass.
- **Overlay-vs-page differentiation (Roger's question)**: a border
  alone won't carry it once pages go light — the scrim dimming what
  isn't the overlay does the separating; the card's warm paper
  `#fbf8f2` vs the cool page sky adds temperature contrast; the
  border is polish. Mock hardened the same day (palette fallbacks,
  no roundRect) after a no-show report — cause unconfirmed; likely
  the pennant was still pointing at the old overlay, not a defect.

### Evening refinements (60a8cc4, 2589f36)

- **Card went near-full-page** (96vw × 92vh) — Roger: the machine
  must be workable inside; he preferred the old overlay's
  near-total coverage.
- **Scrim removed entirely** — Roger's argument won: the
  grow-from-pennant motion already declares the overlay; at this
  coverage a shroud has nothing to dim. Conceded, not split.
- **Bunting pennants enlarged** — may overlap like real bunting;
  two-digit numerals were the squeeze. Phone-width "10" still snug;
  two rows of six is the fallback if needed. Roger also noted: once
  rod colour is learned, numerals are a courtesy.
- **The holder audition**: socket strip now shows the machine's
  five parts as icons (coil, rod-red pennant, turning pinwheel, two
  caged fans — gently animated, alive not stickers), and
  flagpole.html's own tray turned paper-white so the holder reads
  as one band.
- **The exposed design question, still open**: parts now appear
  TWICE — machine tray AND holder strip. Does the holder *become*
  the build area (one place, overlay-owned, parts handed down) or
  stay a separate earned-pieces display? First is cleaner grammar
  (the earned thing is the thing you build with) but needs
  iframe-plumbing; second is cheap but duplicative forever.
- **Pending**: flagpole.html palette migration (its white tray is
  stark inside the still-midnight scene); the mobile-small-screen
  bunting squeeze; pinwheel image redraw (deferred deliberately).
- Roger's steer for next time: "a truer picture will emerge when
  we have a redesign of the build area".

## Carried over from Friday

- Wreck-recovery semantics — OPEN (Roger's call).
- One-engine `flagpole.js` extraction — Devin's preference on record.
- Refinement queue: placing prompts, failed-hoist revision.
- Flagpole economy bolts: `progress.js` (localStorage wallet) →
  flag overlay → adaptive whisper (small hit/miss buckets).
- The skier: same economy, different kit — parked in the archive,
  not yet in THREADS.
