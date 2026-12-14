/**
 * SIM_Types
 * ---------
 * Grid directions and small helpers shared by the simulation, the data and the view.
 * Board coordinates: x = column (0 = left), y = row (0 = top).
 */

/** 0 = right, 1 = down, 2 = left, 3 = up (clockwise order, so +1 = rotate clockwise). */
export type Dir = 0 | 1 | 2 | 3;

export const DX = [1, 0, -1, 0] as const;
export const DY = [0, 1, 0, -1] as const;

export function rotCW(d: Dir): Dir {
    return ((d + 1) % 4) as Dir;
}

export function opposite(d: Dir): Dir {
    return ((d + 2) % 4) as Dir;
}

export interface Cell {
    x: number;
    y: number;
}

export type Side = 'left' | 'right' | 'top' | 'bottom';

/** Direction a cat moves in when it comes in through a door on this side of the board. */
export function inwardDir(side: Side): Dir {
    switch (side) {
        case 'left':
            return 0;
        case 'top':
            return 1;
        case 'right':
            return 2;
        case 'bottom':
            return 3;
    }
}

/** Small deterministic hash (used to pick message variants without randomness). */
export function hash(n: number): number {
    let x = (n | 0) ^ 0x9e3779b9;
    x = Math.imul(x ^ (x >>> 16), 0x85ebca6b);
    x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
    return (x ^ (x >>> 16)) >>> 0;
}
