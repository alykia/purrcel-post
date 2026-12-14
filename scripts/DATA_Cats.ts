/**
 * DATA_Cats
 * ---------
 * Cat attributes (colour, size, and fluffy fur) and how each value looks.
 * Adding a colour = add it to CatColor, COLORS, COLOR_LABEL and CAT_PALETTES.
 */

export type CatColor = 'white' | 'orange' | 'black';
export type CatSize = 'small' | 'medium' | 'large';

export const COLORS: CatColor[] = ['white', 'orange', 'black'];
export const SIZES: CatSize[] = ['small', 'medium', 'large'];

export interface CatAttrs {
    color: CatColor;
    size: CatSize;
    /** Fluffy fur (from the Fluffifier). Missing = smooth. */
    fluffy?: boolean;
}

export const COLOR_LABEL: Record<CatColor, string> = { white: 'White', orange: 'Orange', black: 'Black' };
export const SIZE_LABEL: Record<CatSize, string> = { small: 'Small', medium: 'Medium', large: 'Large' };

/** One step bigger; large stays large. */
export function sizeUp(s: CatSize): CatSize {
    const i = SIZES.indexOf(s);
    return SIZES[Math.min(SIZES.length - 1, i + 1)];
}

/** One step smaller; small stays small. */
export function sizeDown(s: CatSize): CatSize {
    const i = SIZES.indexOf(s);
    return SIZES[Math.max(0, i - 1)];
}

export function sameCat(a: CatAttrs, b: CatAttrs): boolean {
    return a.color === b.color && a.size === b.size && !!a.fluffy === !!b.fluffy;
}

export function describeCat(a: CatAttrs): string {
    return `${a.fluffy ? 'Fluffy ' : ''}${a.fluffy ? SIZE_LABEL[a.size].toLowerCase() : SIZE_LABEL[a.size]} ${COLOR_LABEL[a.color].toLowerCase()}`;
}

export interface CatPalette {
    fur: string;
    furShade: string;
    muzzle: string;
    stripe: string | null;
    outline: string;
    earInner: string;
    eye: string;
    /** Iris colour (black cats get yellow eyes so their faces read). */
    iris: string | null;
    nose: string;
    blush: string;
}

export const CAT_PALETTES: Record<CatColor, CatPalette> = {
    white: {
        fur: '#fffaf2',
        furShade: '#eee0d0',
        muzzle: '#ffffff',
        stripe: null,
        outline: '#5b4639',
        earInner: '#ffc4c8',
        eye: '#3a2c2a',
        iris: null,
        nose: '#ff9aa6',
        blush: 'rgba(255,140,150,0.45)',
    },
    orange: {
        fur: '#f8a54f',
        furShade: '#e48a35',
        muzzle: '#ffe0b8',
        stripe: '#d9732a',
        outline: '#6b3d1f',
        earInner: '#ffc0a8',
        eye: '#3a2620',
        iris: null,
        nose: '#ff8f8a',
        blush: 'rgba(255,110,110,0.4)',
    },
    black: {
        fur: '#3e3747',
        furShade: '#2c2633',
        muzzle: '#585064',
        stripe: null,
        outline: '#1c1820',
        earInner: '#8a6a7e',
        eye: '#16131a',
        iris: '#ffd84a',
        nose: '#e28aa0',
        blush: 'rgba(255,120,160,0.28)',
    },
};

/** Overall drawing scale per size (relative to a cell). */
export const SIZE_SCALE: Record<CatSize, number> = { small: 0.64, medium: 0.82, large: 1.0 };
/** Extra body width per size: large cats are visibly chonky. */
export const SIZE_WIDTH: Record<CatSize, number> = { small: 1.0, medium: 1.06, large: 1.34 };
