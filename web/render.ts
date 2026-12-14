/**
 * BoardView: draws the board, machines, boxes and cats onto the canvas, and plays back a
 * SimResult at any time `runT` (in ticks). It also owns the board geometry (tile size,
 * screen <-> tile conversion) used by the input code.
 */
import { CatAttrs } from '../scripts/DATA_Cats';
import { LAUNCH_DISTANCE, Placement, TIMING } from '../scripts/DATA_Components';
import { Board } from '../scripts/SIM_Board';
import { CatTrack, Fail, Mood, Move, SimResult } from '../scripts/SIM_Run';
import { DX, DY } from '../scripts/SIM_Types';
import { drawCat } from './catArt';
import { Fx } from './fx';
import {
    BoxLook,
    drawBoxBack,
    drawBoxFront,
    drawCrate,
    drawDoor,
    drawFloorTile,
    drawLaunchPreview,
    drawMachine,
    drawPad,
    drawPuddle,
    MachineLook,
    rr,
} from './machineArt';

export type Mode = 'edit' | 'run' | 'result';

export interface ViewState {
    board: Board;
    placements: Placement[];
    mode: Mode;
    sim: SimResult | null;
    /** Playback time in ticks. */
    runT: number;
    /** Wall-clock seconds (idle animations). */
    time: number;
    selected: Placement | null;
    /** Machine currently being dragged around (not drawn on the board). */
    dragging: Placement | null;
    hover: { x: number; y: number; ok: boolean } | null;
    /** A tray piece is armed for tap-to-place: glow every free pad. */
    armed: boolean;
    fails: Fail[] | null;
    /** Seconds since the waiting cat at door i was tapped. */
    doorPoke: number[];
}

interface CatDraw {
    x: number;
    y: number;
    lift: number;
    attrs: CatAttrs;
    facing: 1 | -1;
    bob: number;
    walk: number;
    mood: Mood | null;
    squash: number;
    rot: number;
    alpha: number;
    seed: number;
}

interface Busy {
    kind: NonNullable<MachineLook['busy']>['kind'];
    t0: number;
    dur: number;
}

const TAU = Math.PI * 2;

