/**
 * GEN_Search
 * ----------
 * Bounded "path guided" solution search, shared by the level checker, the difficulty scorer and
 * the generator's shortcut check.
 *
 * A machine only matters on a tile some cat actually reaches, so each step runs the level and only
 * tries the next piece on tiles the cats visited. Breadth first: every 1-piece setup, then every
 * 2-piece one, and so on, so the simplest solutions come first. Teleporters are placed as a whole
 * pair (one step, two pieces).
 *
 * It is bounded by a simulation budget and a piece limit. It never claims more than it checked:
 * `clearedSteps` is how many placement steps were searched COMPLETELY without finding a
 * solution, so "no solution with fewer than clearedSteps + 1 placements" is proven, nothing more.
 */
import { COLORS } from './DATA_Cats';
import { COMPONENTS, ComponentType, Placement } from './DATA_Components';
import { LevelDef } from './DATA_Levels';
import { Board } from './SIM_Board';
import { simulate } from './SIM_Run';
import { Dir } from './SIM_Types';

export interface SearchOptions {
    /** Most simulations to run. */
    budget: number;
    /** Stop after this many placement steps (teleporter pair = 1 step). */
    maxSteps?: number;
    /** Stop at the first solution found. */
    firstOnly?: boolean;
    /** Keep at most this many configurations per step (memory guard). */
    maxLayer?: number;
}

export interface SearchResult {
    solutions: Placement[][];
    /** Fewest pieces among the solutions found (Infinity if none). */
    minPieces: number;
    /** Placement steps fully searched with no solution (a proven lower bound - 1). */
    clearedSteps: number;
    sims: number;
    /** Stopped early (budget or memory), so counts are lower bounds. */
    capped: boolean;
}

export function variants(type: ComponentType): { dir: Dir; color?: (typeof COLORS)[number] }[] {
    const def = COMPONENTS[type];
    if (def.colorable) return COLORS.map((c) => ({ dir: 0 as Dir, color: c }));
    const n = def.rotations || 1;
    return Array.from({ length: n }, (_, i) => ({ dir: i as Dir }));
}

export function fmtPiece(p: Placement): string {
    const d = COMPONENTS[p.type];
    const arrow = d.rotations === 4 ? '>v<^'[p.dir] : d.rotations === 2 ? '-|'[p.dir % 2] : '';
    return `${p.type}${arrow}${p.color ? ':' + p.color : ''}${p.pair !== undefined ? '#' + p.pair : ''}@${p.x},${p.y}`;
}

export function searchSolutions(lv: LevelDef, board: Board, opts: SearchOptions): SearchResult {
    const fixed = lv.fixed ?? [];
    const key = (cfg: Placement[]) => cfg.map(fmtPiece).sort().join(' ');
    const seen = new Set<string>();
    const solutions: Placement[][] = [];
    let sims = 0;
    let capped = false;
    let clearedSteps = -1;
    const maxSteps = opts.maxSteps ?? Infinity;
    const maxLayer = opts.maxLayer ?? 150_000;

    type Node = { cfg: Placement[]; left: Map<string, number> };
    const slotKey = (t: { type: ComponentType; pair?: number }) => (t.type === 'teleporter' ? `teleporter#${t.pair ?? 0}` : t.type);
    const left0 = new Map<string, number>();
    for (const t of lv.tray) left0.set(slotKey(t), (left0.get(slotKey(t)) ?? 0) + t.count);
    let layer: Node[] = [{ cfg: [], left: left0 }];
    let step = 0;
    while (layer.length) {
        const next: Node[] = [];
        let layerDone = true;
        let foundHere = false;
        for (const { cfg, left } of layer) {
            const k = key(cfg);
            if (seen.has(k)) continue;
            seen.add(k);
            if (sims >= opts.budget) {
                capped = true;
                layerDone = false;
                break;
            }
            sims++;
            const res = simulate(board, [...fixed, ...cfg]);
            if (res.outcome.success) {
                solutions.push(cfg);
                foundHere = true;
                if (opts.firstOnly) return finish();
                continue;
            }
            if (step >= maxSteps) continue;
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
        if (!layerDone) break;
        if (!foundHere && !solutions.length) clearedSteps = step;
        if (step >= maxSteps) break;
        if (next.length > maxLayer) {
            capped = true;
            next.length = maxLayer; // later layers are then incomplete: only clearedSteps so far is proven
            layer = next;
            step++;
            // run the truncated layer but never count it as cleared
            const r = searchTail();
            return r;
        }
        layer = next;
        step++;
    }
    return finish();

    function searchTail(): SearchResult {
        // Truncated layer: look for solutions in what is left, without extending the proof.
        for (const { cfg } of layer) {
            if (sims >= opts.budget) break;
            const k = key(cfg);
            if (seen.has(k)) continue;
            seen.add(k);
            sims++;
            if (simulate(board, [...fixed, ...cfg]).outcome.success) {
                solutions.push(cfg);
                if (opts.firstOnly) break;
            }
        }
        return finish();
    }

    function finish(): SearchResult {
        return { solutions, minPieces: Math.min(...solutions.map((s) => s.length)), clearedSteps: Math.max(-1, clearedSteps), sims, capped };
    }
}
