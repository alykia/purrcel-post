/**
 * Game: the level loop (edit -> run -> result), input (drag & drop, tap to place, select,
 * rotate, recolour, remove, undo, reset), the HUD and playback effects / sounds.
 */
import { CatColor, COLORS, COLOR_LABEL, describeCat, SIZES } from '../scripts/DATA_Cats';
import { COMPONENTS, ComponentType, Placement, TIMING } from '../scripts/DATA_Components';
import { LEVELS, LevelDef, TrayItem } from '../scripts/DATA_Levels';
import { FAIL_MESSAGES, SUCCESS_MESSAGES, SUCCESS_SUBTITLES } from '../scripts/DATA_Messages';
import { Board } from '../scripts/SIM_Board';
import { SimEvent, SimResult, simulate } from '../scripts/SIM_Run';
import { Dir, hash, rotCW } from '../scripts/SIM_Types';
import { Sfx } from './audio';
import { catPreviewCanvas } from './catArt';
import { ICONS } from './icons';
import { BOX_TAG_COLORS, drawMachine, PAINT_SWATCH } from './machineArt';
import { BoardView, Mode } from './render';

/** Seconds per tick at 1x speed (one tile of walking). */
const TICK_SECONDS = 0.5;
const SAVE_KEY = 'purrcel-post.v1';

interface Piece {
    type: ComponentType;
    dir: Dir;
    color?: CatColor;
}

interface Drag {
    piece: Piece;
    /** Machine being moved (null = new piece from the tray). */
    from: Placement | null;
    /** Tray entry the piece came from (new pieces). */
    item?: TrayItem;
    sx: number;
    sy: number;
    active: boolean;
    pointerId: number;
    touch: boolean;
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

export class Game {
    private sfx = new Sfx();
    private view: BoardView;
    private levelIdx = 0;
    private level!: LevelDef;
    private board!: Board;
    private placements: Placement[] = [];
    private undoStack: Placement[][] = [];
    private mode: Mode = 'edit';
    private sim: SimResult | null = null;
    private runT = 0;
    private speed = 1;
    private evIdx = 0;
    private later: { t: number; fn: () => void }[] = [];
    private selected: Placement | null = null;
    private armed: TrayItem | null = null;
    private drag: Drag | null = null;
    private hover: { x: number; y: number; ok: boolean } | null = null;
    private time = 0;
    private doorPoke: number[] = [];
    private attempts = 0;
    private done = new Set<number>();
    private unlockAll = new URLSearchParams(location.search).has('all');
    private memory = new Map<number, Placement[]>();
    private resultShownAt = 0;

    private wrap = $<HTMLElement>('boardWrap');
    private canvas = $<HTMLCanvasElement>('board');
    private ghost = $<HTMLCanvasElement>('ghost');
    private toolbar = $<HTMLElement>('toolbar');

    constructor() {
        this.view = new BoardView(this.canvas);
        this.loadProgress();
        this.buildStaticUi();
        this.bindInput();
        const first = LEVELS.findIndex((l) => !this.done.has(l.id));
        this.loadLevel(first < 0 ? 0 : first);
        new ResizeObserver(() => this.relayout()).observe(this.wrap);
        let last = performance.now();
        const frame = (now: number) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            this.update(dt);
            requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
    }

    // ------------------------------------------------------------------ levels

    private loadLevel(idx: number): void {
        this.levelIdx = idx;
        this.level = LEVELS[idx];
        this.board = new Board(this.level);
        const fixed = (this.level.fixed ?? []).map((p) => ({ ...p, fixed: true }));
        const mine = (this.memory.get(this.level.id) ?? []).map((p) => ({ ...p }));
        this.placements = [...fixed, ...mine];
        this.undoStack = [];
        this.mode = 'edit';
        this.sim = null;
        this.selected = null;
        this.armed = null;
        this.attempts = 0;
        this.doorPoke = this.board.doors.map(() => 99);
        this.view.fx.clear();
        $('levelNum').textContent = `Level ${this.level.id} of ${LEVELS.length}`;
        $('levelName').textContent = this.level.name;
        $('hint').textContent = this.level.hint;
        this.buildOrder();
        this.buildTray();
        this.hideModals();
        this.relayout();
        this.refreshUi();
    }

