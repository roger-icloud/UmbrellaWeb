# Session notes — 2026-12-01 (continuation of the evening session)

## Where we left it

Flagpole programme advanced a full day. Two working machines live in the
repo, unpublished, awaiting iPad verdicts:

- `10-flag.html` — simplest machine (Roger's spec): flag, weight,
  halyard. Pulley pre-mounted at the summit, enlarged so the weight's
  cord hangs truly vertical. Reeve by taps: coil → end → wheel → other
  end. Tap weight → falls, flag rises, ×10 numeral blooms. Flag parks
  BELOW the pulley rim (honest: infinite force to reach flush — Roger
  spotted it, the fix was a named PARK_DROP).
- `2-flag.html` — the full five-part machine, saved for the ×2 table,
  numeral switched to 2 in ×2 purple. `?t=` diagnostic preserved.

Physics polish applied to BOTH files (one voice): cord wraps the wheel
rim in a true arc; the wheel turns driven by cord travel (distance /
radius — an amber rim stud makes spin legible, spokes alone can't show
it); the flag parks below the rim, leaving a visible free rope segment
at all times.

Unified input (Roger: "both for all 3?") — drag AND tap-carry for every
part. Tap picks up (green ring), tap drops; anchors pulse, amber refuses.
While carrying the halyard, its free end stretches to the mouse pointer
(TIM-style); on touch it dangles and sways between taps. One carried item
at a time — pick up a second and the first goes home.

## The arranged mistake (10-flag, direct-connect)

After the first halyard end, BOTH the pulley and the other end pulse.
Flag-to-weight direct works — the cord is too long for the shortcut, so
the machine RUNS AND FAILS QUIETLY: refusal-in-outcome, a tier deeper
than amber refusal-in-action. The failed end-state, per Roger's physics:
the weight falls ALL the way to the floor, tips over (~83°), rope slumps
beside it — three beats: fall → tip → slump. Recovery: tap cord/flag
knot → rope in hand, weight rights itself and re-cocks to its peg.
`?direct` diagnostic renders the failed end-state.

## The morning sun (Roger's request, same day)

Both flagpoles now answer a true hoist with a sunrise: a golden sun
climbs out of the ground line at the left sky (`SUN_X` 0.14, tunables
block), settles at a low morning station, throws a warm wash over the
sky and a slow shimmer of rays. Latched — once up it stays up. The
arranged mistake earns NO dawn: the failed end-state keeps its dark
sky, one more quiet mark of "nothing lifted". Ground rect masks the
sun's submerged rim while rising. `?flag` stills show it fully risen.

## 3-flag — the bird machine (Roger's spec, same day)

`3-flag.html` built: flag, pulley, halyard, **bird**, **grain**.
The power source is a robin, not a weight — it perches where the
weight used to latch and flies down only for breakfast. Reeve
bird → wheel → flag (tap-reeve, 10-flag grammar), tap the bird,
it swoops to the seed, flag rises by exactly its descent — the
perch height is DERIVED so the drop equals the stroke (the rope's
length never lies). Arranged mistake preserved: direct flag→bird
still feeds the bird but never lifts the flag, and earns no sun.
Recovery is a return FLIGHT to the perch, not a lift — nicer than
the weight's re-cock. Sun rises on a true hoist, identical drawSun
block across all three files.

Roger's consistency direction (same session): the sun should rise
in ALL the flag machines, with room for variants — e.g. plants
growing and flowering, blooms bearing the numbers of tables
already acquired. A "major celebration" candidate for the
four-layer architecture.

Field review (Roger, same day): the seed heap "resembles the poo
emoji" — replaced with a **slice of bread** (crust outline, pale
crumb, two fallen crumbs; tray label "bread"). Flight made more
legible: bigger lighter leaf-shaped wing flapping in readable
up/down poses (~130ms each, not a sine blur), body bob rides the
beat, last quarter of the swoop is a wings-spread FLARE not a flap.
Bird now faces the bread the whole way down (dir mirror added to
drawBird). Latent defect found and fixed: peck pitch sign was
inverted — it was throwing its head UP to peck; now dips (-0.5).

## 9-flag — the donkey whim (Roger's spec, same day)

