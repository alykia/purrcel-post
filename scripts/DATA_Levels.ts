/**
 * DATA_Levels
 * -----------
 * The level format (types + small helpers). The levels themselves live in DATA_Campaign.ts
 * (hand-made), DATA_CampaignGen.ts (generated once, then frozen) and, for endless mode, come
 * from the generator at run time. Each level is pure data:
 *
 *   layout   rows of tiles, one character per tile (spaces between them are ignored):
 *              .  floor      cats walk here; the player may place a machine anywhere on it
 *                            (except the doorway tile right in front of a door)
 *              #  crate      cats bonk into it (launched cats fly over)
 *              ~  puddle     cats refuse to get wet (launched cats fly over)
 *              A B C         delivery boxes (cats can enter from any side)
 *   doors    where cats come in: a side of the board + the row / column index, and the queue
 *   boxes    what each box wants: a list of { color, size, count }
 *   tray     what the player gets to place (count, optional starting colour / direction)
 *   fixed    machines that are part of the level (locked)
 *   solution one known solution; tools/levels.ts checks it really works (never shown in game)
 *
 * There are no build zones: the challenge is the order, the doors and boxes, the obstacles and
 * the tray. Levels are tuned (npx tsx tools/levels.ts --solve) to allow several solutions.
 *
 * Coordinates are (x = column, y = row), counted from the top-left tile.
 */
import { CatAttrs, CatColor, CatSize } from './DATA_Cats';
import { ComponentType, Placement } from './DATA_Components';
import { Dir, Side } from './SIM_Types';

export interface DoorDef {
    side: Side;
    /** Row (left / right doors) or column (top / bottom doors) the cats come in on. */
    at: number;
    cats: CatAttrs[];
    /** Tick the first cat steps in (default 0). */
    start?: number;
}

export interface Want {
    color: CatColor;
    size: CatSize;
    /** Fluffy fur wanted (missing = smooth). */
    fluffy?: boolean;
    count: number;
}

export interface BoxDef {
    id: string;
    wants: Want[];
}

export interface TrayItem {
    type: ComponentType;
    count: number;
    color?: CatColor;
    dir?: Dir;
    /** Teleporters: the pair these portals belong to. */
    pair?: number;
}

export type Difficulty = 'easy' | 'medium' | 'challenging';

export interface LevelDef {
    /** Unique level number (campaign 1-50, endless 51+). */
    id: number;
    /** Short playful name. */
    name: string;
    /** Optional one-line hint shown under the order card ('' = none). */
    hint: string;
    difficulty?: Difficulty;
    /** Generator template the level came from (generated levels only). */
    template?: string;
    /** Generator seed (generated levels only): the same seed rebuilds the same level. */
    seed?: number;
    layout: string[];
    doors: DoorDef[];
    boxes: BoxDef[];
    tray: TrayItem[];
    fixed?: Placement[];
    solution: Placement[];
}

/** Helpers for writing levels by hand. */
export const W = (color: CatColor, size: CatSize, count = 1, fluffy = false): Want => ({ color, size, count, ...(fluffy ? { fluffy: true } : {}) });
export const cat = (color: CatColor, size: CatSize, fluffy = false): CatAttrs => ({ color, size, ...(fluffy ? { fluffy: true } : {}) });
export const R: Dir = 0;
export const D: Dir = 1;
export const L: Dir = 2;
export const U: Dir = 3;
