---
name: grill-me
description: Interview the owner about a feature or plan, one question at a time, until every decision is made, then write it up as a spec in docs/specs/. Use when the owner says "grill me", asks to spec or plan a feature, or starts a big piece of work (a campaign case, a new mode, the shop) whose details aren't written down yet.
---

# Grill me

Turn an idea into a spec by interviewing the owner hard, before any code is
written. The spec is what later sessions (including unsupervised ones) build
from, so every decision the work depends on has to end up in it.

## Before the first question

- Read `docs/DIRECTION.md` and any doc about the topic (`docs/CAMPAIGN.md`,
  `docs/CHARACTERS_PLAN.md`, `docs/COLLECTION_AND_SHOP.md`, an existing spec
  in `docs/specs/`) and the code it touches. Never ask something the docs or
  code already answer; state it as a given instead.
- Say in one line what you're grilling on and roughly how many questions to
  expect.

## Asking

- **One question at a time.** Wait for the answer before the next one.
- **Give options and a recommendation.** When the choices are clear, offer 2–4
  concrete options with your pick first and why (use the question tool if it
  is available; the owner is often on a phone). Leave room for their own answer.
- **Push back.** If an answer conflicts with DIRECTION.md (simpler rules, more
  reads, no AI art, the chosen look) or with an earlier answer, say so and ask
  which wins. Follow up on vague answers ("make it harder" — harder how?).
- **Use numbers where they decide things:** run `npm run simulate` to show
  what a rule change does before asking the owner to pick.
- Keep the owner's time in mind: skip what doesn't change the build, and stop
  digging once a detail can safely be left to the builder's judgement (say
  so in the spec).

## What to cover

Work through whichever of these matter for the topic:

1. **Goal:** what it is, and why now (what problem or player need it serves).
2. **The player's experience:** what they see and do, start to finish.
3. **Rules and numbers:** exact effects, costs, durations, win conditions.
4. **Edge cases:** ties, online play, Cornered/Shaken interactions, larger
   text sizes, skipping animations, what happens if they quit midway.
5. **Screens, art and sound:** new screens or changes; placeholders until
   real art exists.
6. **Out of scope:** what this deliberately doesn't do yet.
7. **How we'll know it worked:** simulator numbers, a playtest result, a
   screenshot that should look a certain way.

## Finishing

- Stop when there are no open questions, or when the owner says enough.
- Summarise the decisions in a few lines and ask the owner to confirm.
- Write the spec to `docs/specs/<short-name>.md` using the template in
  `docs/specs/README.md`, with any questions still open listed as such, and a
  task list a builder can follow in order.
- Commit and push it on the current branch. Don't start building unless the
  owner asks.
