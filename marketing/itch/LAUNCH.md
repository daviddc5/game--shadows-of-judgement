# Launch checklist: itch.io playtest

Everything to do, in order, with the text ready to copy. About 30 minutes.
Decisions behind it: [docs/specs/itch-playtest-release.md](../../docs/specs/itch-playtest-release.md).

Files (all in this folder, or in the launch kit zip):

- `shadows-of-judgment-itch.zip`: the game
- `cover-630x500.png`: cover image
- `screenshot-2-hand.png`, `screenshot-3-counter-cut-in.png`,
  `screenshot-4-countered.png`, `screenshot-5-case-closed.png`: screenshots
  (`screenshot-1-choose-side.png` is a spare)
- `showdown.gif` / `showdown.mp4`: the clip for posts

---

## 1. Feedback form (5 minutes)

Go to **forms.new** (Google Forms). Title: `Shadows of Judgment playtest`

Description:

```
Thanks for playing! Two minutes, and it really helps.
```

Questions (turn on "Required" for 1–4 only):

1. **Did you play the tutorial?** Multiple choice: `Yes` / `I skipped it` / `I didn't see it`
2. **After the tutorial, how clear were the rules?** Linear scale 1–5, labels `Lost` and `Clear`
3. **Did you ever guess what the computer would play, and get it right?** Multiple choice: `Often` / `Sometimes` / `Never`
4. **How many matches did you play?** Multiple choice: `1` / `2–3` / `4 or more`
5. **What confused you, or made you stop?** Paragraph
6. **Did you play on a phone or a computer?** Multiple choice: `Phone` / `Computer` / `Both`
7. **Want to hear when there's a new version? Leave your email (used for nothing else).** Short answer

Settings: don't collect email addresses automatically (question 7 is optional).
Press **Send**, then the link icon, tick "Shorten URL", and copy the link.
You'll paste it in step 2 and in the posts.

---

## 2. itch.io page (15 minutes)

itch.io, then your avatar, then **Upload new project**.

| Field | Enter |
| --- | --- |
| Title | `Shadows of Judgment` |
| Project URL | `shadows-of-judgment` |
| Short description or tagline | `A detective and a vigilante pick their cards at the same time. Read them before they read you.` |
| Classification | Games |
| Kind of project | **HTML** |
| Release status | **Prototype** |
| Pricing | **No payments** |
| Uploads | Upload `shadows-of-judgment-itch.zip`, then tick **This file will be played in the browser** |
| Embed options | Viewport **450 × 800**; tick **Mobile friendly**, orientation **Portrait**; tick **Fullscreen button** |
| Description | The page text below (paste it, then make the bold lines bold in the editor) |
| Genre | Card Game |
| Tags | `card-game`, `noir`, `detective`, `mind-games`, `singleplayer`, `turn-based`, `mobile`, `playtest` |
| AI generation disclosure | **No**: nothing in the build is AI-made |
| Custom noun | leave empty |
| Community | Comments |
| Visibility | **Draft** for now |
| Cover image | `cover-630x500.png` |
| Screenshots | the four screenshots listed above |

### Page text

```
A detective and a vigilante pick their cards at the same time. Watch their energy, guess their move, and push the case your way.

One city. One case. Only one verdict.

Hi, I'm David. This is an early playtest of a card duel I'm making on my own, and I'd love to know what you think of it.

How it plays

- One shared Case meter. The Detective pushes the needle toward Capture, the Vigilante toward Escape.
- Both of you pick a card at the same time, then both are revealed.
- You gain 2 energy a turn, and both sides can see each other's. Waiting saves extra, so a big pile of energy means a Power card might be coming...
- Every trick has an answer: Counter cancels Power, Bait punishes Counter, Ambush punishes Waiting.
- Each character has their own ability, and allies can join the fight.

New here? Start with the tutorial (Campaign, then Case 0). A match takes a few minutes and plays on a phone or a computer.

Feedback wanted! This is an early build: the art is placeholder, and Cases I–III are still to come. If you play, please fill in this two-minute form: [PASTE FORM LINK]. Or just leave a comment below. Knowing what confused you or made you stop helps most.

A note on the art: the character tags and card art are simple placeholders drawn in code while I learn to draw the real art myself. There's no music yet, just sound effects.
```

Bold in the editor: the first line, "How it plays", "New here? Start with the tutorial" and "Feedback wanted!".

Press **Save & view page**.

---

## 3. Check it (5 minutes)

On the draft page, on a computer and on your phone:

- [ ] The game loads and fills the frame in portrait.
- [ ] Fullscreen works on the phone.
- [ ] Sound plays after the first tap; the ♪ button mutes it.
- [ ] Campaign, then Case 0, starts the tutorial; Single player starts a match.
- [ ] The form link opens the form.

If something is off, tell Claude what you saw (a screenshot helps).

---

## 4. Go live and post

On the project's Edit page set **Visibility: Public**, and save. Copy the
page link. Fill `[ITCH LINK]` and `[FORM LINK]` below.

### r/playmygame

Check the subreddit's rules and flair first. Attach `showdown.gif` (or the MP4).

Title:

```
[Browser/Mobile] Shadows of Judgment: a detective vs vigilante card duel where you both pick at the same time. Looking for playtesters!
```

Post:

```
Hi! I'm David, and I'm making a 1v1 card duel on my own. A detective and a vigilante pick their cards at the same time, then reveal. Watch their energy, guess their move, and push the case your way. Counter beats Power, Bait beats Counter, Ambush beats Waiting, so every turn is a read.

It's free in the browser (works on a phone), single player against the computer, a few minutes a match. Start with the tutorial.

Play: [ITCH LINK]
Two-minute feedback form: [FORM LINK]

The art is placeholder (drawn in code) and there's no music yet. I'm mostly after: did the rules make sense, and did you want to play another match?
```

### itch.io forum

Post in the "Playtesting" or "Release Announcements" board. Attach the GIF.

Title:

```
Shadows of Judgment: a simultaneous-pick card duel (early playtest, feedback wanted)
```

Post:

```
Hi, I'm David. Shadows of Judgment is a 1v1 card duel: a detective and a vigilante pick their cards at the same time and fight over one shared Case meter. The detective pushes it toward Capture, the vigilante toward Escape.

The game is all about reading your opponent. You both see each other's energy, Waiting saves extra, and every trick has an answer: Counter cancels Power, Bait punishes Counter, Ambush punishes Waiting. When they've banked 7 energy, is the Power card coming, or is that what they want you to think?

What's in this build: a tutorial, single player against a computer opponent that only reads what you could read, two characters with their own abilities, and ally cards. It plays in the browser on a phone or a computer, a few minutes a match.

It's early: the art is placeholder drawn in code, there's no music yet (sound effects only), and the story cases are still to come.

Play: [ITCH LINK]
Feedback form (two minutes): [FORM LINK], or reply here. I'd especially like to know whether the tutorial taught you the rules, and what made you stop.
```

### Discord (#self-promo or #playtesting channels)

Attach the GIF.

```
I'm making a detective vs vigilante card duel where both players pick at the same time: every turn is a read (Counter beats Power, Bait beats Counter, Ambush beats Waiting). Free in the browser, works on a phone, looking for playtesters: [ITCH LINK] · two-minute feedback form: [FORM LINK]
```

---

## 5. Then

Reply to comments as they come in. At **10 form answers or 2 weeks**
(whichever comes first), ask Claude to sum up the answers (open the form's
Responses tab, then the Sheets icon, and share the sheet) and pick the next
work from them.
