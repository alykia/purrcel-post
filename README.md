# Purrcel Post: cat puzzle

A casual puzzle game about a ridiculous cat parcel service. Drop a few machines anywhere on the
floor, press the **paw** and watch the cats go through your contraption. Every cat must reach the
right delivery box with the right **colour**, **size** and **floof**.

50 handmade and hand-picked campaign levels, then endless generated puzzles (Level 51, 52, ...).

Vite + TypeScript, no framework. A 2D canvas game with a deterministic grid simulation instead of
physics: the same machines in the same places always give the same result.

## Play online

https://alykia.github.io/purrcel-post/ (works on phones; progress is saved in your browser).

To publish a new version there: `npm.cmd run deploy` (builds and pushes to the `gh-pages` branch).

## Run it

- **PC:** double-click `Play.cmd` (it installs dependencies the first time and opens
  http://localhost:5175).
- **Phone:** double-click `Phone.cmd`, then open the address it prints on a phone on the same Wi-Fi.
- Or run `npm.cmd install`, then `npm.cmd run dev`.
- `?all` in the URL unlocks every level. `?dev` shows the developer panel (below).
- `npm.cmd run build`, then `node tools/single-file.mjs dist/purrcel-post.html` makes a single
  self-contained HTML file of the game.

## How to play

1. The card at the top shows the cats that come **IN** and what each box (**A**, **B**, ...) wants.
   Cats start at a door on the edge of the board or on a coloured cushion inside it (the arrow
   shows which way they set off). With several start spots, each cat on the card sits on its
   spot's colour.
2. Drag machines from the tray anywhere on the floor (not on crates, puddles, boxes or the doorway).
   The machine floats above your finger; a red ghost means "can't go there", and why.
3. Tap a placed machine to rotate, flip, recolour or remove it, or drag it somewhere else.
   Dotted trails show where the cats will go. Undo and Reset are under the board.
4. Press the **paw**. If something goes wrong, press it again: your machines stay where they are.
5. Stuck? The bulb gives hints: first which machine helps, then where it goes, and only if you ask,
   the full solution.

Keyboard: Space = play / stop, R = rotate, F = flip, C = colour, Delete = remove, Ctrl+Z = undo.

## Rules (all deterministic)

- A cat walks one tile per tick and reacts to the tile it arrives on. Cats never block each other.
- **Crate** ahead: bonk (stuck). **Puddle**: splash (wet = failed). Walking off the board: lost.
- Machines with **arrows** send the cat where the arrows point; machines without keep its direction.

| Machine | Does |
| --- | --- |
| **Slide** | The cat belly-slides out along the arrow. |
| **Paw Launcher** | BOPs the cat 3 tiles along the arrow, over crates and puddles. |
| **Paint Booth** | Sets the fur colour (white / orange / black). |
| **Chonk Machine** | One size up (small → medium → large). |
| **Smol Machine** | One size down (large → medium → small). |
| **Copycat** | The cat and an identical copy leave along its two arrows. |
| **Fan** | Blows the cat up to 4 tiles along the arrow, over puddles; stops before a crate. |
| **Teleporter** | Same-coloured portals are a pair: the cat pops out of the twin, same direction. |
| **Fluffifier** | Makes the cat fluffy. |
| **Box** | The cat hops in. It counts only if the box still wants a cat exactly like it. |

A level is solved when every box got exactly what it asked for and no cat went into the wrong box.

## Levels and generation

- `scripts/DATA_Campaign.ts`: the handmade levels (1–12 introduce all nine machines; also 23, 26,
  38 and the finale, 50) and the campaign list. `scripts/DATA_CampaignGen.ts`: the other 34
  campaign levels, picked from the generator and frozen, so they never change.
- `scripts/DATA_Levels.ts`: the level format (layout text, start spots and their cats, box orders,
  tray, fixed machines, hint, difficulty, hidden reference solution). A start spot is an edge door
  (`door(side, at, cats)`) or a cushion inside the board (`pad(x, y, dir, cats)`); all cats set
  off at tick 0 unless a spot says `start`.
- `scripts/GEN_Generator.ts`: the solution-first generator. It builds a working contraption from the
  door, puts boxes where the cats end up, derives the orders from what arrives, adds obstacles,
  then hands the player the machines. Medium and challenging levels sometimes start on a
  cushion or add a second start spot with its own cat (never on easy, except a few "lots of cats"
  levels). Templates: directional, obstacle, transform, duplicate,
  branching, specialize, airborne, teleport, mixed, chaos, and combo (a transform, a copy and a
  launch/fan/teleport in one contraption; only used when asked for). Tiers: easy, medium,
  challenging. A level can also be asked for a piece range and a difficulty score band; medium
  and challenging candidates are rejected if a bounded search finds a solution 2+ pieces shorter
  than the reference (a "shortcut"), or if their score falls outside the band.
- `scripts/GEN_Difficulty.ts`: the difficulty score. One place (`DIFFICULTY`) holds the weights
  (pieces, makeovers, copies, portals, aimed pieces, start spots, boxes, shared machines, spares,
  crates and puddles near the route), the shortcut rule, the search budgets and the campaign
  curve (score band and piece range per block of levels). The search behind it
  (`scripts/GEN_Search.ts`) is bounded: it can find shortcuts, but a level it finds none for is
  not proven to have none, and no level's minimum is claimed as proven.
- `scripts/GEN_Validate.ts`: every level (campaign or generated) is run through the real simulation:
  legal placements, the reference solution wins with no strays, an empty board fails, every
  reference machine is needed, the tray is enough.
- `scripts/GEN_Endless.ts`: endless levels. Level N has a fixed seed and a 10-level rhythm that
  stays in the medium-to-advanced range (with a breather every few levels, no endless climb);
  in the game they are generated in a background worker (`web/genWorker.ts`); the generated level is saved, so retrying or reloading never changes it. If generation
  ever fails, a level from `scripts/DATA_Reserve.ts` (24 pre-validated levels) is used.

## Tools

- `npm.cmd test`: validates all 50 campaign levels.
- `npx tsx tools/levels.ts --solve [--level N]`: brute-forces levels and counts their solutions.
- `npx tsx tools/gen.ts --n 300 [--tier medium] [--template teleport] [--seed 1] [--show]`: generator
  bench (success rate, rejects, timing, determinism, variety).
- `npx tsx tools/difficulty.ts`: scores all 50 campaign levels against the curve and writes
  `docs/difficulty-report.md` (score, band, pieces, makeovers, cats, boxes, shortcuts, validation).
- `npx tsx tools/endless.ts --n 60`: endless bench (per-slot success, score, time, shortcuts the
  big search still finds, reserve fallbacks, determinism).
- `npx tsx tools/build-campaign.ts`: regenerates `DATA_CampaignGen.ts` and `DATA_Reserve.ts` from
  the `PLAN` in that file (a template, tier, piece range and score band per generated slot).
  Re-running it replaces the generated campaign levels whenever the generator has changed, so
  only do it on purpose, then re-run `npm.cmd test` and `tools/difficulty.ts`.
- In the game, `?dev`: jump to any level, place and run the reference solution, generate by seed /
  tier / template, batch-validate 50 generated puzzles.

## Code map

- `scripts/` (no DOM, shared by the game and the tools): `DATA_*` data, `SIM_Board.ts` layout
  parsing and placement rules, `SIM_Run.ts` the simulation, `GEN_*` generation and validation.
- `web/game.ts` level flow, input, HUD, hints, saving. `web/render.ts` board drawing and playback.
  `web/catArt.ts` the cats. `web/machineArt.ts` floor, boxes and machines. `web/fx.ts` particles.
  `web/audio.ts` synthesized sounds.
