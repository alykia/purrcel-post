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
 * The search is "path guided": a machine only matters on a tile some cat actually reaches, so
 * each step runs the level and only tries the next piece on tiles the cats visited. This covers
 * every solution where each machine is touched by a cat, which is every solution that matters.
 */
import { LevelDef } from '../scripts/DATA_Levels';
import { CAMPAIGN as LEVELS } from '../scripts/DATA_Campaign';
import { validateLevel } from '../scripts/GEN_Validate';
import { COMPONENTS, Placement, ComponentType } from '../scripts/DATA_Components';
import { COLORS } from '../scripts/DATA_Cats';
import { Board } from '../scripts/SIM_Board';
import { simulate } from '../scripts/SIM_Run';
import { Dir } from '../scripts/SIM_Types';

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
        const r = search(lv, board);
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
        for (const s of found.slice(0, 8)) console.log('         ' + s.map(fmt).join('  '));
    }
    if (errs.length) failed++;
}

if (failed) {
    console.log(`\n${failed} level(s) have problems.`);
    process.exit(1);
}
console.log('\nAll levels OK.');

function fmt(p: Placement): string {
    const d = COMPONENTS[p.type];
    const arrow = d.rotations === 4 ? '>v<^'[p.dir] : d.rotations === 2 ? '-|'[p.dir % 2] : '';
    return `${p.type}${arrow}${p.color ? ":" + p.color : ""}${p.pair !== undefined ? "#" + p.pair : ""}@${p.x},${p.y}`;
}

function variants(type: ComponentType): { dir: Dir; color?: (typeof COLORS)[number] }[] {
    const def = COMPONENTS[type];
    if (def.colorable) return COLORS.map((c) => ({ dir: 0 as Dir, color: c }));
    const n = def.rotations || 1;
    return Array.from({ length: n }, (_, i) => ({ dir: i as Dir }));
}

function search(lv: LevelDef, board: Board): { solutions: Placement[][]; sims: number; capped: boolean } {
    const fixed = lv.fixed ?? [];
    const key = (cfg: Placement[]) =>
        cfg
            .map(fmt)
            .sort()
            .join(' ');
    const seen = new Set<string>();
    const solutions: Placement[][] = [];
    let sims = 0;
    let capped = false;

    // Breadth first: all 1-piece setups, then 2-piece ones... so the simplest solutions come first.
    // Tray slots are keyed by type, and by pair for teleporters (placed as a whole pair).
    type Node = { cfg: Placement[]; left: Map<string, number> };
    const slotKey = (t: { type: ComponentType; pair?: number }) => (t.type === 'teleporter' ? `teleporter#${t.pair ?? 0}` : t.type);
    const left0 = new Map<string, number>();
    for (const t of lv.tray) left0.set(slotKey(t), (left0.get(slotKey(t)) ?? 0) + t.count);
    let layer: Node[] = [{ cfg: [], left: left0 }];
    const MAX_LAYER = 150_000; // memory guard for big levels: the count is then a lower bound
    while (layer.length && !capped) {
        const next: Node[] = [];
        for (const { cfg, left } of layer) {
            const k = key(cfg);
            if (seen.has(k)) continue;
            seen.add(k);
            if (sims >= BUDGET) {
                capped = true;
                break;
            }
            sims++;
            const res = simulate(board, [...fixed, ...cfg]);
            if (res.outcome.success) {
                solutions.push(cfg);
                continue;
            }
            // Tiles the cats reach this run, where a new machine would change something.
            const taken = new Set([...fixed, ...cfg].map((p) => `${p.x},${p.y}`));
            const tiles = new Map<string, { x: number; y: number }>();
            for (const c of res.cats) {
                for (const m of c.moves) {
                    if (m.kind !== 'walk' && m.kind !== 'fly' && m.kind !== 'float') continue;
                    const t = `${m.tx},${m.ty}`;
                    if (!taken.has(t) && board.buildable(m.tx, m.ty)) tiles.set(t, { x: m.tx, y: m.ty });
                }
            }
            for (const tile of tiles.values()) {
                for (const [slot, n] of left) {
                    if (n <= 0) continue;
                    if (slot.startsWith('teleporter#')) {
                        // a portal only does something with its twin: place both, the twin anywhere free
                        if (n < 2) continue;
                        const pair = Number(slot.split('#')[1]);
                        const rest = new Map(left).set(slot, n - 2);
                        for (let y = 0; y < board.h; y++) {
                            for (let x = 0; x < board.w; x++) {
                                if ((x === tile.x && y === tile.y) || taken.has(`${x},${y}`) || !board.buildable(x, y)) continue;
                                next.push({ cfg: [...cfg, { type: 'teleporter', x: tile.x, y: tile.y, dir: 0, pair }, { type: 'teleporter', x, y, dir: 0, pair }], left: rest });
                            }
                        }
                        continue;
                    }
                    const type = slot as ComponentType;
                    const rest = new Map(left).set(slot, n - 1);
                    for (const v of variants(type)) next.push({ cfg: [...cfg, { type, x: tile.x, y: tile.y, dir: v.dir, color: v.color }], left: rest });
                }
            }
        }
        if (next.length > MAX_LAYER) {
            capped = true;
            next.length = MAX_LAYER;
        }
        layer = next;
    }
    return { solutions, sims, capped };
}
