# Sapu Es: Curling Nusantara

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/feniputryy-a11y/sapu-es-curling-nusantara/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/feniputryy-a11y/sapu-es-curling-nusantara/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)


A complete, original, offline curling game for the desktop browser. Top-down
sheet with a house, red (you) vs blue (AI) stones, sweeping with a visible
brush trail, curl/spin, stone collisions, hammer, and a 4-end scoreboard.
Indonesian-flavoured presentation; all art is drawn in code, no assets.

## How to open

Open `game/index.html` in desktop Chrome. No build step, no network requests,
no external assets — everything lives in that one static file.

To produce the entry output the way the kit expects:

```sh
node main.ts                    # writes game/, screenshots/, dossier.json to /output
OUTPUT_DIR=./out node main.ts   # local check into ./out instead
node test/smoke.test.mjs        # offline smoke checks
```

`dossier.json` is written by `buildDossier` from the vendored make.fun library
in `vendor/makefun-game.ts` (the kit starter's copy, byte for byte).

## How to play

- A match is **4 ends**, **4 stones per team per end**. You are Merah (red);
  the AI is Biru (blue).
- **Aim** with the mouse (or ◀ ▶). **Hold mouse / Space** to charge power,
  release to throw (or ▲ ▼ for power and Enter to throw, or the LEMPAR button).
- **Curl / spin** with A / D: the stone curves sideways as it slows; the
  dotted line previews the curling path and stopping point.
- **Sweep** while your stone slides: hold mouse / Space / S. Sweeping in front
  of the stone cuts friction — it travels farther and straighter — and leaves
  a white brush trail on the ice.
- Stones collide and can knock each other in or out of the house. A thrown
  stone that stops before the hog line is removed; stones leaving the sheet
  are out.
- **Scoring:** only the team with the stone closest to the button scores, one
  point per stone closer than the opponent's best stone. A blank end scores
  nobody.
- **Hammer:** the hammer team throws last each end. The scoring team gives the
  hammer away; on a blank end the hammer stays. End, hammer, stones remaining
  and the full scoreboard are always on screen.
- The AI draws to the button or attempts takeouts of your shot stone, and
  sweeps its own stones as they slow.

Demo scenes for screenshots: `game/index.html?scene=aim|sweep|house|score`.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
