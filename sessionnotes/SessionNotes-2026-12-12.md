# SessionNotes — 2026-12-12 (the rewrite begins)

The day after the steering revert. Roger greenlit the rewrite last
evening; today it began, under the constitution agreed overnight:
new files alongside the old, additions only when their absence is
felt, one stone at a time, self-tested before shipping, critical
questioning from both sides.

## What was built — the three siblings

Three clean, uncontaminated snakes, each a single-file page:

- **simple-snake.html** — the museum original, made a tables snake
  (multiples of a chosen table, chips locked mid-round, ?t=N). "it was
  my prototype... tables was always the aim" (Roger). Scaling law: all
  sizes specified at a 600px reference board, proportional everywhere —
  phone smaller, never denser; speed constant in board-widths/sec.
  Balls +20% diameter for phone legibility. Joystick-only steering.
- **touch-snake.html** — touch-only. The ring experiment: direction
  reads head-to-finger so the finger works beside the head (hands are
  not transparent — but note Roger's correction: touch minimises
  occlusion, never eliminates it; only off-board controls solve it).
  Evolved through the day: speed ramp → positional chase (GLUE_MS 90,
  CHASE_MAX 3.0 boards/sec — the puzzle-drag feel, Roger's explicit
  ask) → time-based finger smoothing TOUCH_TAU_MS 40 for iPad jerkiness.
  Version tag beside title (Roger's idea — captures self-label, and
  double-duty as a Cloudflare freshness test).
- **gyro-snake.html** — tilt-only. Direction downhill, speed
  proportional to lean, TILT_DEAD_DEG 4 / FULL_TILT_DEG 25 / TILT_MAX
  0.9. Neutral zero captured at the permission tap. iOS permission gate
  (mandatory user gesture).

## The orientation rule — family standard

Each game declares its orientation (portrait for the snakes); rotating
a handheld mid-game pauses behind a polite overlay rather than
re-fitting. Dissolves the whole defect family (bunching, stale sizes,
miscalibration) rather than fixing each. Roger's bunch-solve. Honest
residue: desktop window-resize mid-game can still bunch — noted, not
scheduled. Landscape as a chosen orientation remains a live design
idea (wide board, joystick beside not beneath).

## Lessons earned today

- **Test fidelity** (the expensive one): the gyro zeros bug — beta/gamma
  live on deviceorientation, not devicemotion — survived two "passing"
  self-tests because the fake events carried the properties I expected
  rather than the API's reality. A test that confirms your assumptions
  certifies the bug. Rule: scripted input built from spec shapes.
- iOS caches motion permission per site permanently; a cached denial
  means no dialog ever reappears (remedy: quit Safari fully or clear
  Website Data). The Settings › Motion & Orientation toggle is
  older-generation iOS lore — gone in modern versions; don't cite it.
- DeviceMotionEvent carries acceleration, never angles. Orientation
  events carry the angles.
- Head/ball ratio: raising ball radius without the head changed the
  ratio 0.75 → 0.625 — Roger's eye caught it as "the head doesn't
  scale". Deferred deliberately: other head changes coming.

## Open threads forward

- Integration: one snake with three modes + two orientations, publishable
  stand-alone later by simple extraction — Roger's stated ambition.
  Develop within the umbrella, split off what is needed later.
- Roger's test-then-add-back plan: hints, recording, features re-earned
  one at a time — consistent feel across the board, simpler code.
- Logged idea: open-mouth stripping — snake travels through a tilt-ball
  mouth, loses all multiples of that mouth. Divisor-sieve made flesh.
- Sparse deal (fewer simultaneous balls) — Roger: adding balls in feels
  like "piling on the agony". Card in the deck.
- Pencil steering — hover detection, fine point, less occlusion. Noted.
- Residual iPad unsmoothness at full chase speed = display quantization;
  Roger at "looking for it" levels — settled in the hand for now.
