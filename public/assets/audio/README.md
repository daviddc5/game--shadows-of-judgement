# Audio

- **No music for now.** The duel theme ("The Winning Hand") was generated with
  Google's Gemini, so it was taken out of the build for the itch.io playtest
  (the game ships with no AI-made content). It is kept, unshipped, as
  `art/drafts/duel-theme-ai.mp3`. To add music back, put a track you own or
  have a licence for here and set `DUEL_THEME_FILE` in `src/audio.js` to its
  path. It loops while a match is on; aim for about -17 LUFS, 128 kbps MP3,
  with any silent tail trimmed so it loops cleanly.

## Sound effects (`sfx/`)

Made from code by `scripts/make-sfx.mjs` (filtered noise and tones, no
samples), so they are ours with no licence to track. Run
`node scripts/make-sfx.mjs [name]` after changing a recipe (needs ffmpeg). Any
file can be swapped for a recorded sound with the same name; how loud each one
plays is the `SFX` table in `src/audio.js`.

| File | Plays when |
| --- | --- |
| `select.mp3` | You tap a card in your hand |
| `felt.mp3` | A card is played face down, dealt onto felt (lower for the opponent's) |
| `flip.mp3` | The cards turn over |
| `reveal.mp3` | ...with a swipe into a deep drum hit |
| `charge.mp3` | Someone Waits and banks energy |
| `whoosh.mp3` | The cards rush at each other |
| `impact.mp3` | They meet |
| `grind.mp3` | They grind (stopped when the grind ends) |
| `break.mp3` | One breaks through |
| `sting.mp3` | The cut-in band for a big play |
| `cancel.mp3` | A Power card is Countered |
| `needle.mp3` | The Case meter's needle moves: a ratchet that slows as it settles |
| `shaken.mp3` | Shaken lands: a heartbeat |
| `cornered.mp3` | Cornered lands: a door slams and the lock clicks |
| `heat.mp3` | Heat lands on the Vigilante: a police siren a few streets away |
| `paparazzi.mp3` | Heat lands on the Detective (a smear campaign): camera shutters and flash pops |
| `gavel.mp3` | The result screen: one gavel strike |
