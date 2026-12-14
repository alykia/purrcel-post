/**
 * SIM_Board
 * ---------
 * Turns a LevelDef's text layout into a queryable board (tiles, boxes, doors), and says where
 * machines may go. Placement is free: any open floor tile, except the doorway tile right in
 * front of a door (the cats' starting point), boxes, crates and puddles.
 */
import { LevelDef, BoxDef, DoorDef } from './DATA_Levels';
import { Placement } from './DATA_Components';
import { Dir, DX, DY, inwardDir } from './SIM_Types';

export type Tile = 'floor' | 'crate' | 'puddle' | 'box';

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
                    case '#':
                        row.push('crate');
                        break;
                    case '~':
                        row.push('puddle');
                        break;
                    case '.':
                    case '+': // old "build pad" marker: placement is free now, so it is plain floor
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

    /** Tile right in front of a door, where cats step in: always kept clear. */
    isDoorway(x: number, y: number): boolean {
        return this.doors.some((d) => d.x === x && d.y === y);
    }

    /** Can a machine stand here (ignoring other machines)? Open floor, not a doorway. */
    buildable(x: number, y: number): boolean {
        return this.tile(x, y) === 'floor' && !this.isDoorway(x, y);
    }

    /** Why a tile cannot take a machine (null = it can), for player feedback. */
    blockedReason(x: number, y: number): string | null {
        const t = this.tile(x, y);
        if (t === null) return 'off the board';
        if (t === 'crate') return 'crate in the way';
        if (t === 'puddle') return 'too wet';
        if (t === 'box') return 'that is a box';
        if (this.isDoorway(x, y)) return 'keep the door clear';
        return null;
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
            if (t !== 'floor' || (!p.fixed && this.isDoorway(p.x, p.y))) errs.push(`${p.type} on ${t} at ${k}`);
        }
        return errs;
    }
}
