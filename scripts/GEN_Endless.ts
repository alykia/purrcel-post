/**
 * GEN_Endless
 * -----------
 * Endless mode (levels 51+). Level n always uses the same seed and difficulty, so it is the
 * same puzzle on every device; the game also saves the generated definition, so a level never
 * changes once seen (even if the generator is updated later).
 *
 * Difficulty does not climb forever: it cycles through a fixed rhythm with regular easy
 * "spectacle" breathers. If generation ever fails (bounded attempts), a level from the
 * validated reserve pool is used instead, so the game never freezes or shows a broken puzzle.
 */
import { LevelDef } from './DATA_Levels';
import { RESERVE } from './DATA_Reserve';
import { generateLevel, TemplateId, Tier } from './GEN_Generator';
import { validateLevel } from './GEN_Validate';

export const CAMPAIGN_LENGTH = 50;

/** 10-level rhythm: easy, medium, spectacle, medium, challenging, easy, medium, spectacle, medium, challenging-ish. */
const RHYTHM: [Tier, TemplateId | null][] = [
    ['easy', null],
    ['medium', null],
    ['easy', 'chaos'],
    ['medium', null],
    ['challenging', null],
    ['easy', null],
    ['medium', null],
    ['medium', 'chaos'],
    ['easy', null],
    ['challenging', null],
];

export function endlessSeed(n: number): number {
    return (Math.imul(n, 2654435761) ^ 0x5bd1e995) >>> 0;
}

export function endlessPlan(n: number): { tier: Tier; template?: TemplateId } {
    const [tier, template] = RHYTHM[(n - CAMPAIGN_LENGTH - 1) % RHYTHM.length];
    return { tier, template: template ?? undefined };
}

export function endlessLevel(n: number): { level: LevelDef; fromReserve: boolean; ms: number } {
    const plan = endlessPlan(n);
    const out = generateLevel(endlessSeed(n), { ...plan, id: n, maxAttempts: 80 });
    if (out.level && validateLevel(out.level, { strict: true }).length === 0) return { level: out.level, fromReserve: false, ms: out.stats.ms };
    const r = RESERVE[n % RESERVE.length];
    return { level: { ...JSON.parse(JSON.stringify(r)), id: n }, fromReserve: true, ms: out.stats.ms };
}