    private relayout(): void {
        const r = this.wrap.getBoundingClientRect();
        this.canvas.style.width = `${r.width}px`;
        this.canvas.style.height = `${r.height}px`;
        this.view.layout(this.board, r.width, r.height);
        this.placeToolbar();
    }

    private isUnlocked(idx: number): boolean {
        return this.unlockAll || idx === 0 || this.done.has(LEVELS[idx - 1].id) || this.done.has(LEVELS[idx].id);
    }

    private loadProgress(): void {
        try {
            const raw = localStorage.getItem(SAVE_KEY);
            if (raw) for (const id of JSON.parse(raw).done ?? []) this.done.add(id);
        } catch {
            /* private mode etc. */
        }
    }

    private saveProgress(): void {
        try {
            localStorage.setItem(SAVE_KEY, JSON.stringify({ done: [...this.done] }));
        } catch {
            /* ignore */
        }
    }

    // ------------------------------------------------------------------ static UI

    private buildStaticUi(): void {
        $('btnLevels').innerHTML = ICONS.menu;
        $('btnCloseLevels').innerHTML = ICONS.close;
        $('btnUndo').querySelector('span')!.innerHTML = ICONS.undo;
        $('btnReset').querySelector('span')!.innerHTML = ICONS.reset;
        document.querySelectorAll('.stamps i').forEach((i) => (i.innerHTML = ICONS.paw));
        this.updateSoundIcon();
    }

    private updateSoundIcon(): void {
        $('btnSound').innerHTML = this.sfx.muted ? ICONS.soundOff : ICONS.soundOn;
    }

    private buildOrder(): void {
        const el = $('order');
        el.innerHTML = '';
        const inCol = document.createElement('div');
        inCol.className = 'orderIn';
        const inLbl = document.createElement('span');
        inLbl.className = 'orderLbl';
        inLbl.textContent = 'IN';
        inCol.appendChild(inLbl);
        const inCats = document.createElement('div');
        inCats.className = 'orderCats';
        for (const d of this.board.doors) {
            for (const c of d.cats) {
                const fig = document.createElement('figure');
                fig.appendChild(catPreviewCanvas(c, 46));
                const cap = document.createElement('figcaption');
                cap.textContent = describeCat(c);
                fig.appendChild(cap);
                inCats.appendChild(fig);
            }
        }
        inCol.appendChild(inCats);
        el.appendChild(inCol);

        const arrow = document.createElement('div');
        arrow.className = 'orderArrow';
        arrow.innerHTML = ICONS.arrow;
        el.appendChild(arrow);

        const boxes = document.createElement('div');
        boxes.className = 'orderBoxes';
        for (const b of this.board.boxes) {
            const card = document.createElement('div');
            card.className = 'orderBox';
            card.dataset.box = b.id;
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.style.background = BOX_TAG_COLORS[b.index % BOX_TAG_COLORS.length];
            tag.textContent = b.id;
            card.appendChild(tag);
            for (const w of b.wants) {
                const fig = document.createElement('figure');
                fig.appendChild(catPreviewCanvas({ color: w.color, size: w.size }, 46, 'happy'));
                const cap = document.createElement('figcaption');
                cap.innerHTML = `${w.count > 1 ? `<b>${w.count}×</b> ` : ''}${describeCat(w)}`;
                fig.appendChild(cap);
                card.appendChild(fig);
            }
            const check = document.createElement('i');
            check.className = 'boxCheck';
            card.appendChild(check);
            boxes.appendChild(card);
        }
        el.appendChild(boxes);
    }

    private buildTray(): void {
        const tray = $('tray');
        tray.innerHTML = '';
        for (const item of this.level.tray) {
            const def = COMPONENTS[item.type];
            const b = document.createElement('button');
            b.className = 'trayCard';
            b.dataset.type = item.type;
            b.style.setProperty('--accent', def.accent);
            b.title = def.blurb;
            const icon = document.createElement('canvas');
            this.paintMachineIcon(icon, { type: item.type, dir: item.dir ?? (def.rotations ? 1 : 0), color: item.color }, 52);
            b.appendChild(icon);
            const name = document.createElement('span');
            name.className = 'name';
            name.textContent = def.name;
            b.appendChild(name);
            const count = document.createElement('span');
            count.className = 'count';
            b.appendChild(count);
            b.addEventListener('pointerdown', (e) => this.onTrayDown(e, item));
            tray.appendChild(b);
        }
    }

