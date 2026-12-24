# Session notes — 2026-12-24

## 13:50 — Tilt Ball Lab observations — REQUIRES THOUGHT AND ACTION

Roger has been playing `tiltball-lab` in the seven-face arrangement at
`face=40`, and logged three observations. These are now marked as the
basis of significant later changes; no code change has been made yet.

1. **The number ball appears to slide as well as roll.** At speed the
   printed number is rotated by distance travelled divided by ball
   radius, so it is roll-like. But the ball is not a rigid-body
   simulation: steering sets velocity directly and rotation is drawn
   afterwards. At low speed or rest the number deliberately eases back
   round to face the viewer so it remains readable. That presenting
   rotation is physical cheating and is probably what reads as sliding.
2. **Number selection is not simply random.** Each rack is random only
   inside quotas: every available head is represented where possible;
   remaining places are random; multi-home numbers are rationed; and a
   multi-home number is bucketed to its deepest head for coverage even
   though any fitting head still accepts it in play. In the seven this
   makes repetition structural: the 2-head's coverage bucket is only
   `2` and `22`, and the 3-head's only `3`, `15` and `33`.
3. **Head values and positions are fixed by hand in the arrangement.**
   The seven uses heads `2,3,4,5,6,7,9`; they are not adaptive and do
   not move between rounds. Layout: 7 and 9 on the top pair, 4 and 6 in
   the middle pair, and 2 / 3 / 5 across the lower row. Geography is
   part of the composed question being auditioned.

Roger's judgement after the explanation: “That's clear and will form
The basis of same significant changes later.” His instruction was to log
it with a **“requires thought and action”** note.

Persona context for forthcoming data analysis: the iPhone 8 is Roger's
able-user control device; the iPad is his pretend “normal” learner. The
iPhone's small screen should be treated as motor/touch noise, especially
in tilt games, not automatically as learning evidence.
