# itch.io page media

Images for the itch.io playtest page and the tester posts (see
[docs/specs/itch-playtest-release.md](../../docs/specs/itch-playtest-release.md)).
Not part of the game build. The owner picks which ones go up.

| File | Use |
| --- | --- |
| `cover-630x500.png` | itch cover image (630 × 500). `cover-1260x1000.png` is the same at 2× for sharper screens. |
| `screenshot-1-choose-side.png` | Character select, Detective chosen |
| `screenshot-2-hand.png` | The fanned hand with a Power card raised, energy banked |
| `screenshot-3-counter-cut-in.png` | The opponent's Counter cut-in |
| `screenshot-4-countered.png` | "Countered!" after the Power is cancelled |
| `screenshot-5-case-closed.png` | The verdict: Case Closed, you win |
| `showdown.gif` | 8.7 s showdown turn (Power vs Counter), 450 px wide, 2.2 MB, for Reddit, the itch forum and Discord |
| `showdown.mp4` | The same clip as video (smaller and smoother where video is allowed) |

Screenshots are 900 × 1600 (the game's 450 × 800 phone layout at 2×).

## How they were made

All from the real game in a headless browser. The showdown is staged so it
always happens: four real turns are played first (Waiting), then the player is
given a Search Warrant and the computer a Counter it plays. The needle is set
to the middle before those warm-up turns and the showdown, and near Capture
before the closing turn (where the computer Waits) so the clip and the verdict
always come out the same way.

With the dev server running (`npm run dev`) and `npm i --no-save playwright`:

```bash
# Screenshots (0-title ... 4-verdict) into OUT:
CHROMIUM_PATH=/opt/pw-browsers/chromium node marketing/itch/source/capture.mjs OUT
# Showdown frames for the GIF (the game clock runs at a tenth while recording,
# so back-to-back screenshots land close together in game time):
GIF=1 CHROMIUM_PATH=/opt/pw-browsers/chromium node marketing/itch/source/capture.mjs OUT-GIF
```

The GIF is assembled with ffmpeg from `OUT-GIF/frames/list.json`: each frame
lasts (next frame's time − its time) × 0.1, then `fps=15`, `palettegen`
(64 colours) and `paletteuse`. The MP4 is the same frames at 30 fps, H.264.

The cover is `source/cover.html` (fonts and portraits by relative path),
screenshotted at 630 × 500 at 1× and 2× from a `file://` page.