    private paintMachineIcon(c: HTMLCanvasElement, piece: Piece, px: number): void {
        const dpr = Math.min(3, window.devicePixelRatio || 1);
        c.width = Math.round(px * dpr);
        c.height = Math.round(px * dpr);
        c.style.width = `${px}px`;
        c.style.height = `${px}px`;
        const ctx = c.getContext('2d')!;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, px, px);
        const S = px * 0.78;
        drawMachine(ctx, px / 2, px / 2 + px * 0.08, S, { type: piece.type, dir: piece.dir, color: piece.color, t: 0.3 });
    }

    private remaining(type: ComponentType): number {
        const item = this.level.tray.find((t) => t.type === type);
        if (!item) return 0;
        return item.count - this.placements.filter((p) => !p.fixed && p.type === type).length;
    }

    /** Sync buttons, tray counts, toolbar and banners with the current state. */
    private refreshUi(): void {
        const editing = this.mode === 'edit';
        const mine = this.placements.filter((p) => !p.fixed).length;
        document.querySelectorAll<HTMLButtonElement>('.trayCard').forEach((b) => {
            const type = b.dataset.type as ComponentType;
            const n = this.remaining(type);
            b.querySelector('.count')!.textContent = `×${n}`;
            b.classList.toggle('empty', n <= 0);
            b.classList.toggle('armed', this.armed?.type === type);
            b.classList.toggle('nudge', editing && mine === 0 && n > 0);
            b.disabled = !editing;
        });
        const play = $<HTMLButtonElement>('btnPlay');
        play.querySelector('span')!.innerHTML = editing ? ICONS.play : ICONS.stop;
        play.querySelector('b')!.textContent = editing ? 'PLAY' : this.mode === 'run' ? 'STOP' : 'EDIT';
        play.classList.toggle('stop', !editing);
        const allPlaced = this.level.tray.every((t) => this.remaining(t.type) === 0);
        play.classList.toggle('ready', editing && allPlaced);
        $<HTMLButtonElement>('btnUndo').disabled = !editing || this.undoStack.length === 0;
        $<HTMLButtonElement>('btnReset').disabled = !editing || mine === 0;
        $('btnSpeed').querySelector('.speedLbl')!.textContent = `${this.speed}×`;
        document.body.classList.toggle('running', !editing);
        $('banner').classList.toggle('hidden', !(this.mode === 'result' && this.sim && !this.sim.outcome.success));
        this.updateOrderChecks();
        this.renderToolbar();
    }

    private updateOrderChecks(): void {
        document.querySelectorAll<HTMLElement>('.orderBox').forEach((card) => {
            card.classList.remove('ok', 'bad');
            if (!this.sim || this.mode === 'edit') return;
            const id = card.dataset.box!;
            const box = this.board.boxes.find((b) => b.id === id)!;
            const got = this.sim.events.filter((e) => e.type === 'deliver' && e.box === id && e.t <= this.runT).length;
            const wrong = this.sim.events.some((e) => e.type === 'wrong' && e.box === id && e.t <= this.runT);
            const total = box.wants.reduce((n, w) => n + w.count, 0);
            if (wrong) card.classList.add('bad');
            else if (got >= total) card.classList.add('ok');
        });
    }

    // ------------------------------------------------------------------ toolbar (selected machine)

    private renderToolbar(): void {
        const tb = this.toolbar;
        const p = this.selected;
        if (!p || this.mode !== 'edit' || p.fixed || this.drag?.active) {
            tb.classList.add('hidden');
            return;
        }
        const def = COMPONENTS[p.type];
        tb.innerHTML = '';
        const btn = (html: string, title: string, fn: () => void, cls = '') => {
            const b = document.createElement('button');
            b.className = `tbBtn ${cls}`;
            b.innerHTML = html;
            b.title = title;
            b.addEventListener('pointerdown', (e) => e.stopPropagation());
            b.addEventListener('click', (e) => {
                e.stopPropagation();
                fn();
            });
            tb.appendChild(b);
            return b;
        };
        if (def.rotations) btn(ICONS.rotate, 'Rotate (R)', () => this.rotate(p));
        if (def.colorable) {
            for (const c of COLORS) {
                const b = btn('', `Paint ${COLOR_LABEL[c].toLowerCase()}`, () => this.setColor(p, c), 'swatch');
                b.style.setProperty('--sw', PAINT_SWATCH[c]);
                b.classList.toggle('on', p.color === c);
            }
        }
        btn(ICONS.trash, 'Remove (Delete)', () => this.removePlacement(p), 'danger');
        tb.classList.remove('hidden');
        this.placeToolbar();
    }

