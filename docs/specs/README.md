# Feature specs

One file per bigger feature, written before it is built, usually by grilling
the owner (say "grill me", which runs the `grill-me` skill in
`.claude/skills/`). A spec is what a session builds from, including one
running without supervision, so it records every decision the work depends on.

Small changes (a fix, a tweak, a wording change) don't need a spec.

When a feature is built, set its status to Built and link the branch or pull
request. Keep the reasons in DIRECTION.md when a spec changes the game's
direction.

## Template

```markdown
# <Feature name>

**Status:** Draft | Agreed | Building | Built (branch or PR)
**Grilled:** <date>

## Goal
What it is and why now, in a few lines.

## The player's experience
What they see and do, start to finish.

## Rules and numbers
Exact effects, costs, durations, win conditions.

## Edge cases
Online play, interactions with other rules, larger text sizes, skipping, quitting.

## Screens, art and sound
New screens or changes; placeholders until real art exists.

## Out of scope
What this deliberately doesn't do yet.

## How we'll know it worked
Simulator numbers, playtest results, screenshots to check.

## Open questions
Anything not yet decided, and who decides.

## Tasks
1. A step a builder can follow, in order, each one checkable.
```
