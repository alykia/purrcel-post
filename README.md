# Purrcel Post: cat puzzle prototype

A short, level-based puzzle game: a ridiculous cat parcel service. Place a few machines on the
board, press **PLAY** and watch the cats go through your contraption. Every cat must reach the right
delivery box with the right **colour** and **size**.

This is a new project, built on the same web stack as the Stone Refinery (Vite + TypeScript, no
framework). Its sound helpers come from the Refinery. Everything else is new: a 2D canvas game
with a deterministic grid simulation instead of physics.

## Run it

- **PC:** double-click `Play.cmd` (it installs dependencies the first time and opens
  http://localhost:5175).
- **Phone:** double-click `Phone.cmd`, then open the address it prints on a phone on the same Wi-Fi.
- Or run `npm.cmd install`, then `npm.cmd run dev`.
- `?all` in the URL unlocks every level (e.g. http://localhost:5175/?all).

Checks: `npm.cmd test` (every level is solvable, an empty board fails), `npx tsx tools/levels.ts --solve`
(brute-forces each level and counts its solutions), `npm.cmd run typecheck`, `npm.cmd run build`.

## How to play

1. The card at the top shows the cat that comes **IN**, and what each box (**A**, **B**) wants.
2. Drag machines from the tray onto the dashed **pads**, or tap a tray card and then tap a pad.
3. Tap a placed machine to select it: rotate it, pick its colour or remove it. Tapping it again
   rotates it (or changes its colour). You can also drag it to another pad, or off the board to
   remove it. Undo and Reset are under the board.
4. Press **PLAY**. If something goes wrong, tap **Try again**: your machines stay where they are.

Keyboard: Space = play / stop, R = rotate, C = colour, Delete = remove, Ctrl+Z = undo, Esc = deselect.

## Rules (all deterministic)

- A cat walks one tile per tick and reacts to the tile it arrives on. Cats never block each other.
- **Crate** ahead: bonk (stuck). **Puddle** ahead: the cat refuses (stuck). Walking off the board: lost.
- Machines with **arrows** send the cat where the arrows point, wherever it came from.
  Machines without arrows keep the cat's direction.

| Machine | Does |
| --- | --- |
| **Slide** (redirector) | The cat slides out along the arrow (smooth curve). 4 directions. |
| **Paw Launcher** | Winds up, BOPs the cat exactly 3 tiles along the arrow, over crates and puddles. The cat then reacts to where it lands (box, machine, crate, puddle...). The dotted arc shows the landing spot. |
| **Paint Booth** | Sets the fur colour (white / orange / black, chosen per machine). |
| **Chonk Machine** | One size up (small → medium → large). Large stays large ("MAX CHONK"). |
| **Copycat** | The cat and an identical copy leave along its two arrows (left/right or up/down). The original keeps going straight when it can. |
| **Box** | The cat hops in. It counts only if the box still wants a cat exactly like it. |

A level is solved when every box got exactly what it asked for and no cat got lost, stuck,
dizzy (going in circles) or into the wrong box.

## Levels

| # | Name | Teaches |
| --- | --- | --- |
| 1 | First Parcel | Slide (one pad works, the others bonk or wander off) |
| 2 | Boop! | Paw Launcher over a puddle |
| 3 | Chonk Up | Chonk Machine (bolted-down slides already on the board) |
| 4 | Paint Job | Paint Booth colour setting + a slide |
| 5 | Big & Orange | Chonk + paint + routing into a fixed launcher (20 solutions) |
| 6 | Copycat | One cat in, two out, into one box |
| 7 | Two Boxes | Copycat + routing around crates (one solution) |
| 8 | Grand Contraption | Copy first, then pamper one copy: large orange to A, medium white to B |

## Code map

Data and simulation (`scripts/`, no DOM: used by both the game and the tools):

- `DATA_Cats.ts` colours, sizes, palettes. `DATA_Components.ts` machine definitions and timing.
- `DATA_Levels.ts` all levels as data (text layout, doors, box orders, tray, fixed machines,
  a reference solution). See the comment at the top of the file to add a level.
- `DATA_Messages.ts` the silly success / failure lines.
- `SIM_Board.ts` parses a level layout. `SIM_Run.ts` runs the whole level at PLAY and returns
  timed cat moves + events + the outcome. The view only plays that back.

View (`web/`):

- `game.ts` level flow, input (drag and drop, tap to place, toolbar), HUD, effects and sounds per event.
- `render.ts` board drawing and playback (depth sorting, curved slides, flights, cats in boxes).
- `catArt.ts` procedural cats with moods. `machineArt.ts` tiles, boxes, doors, machines.
- `fx.ts` particles and floating words. `audio.ts` synthesized meows, bops, pops and jingles.

Tools: `tools/levels.ts` checks every level, and with `--solve` counts its solutions.
