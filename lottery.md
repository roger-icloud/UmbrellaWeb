# The Lottery — how adaptation allocates attention

A verbatim record of the exchanges (31 Dec 2026) in which the
adaptive mechanism got its picture. Roger's words preserved as
spoken; my replies abridged only where they wandered. Today's
settlements are appended at the end.

---

## Starting from the floor

**Roger:**
> w_full? after 6 pieces of evidence we give full weight to what?
> to emphasising that number fact? after 6 correct a fact is secure
> and vanishes its appearence is 0 times? A retest every now and
> again makes sense and Im struggling with jumping to a formula
> rather than introducing factors one at a time

**Devin:** Does a secure fact vanish? No — it floors at weight 1,
not 0. A fact that's never re-served can never demonstrate it's
*still* secure: the floor is the instrument that keeps evidence
fresh, not kindness to easy facts. And "full weight after 6" isn't
emphasis — it's *trust*: six flawed → full emphasis, six clean →
baseline. The threshold is about trust, not outcome.

The formula is really three separate decisions wearing one
expression:

1. **Need** — how much does this fact deserve extra serving?
   (flaw fraction)
2. **Trust** — how much should we believe the need reading?
   (touch count, ~6)
3. **Retest** — the floor below which a fact never drops.

## The gate — Roger's version wins on clarity

**Roger:**
> I'm getting bogged down. What if we make no adaptation until 6
> (or 5) results are known. For each table this will arrive for
> all 12 multiples at the same time. Then (just to put numbers on
> tunables) a 6/6 correct fact is relegated to appearing with a
> reduced frequency which is matched by an increased frequency for
> the 0/6 fact? After that we have to introduce some mathematical
> jiggery-pokery to fit in the complete range of know/unknown
> facts? Am I getting there? dont rush me!

**Devin:** Yes — and your version is cleaner than mine in one
respect: the gate. "Adaptation is off until we know something" is
easier to reason about than a fade. The matched transfer happens
*for free* in a fixed-slots dealer: puzzle serves exactly 12 seats
a round, so every extra draw a weak seat takes is one a strong
seat loses — the two movements are the same movement seen from
two ends. And for the range between, the simplest honest shape is
a straight line: boost proportional to the flawed fraction.

## The machinery in simple terms

**Roger:**
> It seems that when the 6 threshold is reached a whole new
> machinery kicks in to give prominence to less well known facts
> and reduce the frequency of the well established in the users
> mind. Can you explain how you envisage this being implemented
> in simple terms

**Devin:** The whole machinery is **counters plus a raffle**:

- **The counters.** Every cell keeps two running tallies from the
  diary: clean touches and flawed ones (last 10). No judgements
  stored — just counts rebuilt on demand.
- **The gate.** Under 6 touches a cell is "unknown" — treated as
  ordinary, holding the standard allotment of tickets. On its
  sixth touch the verdict is trusted and the ticket count is set
  by the record: mostly flawed → many tickets; all clean → a few.
- **The raffle.** A puzzle round needs 12 blanks across three
  poses. Each blank is drawn like a raffle: reach in, pull a
  ticket. A weak seat holding many tickets gets drawn often — it
  can appear in two poses of the same round. A secure seat
  holding few tickets may sit a round or two out. Twelve draws
  always happen, so the extra appearances weak seats win are
  *automatically* the appearances strong seats lose — the
  transfer needs no bookkeeping.
- **The floor.** Every cell keeps a minimum of tickets — the
  retest: a fully-secure fact still gets drawn occasionally, so
  its record keeps refreshing instead of freezing at
  "6/6, retired".

This never *decides* anything per-fact — it tilts a lottery. A
weak fact isn't guaranteed to come up; it's likelier. Adaptation
stays gentle and self-correcting rather than a curriculum
marching order.

## Roger's 100-ticket formulation

**Roger:**
> So the tickets say 100 available — secure facts get 1 ticket
> and the less well known get a proportion of the 100 minus the
> number of secure facts getting 1 ticket each