    private placeToolbar(): void {
        const p = this.selected;
        if (!p || this.toolbar.classList.contains('hidden')) return;
        const c = this.view.cellCenter(p.x, p.y);
        const S = this.view.S;
        const w = this.toolbar.offsetWidth;
        const h = this.toolbar.offsetHeight;
        const W = this.wrap.clientWidth;
        let top = c.y - S * 0.62 - h - 14;
        if (top < 4) top = c.y + S * 0.6 + 6;
        const left = Math.max(4, Math.min(W - w - 4, c.x - w / 2));
        this.toolbar.style.left = `${left}px`;
        this.toolbar.style.top = `${top}px`;
    }

    // ------------------------------------------------------------------ editing actions

    private snapshot(): void {
        this.undoStack.push(this.placements.filter((p) => !p.fixed).map((p) => ({ ...p })));
        if (this.undoStack.length > 60) this.undoStack.shift();
    }

    private changed(): void {
        this.memory.set(
            this.level.id,
            this.placements.filter((p) => !p.fixed).map((p) => ({ ...p })),
        );
        this.refreshUi();
    }

    private canPlace(x: number, y: number, ignore: Placement | null): boolean {
        return this.board.buildable(x, y) && !this.placements.some((p) => p !== ignore && p.x === x && p.y === y);
    }

    private placeNew(piece: Piece, x: number, y: number): void {
        this.snapshot();
        const p: Placement = { type: piece.type, x, y, dir: piece.dir, color: piece.color };
        this.placements.push(p);
        this.selected = p;
        this.sfx.place();
        const c = this.view.cellCenter(x, y);
        this.view.fx.dust(c.x, c.y + this.view.S * 0.3, this.view.S);
        if (this.remaining(piece.type) <= 0) this.armed = null;
        this.changed();
    }

    private rotate(p: Placement): void {
        const def = COMPONENTS[p.type];
        if (!def.rotations || p.fixed) return;
        this.snapshot();
        p.dir = def.rotations === 2 ? (((p.dir + 1) % 2) as Dir) : rotCW(p.dir);
        this.sfx.rotate();
        this.changed();
    }

    private setColor(p: Placement, c: CatColor): void {
        if (p.color === c) return;
        this.snapshot();
        p.color = c;
        this.sfx.rotate();
        const cc = this.view.cellCenter(p.x, p.y);
        this.view.fx.puff(cc.x, cc.y - this.view.S * 0.2, PAINT_SWATCH[c], this.view.S, 6);
        this.changed();
    }

    private cycleColor(p: Placement): void {
        const i = COLORS.indexOf(p.color ?? 'orange');
        this.setColor(p, COLORS[(i + 1) % COLORS.length]);
    }

    private removePlacement(p: Placement): void {
        if (p.fixed) return;
        this.snapshot();
        this.placements = this.placements.filter((q) => q !== p);
        if (this.selected === p) this.selected = null;
        this.sfx.remove();
        const c = this.view.cellCenter(p.x, p.y);
        this.view.fx.puff(c.x, c.y, '#ffffff', this.view.S, 6);
        this.changed();
    }

    private undo(): void {
        if (this.mode !== 'edit') return;
        const prev = this.undoStack.pop();
        if (!prev) return;
        this.placements = [...this.placements.filter((p) => p.fixed), ...prev];
        this.selected = null;
        this.sfx.remove();
        this.changed();
    }

    private resetBoard(): void {
        if (this.mode !== 'edit') return;
        if (!this.placements.some((p) => !p.fixed)) return;
        this.snapshot();
        this.placements = this.placements.filter((p) => p.fixed);
        this.selected = null;
        this.armed = null;
        this.sfx.remove();
        this.view.fx.puff(this.view.ox + (this.board.w * this.view.S) / 2, this.view.oy + (this.board.h * this.view.S) / 2, '#ffffff', this.view.S, 14);
        this.changed();
    }

    // ------------------------------------------------------------------ input

