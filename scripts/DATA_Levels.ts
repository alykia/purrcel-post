/**
 * DATA_Levels
 * -----------
 * Handcrafted levels. Each level is pure data:
 *
 *   layout   rows of tiles, one character per tile (spaces between them are ignored):
 *              .  floor      cats walk here, nothing can be built
 *              +  build pad  cats walk here, the player may place a machine
 *              #  crate      cats bonk into it (launched cats fly over)
 *              ~  puddle     cats refuse to get wet (launched cats fly over)
 *              A B C         delivery boxes (cats can enter from any side)
 *   doors    where cats come in: a side of the board + the row / column index, and the queue
 *   boxes    what each box wants: a list of { color, size, count }
 *   tray     what the player gets to place (count, optional starting colour / direction)
 *   fixed    machines that are part of the level (locked)
 *   solution one known solution; tools/levels.ts checks it really works (never shown in game)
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
}

export interface LevelDef {
    id: number;
    name: string;
    hint: string;
    layout: string[];
    doors: DoorDef[];
    boxes: BoxDef[];
    tray: TrayItem[];
    fixed?: Placement[];
    solution: Placement[];
}

const W = (color: CatColor, size: CatSize, count = 1): Want => ({ color, size, count });
const cat = (color: CatColor, size: CatSize): CatAttrs => ({ color, size });
const R: Dir = 0;
const D: Dir = 1;
const L: Dir = 2;
const U: Dir = 3;

export const LEVELS: LevelDef[] = [
    {
        id: 1,
        name: 'First Parcel',
        hint: 'Get kitty to the box! Drag a Slide onto a pad.',
        layout: [
            '. . . . .',
            '+ + + + .',
            '. . . . .',
            '. # . . .',
            '. . . A .',
        ],
        doors: [{ side: 'left', at: 1, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('white', 'medium')] }],
        tray: [{ type: 'redirector', count: 1, dir: D }],
        solution: [{ type: 'redirector', x: 3, y: 1, dir: D }],
    },
    {
        id: 2,
        name: 'Boop!',
        hint: 'Cats hate puddles. Boop kitty over them!',
        layout: [
            '. . # . . .',
            '+ + ~ ~ . A',
            '. . ~ . . .',
            '# . . . . #',
        ],
        doors: [{ side: 'left', at: 1, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('white', 'medium')] }],
        tray: [{ type: 'launcher', count: 1, dir: R }],
        solution: [{ type: 'launcher', x: 1, y: 1, dir: R }],
    },
    {
        id: 3,
        name: 'Chonk Up',
        hint: 'Need a bigger cat?',
        layout: [
            '. + . . .',
            '. + . # .',
            '. . + + .',
            '# . . . +',
            '. . . . +',
            '. . . . A',
        ],
        doors: [{ side: 'top', at: 1, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('white', 'large')] }],
        tray: [{ type: 'chonk', count: 1 }],
        fixed: [
            { type: 'redirector', x: 1, y: 2, dir: R, fixed: true },
            { type: 'redirector', x: 4, y: 2, dir: D, fixed: true },
        ],
        solution: [{ type: 'chonk', x: 2, y: 2, dir: R }],
    },
    {
        id: 4,
        name: 'Paint Job',
        hint: 'Paint that cat orange. Tap a machine to change it.',
        layout: [
            '. . . . .',
            '+ + + + .',
            '. # . + .',
            '. . . + .',
            '. # . + .',
            '. . . A .',
        ],
        doors: [{ side: 'left', at: 1, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('orange', 'medium')] }],
        tray: [
            { type: 'paint', count: 1, color: 'black' },
            { type: 'redirector', count: 1, dir: D },
        ],
        solution: [
            { type: 'paint', x: 1, y: 1, dir: R, color: 'orange' },
            { type: 'redirector', x: 3, y: 1, dir: D },
        ],
    },
    {
        id: 5,
        name: 'Big & Orange',
        hint: 'Big AND orange. Then catch the launcher!',
        layout: [
            '+ + + + . .',
            '# . # + . #',
            '. . . + . .',
            '~ ~ ~ . ~ ~',
            '. # . ~ . .',
            '. . . ~ . #',
            'A . . + + .',
        ],
        doors: [{ side: 'left', at: 0, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('orange', 'large')] }],
        tray: [
            { type: 'chonk', count: 1 },
            { type: 'paint', count: 1, color: 'orange' },
            { type: 'redirector', count: 2, dir: D },
        ],
        fixed: [{ type: 'launcher', x: 3, y: 3, dir: D, fixed: true }],
        solution: [
            { type: 'chonk', x: 1, y: 0, dir: R },
            { type: 'redirector', x: 3, y: 0, dir: D },
            { type: 'paint', x: 3, y: 1, dir: R, color: 'orange' },
            { type: 'redirector', x: 3, y: 6, dir: L },
        ],
    },
    {
        id: 6,
        name: 'Copycat',
        hint: 'One cat in, two cats out.',
        layout: [
            '. . + . .',
            '. # + # .',
            '. . + . .',
            '. . . . .',
            '. . A . .',
        ],
        doors: [{ side: 'top', at: 2, cats: [cat('white', 'medium')] }],
        boxes: [{ id: 'A', wants: [W('white', 'medium', 2)] }],
        tray: [{ type: 'copycat', count: 1, dir: R }],
        fixed: [
            { type: 'redirector', x: 0, y: 2, dir: D, fixed: true },
            { type: 'redirector', x: 4, y: 2, dir: D, fixed: true },
            { type: 'redirector', x: 0, y: 4, dir: R, fixed: true },
            { type: 'redirector', x: 4, y: 4, dir: L, fixed: true },
        ],
        solution: [{ type: 'copycat', x: 2, y: 2, dir: R }],
    },
    {
        id: 7,
        name: 'Two Boxes',
        hint: 'Two boxes, one cat. Watch out for crates!',
        layout: [
            '. + + + . A',
            '# . . # . .',
            '+ + + + . #',
            '. . # . . .',
            '. . . . ~ .',
            '. + + + . B',
        ],
        doors: [{ side: 'left', at: 2, cats: [cat('black', 'medium')] }],
        boxes: [
            { id: 'A', wants: [W('black', 'medium')] },
            { id: 'B', wants: [W('black', 'medium')] },
        ],
        tray: [
            { type: 'copycat', count: 1, dir: D },
            { type: 'redirector', count: 2, dir: R },
        ],
        solution: [
            { type: 'copycat', x: 1, y: 2, dir: D },
            { type: 'redirector', x: 1, y: 0, dir: R },
            { type: 'redirector', x: 1, y: 5, dir: R },
        ],
    },
    {
        id: 8,
        name: 'Grand Contraption',
        hint: 'One big orange, one plain white. Copy first!',
        layout: [
            '. . + . . .',
            '# . + . . #',
            '+ + + + + +',
            '+ . # # . +',
            '~ ~ ~ ~ ~ ~',
            '+ . . . . +',
            'A . . . . B',
        ],
        doors: [{ side: 'top', at: 2, cats: [cat('white', 'medium')] }],
        boxes: [
            { id: 'A', wants: [W('orange', 'large')] },
            { id: 'B', wants: [W('white', 'medium')] },
        ],
        tray: [
            { type: 'copycat', count: 1, dir: R },
            { type: 'chonk', count: 1 },
            { type: 'paint', count: 1, color: 'orange' },
            { type: 'launcher', count: 2, dir: D },
        ],
        solution: [
            { type: 'copycat', x: 2, y: 2, dir: R },
            { type: 'chonk', x: 1, y: 2, dir: R },
            { type: 'launcher', x: 0, y: 2, dir: D },
            { type: 'paint', x: 0, y: 5, dir: R, color: 'orange' },
            { type: 'launcher', x: 5, y: 2, dir: D },
        ],
    },
];