**Devin:** A fixed budget makes the transfer literal: every
ticket the weak cells hold is one the pool *didn't* spend on
security — "relegating the established funds the needy" stated
as arithmetic. It also concentrates attention for free: one weak
cell splits the whole remainder alone; six weak cells split it
six ways. The system spends more per problem on the child who
has *fewer* problems.

## The two variables and the "anomaly"

**Roger:**
> My conceptual difficulty is that there two variables to
> recognise: degree of uncertainty for any given fact; number of
> facts with that level of uncertainty — and both seem to be
> necessary to determine how to apportion 'tickets'. This seems
> to be highlighted by the apparent anomaly that when all 12
> facts are securely known we have 88 tickets spare.

**Devin:** The anomaly is the scheme's correctness proof. When
all 12 facts are secure, deal the spare back evenly — every cell
ends equal, the raffle draws uniformly, and the system
gracefully does nothing. The spare isn't a leak; it's the
return-to-flat. (Frequencies only care about ratios: a 100-ticket
raffle with equal shares draws exactly like a 12-ticket one.)

Your two variables are both already in the scheme: the grading
by flaw count is variable 1; the *shared remainder* is variable 2
— the same weak fact gets more help when it's the child's *only*
problem than when it's one of many. That's what a shared
budget *is*.

## Uniformity is both the prior and the goal

**Roger:**
> I have a principle of not trusting what i don't understand and
> can picture. What we start with is every fact being treated
> the same — how do we know when the user has a total grasp of
> a table? When we arrive back at every fact is treated the
> same!!!

**Devin:** That is the load-bearing insight. The raffle starts
flat because we know nothing; it deforms as evidence arrives;
and it *returns to flat* as the child masters the table — not
because we reset it, but because the evidence stops producing
deformities. Mastery isn't a flag; it's the field's own shape.
"Has the child grasped the table" is exactly "has its raffle
flattened back" — the offer dial reads the same counters.

Roger's formulation, kept verbatim:

> *Every fact treated the same is where we start and where we
> want to arrive. Adaptation is the temporary deformation
> between those two flats — and its disappearance is the
> evidence of learning.*

## Nesting and multipliers

- **Cross-table balance** — the raffle nests: a table-level
  lottery (which table a deal offers) sits over each table's own
  seat-lottery. Same currency at both levels.
- **Tilt-ball** — every existing mechanism becomes a ticket
  multiplier: curriculum constraint = 0 tickets, hole position =
  a factor, the serve biases = multipliers. The fact-weight is
  one more factor in the product.
- **Hints stay outside** — a hint isn't allocation, it's in-play
  assistance. It belongs to the *evidence* side: a helped line
  marks the record, never the draw.

## Catch vs stretch

**Roger:**
> This app is to enable — however fancy our adaptive machinery
> becomes, what we are doing is **enabling** as best we can.
> Hints exist to stop the learner **falling**; extras are there
> to challenge, make knowledge more secure and broaden the
> conceptual appreciation of each 'fact'.

**Devin:** The litmus for every mechanism: does it **catch**
(reactive — fires because the child is struggling now) or
**stretch** (proactive — schedules what the child needs next)?
The raffle is squarely stretch: it doesn't catch anyone
mid-question; it schedules the practice that makes falling
rarer.

---

## Where it stands (1 Jan 2026)

The discussion above settled the model; two days of play then
corrected its implementation twice:

- **Repeats must be earned.** A seat already blanked in a round
  leaves the draw unless its weight exceeds 1 — so flat weights
  deal the old full-coverage partition. A completed round lights
  all twelve cells of a row *until the diary says otherwise*.
- **The gate is a gate, not a ramp.** Weights return exactly 1
  below ~6 touches — a first fumble earns nothing. At six, the
  verdict has its full voice: weight rises in proportion to the
  flawed fraction.
- **Holdings vs draw.** Adaptation is per-cell: each cell holds
  its own pile of tickets (set by its own record); the draw is
  table-wide. Every cell is always in the lottery — the piles
  just aren't equal once someone's earned more.
- **One slip, one stain** (agreed in principle, slept on):
  a refused drop plus its follow-up `first:false` answer
  currently files *two* flawed touches for one mistake — the
  pending change counts the refusal only.