    private bindInput(): void {
        $('btnPlay').addEventListener('click', () => {
            this.sfx.unlock();
            if (this.mode === 'edit') this.play();
            else this.backToEdit();
        });
        $('btnUndo').addEventListener('click', () => this.undo());
        $('btnReset').addEventListener('click', () => this.resetBoard());
        $('btnSpeed').addEventListener('click', () => {
            this.speed = this.speed === 1 ? 2 : this.speed === 2 ? 3 : 1;
            this.sfx.tap();
            this.refreshUi();
        });
        $('btnSound').addEventListener('click', () => {
            this.sfx.unlock();
            this.sfx.setMuted(!this.sfx.muted);
            this.updateSoundIcon();
            this.sfx.tap();
        });
        $('btnRetry').addEventListener('click', () => this.backToEdit());
        $('btnLevels').addEventListener('click', () => this.openLevels());
        $('btnCloseLevels').addEventListener('click', () => this.hideModals());
        $('btnNext').addEventListener('click', () => {
            this.sfx.tap();
            if (this.levelIdx + 1 < LEVELS.length) this.loadLevel(this.levelIdx + 1);
            else this.openLevels();
        });
        $('btnReplay').addEventListener('click', () => {
            this.sfx.tap();
            this.hideModals();
            this.backToEdit();
        });

        this.canvas.addEventListener('pointerdown', (e) => this.onBoardDown(e));
        window.addEventListener('pointermove', (e) => this.onMove(e));
        window.addEventListener('pointerup', (e) => this.onUp(e));
        window.addEventListener('pointercancel', () => this.cancelDrag());
        window.addEventListener('keydown', (e) => this.onKey(e));
        document.addEventListener('pointerdown', () => this.sfx.unlock(), { capture: true });
    }

