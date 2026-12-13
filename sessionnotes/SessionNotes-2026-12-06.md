# Session notes — Sunday 6 December 2026
(continues from SessionNotes-2026-12-05.md; same thread)

## Commits
- `8c25ea1` flagpole.html onto palette.js; green man as tray GO button; sockets parked

## Decisions made (Roger, this session)
- **"Pushed" ≠ live.** Confirmed for Roger: all work goes to `mix-demo`
  on GitHub = backup only; anynumberoftimes.com deploys solely from
  `main`. Nothing public until an explicit merge.
- **Holder/build area**: tray STAYS — the overlay sockets-strip concept
  is PARKED (the drawn part icons "have not yet earned their keep";
  pinwheel "a bit too much like a toy", fans have no switches). The
  overlay = bunting (achievement board, ALL flags incl. unearned) +
  machine. Sockets strip and its drawPiece code removed.
- **Green man joins the machine tray**: immobile, on a button plate
  marking permanence. His tap = "set machine in motion" (toggles
  fanHoist; fans default OFF so the tap genuinely starts things —
  fan switches still work individually). He is slot zero; the five
  placeable parts shift right by one.
- **flagpole.html is the overlay's machine** (the build-it machine —
  fits "flags to be built"). Now fully migrated: PAL sky/ground/
  pole/rope/iron + `tableColour(FLAG_T)` pennant + new palette keys
  `blade`, `anchor`, `btn`, `btnEdge`. palette.js bumped to ?v=3 in
  both pages. Global alpha reset added at frame top (same invariant
  as 2-flag — no painter may leak transparency across frames).
- **pinwheel** adopted as the term for the wind-collector (was
  "windmill"); drawn-icon rework deferred — renaming in code not yet
  done, `ORDER` still uses `windmill`/`fanHoist`/`fanTop` ids.
