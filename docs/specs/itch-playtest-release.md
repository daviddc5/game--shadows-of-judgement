# itch.io playtest release

**Status:** Building (portraits done on `claude/longer-games-direction-e9aoos`)
**Grilled:** 11 Dec 2026

## Goal

Put the game in front of 10–20 strangers as a free browser playtest on
itch.io and learn three things: do they understand the rules from the
tutorial, do the reads click, and do they play a second match (step 1–2 of
the plan in DIRECTION.md, "Where things stand"). This spec covers what ships,
the itch page text, the tester posts, the feedback form, and when we review.

## The player's experience

1. They see a post (r/playmygame, the itch.io forum or a card-game Discord)
   with a short showdown GIF and a link.
2. The itch page opens with the hook, a few lines from David, a short
   "how it plays" list and "start with the tutorial". The game runs in the
   page, portrait, and on a phone.
3. They play the tutorial (Case 0), then single player against the AI.
4. The page (and the post) link a two-minute feedback form; anyone who won't
   click through can comment on the itch page.

## What ships (scope of the build)

- The current itch build (`npm run build:itch`, single player only) from
  branch `claude/longer-games-direction-e9aoos`: longer games, Hunch and
  Patience, ally cards, today's unscripted tutorial.
- Cases I–III keep their "Coming soon" stamps.
- **Portraits:** the AI-made portraits (Deniz neutral and alternate, Giovanni
  neutral) are replaced by **code-drawn ink silhouettes** before release
  (see Screens, art and sound).
- **Music:** the AI-made duel theme ("The Winning Hand", Gemini) stays for now,
  disclosed.
- After this, the only generative-AI asset in the build is the music. Card
  art placeholders are drawn by code (`src/ui/cardArtPlaceholder.js`) and the
  sound effects are code-made (`scripts/make-sfx.mjs`); neither is generative
  AI. Keep it that way: no AI images enter the build.

## itch.io settings

- Kind of project: HTML; upload `shadows-of-judgment-itch.zip`, "played in the
  browser".
- Embed: 450 × 800 viewport, Mobile friendly, portrait, fullscreen button.
- Pricing: **No payments.**
- AI disclosure: yes, for **music only**.
- Visibility: Draft or Restricted first, check on desktop and a phone, then
  Public.
- Classification: Game; genre Card Game (also Strategy); tags such as
  card-game, noir, detective, mind-games, singleplayer, turn-based, mobile,
  playtest.

## Page text (final draft)

Builder: use this as written; only fill in the form link. The owner may edit.

> **Title:** Shadows of Judgment
>
> **Short description (itch tagline field):** A detective and a vigilante
> pick their cards at the same time. Read them before they read you.

---

> **A detective and a vigilante pick their cards at the same time. Watch their
> energy, guess their move, and push the case your way.**
>
> *One city. One case. Only one verdict.*
>
> Hi, I'm David. This is an early playtest of a card duel I'm making on my
> own, and I'd love to know what you think of it.
>
> **How it plays**
>
> - One shared Case meter. The Detective pushes the needle toward Capture,
>   the Vigilante toward Escape.
> - Both of you pick a card at the same time, then both are revealed.
> - You gain 2 energy a turn, and both sides can see each other's. Waiting
>   saves extra, so a big pile of energy means a Power card might be coming...
> - Every trick has an answer: Counter cancels Power, Bait punishes Counter,
>   Ambush punishes Waiting.
> - Each character has their own ability, and allies can join the fight.
>
> **New here? Start with the tutorial** (Campaign, then Case 0). A match takes
> about 10 minutes and plays on a phone or a computer.
>
> **Feedback wanted!** This is an early build: the art is placeholder, and
> Cases I–III are still to come. If you play, please fill in this two-minute
> form: **[feedback form link]**. Or just leave a comment below. Knowing what
> confused you or made you stop helps most.
>
> **A note on art and music:** the portraits and card art are simple
> placeholders drawn in code while I learn to draw the real art myself. The
> music is AI-generated and is a placeholder too; it will be replaced before
> any paid release.

## Feedback form (Google Form)

Title: "Shadows of Judgment playtest". Two minutes, all optional except 1–4.

