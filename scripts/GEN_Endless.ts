/**
 * GEN_Endless
 * -----------
 * Endless mode (levels 51+). Level n always uses the same seed and difficulty, so it is the
 * same puzzle on every device; the game also saves the generated definition, so a level never
 * changes once seen (even if the generator is updated later).
 *
 * Difficulty does not climb forever: it cycles through a fixed rhythm that stays around the
 * medium-to-advanced part of the campaign (levels ~25-49), with a lighter level or a "spectacle"
 * (lots of cats) every few levels. Each slot sets a piece range and a GEN_Difficulty score band,
 * and the generator rejects puzzles with obvious shortcuts. If generation ever fails (bounded
 * attempts), a level from the validated reserve pool is used instead, so the game never freezes
 * or shows a broken puzzle.
 */
import { LevelDef } from './DATA_Levels';
import { RESERVE } from './DATA_Reserve';
import { GenOptions, generateLevel, TemplateId, Tier } from './GEN_Generator';
import { validateLevel } from './GEN_Validate';

export const CAMPAIGN_LENGTH = 50;

export interface EndlessSlot {
    tier: Tier;
    template?: TemplateId;
    pieces: [number, number];
    band: [number, number];
}

/** 10-level rhythm (see DIFFICULTY.curve in GEN_Difficulty for what the bands mean). */
export const ENDLESS_RHYTHM: EndlessSlot[] = [
    { tier: 'medium', pieces: [4, 5], band: [6, 10] },
    { tier: 'challenging', pieces: [5, 7], band: [8, 13] },
    { tier: 'medium', template: 'chaos', pieces: [4, 6], band: [6, 10] }, // spectacle
    { tier: 'challenging', pieces: [5, 7], band: [9, 13] },
    { tier: 'challenging', template: 'combo', pieces: [6, 8], band: [10.5, 15] },
    { tier: 'medium', pieces: [4, 5], band: [6, 9.5] }, // lighter
    { tier: 'challenging', pieces: [5, 7], band: [8.5, 13] },
    { tier: 'challenging', template: 'chaos', pieces: [5, 6], band: [8, 11] }, // spectacle
    { tier: 'challenging', pieces: [6, 8], band: [10, 14] },
    { tier: 'challenging', template: 'combo', pieces: [7, 9], band: [12, 16] },
];

export function endlessSeed(n: number): number {
    return (Math.imul(n, 2654435761) ^ 0x5bd1e995) >>> 0;
}

export function endlessPlan(n: number): EndlessSlot {
    return ENDLESS_RHYTHM[(n - CAMPAIGN_LENGTH - 1) % ENDLESS_RHYTHM.length];
}

/** Generator options for a rhythm slot (board sizes grow with the piece count). */
export function endlessOptions(slot: EndlessSlot): GenOptions {
    const big = slot.pieces[1] >= 7;
    return { tier: slot.tier, template: slot.template, pieces: slot.pieces, band: slot.band, noShortcut: true, w: big ? [6, 7] : [5, 6], h: big ? [7, 8] : [6, 7] };
}

export function endlessLevel(n: number): { level: LevelDef; fromReserve: boolean; ms: number } {
    const out = generateLevel(endlessSeed(n), { ...endlessOptions(endlessPlan(n)), id: n, maxAttempts: 150 });
    if (out.level && validateLevel(out.level, { strict: true }).length === 0) return { level: out.level, fromReserve: false, ms: out.stats.ms };
    const r = RESERVE[n % RESERVE.length];
    return { level: { ...JSON.parse(JSON.stringify(r)), id: n }, fromReserve: true, ms: out.stats.ms };
}