- **The plan ahead (Roger's words)**: snake-puzzle success → awarded
  piece appears with visual fanfare → moves up into the shrunken
  pennant overlay → every overlay reveal includes awarded pieces in
  the tray. The tray is therefore the real handoff point.

## Still open
- Wreck-recovery semantics on 2-flag (from Friday — untouched).
- One-engine flagpole.js extraction (Devin's preference, unconfirmed).
- Flag-colour defaults: FLAG_T defaults 10 in both flag machines;
  real economy wiring (won flags → which machine + which parts
  pre-placed) not yet designed.
- iPhone landscape rule (portrait-first meanwhile; turn-upright
  overlay already covers handhelds).

## Session archive — exporter quirk found + fixed
- `devin-export` on a *continued* session only walks the current
  chain — pre-continuation messages are skipped (Saturday's archive
  was overwritten by a 9-message Sunday fragment, then rebuilt).
- Recovery source: `~/.local/share/devin/cli/summaries/history_*.md`
  holds the full verbatim thread. Archives now:
  `SessionArchive/2026-12-05-achieved-purpose.md` (Saturday, ~3.2k
  lines) and `SessionArchive/2026-12-06-achieved-purpose.md` (Sunday,
  merged history + live tail). For continued sessions, export AND
  check the history file — or export before continuing.

## Later — iPad review fixes + the departure (commit after 8c25ea1)
- Green man reframed on his button plate — `figY` is now his feet
  line; plate gives headroom above, feet near the bottom edge.
- `fanHoist` anchor raised to pinwheel height (`pBot + 4`), support
  post drawn down to the ground line.
- Flag STOPS AT THE TOP: loop caps at the summit and the drive clicks
  itself off; pulling again carries it over the top and down the far
  run (halyard honesty preserved).
- THE DEPARTURE — Roger's "master plan" first pass: parked flag +
  top fan on → ~0.9s grace → gust lifts the flag up out of the frame;
  `postMessage({type:'flag-flown', t, x})` to the parent; the overlay
  flies the same pennant (rod colour + numeral, tip along velocity)
  on a bezier arc into its bunting slot and fills the ghost — the
  ledger updating itself. Chosen over teleport: it uses the machine's
  own grammar and gives fanTop a real job. Wind-blown was Roger's
  leaning too.
- Overlay: `#flight` canvas (fixed, pointer-events none, z-10) is the
  delivery layer above the card; `earned` Set = live ledger (seeded
  by ?won, grown by deliveries).

## Flag migration — CONCLUDED (commit after the fixes)
- Teleport departure replaces the fan-blown handoff (Roger: "a bit
  disjointed, can't see an easy way of smoothing"). Flag parks at
  summit → ~1.2s beat → shimmers away in rising glitter motes
  (seeded per-mote, twinkling 4-point stars) → postMessage →
  overlay materialises the pennant in its bunting slot amid
  converging sparkles, ledger ghost fills. No fanTop dependency
  needed for departure anymore.
- Man's status dot removed — plate alone says "button".
- The flag-pole overlay round is done: bunting ledger + working
  daylight machine + man-as-GO + summit stop + glitter delivery.
  Next session's candidates: wire ?won→machine (which FLAG_T,
  which parts pre-placed), wreck-recovery semantics, one-engine
  flagpole.js extraction, the awarded-piece fanfare handoff.

## 12:48 — review fixes: ground line + beam transport
- Tray overlap: the ground line is now the tray's top edge, and the
  pulley heights are fractions of the machine space above the tray —
  pole and fan stand land on the line instead of disappearing beneath
  the shelf.
- Beam transport, Roger's "beam me up Scotty" idea: `flagpole` posts
  `flag-beam-start` as the summit shimmer begins, so the bunting slot
  sparkles and materialises its pennant while the pole flag twinkles
  and fades — both ends of one transport visible together. The later
  `flag-flown` message remains as completion/fallback.
- Mock ledger default changed to `?won=2,5` (10 no longer pre-earned):
  the machine's default FLAG_T is 10, so its target slot must begin
  empty for the transfer to read.
- Verified by headless Chrome stills at 0.8/1.45/1.9/2.5/3.3s:
  co-existing source and destination sparkles, destination formed as
  the source faded; extracted scripts pass `node --check`.

## 13:17 — visible-transport audition (Roger: "lets give it a whirl")
- Roger judged the beam/matter-transference handoff unclear for a
  six-year-old. Replacement direction: a growing field of flags on
  poles in the upper-left middle distance, with visible transport
  instead of disappearance. Overlay role clarified: a quiet container
  for the record and new machine parts — a reference point available
  to look at, not something interfering with the main activities.
- `flag-overlay` is now only the container frame around one continuous
  flagpole scene; bunting and beam-handoff code removed. It passes
  `record=1` plus `won` into `flagpole`.
- Record mode seeds a middle-distance meadow of small flagpoles
  (`?won=2,5` by default) and leaves a bare ground patch at the active
  table's empty slot.
- Transport first pass: after a 2s summit pause, pole/cord/pulleys/
  windmill/fluttering flag travel visibly for about 3s, shrinking into
  the field (about one third at the front row). A small socket remains
  at the original base. The two fans stay in the foreground as machine
  parts rather than shrinking into floating clutter. Input is locked
  once transport starts in this audition.
- Verified by headless Chrome stills in desktop and portrait sizes;
  extracted scripts pass `node --check`. Open for Roger's review:
  meadow shape is still first-pass; miniature numerals are small; the
  active planting keeps pulleys/windmill while seeded record flags are
  plain poles, so the exact constituents of a planted record need a
  design decision.

## 14:12 — flowers, machinery, trains, and the skier equations
- Preservation before any radical reward redesign: tag
  `archive/visible-flagpole-transport-2026-12-06` points at `5e4c18d`.
- Roger's developmental concern: not all seven-year-olds meet machines
  at the same level, so machinery should not be the price of entry.
  Flowers/pots/compost/water need no extra mechanical literacy; the
  flagpoles can be kept for fractions or long division later. Roger
  also came clean about loving the original Incredible Machine — the
  machinery is not abandoned, but recast as encouragement to think
  about the mechanical world rather than pure entertainment.
- Train thought, not yet flesh: parcels/questions/answers may be the
  same grammar in different clothes, but route choice adds a planning
  layer. First response: keep matching and ordering as separate
  phases; a train routed to collect answers in ascending/descending
  order is about sequence, not merely correctness.
- Skier formal-equation audition built behind `?eq=1`: member gates
  carry equations such as `7×3` with empty answer sockets; the twelve
  table numerals live in a bottom bank and drag onto sockets. Once
  every socket is filled, the skier/GO pennant becomes active. The
  run is the marking: a wrong assignment sends him into a nearby
  snowdrift, close enough that question and consequence share a view.
- Correction grammar first pass: the wrong numeral stays visibly
  attached; dragging another numeral onto the socket swaps/returns
  objects rather than erasing them. When the correct numeral lands on
  the failed gate, the gate pops, the skier visibly returns to the
  path, and the run resumes from that gate. Failure no longer resets
  itself in equation mode; it waits for repair. Pointer and raw-touch
  drag paths both handled.
- Verified statically (`node --check` on the extracted script) and by
  CDP-driven Chrome: a correct drag lands in the first socket; the
  seeded wrong run reaches `hold` at failed gate 0; dragging the
  correct 7 from the second gate onto the first starts `recover`; a
  fully correct run reaches the bottom drift.
- Open design reservations: the bank currently contains exactly the
  twelve correct numerals, so one wrong placement necessarily displaces
  the right numeral onto another wrong gate. That makes correction a
  genuine rearrangement problem but may be laborious across a long
  mountain. Decoy numerals, duplicates, fewer questions per run, or a
  guided way to fetch the distant correct numeral are all unresolved.

## 14:14 — Hansel and Gretel path-memory thread
- Roger's idea: Hansel and Gretel marking their path first with
  pebbles, then breadcrumbs eaten by birds — a path laid out,
  temporarily visible, then vanishing so the return/reconstruction is
  made with fewer clues. Approved as a strong memory/fading-clue
  mechanic, with one caution: the birds introduce external agency, so
  the loss must feel like part of the world's story rather than the
  game arbitrarily removing help.
- Roger's self-reading of the slalom: impatience to test the thing
  just built — model plane, compiled code, skier launched at the
  answer gates. The anticipation of the test is part of the reward,
  not merely the correctness itself.

## 14:35 — skier equations, second audition (Roger: "Prototype away")
- Roger judged dragging answers across the mountain tedious and
  laborious — a backward step for keyboardless, mouseless learning —
  but saw no obvious alternative. Agreed diagnosis: the drag itself
  was less the problem than the scale (twelve gates, long mountain,
  exact twelve-numeral bank).
- Second audition now in `?eq=1`: five question gates only, in
  deliberately out-of-sequence multiplicand order; ten bank numerals
  comprise the five correct answers plus spare table numerals and
  near-miss decoys.
- Dragging removed. Tap a bank numeral to pick it up (it lifts and
  pulses amber), tap an empty socket to place it. Tap a placed numeral
  to remove it; it glides back to the bank. No swapping gestures.
- Correction is now Roger's two-stage grammar: removing the wrong
  numeral lifts the skier out of the drift but leaves him off the
  path; placing the correct numeral visibly returns him to the path
  and resumes the run.
- Verified statically and through CDP taps: tap-select/tap-place works;
  seeded wrong run reaches hold; tapping the bad numeral sets the
  rescued state; tapping the correct bank numeral then the empty socket
  starts recovery; a correct five-gate run reaches the bottom drift.
- Still open: the skier can overlap the question banner during the
  walk-back; the equation typography is small; five gates spread over
  the whole mountain still require scrolling, though much less labour
  than the twelve-gate drag version.

## 14:56 — active-question skier: five taps, no required scrolling
- Roger's feedback: tap was not yet significantly better than drag.
  His simplification: highlight the current question and advance the
  screen when it is answered, so filling five questions takes five
  taps and no user scrolling. Agreed cost: more quiz-like because the
  machine chooses the order, though the skier's run remains the
  embodied marking and the child may tap another question to choose it.
- Implemented: the amber-ringed gate is the implicit target; tapping a
  bank numeral sends it visibly flying there. After it lands, the
  camera glides to the next empty question. Tapping another question
  makes it active. Correction is reduced to two taps: tap the bad
  placed numeral away, then tap the correct bank numeral.
- Verified through CDP: one tap fills gate 1 and advances the active
  gate/camera; seeded wrong run reaches the drift; tapping the bad
  socket rescues; one correct bank tap starts recovery; no console
  exceptions.
- Roger also logged two adjacent ideas: snooker — question on object
  ball, answer to cue ball, correct combination animates a pot, wrong
  combination could rattle in the jaws; and a two-leg ski run so five
  questions per leg can test more of the table without returning to
  the cumbersome twelve-gate form.

## 15:08 — first flowers/meadow audition
- Roger asked whether there was enough to implement flowers without
  further clarification; answer was yes for a first exploratory version.
  `flowers.html` is that audition, deliberately direct-url only for now.
- Implemented sequence: tap compost → compost visibly flies into the
  pot; tap seed → seed visibly flies in; tap watering can → droplets
  fall and a shoot grows; tap five loose petals one at a time → each
  visibly attaches; the completed flower pulses; tap it → it lifts out
  of the pot; choose a glowing soil spot → the whole flower visibly
  travels and is planted in the meadow.
- Design choices made where Roger left latitude: five petals per
  flower; petals use table colours and may therefore represent mixed
  achievements; the centre is a seed/heart rather than a numeral;
  compost, seed and water are always available rather than earned;
  meadow positions sit in loose curved receding rows, neither golf
  green nor formal United Nations row.
- Planted flowers persist in `localStorage` on that device as a first
  cumulative record. This is not shared between desktop and iPad.
- Verified through CDP: compost, seed, watering, five petal flights,
  completion, lifting, choosing a meadow spot, planting, persistence
  count, and reset to a fresh pot; no console exceptions.
- Honest reservations: the compost bag still risks reading as a small
  brown pot; five petals are schematic rather than daisy-like; distant
  flowers are necessarily small; petals are simply present as audition
  stand-ins rather than earned by real activities; the meadow is empty
  and plain until a record accumulates.

## 15:18 — skier finishing flourish
- Roger called the flowers audition delightful and, while looking at
  the slalom, questioned the successful ending: hitting a snowdrift is
  a poor reward. His alternative: a braking turn with loose snow, then
  hands — and perhaps ski-poles — in the air as a victory salute.
- Implemented for successful runs in both slalom modes: the course end
  is now a finish rather than a drift; the skier brakes in the last
  stretch, turns his skis across the line, throws loose snow sideways,
  stops, and raises both arms with poles. The bottom mound is now
  treated visually as a finish rise or stopping place, not a burial
  drift.
- Verified statically and through a complete correct equation run:
  braking began near the finish, speed decayed to rest, hold showed
  the salute, then the game returned to planning. A diagnostic still
  confirms the horizontal skis and raised poles read clearly.
- Small remaining question: the finish rise may still carry some of
  the old snowdrift association simply because the shape is unchanged;
  it may need a clearer finish-line language later.

## 15:35 — watering aim, longer braking, second-error repair
- Roger reported that the watering can's water missed the flowerpot,
  that the skier could brake for longer along the snow strip, and —
  importantly — that correcting a second slalom error did not set the
  skier moving again.
- Watering: the can is closer and droplets now have leftward velocity,
  so the stream arcs into the pot rather than falling beside it. Full
  flower sequence still passes.
- Braking: the finish brake now begins earlier and decelerates more
  gently, using most of the visible snow strip rather than a short stop.
- Second-error deadlock reproduced with the first two answers swapped.
  Two interacting causes: harvesting the needed numeral from another
  gate stole the active target, and a failure caused by an empty socket
  had no wrong numeral whose removal could raise the rescued flag.
- Fix: while correcting a failed run, the failed gate stays the
  implicit target even if numerals elsewhere are removed; if the failed
  socket is already empty, it is treated as past stage one, so placing
  the correct numeral starts recovery directly.
- Verified swapped-answer cascade: first failure corrected by freeing
  the right numeral from the second gate; second empty-socket failure
  corrected; recovery run resumed with no console exceptions.

## 18:42 — buds in the meadow, the ski run as ripener (Roger sleeping on it)
- Roger confirmed the slalom correction now works and that decoy
  numerals make a big difference; more thorough checking tomorrow.
- Petal colour: each petal should carry the colour of the table whose
  work earned it. The audition's mixed palette is only a stand-in.
- Roger is struggling with the growing metaphor versus manual petal
  assembly. Discussed option: nature grows stem/leaves/receptacle, the
  child attaches petals, the bud visibly becomes the centre. Roger
  fairly notes the botanical looseness and is sleeping on it.
- Roger's newer possibility, logged verbatim in substance: a flower
  sprouts in the meadow for each achievement; a number of flowers of a
  colour make the child eligible for a ski run; a successful run turns
  all flowers of that colour from buds to blooms. Uncompleted groups
  of different colours can accumulate at once — no monotonous
  single-table grind. Less building, more honest botany, and a more
  emphatic completion.
- Devin's assessment (offered, not settled): stronger than petal
  assembly. Botany becomes truthful; the ski run earns its keep as the
  test whose success ripens a colour group; parallel groups allow
  ranging across tables. Costs: manual flower assembly disappears (but
  it was the source of the trouble) and the flowerpot/compost/water
  machinery probably retires. Two sharp edges: buds must not feel like
  withheld achievements (they are sleeping, not unearned — the run
  wakes rather than judges); mass blooming risks the beam problem, so
  bloom as a visible wave across the meadow, flower by flower.

## 18:56 — mass blooming, rain, fallen markers, two-tier celebration, banners
- Roger asked whether the beam concern means opposition to sudden
  complete success. Clarified: no — the concern is invisible cause,
  not suddenness. Blooming is what buds naturally do, so even a
  simultaneous mass bloom is honest botany; the wave was only an
  emphasis/anticipation suggestion. Choice is open.
- Roger toyed with rain or clouds over less successful blooms and saw
  the difficulties himself. Agreed fatal flaw: rain helps real plants
  grow, so weather-as-punishment inverts the metaphor and smuggles in
  penalty aesthetics. Unbloomed buds are contrast enough.
- Roger's idea: mistakes knock over the gate markers; after the run
  the skier returns to repair them. Devin: this gives the mountain a
  memory — the course records what happened. Corrected run finishes
  modestly (stop, no salute); righting fallen markers closes the loop
  physically after the numeral correction closed it mathematically.
  Caution: repair must not be compulsory labour — a fallen marker left
  standing is already honest information, not unfinished homework.
- Roger: a clean repaired run deserves muted celebration; a real
  first-time success earns jumping and arm-waving. Agreed — the
  contrast does the teaching and dodges the small-scale gesture
  problem: amplitude reads at any size, thumbs-up doesn't.
- Roger liked the original slalom banners with two supports each —
  a natural home for the equation — and wonders whether colour there
  can pave the way for a multi-table test later. Devin agrees: the
  equation IS the banner slung between two poles; banner cloth in the
  table's colour lets a mixed mountain carry coloured neighbourhoods
  (×3 banners, ×7 banners), numerals bank colour-coded to match. A
  tilted banner also reads damage better than a tilted stick.

## 19:15 — banners, fallen markers, repair return, two-tier celebration built
- Roger asked for the discussed skier work the same evening, plus a
  shallower incline (less vertical scrolling) and more irregular pole
  placement. Wreckage/debris on the sides explicitly omitted — Roger's
  own second thoughts: "I just got carried away".
- Built in `skier.html`:
  - Equation gates are now banners slung between two poles, cloth in
    the table's colour, sagging slightly; equation above, answer
    socket below. The banner is wider than the old panel, so the
    equation finally has a natural home.
  - A wrong answer knocks the banner over: it leans into the snow
    (dimmed) until repaired. Fallen state survives window resizes.
  - After a repaired round reaches the finish, the skier travels back
    up the mountain and rights each fallen banner in turn (bottom-most
    first), then celebrates quietly beside the last one — the physical
    repair closing the loop after the mathematical correction.
  - Two-tier celebration: first-time clean run = decaying jumps with
    both arms and poles up; any round that needed correction = quiet
    single-pole salute, standing still. Amplitude carries the message.
  - Slope compressed (SLOPE_LEN 4→3) and gate placement irregular:
    sides sometimes repeat, sway amplitude varies more, small vertical
    jitter — the line is less predictable.
- Verified by CDP harness: full swap-correction cascade — two banners
  fall, both righted by the repair journey, final pose quiet, zero
  console exceptions; clean run earns celebrate pose; screenshots
  confirm the fallen banner reads clearly beside the drift.
- Design note: celebration after repair happens beside the last
  righted banner, not back at the finish — simpler, and arguably
  honest: he stands by his repaired work.

## 19:41 — uninterrupted runs: the staged grammar Roger actually pictured
- Roger's feedback on the first build: he had pictured the run as
  UNINTERRUPTED — the only visible sign of error is the fallen marker.
  Repair is a separate process: replacing incorrect with correct IS
  the repair that rights the marker. Then a second complete run.
  The skier travelling up to right banners himself (the first build)
  conflated the two — removed after one evening's audition.
- Celebration ladder, per Roger: flawed run — no celebration (he
  offered "maybe a snowdrift end"; implemented as a plain stop-and-
  stand instead, because the fallen banners are information enough
  and a drift reads as blame — flagged for his verdict). Corrected
  clear run — muted celebration. First-time clear run — pull out all
  the stops, and this is the run that should bloom the meadow.
- Equations now multiplicand-first: 3×7, 1×7 — the table is the
  constant second operand, so the banner colour properly belongs to
  it. Roger's reasoning, agreed.
- Wordless staging problem (Roger openly unsure, asked for
  suggestions): implemented as the visible return — when the last
  correction lands, the skier poles back up the mountain to the start
  and the GO pennant pulses only on arrival. The journey is the
  staging.
- Implemented: the run never stops mid-course; banners fall as he
  passes wrong gates; correction targets lock onto the first untrue
  gate (harvest trap from the morning stays fixed); each true numeral
  rights its own marker the moment it lands; all-correct triggers the
  ascent automatically; second run is a fresh complete run.
- Deleted machinery: mid-run drift stops, the rescue/recovery glide,
  the repair journey. The flow is simpler and closer to the winter
  sport it dresses as.
- Verified end-to-end by harness: banner falls mid-run, flawed finish
  plain, removals and replacements right both markers, ascent, second
  run finishes quiet; first-time clean run still jumps. No console
  exceptions. Harness caution: taps during the camera's glide can miss
  — wait for the settle; children are slower than the harness anyway.

## 2026-12-07 09:20 — light mode: the week's programme begins
- Roger's overnight principles: flagpoles not flowers (simplicity);
  flags without machinery for now; the skier assessment is the final
  accolade confirming solid table knowledge; light colour all over in
  the Cuisenaire code. Today: light mode sorted, dark as an option,
  all screens following a single pattern in one file. Then flagpoles
  in the overlay, the task→flag flow, local guest/user logging,
  adaptivity, hints.
- Foundation already existed from the weekend: `palette.js` — light
  default, `?dark` keeps the night; Cuisenaire rods 1–10 with
  per-flag edge colour and numeral ink. The white solution Roger half
  remembered: pure white cloth + charcoal border — "honest white
  rather than dirtied off-white; the border carries the shape on pale
  sky" (commit 05275b8). Rod 7 was already dark grey, now lightened
  further to read clearly as grey. 11/12 use the rainbow formula in
  both modes (Roger: rods stop at ten).
- palette.js extended with a winter section (snow, tree, chip, tray,
  dash…); skier.html migrated as first consumer beyond the flag files:
  banners now gradient rod cloth with edge stroke, socket always a
  pale chip (an empty dark socket vanished into the black-7 cloth),
  trees dark green in daylight, bank/tray warm paper, chips white.
- Verified: light and dark plan stages, light dressing room, clean
  run completes with celebrate pose, zero console exceptions.
- Still unmigrated: the other activity screens (index, tilt, snake,
  honeycomb, patterns) — migration continues screen by screen.

## 2026-12-07 09:50 — one-line banners, difficulty-shaped course
Roger's refinements after seeing light mode:
- Banners now carry the whole formula on one conventional line —
  "3×7=" then the answer patch inline. The patch is a slightly lighter
  shade of the cloth (HSL arithmetic — every palette colour is an hsl
  string), no border, no dash; the patch alone is the invitation.
  EQ_FONT is a tunable for clarity. The active question's banner grows
  a little (ACTIVE_SC 1.18) about its socket, so the socket never
  moves under the finger.
- Dark mode 7 is now the rod's dark grey cloth with a light grey edge
  (Roger); other dark tables keep the drifted rainbow.
- Course variation: spacing jitter nearly doubled; turn amplitude now
  narrows as the multiplicand climbs — the harder the question, the
  tighter the turn (Roger's idea, physics willing).
- Found while verifying: the bank tray was alpha-blended in both
  modes, so banners passing behind it ghosted through as stray
  rectangles. Both trays now opaque — a shelf occludes.
- Verified: light/dark plan stages, clean run completes, zero console
  exceptions. palette.js cache-buster now ?v=4 everywhere.

## 2026-12-07 10:05 — compressed equation courses
Roger: the blank vertical sections can be much shallower — travel more
horizontal. iPad is the ideal device; iPhone will always be tight.
SLOPE_LEN_EQ = 2.3 (vs 3) compresses equation courses only; the run
still completes cleanly. Constraint noted: past a point the carve
becomes physically impossible rather than athletic — tuning, not
feasibility.

## 2026-12-07 10:25 — ×11 audition: width, focus, fallen emphasis
Roger's priorities: banner legibility on all devices first, error
visibility second.
- Banner geometry now dynamic: the patch is sized to the widest answer
  the table can produce (11×12=132 fits), poles spread wider than
  EQ_DX when the line needs room.
- Focus is a strong amber border on the cloth itself (pulsing),
  replacing the beige outer ring; the banner still enlarges.
- Fallen banners: rotation 0.62→0.95 rad, no alpha dimming, and a
  persistent amber edge — the error stays loud until repaired. Roger
  accepts an authentic flat collapse is illegible; this is the
  emphasis compromise.
- Course wider (ZIG 0.20→0.27, edge clamp 70→48) and segments 20%
  shorter (SLOPE_LEN_EQ 1.85). ×11 clean and wrong runs both verified;
  the fallen banner mid-run is unmistakable.
- PARKED: "moving rocks into course" — awaiting Roger's clarification
  (rocks as visual obstacles?).

## 2026-12-07 10:40 — rounding the banners
Roger: can the skier travel ROUND banners, with a more extreme lean?
Yes — passing through solid cloth was the weak spot. The routing line
now swings to the outside of each banner (away from centre, at the
extreme of the swing, clear of the poles by hw+16) and LEAN_K = 1.7
deepens the carve. Gate clamps now respect each banner's real width so
nothing hangs offscreen. Verified on ×11: clean run completes, the
carve around 11×11=121 reads as a proper slalom turn.

## 2026-12-07 10:50 — honest depth: behind before, in front after
Roger's layer rule: the skier rounds behind the cloth and owns the
foreground only after the turn. Implemented as a redraw pass: banners
whose base line is downhill of the skier (and within horizontal
overlap) draw over him. Arithmetic content is the focus, skiing the
smuggling — visual honesty is owed to the skiing, not its physics.

## 2026-12-07 10:58 — no cheating: a shoulder beside each banner
Roger caught the skier cutting inside the fourth banner — corner-cutting
steering. The routing line now carries two points per banner, a short
straight shoulder beside the cloth (y−18 to y+24), so even the cut
line stays honest. Layering confirmed good (Roger).

## 2026-12-07 11:05 — the honest-rounding measurement
Instrumented the run: sampled the skier's world positions every 40ms
and tested them against each banner's cloth rectangle. Verdict before
the fix: he cut through the cloth of banners 1, 2, 3 and 5 — entering
diagonally across the cloth top. Root cause is geometric: at
SLOPE_LEN_EQ 1.85 the banners stand ~73px apart vertically while the
cloth is 62px tall — 18px of free snow. No skier can round that.
Fix: strict side alternation in equation mode (no same-side pairs),
the shoulder extended above the cloth top (y − EQ_PH − 6), compression
relaxed to 2.3. After: zero cloth violations on all five banners,
clean run completes. Lesson recorded: compression and honest rounding
are in direct tension — the vertical budget per turn must exceed the
cloth height.

## 2026-12-07 11:15 — variety and honesty reconciled
Roger: the strict alternation lost the layout variety, and the
behind-the-banner layering had gone. Diagnosis: with the wide rounding
line the skier never overlapped the cloth at all — you cannot both
round far outside the poles AND disappear behind the banner. Tightened
the graze to hw+6 (the lean carries body parts behind the cloth edge
while the centre line stays honest) and restored random same-side
pairs — with a mirror pass that flips any same-side pair whose
vertical gap is under 130px, where honest rounding is impossible.
Measured after: zero cloth violations, run completes.
Roger's musing confirmed: layout variety is the same interest-curve
principle as snake puzzle in different clothes.

## 2026-12-07 11:20 — PARKED: perfecting the rounding moment
Roger: "there is still something to perfect here but please log as
something to return to — a comparatively small matter taking too much
time." Open refinement: the behind-the-banner glimpse during rounding
— balance of graze offset, body width, lean depth. Do NOT sink more
time now; revisit when the overlay/flow work has landed.

## 2026-12-07 11:30 — progress-flags mockup
Roger moved on to the progress overlay: mock a screen of eleven
flagpoles. progress-flags.html — plain poles in table order along a
gentle rise, simple rectangular colour-coded flags, progress as
height: bare pole = unstarted, half-mast = under way, top = confirmed.
The golf-course lesson applied: order along the rise, not scatter.
?full=2,3,4&half=5 auditions states. Numerals ride the cloth small at
the hoist. Awaiting Roger's eye before any wiring to real progress.

## 2026-12-07 11:35 — overlay design: discouragement and half-mast
Roger: neutral ground preferred over snow — noted, NOT urgent, leave
as a note. What matters more: avoiding discouragement in those
starting the tables journey, and establishing the significance of
half-mast. (Design discussion open — see thread.)

## 2026-12-07 11:45 — the agreed overlay grammar
Roger confirmed: flagpoles APPEAR on demand after a table's first use
(never a field of bare poles measuring what you haven't done), and
flag height is "a thermometer dressed up" — work raises it a notch,
the summit is the accolade. progress-flags.html implements this: mock
story ?h=2:1,3:.65,4:.3,5:.06; tapping a pole raises its flag a notch
to feel the grammar; heights ease upward on load. Half-mast as
mourning-protocol dissolved: a flag partway up is rising, not lowered.

## 2026-12-07 11:58 — the curtain call
Roger's image: a theatre curtain call — the newcomer skips in
front-centre, takes a bow, then joins the company arc while the others
make room. Implemented in progress-flags.html: company stands in order
of ARRIVAL (my preference, Roger deferred — "with your preferences"),
evenly spaced closing ranks. Ceremony: fade-in front-centre, two nods
of a bow, glide to the end of the line while the company eases along.
Prominence is an EVENT, not geography — tiers rejected (a back row is
a permanent demotion; the bow is a moment). Tap a pole to raise its
flag a notch; tap elsewhere for the next arrival. School order stays
in the suggest vocabulary, not the geography.

## 2026-12-07 12:10 — simpler: reveal then numerical insertion
Roger, gently: "please don't be offended but I prefer simple" — the
bow is gone. The ceremony is now: gradual front-centre reveal, then a
glide to take its place in NUMERICAL order as the company shuffles
aside. (Lesson for the notepad: audition elaborations before building
them; simple first passes.)

## 2026-12-07 12:35 — snake puzzle migration, first pass
Roger steered to snake puzzle next. Scale finding: the snake itself is
drawn by shared anim.js/snake.js with their own hue arithmetic — the
pivotal migration of the family. First pass committed: palette.js
included; page chrome (background, prompt ink, blank sockets, ghost
numerals) migrated; tableColour delegates — legacy rainbow EXACT in
dark, rod cloth colour in light. Verified: choose screen renders
correctly in both modes (the head is rainbow-hued in both for now —
stationHead in anim.js computes its own hue; migrating that is the
deep pass). Board gameplay not yet visually verified in light.

## 2026-12-07 12:50 — the rods reach the snake engine
Deep pass: anim.js tblShade helper — dark (and palette-less pages)
byte-identical rainbow; daylight heads shade from the rod cloth.
Numeral ink now rod-aware in light (white numerals would vanish on
white/yellow cloth). Gotcha worth recording: snake-puzzle's own
tableColour() function declaration OVERWRITES window.tableColour —
palette.js now also exposes PAL.tableColour, and shared code must
read that. The swallowed-rAF try/catch hid the resulting per-frame
exception, costing a debugging detour: a blank light screen with a
clean console.

## 2026-12-07 13:05 — spawn ink bug found by measurement
Pixel-sampling the canvas settled what staring couldn't: the piece in
hand's numeral rendered rod-1's dark ink on red cloth. Cause:
spawned.sn is -1 (truthy) in single-table mode, so the ink ternary
read table2 — undefined — and PAL.tableColour(NaN) clamps to rod 1.
The fill never hit it (its ownership logic is structured). Ink now
mirrors the fill exactly. Board verified rendering: rods, dashed
blanks, white numerals, in both modes.

## 2026-12-07 13:15 — front door, superficial colour pass
Roger qualified the index migration: colours only, animations left.
palette.js now emits every PAL key as a CSS custom property
(--pal-<key>) on the root — the pattern for all DOM pages (intro,
rationale, help, feedback when their turn comes). Generic chrome keys
added to both modes: inkMid, surf/surfEdge/surfHi, veil, headChip,
litEdge/litGlow, bookBg/bookEdge, tipEdge — dark values are index's
exact legacy literals. index.html migrated; demo iframes still show
night games inside (the unmigrated activities) — expected, they pale
as each game migrates.

## 2026-12-07 13:25 — tilt snake migrated
Colour-only pass: palette included, chip surfaces and ink read PAL
keys, segments/head shade from rod cloth in daylight, rail rings in
the head's own cloth colour. Blue target ring and amber flash kept in
both modes — semantic accents, not chrome. quietBtn/targetFill keys
added to palette. Verified both modes with the self-playing demo.

## 2026-12-07 13:35 — patterns migrated
The ?rods option of 2026-11-19 was the prefiguring — daylight now
wears palette rods by default (the local CUISIN table stays for
dark's ?rods exactly). Wedge blending needs numeric RGB, so rgbOf()
parses colour strings through a scratch canvas. Claimed-cell
numerals: white fill + dark outline in light (they straddle pale and
cloth halves); the dimming veils fade toward page colour in both
modes rather than always to black.

## 2026-12-07 13:45 — hex games migrated; all six activities daylight
Tables Twist and Honeycomb onto the palette. Honeycomb's lens
inversion is mode-adapted: dark inverts members to black-on-white,
daylight inverts to pale-on-dark (the same grammar, the board being
pale). Open question for Roger's eye: found-cell numerals on pale
rods (lime ×3, yellow ×5) — coded to use rod ink, but verify on a
real device whether they render dark as intended.

## 2026-12-07 14:00 — the delivery flight (logged, awaiting recording)
Roger's idea, discussed not coded: a completed tilt snake travels up
to a progress-flag button and the button briefly takes the table's
colour — completion visibly *registers* somewhere. Agreed, in order:
(1) the departure is redirected rather than added — the built entity
carries itself to the record; (2) but no flag button exists in the
activities yet, so this is really the first stitch of the flow wiring;
(3) it means nothing until the record is real — guest file first,
button + delivery flight second. Fewer celebrations overall is better,
per Roger's testing.

## 2026-12-07 14:50 — nav housekeeping
The triangular pennant is retired (the golf read): the progress icon
is now a miniature of the real grammar — rectangular cloth on a
sawn-off pole, neutral green until the record exists to colour it.
Repointed to progress-flags.html. The snake menu glyph stays — a
burger is no more legible to a child and costs the family its
character; Roger agreed.

## 2026-12-07 evening — the recording design, aired and clarified
The guest record shape agreed in discussion (no code yet): per-table
runs/clear/last/decoys (levels, not boolean — near-miss distractors
earn their place as fluency deepens) plus per-fact rolling medians
(intervals capped ~20s) for blind-spot detection. Principles:
- clear = zero hints AND zero refusals; the flag rises on clear alone
- fluency self-referenced (child vs own median), never a clock
- measurement is within-activity only; cross-activity comparison is
  the skier's job (nearest pure recall) — no currency conversion
- distortions are systematic (tilt dexterity, honeycomb lamp), so
  internal comparisons survive them; the stakes forgive imprecision
  since adaptivity only ever offers more practice, never judgement
- per-activity exceptions: patterns out of scope (exploration),
  tilt-ball out (factors), tilt snake may lack true refusals,
  honeycomb lens IS the hint signal, multi-table rounds credit
  clear per table
Build order agreed: writes first (invisible), overlay reading second,
adaptivity last. Roger signs off hoping for flags flying tomorrow.

## 2026-12-08 02:30 — the record becomes real (Roger couldn't sleep)
Roger green-lit implementation: collect data, report on flags,
discover issues through use. Built before dawn:
- guest.js (v1): localStorage uw_guest — per-table avail/runs/clear/
  last/decoys + per-fact rolling medians (true median over a 7-reading
  window, capped at CAP_MS 20s). Tunables at top: CLEARS_FOR_TOP 5,
  CAP_MS, MIN_READINGS 4, THREE_ACTIVE 3.
- Writes wired: snake-puzzle (fact per piece carried home, refusals
  per piece in hand, clear = zero refusals), tilt-snake (fact per
  collection timed since last collect; wrong-numeral contacts ARE
  refusals — the flash-recoil; clear = misses 0), honeycomb (fact per
  found cell per member table; wrong taps refusals; first lens use is
  THE user-invoked hint and breaks clear), tables-twist (fact per
  accepted tap per table; a refusal charged to every table still
  incomplete — the tap is evidence about the whole board).
- Multi-table rounds credit clear per table; per-table untangling of
  shared rounds is refinement noted for later.
- progress-flags.html is now REAL: poles for tables with runs>0 only
  ("appear on demand after first use"), numerical order, heights ease
  up on arrival; fresh guests see one quiet line. ?demo keeps the old
  curtain-call mock for reference.
- Three-table restriction live in tilt-snake rail + snake-puzzle
  stations/chips: offer = active three + topped graduates (unlocking
  never blocks). Honeycomb/twist keep freedom per Roger but record.
- NOT built: skier-test trigger at summit, adaptive hints, delivery
  flight, tilt-ball restriction (factors game — awaiting Roger's word).
- Known tension for use-testing: duo partners outside the three lose
  to the restriction — duos may become scarce.

## 2026-12-08 04:00 — pacing design agreed in principle (no code yet)
The dawn dialogue settled the adaptive-pacing frame:
- ONE adaptive path length per activity, evidence-driven, invisible:
  fast-track and extended-path are the same mechanism — shortened by
  fluency evidence, stretched by struggle evidence, modest default.
- Evidence currency shared across activities: clear rounds, per-fact
  fluency (self-referenced medians), refusal patterns.
- KEY RESOLUTION of the visible-retreat tension (Roger): count
  constant, challenge travels in placement. Fewer consecutive blanks
  at the same total is subtler support — nothing reads as backwards.
  The ladder already encodes the axes separately (gaps/big/run).
- Stretching preferably happens between tables/sessions, not as a
  visible retreat within a run.
- The ladder's original intent (Roger's context): it was a fast lane
  toward the NEXT snake and the duo stage, not an eight-step plod —
  the interesting country is two snakes.
- NEXT: Devin drafts the per-activity levels-and-evidence scheme for
  Roger's red pen BEFORE any code.
Also fixed overnight: tilt fact intervals measured after restamping
(every reading 0, silently discarded — caught by the new uw-record
viewer on its first outing); rotate-back overlay now self-heals
(live dims + periodic recheck — DuckDuckGo iPad drops the events).
Stale-tab lesson: an already-open game tab writes nothing after a
push — hard-reload once. uw-record.html is the adult window.