export class BoardView {
    readonly canvas: HTMLCanvasElement;
    private ctx: CanvasRenderingContext2D;
    readonly fx = new Fx();
    /** Tile size in CSS px. */
    S = 60;
    /** Top-left of tile (0, 0) in CSS px. */
    ox = 0;
    oy = 0;
    private cssW = 0;
    private cssH = 0;
    private dpr = 1;
    shake = 0;
    private busyCache = new WeakMap<SimResult, Map<string, Busy[]>>();
    private facingCache = new WeakMap<CatTrack, (1 | -1)[]>();
    private curSim: SimResult | null = null;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d')!;
    }

    /** Fit the board into the canvas' CSS size. */
    layout(board: Board, cssW: number, cssH: number): void {
        this.dpr = Math.min(3, window.devicePixelRatio || 1);
        this.cssW = cssW;
        this.cssH = cssH;
        this.canvas.width = Math.round(cssW * this.dpr);
        this.canvas.height = Math.round(cssH * this.dpr);
        const sides = new Set(board.doors.map((d) => d.side));
        const m = (side: string) => (sides.has(side as never) ? 1.05 : 0.32);
        const mL = m('left');
        const mR = m('right');
        const mT = Math.max(m('top'), 0.75); // tall machines and cats overhang the top row
        const mB = m('bottom');
        const S = Math.min(cssW / (board.w + mL + mR), cssH / (board.h + mT + mB), 96);
        this.S = Math.floor(S);
        this.ox = Math.round((cssW - this.S * (board.w + mL + mR)) / 2 + mL * this.S);
        this.oy = Math.round((cssH - this.S * (board.h + mT + mB)) / 2 + mT * this.S);
    }

    cellCenter(x: number, y: number): { x: number; y: number } {
        return { x: this.ox + (x + 0.5) * this.S, y: this.oy + (y + 0.5) * this.S };
    }

    cellAt(px: number, py: number, board: Board): { x: number; y: number } | null {
        const x = Math.floor((px - this.ox) / this.S);
        const y = Math.floor((py - this.oy) / this.S);
        return board.inside(x, y) ? { x, y } : null;
    }

    /** Ground point (where a cat's feet go) for tile coordinates (may be fractional / off-board). */
    ground(x: number, y: number): { x: number; y: number } {
        return { x: this.ox + (x + 0.5) * this.S, y: this.oy + (y + 0.5) * this.S + this.S * 0.22 };
    }

    // ------------------------------------------------------------------ frame

    draw(st: ViewState, dt: number): void {
        const ctx = this.ctx;
        const { board } = st;
        this.curSim = st.sim;
        const S = this.S;
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        ctx.clearRect(0, 0, this.cssW, this.cssH);
        this.shake = Math.max(0, this.shake - dt * 30);
        if (this.shake > 0) ctx.translate((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake);

        // ---- table + floor ----
        const bx = this.ox;
        const by = this.oy;
        const bw = board.w * S;
        const bh = board.h * S;
        ctx.fillStyle = 'rgba(120,70,35,0.18)';
        rr(ctx, bx - S * 0.2, by - S * 0.2 + S * 0.1, bw + S * 0.4, bh + S * 0.4, S * 0.28);
        ctx.fill();
        ctx.fillStyle = '#d99a5f';
        rr(ctx, bx - S * 0.2, by - S * 0.2, bw + S * 0.4, bh + S * 0.4, S * 0.28);
        ctx.fill();
        ctx.fillStyle = '#c4834a';
        rr(ctx, bx - S * 0.08, by - S * 0.08, bw + S * 0.16, bh + S * 0.16, S * 0.18);
        ctx.fill();
        ctx.save();
        rr(ctx, bx, by, bw, bh, S * 0.12);
        ctx.clip();
        const occupied = new Set(st.placements.filter((p) => p !== st.dragging).map((p) => `${p.x},${p.y}`));
        const glow = st.armed || (st.dragging !== null && st.mode === 'edit') ? 0.5 + 0.5 * Math.sin(st.time * 6) : 0;
        for (let y = 0; y < board.h; y++) {
            for (let x = 0; x < board.w; x++) {
                const px = bx + x * S;
                const py = by + y * S;
                drawFloorTile(ctx, px, py, S, (x + y) % 2 === 1);
                if (board.tiles[y][x] === 'pad') drawPad(ctx, px, py, S, st.mode === 'edit' && !occupied.has(`${x},${y}`) ? glow : 0);
            }
        }
        for (let y = 0; y < board.h; y++) {
            for (let x = 0; x < board.w; x++) {
                if (board.tiles[y][x] === 'puddle') {
                    const c = this.cellCenter(x, y);
                    drawPuddle(ctx, c.x, c.y, S, st.time, x * 7 + y * 3);
                }
            }
        }
        ctx.restore();

        // ---- doors ----
        for (const d of board.doors) {
            const c = this.cellCenter(d.x, d.y);
            drawDoor(ctx, c.x - DX[d.dir] * S * 0.5, c.y - DY[d.dir] * S * 0.5, d.dir, S, st.time);
        }

        // ---- hover highlight under everything else ----
        if (st.hover) {
            const c = this.cellCenter(st.hover.x, st.hover.y);
            ctx.fillStyle = st.hover.ok ? 'rgba(110,215,120,0.45)' : 'rgba(240,90,90,0.4)';
            ctx.strokeStyle = st.hover.ok ? '#4fbf5a' : '#e05050';
            ctx.lineWidth = Math.max(2, S * 0.05);
            rr(ctx, c.x - S * 0.46, c.y - S * 0.46, S * 0.92, S * 0.92, S * 0.2);
            ctx.fill();
            ctx.stroke();
        }

        // ---- depth-sorted objects ----
        const items: { depth: number; draw: () => void }[] = [];
        for (let y = 0; y < board.h; y++) {
            for (let x = 0; x < board.w; x++) {
                if (board.tiles[y][x] === 'crate') {
                    const c = this.cellCenter(x, y);
                    items.push({ depth: c.y + S * 0.3, draw: () => drawCrate(ctx, c.x, c.y, S) });
                }
            }
        }
        const busyMap = st.sim && st.mode !== 'edit' ? this.busyMap(st.sim) : null;
        for (const p of st.placements) {
            if (p === st.dragging) continue;
            const c = this.cellCenter(p.x, p.y);
            const look: MachineLook = { type: p.type, dir: p.dir, color: p.color, fixed: p.fixed, t: st.time, busy: null };
            if (busyMap) {
                const list = busyMap.get(`${p.x},${p.y}`);
                const b = list?.filter((e) => st.runT >= e.t0 && st.runT < e.t0 + e.dur).pop();
                if (b) look.busy = { kind: b.kind, u: (st.runT - b.t0) / b.dur };
            }
            items.push({ depth: c.y + S * 0.3, draw: () => drawMachine(ctx, c.x, c.y, S, look) });
        }

        // cats
        const catsInBox = new Map<string, { track: CatTrack; d: CatDraw }[]>();
        if (st.sim && st.mode !== 'edit') {
            for (const tr of st.sim.cats) {
                const r = this.catAt(tr, st.runT, st.time, board);
                if (!r) continue;
                if (r.inBox) {
                    const list = catsInBox.get(r.inBox) ?? [];
                    list.push({ track: tr, d: r.d });
                    catsInBox.set(r.inBox, list);
                    continue;
                }
                const d = r.d;
                items.push({ depth: d.lift > S * 0.2 ? 1e6 + d.y : d.y, draw: () => this.drawCatAt(d, st.time) });
            }
        }
        // cats waiting at the doors (edit mode, or not yet released during the run)
        board.doors.forEach((door, di) => {
            const first = st.sim && st.mode !== 'edit' ? st.sim.cats.find((c) => c.parent === null && c.moves[0]?.fx === door.ox && c.moves[0]?.fy === door.oy && c.t0 > st.runT) : null;
            const waiting = st.mode === 'edit' ? door.cats[0] : first ? first.moves[0].attrs : null;
            if (!waiting) return;
            const g = this.ground(door.ox, door.oy);
            const poke = st.doorPoke[di] ?? 99;
            const hop = poke < 0.4 ? Math.sin((poke / 0.4) * Math.PI) * S * 0.25 : 0;
            const d: CatDraw = {
                x: g.x + DX[door.dir] * S * 0.12,
                y: g.y,
                lift: hop,
                attrs: waiting,
                facing: door.dir === 2 ? -1 : 1,
                bob: 0,
                walk: 0,
                mood: poke < 1.2 ? 'happy' : null,
                squash: Math.sin(st.time * 2.4 + di) * 0.025,
                rot: 0,
                alpha: 1,
                seed: di * 3.1,
            };
            items.push({ depth: d.y, draw: () => this.drawCatAt(d, st.time) });
            const queued = st.mode === 'edit' ? door.cats.length : 0;
            if (queued > 1) {
                items.push({
                    depth: 2e6,
                    draw: () => {
                        ctx.font = `900 ${S * 0.22}px ui-rounded, "Arial Rounded MT Bold", sans-serif`;
                        ctx.textAlign = 'center';
                        ctx.lineWidth = 3;
                        ctx.strokeStyle = '#fff';
                        ctx.strokeText(`×${queued}`, d.x + S * 0.3, d.y - S * 0.7);
                        ctx.fillStyle = '#6b3d1f';
                        ctx.fillText(`×${queued}`, d.x + S * 0.3, d.y - S * 0.7);
                    },
                });
            }
        });

        // boxes (with the cats inside them)
        for (const box of board.boxes) {
            const c = this.cellCenter(box.x, box.y);
            const look: BoxLook = {
                index: box.index,
                id: box.id,
                bump: 0,
                wantColor: box.wants[0].color,
                wantCount: box.wants.reduce((n, w) => n + w.count, 0),
            };
            if (st.sim && st.mode !== 'edit') {
                for (const e of st.sim.events) {
                    if ((e.type === 'deliver' || e.type === 'wrong') && e.box === box.id && e.t <= st.runT) {
                        look.bump = Math.max(look.bump, 1 - (st.runT - e.t) / 1.2);
                    }
                }
            }
            const inside = catsInBox.get(box.id) ?? [];
            items.push({
                depth: c.y + S * 0.36,
                draw: () => {
                    drawBoxBack(ctx, c.x, c.y, S, look);
                    for (const { d } of inside) this.drawCatAt(d, st.time);
                    drawBoxFront(ctx, c.x, c.y, S, look, st.time);
                },
            });
            if (st.sim && st.mode !== 'edit') {
                const total = look.wantCount;
                const got = st.sim.events.filter((e) => e.type === 'deliver' && e.box === box.id && e.t <= st.runT).length;
                const wrong = st.sim.events.some((e) => e.type === 'wrong' && e.box === box.id && e.t <= st.runT);
                items.push({ depth: 3e6, draw: () => this.drawBoxBadge(c.x + S * 0.3, c.y - S * 0.42, got, total, wrong) });
            }
        }

        items.sort((a, b) => a.depth - b.depth);
        for (const it of items) it.draw();

        // ---- edit-mode overlays ----
        if (st.mode === 'edit') {
            for (const p of st.placements) {
                if (p.type !== 'launcher' || p === st.dragging) continue;
                this.drawLaunchArc(p, board, st.time);
            }
            if (st.selected && st.selected !== st.dragging) {
                const c = this.cellCenter(st.selected.x, st.selected.y);
                ctx.save();
                ctx.strokeStyle = '#ffb020';
                ctx.lineWidth = Math.max(2.5, S * 0.06);
                ctx.setLineDash([S * 0.12, S * 0.08]);
                ctx.lineDashOffset = -st.time * S * 0.5;
                rr(ctx, c.x - S * 0.5, c.y - S * 0.5, S, S, S * 0.22);
                ctx.stroke();
                ctx.restore();
            }
        }

        // ---- failure markers ----
        if (st.fails && st.mode === 'result') {
            for (const f of st.fails) {
                const c = this.cellCenter(f.x, f.y);
                const pulse = 0.5 + 0.5 * Math.sin(st.time * 6);
                ctx.strokeStyle = `rgba(235,70,80,${0.5 + 0.5 * pulse})`;
                ctx.lineWidth = Math.max(2.5, S * 0.06);
                ctx.beginPath();
                ctx.arc(c.x, c.y, S * (0.5 + 0.06 * pulse), 0, TAU);
                ctx.stroke();
            }
        }

        this.fx.update(dt);
        this.fx.draw(ctx);
    }

    drawLaunchArc(p: Placement, board: Board, time: number): void {
        const lx = p.x + DX[p.dir] * LAUNCH_DISTANCE;
        const ly = p.y + DY[p.dir] * LAUNCH_DISTANCE;
        const t = board.tile(lx, ly);
        const a = this.cellCenter(p.x, p.y);
        const b = this.cellCenter(lx, ly);
        drawLaunchPreview(this.ctx, a.x, a.y, b.x, b.y, this.S, time, t === null || t === 'crate' || t === 'puddle');
    }

    private drawBoxBadge(x: number, y: number, got: number, total: number, wrong: boolean): void {
        const ctx = this.ctx;
        const S = this.S;
        const done = got >= total && !wrong;
        const w = S * 0.5;
        const h = S * 0.28;
        ctx.fillStyle = wrong ? '#ff5a6a' : done ? '#3fbf6a' : '#ffffff';
        ctx.strokeStyle = wrong ? '#b8323f' : done ? '#2a8a4b' : '#c99a6a';
        ctx.lineWidth = Math.max(1.5, S * 0.03);
        rr(ctx, x - w / 2, y - h / 2, w, h, h / 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = wrong || done ? '#fff' : '#6b3d1f';
        ctx.font = `900 ${S * 0.2}px ui-rounded, "Arial Rounded MT Bold", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(wrong ? '✗' : done ? '✓' : `${got}/${total}`, x, y + 1);
    }

    private drawCatAt(d: CatDraw, time: number): void {
        drawCat(this.ctx, d.x, d.y, this.S, d.attrs, {
            facing: d.facing,
            mood: d.mood,
            time,
            bob: d.bob,
            walk: d.walk,
            squash: d.squash,
            rot: d.rot,
            alpha: d.alpha,
            seed: d.seed,
            lift: d.lift,
        });
    }

    // ------------------------------------------------------------------ playback

    private busyMap(sim: SimResult): Map<string, Busy[]> {
        let m = this.busyCache.get(sim);
        if (m) return m;
        m = new Map();
        const add = (x: number, y: number, b: Busy) => {
            const k = `${x},${y}`;
            const l = m!.get(k) ?? [];
            l.push(b);
            m!.set(k, l);
        };
        for (const e of sim.events) {
            switch (e.type) {
                case 'slide':
                    add(e.x, e.y, { kind: 'slide', t0: e.t - 0.25, dur: 0.6 });
                    break;
                case 'windup':
                    add(e.x, e.y, { kind: 'windup', t0: e.t, dur: TIMING.launchWindup });
                    break;
                case 'bop':
                    add(e.x, e.y, { kind: 'bop', t0: e.t, dur: 0.6 });
                    break;
                case 'paint':
                    add(e.x, e.y, { kind: 'paint', t0: e.t, dur: TIMING.paint });
                    break;
                case 'chonk':
                case 'chonkmax':
                    add(e.x, e.y, { kind: e.type, t0: e.t, dur: TIMING.chonk });
                    break;
                case 'copy':
                    add(e.x, e.y, { kind: 'copy', t0: e.t, dur: TIMING.copy });
                    break;
                default:
            }
        }
        this.busyCache.set(sim, m);
        return m;
    }

    private facings(tr: CatTrack): (1 | -1)[] {
        let f = this.facingCache.get(tr);
        if (f) return f;
        f = [];
        let cur: 1 | -1 = 1;
        for (const m of tr.moves) {
            if (m.dir === 0) cur = 1;
            else if (m.dir === 2) cur = -1;
            f.push(cur);
        }
        this.facingCache.set(tr, f);
        return f;
    }

    /** Where / how a cat is drawn at time t (null = not visible). */
    private catAt(tr: CatTrack, t: number, time: number, board: Board): { d: CatDraw; inBox?: string } | null {
        const S = this.S;
        if (t < tr.t0) return null; // waiting at a door (drawn separately) or not copied yet
        const moves = tr.moves;
        let i = moves.findIndex((m) => t >= m.t0 && t < m.t1);
        const facings = this.facings(tr);
        const mood = this.moodAt(tr, t);
        const base: CatDraw = {
            x: 0,
            y: 0,
            lift: 0,
            attrs: tr.attrs,
            facing: 1,
            bob: 0,
            walk: 0,
            mood,
            squash: 0,
            rot: 0,
            alpha: 1,
            seed: tr.id * 1.37,
        };

        if (i < 0) {
            // Finished.
            if (t < tr.t0 || moves.length === 0) return null;
            base.facing = facings[facings.length - 1] ?? 1;
            base.attrs = tr.attrs;
            if (tr.end === 'lost') return null;
            if (tr.end === 'delivered' && tr.box) {
                const p = this.boxSpot(tr, board);
                base.x = p.x;
                base.y = p.y;
                base.squash = Math.sin(time * 2 + tr.id) * 0.03;
                return { d: base, inBox: tr.box };
            }
            const g = this.ground(tr.ex, tr.ey);
            base.x = g.x;
            base.y = g.y;
            if (tr.end === 'bonk' && board.tile(tr.ex, tr.ey) === 'crate') base.y -= S * 0.45; // sat on a crate after a bad landing
            if (tr.end === 'wet' && board.tile(tr.ex, tr.ey) === 'puddle') base.y += S * 0.04;
            base.squash = 0.08 + Math.sin(time * 2 + tr.id) * 0.03;
            return { d: base };
        }

        const m = moves[i];
        const u = (t - m.t0) / (m.t1 - m.t0);
        base.facing = facings[i];
        base.attrs = m.attrs;
        const next = moves[i + 1];

        switch (m.kind) {
            case 'walk':
            case 'exit': {
                let p: { x: number; y: number };
                if (next?.kind === 'hop') {
                    // Stop at the box's edge, then hop in.
                    p = lerpP(this.ground(m.fx, m.fy), this.ground(m.fx + (m.tx - m.fx) * 0.5, m.fy + (m.ty - m.fy) * 0.5), u);
                } else {
                    p = this.walkPoint(moves, i, t);
                }
                base.x = p.x;
                base.y = p.y;
                base.bob = Math.abs(Math.sin(u * TAU));
                base.walk = t * TAU * 2;
                if (m.kind === 'exit' && u > 0.4) base.alpha = Math.max(0, 1 - (u - 0.4) / 0.6);
                break;
            }
            case 'fly': {
                const a = this.ground(m.fx, m.fy);
                const b = this.ground(m.tx, m.ty);
                const e = easeInOut(u);
                base.x = a.x + (b.x - a.x) * e;
                base.y = a.y + (b.y - a.y) * e;
                base.lift = Math.sin(u * Math.PI) * S * 1.35;
                base.rot = u * TAU * (m.dir === 2 ? -1 : 1);
                base.squash = -0.12 * Math.sin(u * Math.PI);
                if (!board.inside(m.tx, m.ty) && u > 0.55) base.alpha = Math.max(0, 1 - (u - 0.55) / 0.45);
                break;
            }
            case 'hold': {
                if (m.inside) return null; // inside a machine: the machine is drawn busy
                const g = this.ground(m.fx, m.fy);
                // Launcher wind-up: crouch and tremble.
                base.x = g.x + Math.sin(time * 70) * S * 0.015;
                base.y = g.y;
                base.squash = 0.18 * Math.min(1, u * 2);
                base.mood = 'surprised';
                break;
            }
            case 'bump':
            case 'splash': {
                const g = this.ground(m.fx, m.fy);
                const reach = m.kind === 'bump' ? 0.42 : 0.36;
                const k = u < 0.35 ? u / 0.35 : 1 - (u - 0.35) / 0.65;
                base.x = g.x + DX[m.dir] * S * reach * k;
                base.y = g.y + DY[m.dir] * S * reach * k;
                base.lift = u > 0.35 ? Math.sin(((u - 0.35) / 0.65) * Math.PI) * S * 0.25 : 0;
                base.squash = u > 0.3 && u < 0.45 ? 0.2 : 0;
                base.bob = u < 0.35 ? Math.abs(Math.sin(u * TAU)) : 0;
                break;
            }
            case 'hop': {
                const from = this.ground(m.fx - DX[m.dir] * 0.5, m.fy - DY[m.dir] * 0.5);
                const to = this.boxSpot(tr, board);
                base.x = from.x + (to.x - from.x) * u;
                base.y = from.y + (to.y - from.y) * u;
                base.lift = Math.sin(u * Math.PI) * S * 0.55;
                base.squash = u < 0.2 ? 0.15 : 0;
                return { d: base, inBox: u > 0.45 ? tr.box : undefined };
            }
        }
        return { d: base };
    }

    /** Where a delivered cat sits inside its box (several cats share a box side by side). */
    private boxSpot(tr: CatTrack, board: Board): { x: number; y: number } {
        const box = board.boxes.find((b) => b.id === tr.box)!;
        const c = this.cellCenter(box.x, box.y);
        const mates = (this.curSim?.cats ?? [tr]).filter((o) => o.box === tr.box).sort((a, b) => a.tEnd - b.tEnd || a.id - b.id);
        const idx = Math.max(0, mates.indexOf(tr));
        const off = (idx - (mates.length - 1) / 2) * 0.3;
        return { x: c.x + off * this.S, y: c.y + this.S * 0.36 };
    }

    private moodAt(tr: CatTrack, t: number): Mood | null {
        let best: Mood | null = null;
        let bestT = -Infinity;
        for (const s of tr.moods) {
            if (t >= s.t0 && t < s.t1 && s.t0 >= bestT) {
                best = s.mood;
                bestT = s.t0;
            }
        }
        return best;
    }

    /** Walking position with smooth curves where the path turns (slides feel like slides). */
    private walkPoint(moves: Move[], i: number, t: number): { x: number; y: number } {
        const m = moves[i];
        const d = m.t1 - m.t0;
        const u = (t - m.t0) / d;
        const prev = moves[i - 1];
        const next = moves[i + 1];
        const walky = (mm?: Move) => !!mm && (mm.kind === 'walk' || mm.kind === 'exit');
        const mid = (mm: Move) => this.ground((mm.fx + mm.tx) / 2, (mm.fy + mm.ty) / 2);
        if (u > 0.5 && walky(next) && next.t0 === m.t1 && next.dir !== m.dir) {
            const dn = next.t1 - next.t0;
            const w = (t - (m.t0 + d / 2)) / (d / 2 + dn / 2);
            return bez(mid(m), this.ground(m.tx, m.ty), mid(next), w);
        }
        if (u < 0.5 && walky(prev) && prev.t1 === m.t0 && prev.dir !== m.dir) {
            const dp = prev.t1 - prev.t0;
            const w = (t - (prev.t0 + dp / 2)) / (dp / 2 + d / 2);
            return bez(mid(prev), this.ground(m.fx, m.fy), mid(m), w);
        }
        return lerpP(this.ground(m.fx, m.fy), this.ground(m.tx, m.ty), u);
    }
}

function lerpP(a: { x: number; y: number }, b: { x: number; y: number }, u: number) {
    return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
}

function bez(a: { x: number; y: number }, c: { x: number; y: number }, b: { x: number; y: number }, w: number) {
    const v = 1 - w;
    return { x: v * v * a.x + 2 * v * w * c.x + w * w * b.x, y: v * v * a.y + 2 * v * w * c.y + w * w * b.y };
}

function easeInOut(u: number): number {
    return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}
