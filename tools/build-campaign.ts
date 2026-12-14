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

const PLAN: Record<number, [TemplateId, Tier]> = {
    13: ['transform', 'easy'],
    14: ['directional', 'easy'],
    15: ['chaos', 'easy'],
    16: ['airborne', 'easy'],
    17: ['duplicate', 'easy'],
    18: ['teleport', 'easy'],
    19: ['mixed', 'easy'],
    20: ['specialize', 'easy'],
    21: ['obstacle', 'medium'],
    22: ['chaos', 'easy'],
    24: ['airborne', 'medium'],
    25: ['branching', 'medium'],
    27: ['teleport', 'medium'],
    28: ['transform', 'medium'],
    29: ['duplicate', 'medium'],
    30: ['chaos', 'medium'],
    31: ['mixed', 'medium'],
    32: ['specialize', 'medium'],
    33: ['directional', 'medium'],
    34: ['branching', 'medium'],
    35: ['chaos', 'easy'],
    36: ['airborne', 'medium'],
    37: ['mixed', 'challenging'],
    39: ['teleport', 'medium'],
    40: ['specialize', 'medium'],
    41: ['transform', 'easy'],
    42: ['obstacle', 'challenging'],
    43: ['specialize', 'challenging'],
    44: ['chaos', 'medium'],
    45: ['airborne', 'challenging'],
    46: ['mixed', 'challenging'],
    47: ['duplicate', 'easy'],
    48: ['teleport', 'challenging'],
    49: ['branching', 'challenging'],
};

const names = new Set(HAND_LEVELS.map((l) => l.name.replace(/ (Jr\.|Lite|II|Deluxe|Supreme|Extreme|Max)$/, '')));
const out: LevelDef[] = [];
let tries = 0;
for (const [idStr, [template, tier]] of Object.entries(PLAN)) {
    const id = Number(idStr);
    if (HAND_LEVELS.some((l) => l.id === id)) throw new Error(`slot ${id} is hand-made`);
    let got: LevelDef | null = null;
    for (let k = 0; k < 400 && !got; k++) {
        tries++;
        const seed = id * 1000 + k;
        const res = generateLevel(seed, { tier, template, id, allowed: knownMachines(id) });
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
    console.log(`L${id} ${template}/${tier}: "${got.name}" seed ${got.seed}, ${got.solution.length} pieces`);
}

const reserve: LevelDef[] = [];
const tiers: Tier[] = ['easy', 'medium', 'medium', 'challenging'];
for (let i = 0; reserve.length < 24; i++) {
    const tier = tiers[i % tiers.length];
    const res = generateLevel(900_000 + i * 31, { tier, id: 0 });
    if (res.level && !validateLevel(res.level, { strict: true }).length) reserve.push(res.level);
}

const header = (what: string) => `/**\n * ${what}\n * Written by tools/build-campaign.ts from fixed seeds. Do not edit by hand: change the plan or\n * the generator and run the tool again.\n */\nimport { LevelDef } from './DATA_Levels';\n\n`;
writeFileSync('scripts/DATA_CampaignGen.ts', header('Generated campaign levels (13-49, except the hand-made slots).') + `export const CAMPAIGN_GEN: LevelDef[] = ${JSON.stringify(out, null, 4)};\n`);
writeFileSync('scripts/DATA_Reserve.ts', header('Reserve pool: validated levels endless mode falls back on if generation ever fails.') + `export const RESERVE: LevelDef[] = ${JSON.stringify(reserve, null, 4)};\n`);
console.log(`\nWrote ${out.length} campaign levels (${tries} seeds tried) and ${reserve.length} reserve levels.`);