    private onKey(e: KeyboardEvent): void {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
            this.undo();
            e.preventDefault();
            return;
        }
        if (e.key === ' ' || e.key === 'Enter') {
            if (!$('win').classList.contains('hidden')) {
                $('btnNext').click();
            } else if (this.mode === 'edit') this.play();
            else this.backToEdit();
            e.preventDefault();
            return;
        }
        if (e.key === 'Escape') {
            if (this.mode !== 'edit') this.backToEdit();
            this.selected = null;
            this.armed = null;
            this.refreshUi();
            return;
        }
        if (this.mode !== 'edit' || !this.selected) return;
        if (e.key === 'r' || e.key === 'R') this.rotate(this.selected);
        if (e.key === 'c' || e.key === 'C') if (COMPONENTS[this.selected.type].colorable) this.cycleColor(this.selected);
        if (e.key === 'Delete' || e.key === 'Backspace') this.removePlacement(this.selected);
    }

    private localPoint(e: PointerEvent): { x: number; y: number } {
        const r = this.canvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    private onTrayDown(e: PointerEvent, item: TrayItem): void {
        e.preventDefault();
        if (this.mode !== 'edit') return;
        if (this.remaining(item.type) <= 0) {
            this.sfx.deny();
            return;
        }
        const def = COMPONENTS[item.type];
        this.drag = {
            piece: { type: item.type, dir: item.dir ?? (def.rotations ? 1 : 0), color: def.colorable ? item.color ?? 'orange' : undefined },
            from: null,
            sx: e.clientX,
            sy: e.clientY,
            active: false,
            pointerId: e.pointerId,
            touch: e.pointerType !== 'mouse',
            item,
        };
    }

    private onBoardDown(e: PointerEvent): void {
        e.preventDefault();
        if (this.mode === 'result') {
            if (this.sim && !this.sim.outcome.success && performance.now() - this.resultShownAt > 350) this.backToEdit();
            return;
        }
        if (this.mode !== 'edit') return;
        const pt = this.localPoint(e);
        // Tap the waiting cat for a meow.
        const di = this.board.doors.findIndex((d) => {
            const g = this.view.ground(d.ox, d.oy);
            return Math.hypot(pt.x - g.x, pt.y - (g.y - this.view.S * 0.35)) < this.view.S * 0.5;
        });
        if (di >= 0) {
            this.doorPoke[di] = 0;
            const sz = SIZES.indexOf(this.board.doors[di].cats[0].size);
            this.sfx.meow(2 - sz, 'happy');
            return;
        }
        const cell = this.view.cellAt(pt.x, pt.y, this.board);
        if (!cell) {
            this.selected = null;
            this.armed = null;
            this.refreshUi();
            return;
        }
        const p = this.placements.find((q) => q.x === cell.x && q.y === cell.y);
        if (p && p.fixed) {
            this.sfx.deny();
            this.view.fx.text(this.view.cellCenter(p.x, p.y).x, this.view.cellCenter(p.x, p.y).y - this.view.S * 0.5, 'bolted down!', '#8a7a70', this.view.S * 0.8);
            return;
        }
        if (p) {
            this.drag = { piece: { type: p.type, dir: p.dir, color: p.color }, from: p, sx: e.clientX, sy: e.clientY, active: false, pointerId: e.pointerId, touch: e.pointerType !== 'mouse' };
            return;
        }
        if (this.armed && this.canPlace(cell.x, cell.y, null)) {
            const item = this.armed;
            const def = COMPONENTS[item.type];
            this.placeNew({ type: item.type, dir: item.dir ?? (def.rotations ? 1 : 0), color: def.colorable ? item.color ?? 'orange' : undefined }, cell.x, cell.y);
            return;
        }
        if (this.armed) this.sfx.deny();
        this.selected = null;
        this.refreshUi();
    }

    private onMove(e: PointerEvent): void {
        const d = this.drag;
        if (!d || e.pointerId !== d.pointerId) return;
        if (!d.active) {
            if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 8) return;
            d.active = true;
            this.armed = null;
            this.selected = null;
            this.sfx.pick();
            this.showGhost(d.piece);
            this.refreshUi();
        }
        const S = this.view.S;
        const lift = d.touch ? S * 0.7 : 0;
        this.ghost.style.left = `${e.clientX - this.ghost.offsetWidth / 2}px`;
        this.ghost.style.top = `${e.clientY - lift - this.ghost.offsetHeight / 2}px`;
        const pt = this.localPoint(e);
        const cell = this.view.cellAt(pt.x, pt.y - lift, this.board);
        this.hover = cell ? { ...cell, ok: this.canPlace(cell.x, cell.y, d.from) } : null;
    }

    private onUp(e: PointerEvent): void {
        const d = this.drag;
        if (!d || e.pointerId !== d.pointerId) return;
        this.drag = null;
        this.ghost.style.display = 'none';
        const hover = this.hover;
        this.hover = null;
        if (d.active) {
            if (hover?.ok) {
                if (d.from) {
                    this.snapshot();
                    d.from.x = hover.x;
                    d.from.y = hover.y;
                    this.selected = d.from;
                    this.sfx.place();
                    const c = this.view.cellCenter(hover.x, hover.y);
                    this.view.fx.dust(c.x, c.y + this.view.S * 0.3, this.view.S);
                    this.changed();
                } else {
                    this.placeNew(d.piece, hover.x, hover.y);
                }
            } else if (d.from && !hover) {
                // Dragged off the board: back to the tray.
                this.removePlacement(d.from);
            } else {
                this.sfx.deny();
            }
            this.refreshUi();
            return;
        }
        // A tap.
        if (d.from) {
            if (this.selected === d.from) {
                if (COMPONENTS[d.from.type].colorable) this.cycleColor(d.from);
                else if (COMPONENTS[d.from.type].rotations) this.rotate(d.from);
            } else {
                this.selected = d.from;
                this.sfx.tap();
            }
            this.armed = null;
        } else {
            const item = d.item!;
            this.armed = this.armed?.type === item.type ? null : item;
            this.selected = null;
            this.sfx.tap();
        }
        this.refreshUi();
    }

    private cancelDrag(): void {
        this.drag = null;
        this.hover = null;
        this.ghost.style.display = 'none';
        this.refreshUi();
    }

    private showGhost(piece: Piece): void {
        const px = Math.round(this.view.S * 1.15);
        this.paintMachineIcon(this.ghost, piece, px);
        this.ghost.style.display = 'block';
    }

    // ------------------------------------------------------------------ run

    private play(): void {
        if (this.mode !== 'edit') return;
        this.sfx.unlock();
        this.sim = simulate(this.board, this.placements);
        this.mode = 'run';
        this.runT = -0.35;
        this.evIdx = 0;
        this.later = [];
        this.selected = null;
        this.armed = null;
        this.attempts++;
        this.view.fx.clear();
        this.sfx.boop();
        this.refreshUi();
    }

    private backToEdit(): void {
        this.mode = 'edit';
        this.sim = null;
        this.later = [];
        this.view.fx.clear();
        this.hideModals();
        this.refreshUi();
    }

    private finishRun(): void {
        const sim = this.sim!;
        this.mode = 'result';
        this.resultShownAt = performance.now();
        const S = this.view.S;
        if (sim.outcome.success) {
            this.sfx.jingle();
            for (const b of this.board.boxes) {
                const c = this.view.cellCenter(b.x, b.y);
                this.view.fx.confetti(c.x, c.y - S * 0.3, S, 50);
            }
            this.done.add(this.level.id);
            this.saveProgress();
            const h = hash(this.level.id * 31 + this.attempts);
            $('winTitle').textContent = SUCCESS_MESSAGES[h % SUCCESS_MESSAGES.length];
            $('winSub').textContent = SUCCESS_SUBTITLES[(h >>> 3) % SUCCESS_SUBTITLES.length];
            const last = this.levelIdx + 1 >= LEVELS.length;
            $('btnNext').textContent = last ? 'All levels' : 'Next level';
            setTimeout(() => {
                if (this.mode === 'result' && this.sim === sim) {
                    $('win').classList.remove('hidden');
                    this.sfx.meow(1, 'happy');
                }
            }, 900);
        } else {
            this.sfx.fail();
            const f = sim.outcome.fail!;
            const list = FAIL_MESSAGES[f.kind];
            $('bannerMsg').textContent = list[hash(this.level.id * 7 + this.attempts) % list.length];
        }
        this.refreshUi();
    }

    private update(dt: number): void {
        this.time += dt;
        this.doorPoke = this.doorPoke.map((v) => v + dt);
        if (this.mode === 'run' && this.sim) {
            this.runT += (dt / TICK_SECONDS) * this.speed;
            const evs = this.sim.events;
            while (this.evIdx < evs.length && evs[this.evIdx].t <= this.runT) this.onEvent(evs[this.evIdx++]);
            this.later = this.later.filter((l) => {
                if (l.t > this.runT) return true;
                l.fn();
                return false;
            });
            if (this.runT >= this.sim.tEnd + 0.35) this.finishRun();
            else if (this.board.boxes.length) this.updateOrderChecks();
        } else if (this.mode === 'result' && this.sim) {
            // Let the last animations settle (box bumps, moods) while the result shows.
            this.runT += dt / TICK_SECONDS;
        }
        this.view.draw(
            {
                board: this.board,
                placements: this.placements,
                mode: this.mode,
                sim: this.sim,
                runT: this.runT,
                time: this.time,
                selected: this.selected,
                dragging: this.drag?.active ? this.drag.from : null,
                hover: this.hover,
                armed: !!this.armed,
                fails: this.sim?.outcome.fails ?? null,
                doorPoke: this.doorPoke,
            },
            dt,
        );
        if (this.selected && !this.toolbar.classList.contains('hidden')) this.placeToolbar();
    }

    /** Effects + sounds for one simulation event as playback reaches it. */
    private onEvent(e: SimEvent): void {
        const v = this.view;
        const S = v.S;
        const c = v.cellCenter(e.x, e.y);
        const cat = this.sim!.cats.find((k) => k.id === e.cat);
        const sizeIdx = cat ? 2 - SIZES.indexOf(cat.attrs.size) : 1;
        const at = (dt: number, fn: () => void) => this.later.push({ t: e.t + dt, fn });
        switch (e.type) {
            case 'door':
                this.sfx.mrrp(sizeIdx);
                break;
            case 'slide':
                this.sfx.slide();
                v.fx.dust(c.x, c.y + S * 0.3, S, 4);
                break;
            case 'windup':
                this.sfx.windup();
                break;
            case 'bop':
                this.sfx.bop();
                v.shake = 6;
                v.fx.stars(c.x, c.y - S * 0.2, S, 5);
                v.fx.text(c.x, c.y - S * 0.7, 'BOP!', '#e0607e', S, true);
                at(0.3, () => this.sfx.meow(sizeIdx, 'annoyed'));
                break;
            case 'land':
                this.sfx.land();
                v.fx.dust(c.x, c.y + S * 0.3, S, 8);
                break;
            case 'paint': {
                this.sfx.paint();
                const col = PAINT_SWATCH[e.color ?? 'orange'];
                v.fx.puff(c.x, c.y - S * 0.1, col, S, 8);
                at(TIMING.paint, () => {
                    v.fx.puff(c.x, c.y + S * 0.1, col, S, 10);
                    v.fx.text(c.x, c.y - S * 0.75, e.color === 'white' ? 'fresh!' : e.color === 'black' ? 'spooky!' : 'zesty!', '#c07a2a', S);
                });
                break;
            }
            case 'chonk':
                this.sfx.chonk();
                at(TIMING.chonk * 0.75, () => {
                    v.fx.ring(c.x, c.y, '#b9a6ff', S);
                    v.fx.puff(c.x, c.y, '#ffffff', S, 8);
                    v.fx.text(c.x, c.y - S * 0.8, 'CHONK!', '#8f6bff', S, true);
                    v.shake = 3;
                });
                at(TIMING.chonk + 0.2, () => this.sfx.meow(Math.max(0, sizeIdx), 'annoyed'));
                break;
            case 'chonkmax':
                this.sfx.chonk(true);
                at(TIMING.chonk * 0.6, () => v.fx.text(c.x, c.y - S * 0.8, 'MAX CHONK', '#8f6bff', S));
                break;
            case 'copy':
                this.sfx.copy();
                at(TIMING.copy * 0.9, () => {
                    v.fx.ring(c.x, c.y, '#8ec5ff', S);
                    v.fx.puff(c.x, c.y, '#e6f3ff', S, 10);
                    v.fx.text(c.x, c.y - S * 0.8, '?!', '#3d78b8', S, true);
                });
                at(TIMING.copy + 0.3, () => this.sfx.mrrp(sizeIdx));
                break;
            case 'jam':
                v.fx.text(c.x, c.y - S * 0.8, 'out of paper', '#3d78b8', S);
                break;
            case 'hop':
                break;
            case 'deliver':
                this.sfx.boxLand();
                v.fx.hearts(c.x, c.y - S * 0.3, S, 4);
                v.fx.text(c.x, c.y - S * 0.9, '✓', '#2fae5c', S, true);
                setTimeout(() => this.sfx.meow(sizeIdx, 'happy'), 120);
                break;
            case 'wrong':
                this.sfx.boxLand();
                v.fx.text(c.x, c.y - S * 0.9, '✗', '#e04050', S, true);
                setTimeout(() => this.sfx.meow(sizeIdx, 'sad'), 120);
                break;
            case 'bonk':
                this.sfx.bonk();
                v.shake = 4;
                v.fx.stars(c.x, c.y - S * 0.3, S, 6);
                v.fx.text(c.x, c.y - S * 0.8, 'bonk', '#a0623a', S);
                break;
            case 'splash':
                this.sfx.splash();
                v.fx.splash(c.x, c.y, S);
                at(0.3, () => this.sfx.meow(sizeIdx, 'annoyed'));
                break;
            case 'lost':
                this.sfx.whoosh();
                v.fx.text(Math.max(S, Math.min(this.canvas.clientWidth - S, c.x)), Math.max(S, Math.min(this.canvas.clientHeight - S, c.y)) - S * 0.4, 'bye!', '#a0623a', S);
                break;
            case 'loop':
                v.fx.text(c.x, c.y - S * 0.8, 'dizzy...', '#8f6bff', S);
                break;
        }
    }

    // ------------------------------------------------------------------ modals

    private hideModals(): void {
        $('win').classList.add('hidden');
        $('levels').classList.add('hidden');
    }

    private openLevels(): void {
        this.sfx.tap();
        const grid = $('levelGrid');
        grid.innerHTML = '';
        LEVELS.forEach((lv, i) => {
            const b = document.createElement('button');
            const open = this.isUnlocked(i);
            b.className = `lvBtn${open ? '' : ' locked'}${this.done.has(lv.id) ? ' done' : ''}${i === this.levelIdx ? ' current' : ''}`;
            b.innerHTML = `<span class="lvNum">${open ? lv.id : ICONS.lock}</span><span class="lvName">${open ? lv.name : 'Locked'}</span>${this.done.has(lv.id) ? `<span class="lvStamp">${ICONS.paw}</span>` : ''}`;
            b.disabled = !open;
            b.addEventListener('click', () => {
                this.sfx.tap();
                this.loadLevel(i);
            });
            grid.appendChild(b);
        });
        $('win').classList.add('hidden');
        $('levels').classList.remove('hidden');
    }
}
