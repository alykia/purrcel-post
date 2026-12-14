/**
 * Level checker:  npm.cmd test   (or: npx tsx tools/levels.ts [--solve])
 *
 * For every level:
 *   - the layout parses, doors / boxes / fixed machines are valid,
 *   - the reference solution only uses the tray's pieces and SUCCEEDS,
 *   - the empty board (nothing placed) FAILS,
 *   - with --solve: brute-forces every placement of the tray (any subset, all rotations / colours)
 *     and reports how many distinct solutions exist.
 */
import { LEVELS, LevelDef } from '../scripts/DATA_Levels';
import { COMPONENTS, Placement, ComponentType } from '../scripts/DATA_Components';
import { COLORS } from '../scripts/DATA_Cats';
import { Board } from '../scripts/SIM_Board';
import { simulate } from '../scripts/SIM_Run';
import { Dir } from '../scripts/SIM_Types';

const solve = process.argv.includes('--solve');
let failed = 0;

for (const lv of LEVELS) {
    const errs: string[] = [];
    let board: Board;
    try {
        board = new Board(lv);
    } catch (e) {
        console.log(`L${lv.id} ${lv.name}: ${(e as Error).message}`);
        failed++;
        continue;
    }
    const fixed = lv.fixed ?? [];
    errs.push(...board.checkPlacements([...fixed, ...lv.solution]).map((e) => `placement: ${e}`));
    for (const item of lv.tray) {
        const used = lv.solution.filter((p) => p.type === item.type).length;
        if (used > item.count) errs.push(`solution uses ${used} ${item.type}, tray has ${item.count}`);
    }
    for (const p of lv.solution) if (!lv.tray.some((t) => t.type === p.type)) errs.push(`solution uses ${p.type}, not in tray`);

    const sol = simulate(board, [...fixed, ...lv.solution]);
    if (!sol.outcome.success) errs.push(`solution FAILS: ${JSON.stringify(sol.outcome.fail)}`);
    const empty = simulate(board, fixed);
    if (empty.outcome.success) errs.push('empty board already succeeds');

    let extra = '';
    if (solve) {
        const t0 = Date.now();
        const { count, sims } = countSolutions(lv, board);
        extra = `  solutions: ${count} (${sims} sims, ${Date.now() - t0} ms)`;
    }
    const status = errs.length ? 'FAIL' : 'ok  ';
    console.log(`${status} L${lv.id} ${lv.name.padEnd(18)} cats ${sol.cats.length}, ${sol.tEnd.toFixed(1)} ticks, empty -> ${empty.outcome.fail?.kind}${extra}`);
    for (const e of errs) console.log('       - ' + e);
    if (errs.length) failed++;
}

if (failed) {
    console.log(`\n${failed} level(s) have problems.`);
    process.exit(1);
}
console.log('\nAll levels OK.');

/** Exhaustive search over placements of the tray pieces on free pads (pieces may be left unused). */
function countSolutions(lv: LevelDef, board: Board): { count: number; sims: number } {
    const fixed = lv.fixed ?? [];
    const pads: { x: number; y: number }[] = [];
    for (let y = 0; y < board.h; y++)
        for (let x = 0; x < board.w; x++) if (board.buildable(x, y) && !fixed.some((f) => f.x === x && f.y === y)) pads.push({ x, y });
    const pieces: ComponentType[] = [];
    for (const t of lv.tray) for (let i = 0; i < t.count; i++) pieces.push(t.type);

    const variants = (type: ComponentType): { dir: Dir; color?: (typeof COLORS)[number] }[] => {
        const def = COMPONENTS[type];
        if (def.colorable) return COLORS.map((c) => ({ dir: 0 as Dir, color: c }));
        const n = def.rotations || 1;
        return Array.from({ length: n }, (_, i) => ({ dir: i as Dir }));
    };

    let count = 0;
    let sims = 0;
    const seen = new Set<string>();
    const used = new Set<number>();
    const chosen: Placement[] = [];
    const rec = (pi: number, minPad: number, prevType: ComponentType | null) => {
        if (pi === pieces.length) {
            const keyStr = chosen
                .map((p) => `${p.type}${p.x},${p.y},${p.dir},${p.color ?? ''}`)
                .sort()
                .join('|');
            if (seen.has(keyStr)) return;
            seen.add(keyStr);
            sims++;
            if (simulate(board, [...fixed, ...chosen]).outcome.success) count++;
            return;
        }
        const type = pieces[pi];
        // Leave this piece unused.
        rec(pi + 1, pieces[pi + 1] === type ? pads.length : 0, type);
        // Identical pieces: keep pad indices increasing to avoid permutations.
        const start = prevType === type ? minPad : 0;
        for (let i = start; i < pads.length; i++) {
            if (used.has(i)) continue;
            for (const v of variants(type)) {
                used.add(i);
                chosen.push({ type, x: pads[i].x, y: pads[i].y, dir: v.dir, color: v.color });
                rec(pi + 1, i + 1, type);
                chosen.pop();
                used.delete(i);
            }
        }
    };
    rec(0, 0, null);
    return { count, sims };
}
