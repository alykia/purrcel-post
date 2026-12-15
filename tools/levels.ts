/**
 * Level checker:  npm.cmd test   (or: npx tsx tools/levels.ts [--solve] [--show] [--level N])
 *
 * For every campaign level (scripts/DATA_Campaign.ts) it runs GEN_Validate in strict mode:
 *   - the layout parses and fits one screen, fixed machines and the reference sit on legal tiles,
 *   - the reference solution only uses the tray's pieces and delivers every cat (real simulation),
 *   - the empty board FAILS, and every reference piece is needed,
 *   - with --solve: searches the free-placement space and reports how many distinct solutions
 *     it finds and the fewest pieces one needs (--show prints a few of them).
 *
 * The search (scripts/GEN_Search.ts) is "path guided": a machine only matters on a tile some cat
 * actually reaches, so each step only tries the next piece on tiles the cats visited.
 * For difficulty and shortcuts, see tools/difficulty.ts.
 */
import { LevelDef } from '../scripts/DATA_Levels';
import { CAMPAIGN as LEVELS } from '../scripts/DATA_Campaign';
import { validateLevel } from '../scripts/GEN_Validate';
import { Placement } from '../scripts/DATA_Components';
import { Board } from '../scripts/SIM_Board';
import { simulate } from '../scripts/SIM_Run';
import { fmtPiece, searchSolutions } from '../scripts/GEN_Search';

const args = process.argv.slice(2);
const solve = args.includes('--solve');
const show = args.includes('--show');
const only = args.includes('--level') ? Number(args[args.indexOf('--level') + 1]) : null;
const BUDGET = 400_000;
let failed = 0;

for (const lv of LEVELS) {
    if (only !== null && lv.id !== only) continue;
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
    errs.push(...validateLevel(lv, { strict: true }));
    const sol = simulate(board, [...fixed, ...lv.solution]);
    const empty = simulate(board, fixed);
    let extra = '';
    let found: Placement[][] = [];
    if (solve) {
        const t0 = Date.now();
        const r = searchSolutions(lv, board, { budget: BUDGET });
        found = r.solutions;
        const minPieces = Math.min(...found.map((s) => s.length));
        extra = `  solutions: ${found.length}${r.capped ? '+' : ''}, fewest pieces ${isFinite(minPieces) ? minPieces : '-'} (${r.sims} sims, ${Date.now() - t0} ms)`;
        if (found.length === 0 && !r.capped) errs.push('search found no solution');
        if (found.length === 0 && r.capped) extra += '  (search too big to finish; the reference solution is checked above)';
    }
    const status = errs.length ? 'FAIL' : 'ok  ';
    console.log(`${status} L${lv.id} ${lv.name.padEnd(26)} ${(lv.difficulty ?? '').padEnd(11)} cats ${sol.cats.length}, ${sol.tEnd.toFixed(1)} ticks, empty -> ${empty.outcome.fail?.kind}${extra}`);
    for (const e of errs) console.log('       - ' + e);
    if (show) {
        for (const s of found.slice(0, 8)) console.log('         ' + s.map(fmtPiece).join('  '));
    }
    if (errs.length) failed++;
}

if (failed) {
    console.log(`\n${failed} level(s) have problems.`);
    process.exit(1);
}
console.log('\nAll levels OK.');