`9-flag.html` built — the most complex machine yet. Seven parts:
flag, pulley, halyard, weight, carrot ×3. The power source is a
donkey walking a **whim-gin** (the old horse-mill): rope reeves
flag → wheel → down to a capstan at the pole base → tied to the
donkey's collar; each turn of the ring wraps DRUM_R radians of rope
and the flag climbs — circular walk solves the cord-length problem
(a straight walk can't produce ~500px on a phone screen).
- **The gate**: portcullis in a fence-gap on the ring; the weight
  is a separate mini-rig — tap it, it falls 62px and lifts the gate
  by the same (conservation in miniature). Donkey halts at a shut
  gate, sees it open, carries on.
- **Carrots**: three parts, three anchor spots on the ring
  (CARROT_ANGS). Donkey eats each in circular order (EAT_MS pause,
  leaves a green stub), plods on momentum. A never-placed carrot
  breaks motivation — it stalls mid-hoist (refusal-in-outcome);
  place it and tap, it resumes. All placed → plods to flag-park.
- **The mistake**: direct flag→donkey, it walks and eats while the
  rope drags a lazy loop — flag never moves, no dawn.
- **Un-reeve**: the donkey backs around the ring unwinding the drum.
- Fence = ellipse (posts + 2 rails, gate arc cut out), donkey drawn
  behind front rail. Tunables: DRUM_R, RING/PEN radii, WALK_SPD,
  PLOD_TAIL, GATE_ANG. Defects found building it: drawWraps' inner
  beginPath severed the rope polyline (segments now stroked
  separately); gate halt only fired once (now lap-aware).

## Unsorted threads for next session

- Roger's todo: (1) adaptive + hints + per-visit progress record,
  (2) human-friendly refactor, (3) flagpole/photos progress page,
  (4) tests, (5) "when is a table learned" criteria. Suggested order
  given: 5 → 1 → 3 → 4-lite → 2. Roger chose flagpoles first.
- Eleven machines, escalating, one per table — decided. ×10 is the
  simplest END of the family; ×2 is the second build. Not yet decided:
  the middle nine.
- Roger is mulling a vehicle member of the family (bus/car/truck
  collecting objects) — see "how the skier works" below; the
  assemble→predict→test spine and the path-follower transfer directly.
- Publish checklist (curtain, sitemap, ?key-stripping bug, mix-demo
  merge question) — recorded in THREADS publish section.
- Privacy line on intro.html — awaiting Roger's rewording.
- ballCreased cleanup (tilt-snake-test) — cosmetic, noted.
- **Roger's own 9-flag design (Debussy session, evening)** — replace
  the whim/drum: a pulley at the pole BASE redirects the rope
  horizontally to the donkey's collar; carrots go OUTSIDE the pen,
  reachable only once the gate lifts — two mechanisms chained by
  the gate tap. Donkey wanders UP the screen pulling the halyard
  taut (necessary for rope payout, better theatre than laps).
  Base pulley pre-mounted scenery vs placeable part — Devin leans
  pre-mounted, Roger's call.
- **Two more animal power sources banked** (Roger, same evening,
  "remind me later"): a SOARING BIRD and a SWIMMING SWAN.

## How the skier works (Roger asked for the workings, for the vehicle idea)

Not off the cuff — the same spine as the flagpoles: **assemble → predict
→ test**. Dress the skier (dragged parts, amber refusals), tap gates in
table order to PLAN the line, tap the skier to RUN it — and the run is
faithful: it skis the plan literally, wrong gate included, then veers
off-piste into quiet deep snow. Twelve true gates earn the drift.

The trick that makes it robust and cheap: **the run is not physics, it
is path-following**. `planOutcome()` builds a polyline (start → tapped
gates → ending point), `segLens`/`pointAt` parametrise it by arc length,
and `stepRun` advances a distance along it each frame with a LOOKAHEAD
steering point for the carve lean. A line, a ruler, a bead — no forces,
no instability. The mountain is seeded RNG (`mulberry`) so the layout is
stable per table but looks authored. The camera follows the skier down a
SLOPE_LEN-screen world — "the scroll itself is the score".

Reusable skeleton for a bus/lorry: same stages, same tray-parts grammar,
same plan-then-run structure, same seeded world. Swap skier→vehicle,
gates→stops/chips, off-piste→dead end. All transferable.

## 9-flag rebuilt to Roger's design (evening)
The drum is gone. Now: flag → wheel → down to a fairlead pulley
pre-mounted at the pole base → straight out to the donkey's collar.
The pen has a portcullis gate on its left edge; the weight hangs on
a rig above it — tap, it falls, gate lifts, donkey walks out after
carrots placed on a track up a hillside (the wander needs ~500px of
rope, so it climbs; the hill was drawn in to put ground under it).
Trigger = the gate, no second tap. Flag parks where the rope's reach
ends (stroke bounded by the wander's payout — honest). Same failures:
direct reeve drags the rope, no flag, no dawn; missing carrot = the
donkey loses interest partway; un-reeve = it backs down the track,
flag descending. Verified headless ?flag/?direct.

## Mechanism bank (Roger, evening — "see how it multiplies")
- Gearing / block-and-tackle: pull long, lift little — the first
  machine where the rope's arithmetic is unfair. Fits a big table.
- Melting ice as a SLOW trigger (all machines so far are tap-fired):
  melt → a lake for the swan, or melt unbalances a pulley/seesaw →
  weight drops on a switch. The machine moves without the child.
- Drawbridges: a counterweight whose fall builds the road.
Selection principle floated back to Roger: each machine teaches ONE
new physical verb — pull, redirect, counterweight, release, gear,
melt. Animal/scenery/comedy are interchangeable; the verb isn't.

## Mechanism bank, second pour (Roger, evening — then a break)
- The donkey's incentive becomes FLOWERS: blooms on the hillside
  bearing the numerals of tables already conquered — closes the
  loop on "plants flowering with the numbers of other acquired
  tables" (his earlier consistency idea). Cross-page memory via
  earned state, not score.
- Ice melts AS A CONSEQUENCE OF THE SUN RISING — previous machines'
  suns partially thaw the next machine's trigger across visits.
  Cumulative celebration with no coins: the weather keeps the
  ledger. First mechanism with cross-page persistence.
(Roger's own note: "problem in selecting ideas is replacing
thinking up ideas" — the bank is growing faster than the machines.)

## 9-flag: free threading (Roger 2026-12-02)
Roger caught that the base wheel wasn't part of the threading — it
auto-wrapped, and the only mistake was flag>donkey. Now all FOUR
points are live taps in any order; every finished lacing is a real
machine:
  flag→top→base→donkey  the true hoist (sun, numeral)
  flag→top→donkey       wheel turns but donkey walks TOWARD it —
                        the rope sags into a big catenary, flag down
  flag→base→…→donkey    flag's leg goes through the fairlead first —
                        flag tugged into the base, donkey snags at
                        ~60px of payout, tethered (halt 'snagged')
  flag→donkey           goes taut mid-climb and the donkey TOWS the
                        flag off its base up the hill — no dawn.
Wheels must be mounted/flag planted to thread (amber refusal); an
end must start the lacing. Rope draws generic: legs + rim arcs, top
wheel always wraps its crown. ?thread=a,b,c diag exercises any
lacing; ?flag = canonical; ?direct redirects to the straight tie.
Donkey walks on ANY completed tie — it can't see the mistake.

## Design axiom — CAUSAL RIGOUR (Roger 2026-12-02, the point of the
## carrot discussion — quote: "The significance lies not in the
## carrots or the donkey's motivation but establishing a causal
## rigour to apply to all future machines")
Every visible effect must have a visible, traceable cause. In
9-flag every link is interrogable: tap → weight falls → gate lifts
→ donkey leaves (gate + carrots + rope) → rope pays out → flag
rises → sun. Nothing moves for decoration; nothing happens
"because the level succeeded". A child can point at any state and
ask why — the scene answers. Failures are causal chains that dead-
end legibly (slack rope, tethered donkey, towed flag), never a red
X. The child debugs the physics, not the verdict.
Rules for future machines: (1) triggers must be MECHANISMS —
weight opens gate, sun melts ice; if the cause isn't drawable it
isn't a cause. (2) the payoff is PRODUCED not awarded — the flag
rises because rope moved, not because the run succeeded.
Corollary: motivation counts as causation — a creature acts for a
reason the child can see (donkey walks only toward carrots; no
carrots ahead = it rests, that's the failure mode).
