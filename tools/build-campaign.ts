/**
 * Builds the generated part of the campaign:  npx tsx tools/build-campaign.ts
 *
 * Fills every campaign slot that has no hand-made level with a generated one, following the
 * PLAN below (template + tier per level, alternating hard and easy). For each slot it tries
 * fixed seeds in order until the generator returns a strictly valid level with a name not used
 * elsewhere, then freezes the result into scripts/DATA_CampaignGen.ts (plain data). It also
 * writes scripts/DATA_Reserve.ts: validated fallback levels for endless mode.
 *
 * Re-running gives the same files (seeds are fixed), unless the generator itself changed.
 */
import { writeFileSync } from 'node:fs';
import { HAND_LEVELS, knownMachines } from '../scripts/DATA_Campaign';
import { LevelDef } from '../scripts/DATA_Levels';
import { generateLevel, TemplateId, Tier } from '../scripts/GEN_Generator';
import { validateLevel } from '../scripts/GEN_Validate';
import { analyzeDifficulty, DIFFICULTY } from '../scripts/GEN_Difficulty';
import { ENDLESS_RHYTHM, endlessOptions } from '../scripts/GEN_Endless';

/**
 * The difficulty curve (see DIFFICULTY.curve in scripts/GEN_Difficulty.ts): for each generated
 * slot, the template, the generator tier, the number of reference pieces and the score band the
 * level must land in. Bands rise block by block, with lower "breather" / spectacle slots mixed
 * in, and no two neighbouring slots share a template.
 */
type Slot = [TemplateId, Tier, [number, number], [number, number]];
const PLAN: Record<number, Slot> = {
    // 13-20: simple combinations, 3-4 pieces
    13: ['transform', 'medium', [3, 4], [4.5, 6.5]],
    15: ['chaos', 'medium', [3, 4], [5, 7.5]], // spectacle
    16: ['airborne', 'medium', [3, 4], [4.5, 7]],
    17: ['duplicate', 'medium', [3, 4], [5, 8]],
    18: ['teleport', 'medium', [3, 4], [4.5, 7.5]],
    19: ['mixed', 'medium', [3, 4], [5.5, 8]],
    // 21-30: more varied layouts, 4-5 pieces
    21: ['obstacle', 'medium', [4, 5], [6, 8.5]],
    22: ['specialize', 'medium', [4, 5], [7, 10]],
    24: ['airborne', 'medium', [4, 5], [6, 9]],
    25: ['branching', 'medium', [4, 5], [7, 10]],
    27: ['teleport', 'medium', [4, 5], [6.5, 9.5]],
    28: ['transform', 'medium', [4, 5], [6, 9]],
    29: ['chaos', 'medium', [4, 5], [6, 8.5]], // spectacle breather
    30: ['combo', 'challenging', [4, 6], [8, 10]],
    // 31-40: more involved, 5-7 pieces
    31: ['mixed', 'challenging', [5, 6], [8, 11]],
    33: ['branching', 'challenging', [5, 7], [9, 12]],
    34: ['airborne', 'challenging', [5, 6], [8, 11]],
    35: ['chaos', 'challenging', [5, 6], [8, 11]], // spectacle breather
    36: ['specialize', 'challenging', [5, 7], [9.5, 13]],
    37: ['teleport', 'challenging', [5, 7], [8.5, 12]],
    39: ['duplicate', 'challenging', [5, 7], [9, 12.5]],
    40: ['combo', 'challenging', [6, 7], [10.5, 13]],
    // 41-49: advanced but approachable, 6-9 pieces
    41: ['mixed', 'challenging', [6, 7], [10, 13]],
    42: ['airborne', 'challenging', [6, 8], [10, 14]],
    43: ['specialize', 'challenging', [6, 8], [11, 15]],
    45: ['duplicate', 'challenging', [6, 7], [10, 13]], // 44 is the spectacle breather
    46: ['teleport', 'challenging', [6, 8], [11, 15]],
    47: ['branching', 'challenging', [7, 8], [11.5, 15.5]],
    48: ['combo', 'challenging', [7, 9], [13, 16.5]],
    49: ['combo', 'challenging', [7, 9], [12.5, 16.5]],
};

/** Board sizes per block: more room for more pieces (always within one phone screen). */
const sizeFor = (id: number): { w: [number, number]; h: [number, number] } => (id <= 20 ? { w: [5, 6], h: [5, 7] } : id <= 30 ? { w: [5, 6], h: [6, 7] } : id <= 40 ? { w: [6, 7], h: [6, 8] } : { w: [6, 7], h: [7, 8] });

const names = new Set(HAND_LEVELS.map((l) => l.name.replace(/ (Jr\.|Lite|II|Deluxe|Supreme|Extreme|Max)$/, '')));
const out: LevelDef[] = [];
let tries = 0;
for (const [idStr, [template, tier, pieces, band]] of Object.entries(PLAN)) {
    const id = Number(idStr);
    if (HAND_LEVELS.some((l) => l.id === id)) throw new Error(`slot ${id} is hand-made`);
    let got: LevelDef | null = null;
    for (let k = 0; k < 400 && !got; k++) {
        tries++;
        const seed = id * 1000 + k;
        const res = generateLevel(seed, { tier, template, id, allowed: knownMachines(id), pieces, band, noShortcut: true, shortcutBudget: DIFFICULTY.budget.report, ...sizeFor(id), maxAttempts: 120 });
        const lv = res.level;
        if (!lv) continue;
        const base = lv.name.replace(/ (Jr\.|Lite|II|Deluxe|Supreme|Extreme|Max)$/, '');
        if (names.has(base)) continue;
        // spectacle levels must actually have a crowd
        if (template === 'chaos' && lv.boxes.reduce((n, b) => n + b.wants.reduce((m, w) => m + w.count, 0), 0) < 3) continue;
        if (validateLevel(lv, { strict: true }).length) continue;
        names.add(base);
        lv.name = base; // campaign levels keep the plain name; suffixes are for endless mode
        got = lv;
    }
    if (!got) throw new Error(`no level for slot ${id}`);
    out.push(got);
    console.log(`L${id} ${template}/${tier}: "${got.name}" seed ${got.seed}, ${got.solution.length} pieces, score ${analyzeDifficulty(got, { search: false }).score}`);
}

// Reserve: built exactly like endless levels (same rhythm of difficulty), from other seeds.
const reserve: LevelDef[] = [];
for (let i = 0; reserve.length < 24; i++) {
    const slot = ENDLESS_RHYTHM[reserve.length % ENDLESS_RHYTHM.length];
    const res = generateLevel(900_000 + i * 31, { ...endlessOptions(slot), id: 0 });
    if (res.level && !validateLevel(res.level, { strict: true }).length) reserve.push(res.level);
}

const header = (what: string) => `/**\n * ${what}\n * Written by tools/build-campaign.ts from fixed seeds. Do not edit by hand: change the plan or\n * the generator and run the tool again.\n */\nimport { LevelDef } from './DATA_Levels';\n\n`;
writeFileSync('scripts/DATA_CampaignGen.ts', header('Generated campaign levels (13-49, except the hand-made slots).') + `export const CAMPAIGN_GEN: LevelDef[] = ${JSON.stringify(out, null, 4)};\n`);
writeFileSync('scripts/DATA_Reserve.ts', header('Reserve pool: validated levels endless mode falls back on if generation ever fails.') + `export const RESERVE: LevelDef[] = ${JSON.stringify(reserve, null, 4)};\n`);
console.log(`\nWrote ${out.length} campaign levels (${tries} seeds tried) and ${reserve.length} reserve levels.`);
