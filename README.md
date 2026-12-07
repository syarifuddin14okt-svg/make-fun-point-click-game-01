# The Tidepool Alchemist

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) [![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/syarifuddin14okt-svg/make-fun-point-click-game-01/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard) [![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/syarifuddin14okt-svg/make-fun-point-click-game-01/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete point & click adventure in three painted scenes, built for the
make.fun "best point and click game" bounty. Wren the apprentice must brew a
dawn elixir and wake the stone turtle who has slept through a hundred dawns:
bottle moonwater from a glowing tidepool, trade sea grapes to Captain
Barnacle the hermit crab (he remembers what you did) for the buried hut key,
light the stove, follow Master Pell's recipe, and pour dawn — slowly — over
the turtle.

## How to play

- **Click a sparkling hotspot** — Wren walks there and interacts.
- **Click an inventory item, then a hotspot** — use the item on it
  (the hover label spells out "Use X on Y"). Click an armed item again to examine it.
- **Click / Space** advances dialogue. **A/D or ←/→** walk, **E** uses the
  nearest hotspot, **Esc** disarms an item, **M** mutes, **R** restarts after the ending.
- The objective line in the inventory strip always points at the next story beat.

Puzzles follow the story, not item-combination bingo: the crab's clue, the
recipe book's order, and the grotto mural all tell you what to do — if you ask.

## How to run

The game is static files under `game/` with no build step and no network:

```sh
python3 -m http.server -d game 8080   # then open http://localhost:8080
```

Hand-in (copies `game/` + `screenshots/` to the output dir, writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html`, `game/style.css` — page shell
- `game/src/state.js` — game state, flags, objective
- `game/src/scenes.js` — scenes and hotspots
- `game/src/story.js` — puzzles, dialogue, NPC memory
- `game/src/paint-cove.js`, `paint-hut.js`, `paint-grotto.js` — painted scenes
- `game/src/character.js` — Wren and Captain Barnacle
- `game/src/items.js` — inventory items and icons
- `game/src/ui.js` — dialogue box, inventory strip, hover labels
- `game/src/audio.js` — synthesized sound cues and wave bed (no audio files)
- `game/src/stage.js` — URL staging used for screenshots/testing
- `game/src/main.js` — boot, frame loop, input
- `screenshots/` — 4 real renders of the game (first is the cover)
- `main.ts` + `vendor/makefun-game.ts` — the make.fun hand-in

MIT licensed. All art, story and sound are original and drawn/synthesized in code.
