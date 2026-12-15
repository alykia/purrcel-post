/**
 * Endless-mode bench (development only):  npx tsx tools/endless.ts [--from 51] [--n 100]
 *
 * Generates endless levels exactly as the game does (GEN_Endless: fixed seed + difficulty rhythm
 * per level number), then reports for each rhythm slot: success rate, reserve fallbacks, time,
 * reference pieces and GEN_Difficulty score, plus rejection reasons and determinism.
 */
import { analyzeDifficulty } from '../scripts/GEN_Difficulty';
import { CAMPAIGN_LENGTH, endlessOptions, endlessPlan, endlessSeed, ENDLESS_RHYTHM } from '../scripts/GEN_Endless';
import { generateLevel } from '../scripts/GEN_Generator';
import { validateLevel } from '../scripts/GEN_Validate';

const args = process.argv.slice(2);
const arg = (k: string, d: number) => (args.includes(k) ? Number(args[args.indexOf(k) + 1]) : d);
const from = arg('--from', CAMPAIGN_LENGTH + 1);
const N = arg('--n', 100);

type Row = { ok: number; n: number; ms: number[]; pieces: number[]; score: number[]; shortcuts: number };
const per = ENDLESS_RHYTHM.map((): Row => ({ ok: 0, n: 0, ms: [], pieces: [], score: [], shortcuts: 0 }));
const rejects: Record<string, number> = {};
let reserve = 0;
let invalid = 0;
let nondet = 0;
let worst = 0;
for (let n = from; n < from + N; n++) {
    const slot = (n - CAMPAIGN_LENGTH - 1) % ENDLESS_RHYTHM.length;
    const t0 = Date.now();
    const out = generateLevel(endlessSeed(n), { ...endlessOptions(endlessPlan(n)), id: n, maxAttempts: 150 });
    const ms = Date.now() - t0;
    worst = Math.max(worst, ms);
    for (const [k, v] of Object.entries(out.stats.rejects)) rejects[k] = (rejects[k] ?? 0) + v;
    const row = per[slot];
    row.n++;
    row.ms.push(ms);
    if (!out.level) {
        reserve++;
        continue;
    }
    if (validateLevel(out.level, { strict: true }).length) invalid++;
    const again = generateLevel(endlessSeed(n), { ...endlessOptions(endlessPlan(n)), id: n, maxAttempts: 150 });
    if (JSON.stringify(again.level) !== JSON.stringify(out.level)) nondet++;
    const d = analyzeDifficulty(out.level);
    row.ok++;
    row.pieces.push(d.pieces);
    row.score.push(d.score);
    if (d.shortcut) row.shortcuts++;
}
const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
console.log(`Endless levels ${from}-${from + N - 1}:`);
ENDLESS_RHYTHM.forEach((s, i) => {
    const r = per[i];
    console.log(
        `  slot ${i + 1} ${(s.template ?? 'any').padEnd(6)} ${s.tier.padEnd(11)} band ${s.band.join('-').padEnd(9)} ok ${r.ok}/${r.n}  pieces ${avg(r.pieces).toFixed(1)}  score ${avg(r.score).toFixed(1)} (${Math.min(...r.score)}-${Math.max(...r.score)})  ${avg(r.ms).toFixed(0)} ms avg  shortcuts found by the big search: ${r.shortcuts}`,
    );
});
console.log(`Reserve fallbacks: ${reserve}. Invalid: ${invalid}. Not deterministic: ${nondet}. Slowest: ${worst} ms.`);
console.log('Rejected candidates by reason:');
for (const [k, v] of Object.entries(rejects).sort((a, b) => b[1] - a[1]).slice(0, 12)) console.log(`  ${String(v).padStart(6)}  ${k}`);