1. Did you play the tutorial? (Yes / I skipped it / I didn't see it)
2. After the tutorial, how clear were the rules? (1 = lost, 5 = clear)
3. Did you ever guess what the AI would play, and get it right? (Often /
   Sometimes / Never)
4. How many matches did you play? (1 / 2–3 / 4 or more)
5. What confused you, or made you stop? (paragraph)
6. Did you play on a phone or a computer? (Phone / Computer / Both)
7. Email me when there's a new version (optional email field; say it's used
   for nothing else).

Link it from the itch page and every post. Link it in the game too? Not in
this release (see Out of scope).

## Tester posts

One message, three versions. Each one links the itch page and the form, and
carries the GIF where the place allows it.

### r/playmygame

Follow the subreddit's current rules and flair (check before posting; it
usually asks for a platform tag and a feedback request).

> **Title:** [Browser/Mobile] Shadows of Judgment: a detective vs vigilante
> card duel where you both pick at the same time. Looking for playtesters!
>
> *(GIF of a showdown turn)*
>
> Hi! I'm David, and I'm making a 1v1 card duel on my own. A detective and a
> vigilante pick their cards at the same time, then reveal. Watch their
> energy, guess their move, and push the case your way. Counter beats Power,
> Bait beats Counter, Ambush beats Waiting, so every turn is a read.
>
> It's free in the browser (works on a phone), single player against an AI,
> about 10 minutes a match. Start with the tutorial.
>
> Play: **[itch link]**
> Two-minute feedback form: **[form link]**
>
> The art is placeholder (drawn in code) and the music is AI-generated for
> now. I'm mostly after: did the rules make sense, and did you want to play
> another match?

### itch.io forum (playtesting / release announcements board)

> **Shadows of Judgment: a simultaneous-pick card duel (early playtest,
> feedback wanted)**
>
> *(GIF)*
>
> Hi, I'm David. Shadows of Judgment is a 1v1 card duel: a detective and a
> vigilante pick their cards at the same time and fight over one shared Case
> meter. The detective pushes it toward Capture, the vigilante toward Escape.
>
> The game is all about reading your opponent. You both see each other's
> energy, Waiting saves extra, and every trick has an answer: Counter cancels
> Power, Bait punishes Counter, Ambush punishes Waiting. When they've banked
> 7 energy, is the Power card coming, or is that what they want you to think?
>
> What's in this build: a tutorial, single player against an AI that only
> reads what you could read, two characters with their own abilities, and
> ally cards. It plays in the browser on a phone or a computer, about 10
> minutes a match.
>
> It's early: the art is placeholder drawn in code, the music is AI-generated
> (to be replaced before any paid release), and the story cases are still to
> come.
>
> Play: **[itch link]**
> Feedback form (two minutes): **[form link]**, or reply here. I'd especially
> like to know whether the tutorial taught you the rules, and what made you
> stop.

### Discord (#self-promo / #playtesting channels)

> I'm making a detective vs vigilante card duel where both players pick at the
> same time: every turn is a read (Counter beats Power, Bait beats Counter,
> Ambush beats Waiting). Free in the browser, works on a phone, looking for
> playtesters: **[itch link]** · two-minute feedback form: **[form link]**
> *(attach the GIF)*

## Screens, art and sound

### Silhouette portraits (replaces the AI portraits)

- Drawn by code, like the card art placeholders: ink-black silhouettes on the
  page colour, mostly black and white with the one touch of red.
  - **Deniz Kaya (Detective):** in profile, messy hair, plain white shirt,
    before a case board joined with red string.
  - **Giovanni Santoro (Vigilante):** in profile, slicked-back hair, dark suit
    and the red tie, before a rainy window over the city.
  - (These keep the old portraits' recognisable traits rather than the coat
    and hood first suggested.) Built in `scripts/make-portraits.mjs`, written
    to `public/assets/images/portraits/`.
  - Moods: at least `neutral`; the battle screen already switches portraits by
    mood (`portraitKey` in `src/case/characters.js`, `winning` falls back to
    `neutral`). If cheap, add a `winning` and `losing` variant (for example a
    red glint in the eyes, a head tilt, a sweat drop). The builder decides how
    many moods are worth it.
- **Keep the same slots.** Characters keep `files` in
  `src/case/characters.js`, so the owner's drawings drop in later by
  replacing files. Builder's choice how to make them; the suggestion is a
  script (`scripts/make-portraits.mjs`, like `make-sfx.mjs`) that writes SVG
  or PNG files into `public/assets/images/`, rather than drawing them in the
  scene.
