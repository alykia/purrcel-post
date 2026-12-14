/**
 * SIM_Board
 * ---------
 * Turns a LevelDef's text layout into a queryable board (tiles, boxes, doors).
 */
import { LevelDef, BoxDef, DoorDef } from './DATA_Levels';
import { Placement } from './DATA_Components';
import { Dir, DX, DY, inwardDir } from './SIM_Types';

export type Tile = 'floor' | 'pad' | 'crate' | 'puddle' | 'box';

export interface BoardBox extends BoxDef {
    x: number;
    y: number;
    /** 0-based index (colour of its tag in the view). */
    index: number;
}

export interface BoardDoor extends DoorDef {
    /** First tile inside the board. */
    x: number;
    y: number;
    dir: Dir;
    /** Where the cat waits, just outside the board. */
    ox: number;
    oy: number;
}

export class Board {
    readonly w: number;
    readonly h: number;
    readonly tiles: Tile[][];
    readonly boxes: BoardBox[] = [];
    readonly doors: BoardDoor[] = [];

    constructor(readonly level: LevelDef) {
        const rows = level.layout.map((r) => r.replace(/\s+/g, ''));
        this.h = rows.length;
        this.w = Math.max(...rows.map((r) => r.length));
        this.tiles = [];
        for (let y = 0; y < this.h; y++) {
            const row: Tile[] = [];
            for (let x = 0; x < this.w; x++) {
                const ch = rows[y][x] ?? '.';
                switch (ch) {
                    case '+':
                        row.push('pad');
                        break;
                    case '#':
                        row.push('crate');
                        break;
                    case '~':
                        row.push('puddle');
                        break;
                    case '.':
                        row.push('floor');
                        break;
                    default: {
                        const def = level.boxes.find((b) => b.id === ch);
                        if (!def) throw new Error(`Level ${level.id}: unknown tile '${ch}'`);
                        row.push('box');
                        this.boxes.push({ ...def, x, y, index: level.boxes.indexOf(def) });
                    }
                }
            }
            this.tiles.push(row);
        }
        this.boxes.sort((a, b) => a.index - b.index);
        if (this.boxes.length !== level.boxes.length) throw new Error(`Level ${level.id}: a box is missing from the layout`);
        for (const d of level.doors) {
            const dir = inwardDir(d.side);
            const x = d.side === 'left' ? 0 : d.side === 'right' ? this.w - 1 : d.at;
            const y = d.side === 'top' ? 0 : d.side === 'bottom' ? this.h - 1 : d.at;
            this.doors.push({ ...d, x, y, dir, ox: x - DX[dir], oy: y - DY[dir] });
        }
    }

    inside(x: number, y: number): boolean {
        return x >= 0 && y >= 0 && x < this.w && y < this.h;
    }

    tile(x: number, y: number): Tile | null {
        return this.inside(x, y) ? this.tiles[y][x] : null;
    }

    boxAt(x: number, y: number): BoardBox | undefined {
        return this.boxes.find((b) => b.x === x && b.y === y);
    }

    /** Can the player put a machine here (ignoring what is already placed)? */
    buildable(x: number, y: number): boolean {
        return this.tile(x, y) === 'pad';
    }

    /** Validates fixed machines and the reference solution (used by tools/levels.ts). */
    checkPlacements(list: Placement[]): string[] {
        const errs: string[] = [];
        const seen = new Set<string>();
        for (const p of list) {
            const k = `${p.x},${p.y}`;
            if (seen.has(k)) errs.push(`two machines on ${k}`);
            seen.add(k);
            const t = this.tile(p.x, p.y);
            if (p.fixed ? t !== 'floor' && t !== 'pad' : t !== 'pad') errs.push(`${p.type} on ${t} at ${k}`);
        }
        return errs;
    }
}
