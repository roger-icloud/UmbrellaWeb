# Session notes — 2026-12-04

A morning's rework of `2-flag.html` into the first outing of the
flagpole ladder, plus two infrastructure changes. Everything still on
`mix-demo`, unpublished.

## Infrastructure

- **Gate bypass for LAN** (`gate.js`, uncommitted until now): any
  non-public host is admitted — localhost, private IP ranges, `.local`,
  `file://`. `?gate=strict` forces the curtain locally; `?gate=bye`
  still re-curtains. All 35 pages bumped to `gate.js?v=3`. iPad URL:
  `http://<mac-ip>:8000/2-flag.html`, no `?mika` needed. `serve-web`
  on PATH restarts the python server.
- **Latent defect fixed in all four flag files**: `resize()` was never
  called at startup — pages relied on a resize event arriving, which
  headless Chrome doesn't send (black render). Now called once before
  the frame loop in 2-, 3-, 9-, 10-flag.

## The new ×2 outing (Roger steered every detail)

- Machine arrives **built**: big wheel pre-mounted (`PULLEY_R=44`,
  strictly vertical weight descent), halyard pre-reeved. Tray holds
  only **flag** and **weight**; weight latches high (child stores the
  energy). The old five-part build is preserved in git for a later table.
- **The green man** is the control: lives in the tray far left, always
  green (`#5df2bb`), standing when the machine holds, running while it
  moves, mirrored + backwards stride on rewind. No stop — Roger removed
  it. Drawn LAST so the shelf fill doesn't veil him.
- **Rope wrap** is honest: flag-side leg rises along the pole face,
  catches the lower-left rim, wraps ~265° — no diagonal chord.
- **Wind**: 🌬️ face (88px, mirrored to blow left) at parked-flag
  height, exhales horizontal **condensation curls** — open spirals
  that swell taller than wide, fade to nothing near the pole, ride a
  gust envelope. **Fades up only after the sun has risen** — a second
  surprise after success; the flagless disaster earns no sun and no
  wind. (Roger called the breath "superb".)
- **The disaster**: weight falls without the flag — rope pays over the
  wheel, then the whole strand lets go and **descends**: top end
  visibly drops away from the pulley (marked tip), ropeless gap grows,
  rope gathers into a spread-out tangle at the bottom. Straight
  diagrammatic strand, per Roger.
- **Irreversible** — the green man refuses to rewind a tangle.
  Recovery currently = planting the flag re-rigs the machine (Roger:
  "not quite what I intended but don't change yet" — awaiting his call).
- **Tinkering**: any placed part taps back off when the machine is
  stationary, glides home. Taking the **flag while the weight hangs
  drops the weight** — the flag was the rope's anchor. Removing the
  weight is benign (rope cleated, end dangles where left).
- **Anchor cues redone**: no pulsing circles at rest — a soft white
  halo fades up at the part's home spot only while it's in hand.
- **Sun**: stays up on rewind (the day's ledger; rewind is re-cocking,
  not regret). Numeral `markK` fades — it marks "flag is up now".

## Decisions recorded / open

- **Wreck recovery semantics — OPEN.** Options aired: keep flag-plant
  re-rig; terminal until reload; flag plants but stands uselessly in
  the wreckage ("too late"). Roger's instinct: the failure should not
  be reversible (Cargo lesson — the disaster is the best bit).
- **One engine, not one page per flag** — Devin's stated preference,
  Roger heard it: `flag.html` + shared `flagpole.js`, machines as a
  config table (power source, threading, rung, tunables). Numeral
  already parametric via `?t=`. Extract 2-flag's build once refined.
- **Refinement queue**: placing prompts need refinement; failed-hoist
  revision queued behind the wreck-recovery call.
- **Curriculum ladder** (still not journaled into THREADS):
  operate → assemble → route/choose; power sources as a parallel axis
  (weight → bird → donkey → person → melting ice).
- Diagnostics: `?flag`, `?run`, `?tangle`, `?tangle=mid`, `?tangle=end`.