- They show up in: character select tiles (`src/ui/widgets.js`), the battle
  portraits, and the cut-in band (`CaseBattleScene`, 176 px). Check all three,
  in both themes and at High contrast.
- Move the AI portraits out of the build (for example into `art/drafts/` with
  the other drafts) so they don't ship in the zip.

### Page media (made by Claude from headless playthroughs)

- **Cover image**, 630 × 500 (PNG): the logo over a battle shot.
- **4 screenshots**, phone-shaped (450 × 800 at 2×): character select, a fanned
  hand with a raised card, a "Countered!" (or a sprung trap) cut-in, and the
  verdict.
- **A 5–8 second GIF** of a showdown turn (Power vs Counter, or a Bait
  landing), under about 5 MB for Reddit and Discord.
- Use `scripts/playtest.mjs` (or a variant of it) with
  `CHROMIUM_PATH=/opt/pw-browsers/chromium`. Save them to `marketing/itch/`
  (not in the build). The owner picks which ones go up.

## Edge cases

- **Larger text sizes / High contrast:** silhouettes must stay readable as
  shapes at High contrast (no mid-greys that turn black or white).
- **Phone:** check the itch embed on a real phone before going Public
  (fullscreen button, portrait, sound starts after the first tap).
- **No multiplayer:** the itch build has no Multiplayer button; the page and
  posts don't mention online play.
- **Tutorial not scripted:** accepted for this release. Its lessons may not
  all happen in a tester's match; form questions 1–2 tell us if that's the
  problem.

## Out of scope

- Scripting the tutorial (next, if testers struggle).
- Replacing the music: stays AI-made and disclosed for now. The owner is
  reconsidering removing it so the build has no AI content at all (see Open
  questions).
- Naming the final art style in public (the owner is still deciding).
- A feedback link or analytics inside the game.
- A Discord server, Steam page, donations or payments.
- Hiding the "Coming soon" cases.

## How we'll know it worked

- **Review point:** 10 form answers or 2 weeks after going Public, whichever
  comes first. Then sum up: tutorial played and rules clarity (Q1–2), reads
  landing (Q3), second-match rate (Q4: share answering 2 or more), common
  confusions (Q5), phone vs computer (Q6). Pick the next work from that
  (likely scripting the tutorial or polishing the first minutes), not new
  features.
- Before release: the zip has no AI images in it (only the music), silhouettes
  look right in screenshots of character select, the battle and a cut-in, and
  a full headless playtest finishes with no page errors.

## Open questions

- **Music:** keep the AI theme (disclosed), ship with sound effects only, or
  swap in a licensed track. If it goes, drop the music lines from the page
  text and posts and untick the AI disclosure.

- The final page text is for the owner to read and adjust before publishing.
- Which card-game Discords to post in (the owner knows the communities).
- "About 10 minutes a match" is a guess (median 13 turns): the builder times a
  real match during task 2 and corrects the page and posts if it's off.

## Tasks

1. Build the silhouette portraits for Deniz and Giovanni (code-made, same
   `files` slots), and move the AI portraits out of `public/` into
   `art/drafts/`. Update `characters.js` comments, `DIRECTION.md`
   ("Characters" and "Art style": portraits are now code-drawn placeholders;
   only the music is AI-made) and the AI note in `docs/DEPLOYMENT.md`.
2. Check them: `npm test`, then `scripts/playtest.mjs` for both sides, with
   screenshots of character select, the battle, a cut-in, in Light and Dark
   themes and at High contrast and Larger text. Show the owner.
3. `npm run build:itch`; confirm the zip has no files from `art/drafts/` and
   no AI images (list its contents).
4. Make the page media (cover, 4 screenshots, GIF) into `marketing/itch/`.
5. Push the branch and open a pull request for the owner; don't merge.
6. Owner: create the Google Form from "Feedback form" above and paste its link
   into the page text and posts.
7. Owner: create the itch project with the settings above, upload the zip and
   media, paste the page text, check it as Draft or Restricted on desktop and
   a phone, then make it Public.
8. Owner: post the three versions (r/playmygame, itch.io forum, Discords).
9. At 10 answers or 2 weeks: sum up the form and comments, and pick the next
   work.
