/**
 * Game: the level loop (edit -> run -> result), input (drag & drop, tap to place, select,
 * rotate, recolour, remove, undo, reset), the HUD and playback effects / sounds.
 */
import { CatAttrs, CatColor, COLORS, COLOR_LABEL, describeCat, SIZES } from '../scripts/DATA_Cats';
import { COMPONENTS, ComponentType, Placement, TIMING } from '../scripts/DATA_Components';
import { LevelDef, TrayItem } from '../scripts/DATA_Levels';
import { CAMPAIGN } from '../scripts/DATA_Campaign';
import { CAMPAIGN_LENGTH, endlessLevel } from '../scripts/GEN_Endless';
import GenWorker from './genWorker?worker&inline';
import { FAIL_MESSAGES, SUCCESS_MESSAGES, SUCCESS_SUBTITLES } from '../scripts/DATA_Messages';
import { Board } from '../scripts/SIM_Board';
import { SimEvent, SimResult, simulate } from '../scripts/SIM_Run';
import { Dir, hash, opposite, rotCW } from '../scripts/SIM_Types';
import { Sfx } from './audio';
import { generateLevel, TEMPLATES, TemplateId, Tier } from '../scripts/GEN_Generator';
import { validateLevel } from '../scripts/GEN_Validate';
import { analyzeDifficulty, curveFor } from '../scripts/GEN_Difficulty';
import { catPreviewCanvas } from './catArt';
import { ICONS } from './icons';
import { BOX_TAG_COLORS, drawMachine, PAINT_SWATCH, PAD_COLORS } from './machineArt';
import { BoardView, Mode, Preview } from './render';

/** Seconds per tick at 1x speed (one tile of walking). */
const TICK_SECONDS = 0.5;
const SAVE_KEY = 'purrcel-post.v2';

/** Icons drawn inside the paw's big pad (viewBox of the paw SVG). */
const PAW_ICONS = {
    play: '<path d="M43 56 L62 66.5 L43 77 Z" />',
    stop: '<rect x="41" y="57" width="18" height="18" rx="3" />',
    retry: '<path d="M60 63 A11 11 0 1 1 52 56" fill="none" stroke-width="5" /><path d="M48 50 L56 56 L48 61 Z" />',
};

interface Piece {
    type: ComponentType;
    dir: Dir;
    color?: CatColor;
    pair?: number;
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
    /** Current level number (1-50 campaign, 51+ endless). */
    private levelNo = 1;
    /** Endless levels already generated (saved, so they never change). */
    private gen = new Map<number, LevelDef>();
    /** Hint progress on this level: which reference piece and how far the hints went. */
    private hint: { key: string; step: number } | null = null;
    private hintGhost: Placement | null = null;
    private dev = new URLSearchParams(location.search).has('dev');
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
    /** Where the dragged piece would land (snapped tile), valid or not. */
    private hover: { x: number; y: number; ok: boolean; reason: string | null } | null = null;
    /** Trajectory probe for the selected / dragged directional machine (cached by key). */
    private traj: { key: string; sims: SimResult[] } | null = null;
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
        this.loadLevel(this.continueLevel());
        if (this.dev) this.buildDevPanel();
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

    /** The level for a number: campaign data, or a saved / freshly generated endless level. */
    private levelDef(n: number): LevelDef {
        if (n <= CAMPAIGN_LENGTH) return CAMPAIGN[n - 1];
        let lv = this.gen.get(n);
        if (!lv) {
            lv = endlessLevel(n).level;
            this.gen.set(n, lv);
            this.saveProgress();
        }
        return lv;
    }

    /** First level not finished yet (what Continue opens). */
    private continueLevel(): number {
        for (let n = 1; n <= CAMPAIGN_LENGTH; n++) if (!this.done.has(n)) return n;
        let n = CAMPAIGN_LENGTH + 1;
        while (this.done.has(n)) n++;
        return n;
    }

    /** Generate the next endless level while the player is busy, so Next is instant. */
    /** Background generator (endless levels); null if workers are unavailable. */
    private worker: Worker | null | undefined;
    private pending = new Set<number>();

    /** Prepare endless level n in the background, so it is ready when the player gets there. */
    private pregenerate(n: number): void {
        if (n <= CAMPAIGN_LENGTH || this.gen.has(n) || this.pending.has(n)) return;
        if (this.worker === undefined) {
            try {
                this.worker = new GenWorker();
                this.worker.onmessage = (e: MessageEvent<{ n: number; level: LevelDef }>) => {
                    this.pending.delete(e.data.n);
                    if (!this.gen.has(e.data.n)) {
                        this.gen.set(e.data.n, e.data.level);
                        this.saveProgress();
                    }
                };
                this.worker.onerror = () => {
                    this.worker = null;
                    this.pending.clear();
                };
            } catch {
                this.worker = null;
            }
        }
        if (this.worker) {
            this.pending.add(n);
            this.worker.postMessage(n);
            return;
        }
        // No worker: generate in an idle moment instead (same result, may take a moment).
        const idle = (window as unknown as { requestIdleCallback?: (f: () => void) => void }).requestIdleCallback ?? ((f: () => void) => setTimeout(f, 600));
        idle(() => this.levelDef(n));
    }

    private loadLevel(n: number, def?: LevelDef): void {
        this.levelNo = n;
        this.level = def ?? this.levelDef(n);
        this.hint = null;
        this.hintGhost = null;
        this.hideTip();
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
        $('levelNum').textContent = n <= CAMPAIGN_LENGTH ? `Level ${n} of ${CAMPAIGN_LENGTH}` : `Level ${n} · Endless`;
        const nameEl = $('levelName');
        nameEl.textContent = this.level.name;
        // shrink long names onto one line so the header (and the board) never changes height
        nameEl.style.fontSize = '';
        requestAnimationFrame(() => {
            let fs = parseFloat(getComputedStyle(nameEl).fontSize);
            while (nameEl.scrollWidth > nameEl.parentElement!.clientWidth && fs > 13) {
                fs -= 1;
                nameEl.style.fontSize = `${fs}px`;
            }
        });
        $('hint').textContent = this.level.hint;
        this.buildOrder();
        this.buildTray();
        this.hideModals();
        this.relayout();
        this.refreshUi();
        if (this.done.has(CAMPAIGN_LENGTH)) this.pregenerate(n + 1);
    }

    /** Where the canvas sits relative to the board area (it bleeds out a little). */
    private canvasOff = { x: 0, y: 0 };

    private relayout(): void {
        const r = this.wrap.getBoundingClientRect();
        // The canvas bleeds into the page's side padding so cats at the doors are never cut off.
        // It also reaches up over the hint line, so tall cats waiting at a top door keep their ears.
        const bleed = Math.max(0, Math.min(10, (window.innerWidth - r.width) / 2));
        const bleedTop = Math.max(0, Math.min(36, r.top - $('hint').getBoundingClientRect().top));
        this.canvasOff = { x: bleed, y: bleedTop };
        this.canvas.style.left = `${-bleed}px`;
        this.canvas.style.top = `${-bleedTop}px`;
        this.canvas.style.width = `${r.width + bleed * 2}px`;
        this.canvas.style.height = `${r.height + bleedTop}px`;
        this.view.layout(this.board, r.width + bleed * 2, r.height + bleedTop, bleed, bleedTop);
        this.placeToolbar();
    }

    private isUnlocked(n: number): boolean {
        if (this.unlockAll || n === 1 || this.done.has(n) || this.done.has(n - 1)) return true;
        return false;
    }

    /** Save: finished level numbers + every generated endless level (definition + seed). */
    private loadProgress(): void {
        try {
            const raw = localStorage.getItem(SAVE_KEY);
            if (!raw) return;
            const data = JSON.parse(raw) as { done?: number[]; gen?: Record<string, LevelDef> };
            for (const id of data.done ?? []) this.done.add(id);
            for (const [k, lv] of Object.entries(data.gen ?? {})) this.gen.set(Number(k), lv);
        } catch {
            /* private mode etc. */
        }
    }

    private saveProgress(): void {
        try {
            localStorage.setItem(SAVE_KEY, JSON.stringify({ v: 2, done: [...this.done], gen: Object.fromEntries(this.gen) }));
        } catch {
            /* ignore */
        }
    }

    // ------------------------------------------------------------------ static UI

    private buildStaticUi(): void {
        $('btnLevels').innerHTML = ICONS.menu;
        $('btnHint').innerHTML = ICONS.bulb;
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
        // identical incoming cats are shown once with a count
        // With several start spots, cats are listed per spot, each with its spot's colour tag.
        const multi = this.board.doors.length > 1 || this.board.doors.some((d) => d.isPad);
        const incoming: { c: CatAttrs; n: number; spot: number }[] = [];
        this.board.doors.forEach((d, di) => {
            for (const c of d.cats) {
                const same = incoming.find((x) => describeCat(x.c) === describeCat(c) && (!multi || x.spot === di));
                if (same) same.n++;
                else incoming.push({ c, n: 1, spot: di });
            }
        });
        const figures = incoming.length + this.board.boxes.reduce((n, b) => n + b.wants.length, 0);
        const compact = figures > 4;
        el.classList.toggle('compact', compact);
        const px = compact ? 32 : 46;
        for (const { c, n, spot } of incoming) {
            const fig = document.createElement('figure');
            fig.style.setProperty('--px', `${px}px`);
            if (multi) {
                const d = this.board.doors[spot];
                const tag = document.createElement('i');
                tag.className = `startTag${d.isPad ? ' pad' : ''}`;
                tag.style.setProperty('--c', d.isPad ? PAD_COLORS[spot % PAD_COLORS.length] : '#ffcf8a');
                tag.title = d.isPad ? 'starts on a cushion' : 'comes in through a door';
                fig.appendChild(tag);
            }
            fig.appendChild(catPreviewCanvas(c, px));
            const cap = document.createElement('figcaption');
            cap.innerHTML = `${n > 1 ? `<b>${n}×</b> ` : ''}${describeCat(c)}`;
            fig.appendChild(cap);
            inCats.appendChild(fig);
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
                fig.appendChild(catPreviewCanvas({ color: w.color, size: w.size, fluffy: w.fluffy }, px, 'happy'));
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
        // Many machine types: narrower cards so they all fit on a phone (the tray's height never
        // changes). From 7 types the names go and the distinct machine shapes speak for themselves.
        const n = this.level.tray.length;
        tray.classList.toggle('many', n >= 6);
        tray.classList.toggle('lots', n >= 7);
        for (const item of this.level.tray) {
            const def = COMPONENTS[item.type];
            const b = document.createElement('button');
            b.className = 'trayCard';
            b.dataset.item = String(this.level.tray.indexOf(item));
            b.style.setProperty('--accent', def.accent);
            b.title = def.blurb;
            b.setAttribute('aria-label', `${def.name}: ${def.blurb}`);
            const icon = document.createElement('canvas');
            this.paintMachineIcon(icon, this.pieceFor(item), 42);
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
        drawMachine(ctx, px / 2, px / 2 + px * 0.08, S, { type: piece.type, dir: piece.dir, color: piece.color, t: 0.3, pair: piece.pair });
    }

    /** A fresh piece as it comes out of a tray slot. */
    private pieceFor(item: TrayItem): Piece {
        const def = COMPONENTS[item.type];
        return {
            type: item.type,
            dir: item.dir ?? (def.rotations ? 1 : 0),
            color: undefined, // Paint Booths start unset: the player picks the colour
            pair: item.type === 'teleporter' ? item.pair ?? 0 : undefined,
        };
    }

    /** Pieces left in a tray slot (teleporters count per pair). */
    private remaining(item: TrayItem): number {
        const same = (p: Placement) => !p.fixed && p.type === item.type && (item.type !== 'teleporter' || (p.pair ?? 0) === (item.pair ?? 0));
        return item.count - this.placements.filter(same).length;
    }

    /** Sync buttons, tray counts, toolbar and banners with the current state. */
    private refreshUi(): void {
        const editing = this.mode === 'edit';
        const mine = this.placements.filter((p) => !p.fixed).length;
        document.querySelectorAll<HTMLButtonElement>('.trayCard').forEach((b) => {
            const item = this.level.tray[Number(b.dataset.item)];
            const n = this.remaining(item);
            b.querySelector('.count')!.textContent = `×${n}`;
            b.classList.toggle('empty', n <= 0);
            b.classList.toggle('armed', this.armed === item);
            b.classList.toggle('nudge', editing && mine === 0 && n > 0);
            b.disabled = !editing;
        });
        const play = $<HTMLButtonElement>('btnPlay');
        const pawState = editing ? 'play' : this.mode === 'run' ? 'stop' : 'retry';
        $('pawIcon').innerHTML = PAW_ICONS[pawState];
        play.title = editing ? 'Play (Space)' : this.mode === 'run' ? 'Stop (Space)' : 'Back to building (Space)';
        play.setAttribute('aria-label', editing ? 'Play' : this.mode === 'run' ? 'Stop' : 'Retry');
        play.classList.toggle('stop', pawState === 'stop');
        play.classList.toggle('retry', pawState === 'retry');
        $<HTMLButtonElement>('btnHint').disabled = !editing;
        const allPlaced = this.level.tray.every((t) => this.remaining(t) === 0);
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
        if (def.rotations === 4) btn(ICONS.flip, 'Flip (F)', () => this.flip(p));
        if (def.colorable) {
            // The palette: every colour, the chosen one ticked. Nothing is pre-picked or suggested.
            const pal = document.createElement('div');
            pal.className = 'palette';
            if (!p.color) pal.classList.add('unset');
            for (const c of COLORS) {
                const b = btn(p.color === c ? ICONS.check : '', `Paint ${COLOR_LABEL[c].toLowerCase()}`, () => this.setColor(p, c), `swatch sw-${c}`);
                b.style.setProperty('--sw', PAINT_SWATCH[c]);
                b.classList.toggle('on', p.color === c);
                b.setAttribute('aria-pressed', String(p.color === c));
                pal.appendChild(b);
            }
            tb.appendChild(pal);
        }
        btn(ICONS.trash, 'Remove (Delete)', () => this.removePlacement(p), 'danger');
        tb.classList.remove('hidden');
        this.placeToolbar();
    }

    private placeToolbar(): void {
        const p = this.selected;
        if (!p || this.toolbar.classList.contains('hidden')) return;
        // canvas coordinates -> board-area (wrap) coordinates
        const cc = this.view.cellCenter(p.x, p.y);
        const c = { x: cc.x - this.canvasOff.x, y: cc.y - this.canvasOff.y };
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
        // The board changed: old hint bubbles / outlines are stale (the outline stays until its
        // spot is filled correctly).
        this.hideTip();
        if (this.hintGhost && this.placements.some((p) => this.matches(this.hintGhost!, p))) this.hintGhost = null;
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
        if (piece.pair !== undefined) p.pair = piece.pair;
        this.placements.push(p);
        this.selected = p;
        this.sfx.place();
        const c = this.view.cellCenter(x, y);
        this.view.fx.dust(c.x, c.y + this.view.S * 0.3, this.view.S);
        if (this.armed && this.remaining(this.armed) <= 0) this.armed = null;
        this.changed();
        // First Paint Booth of the game: a tiny nudge to open the palette (no colour suggested).
        if (p.type === 'paint' && !p.color && !this.paintTipShown && !this.level.hint?.includes('Pick a colour')) {
            this.paintTipShown = true;
            this.showTip('Pick a colour for your kitty!');
        }
    }

    /** The "pick a colour" tip shows once per game session. */
    private paintTipShown = false;

    private rotate(p: Placement): void {
        const def = COMPONENTS[p.type];
        if (!def.rotations || p.fixed) return;
        this.snapshot();
        p.dir = def.rotations === 2 ? (((p.dir + 1) % 2) as Dir) : rotCW(p.dir);
        this.sfx.rotate();
        this.changed();
    }

    /** Turn a directional machine around (arrows point the other way). */
    private flip(p: Placement): void {
        const def = COMPONENTS[p.type];
        if (def.rotations !== 4 || p.fixed) return;
        this.snapshot();
        p.dir = opposite(p.dir);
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
        const i = p.color ? COLORS.indexOf(p.color) : -1;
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
        this.view.fx.puff(this.view.ox + (this.board.w * this.view.Sx) / 2, this.view.oy + (this.board.h * this.view.Sy) / 2, '#ffffff', this.view.S, 14);
        this.changed();
    }

    // ------------------------------------------------------------------ input

    private bindInput(): void {
        // The paw: squash on press, spring back on release, boop.
        const paw = $<HTMLButtonElement>('btnPlay');
        paw.addEventListener('pointerdown', () => {
            paw.classList.remove('boing');
            paw.classList.add('pressed');
        });
        const release = () => {
            if (!paw.classList.contains('pressed')) return;
            paw.classList.remove('pressed');
            void paw.offsetWidth; // restart the spring animation
            paw.classList.add('boing');
        };
        paw.addEventListener('pointerup', release);
        paw.addEventListener('pointerleave', release);
        paw.addEventListener('pointercancel', release);
        paw.addEventListener('animationend', () => paw.classList.remove('boing'));
        paw.addEventListener('click', () => {
            this.sfx.unlock();
            if (this.mode === 'edit') this.play();
            else {
                this.sfx.boop();
                this.backToEdit();
            }
        });
        $('btnHint').addEventListener('click', () => this.giveHint());
        $('btnTipAction').addEventListener('click', (e) => {
            e.stopPropagation();
            this.showSolution();
        });
        $('btnContinue').addEventListener('click', () => {
            this.sfx.tap();
            this.loadLevel(this.continueLevel());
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
            this.loadLevel(this.levelNo + 1);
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
        if (e.key === 'f' || e.key === 'F') this.flip(this.selected);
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
        if (this.remaining(item) <= 0) {
            this.sfx.deny();
            return;
        }
        this.drag = {
            piece: this.pieceFor(item),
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
            this.drag = { piece: { type: p.type, dir: p.dir, color: p.color, pair: p.pair }, from: p, sx: e.clientX, sy: e.clientY, active: false, pointerId: e.pointerId, touch: e.pointerType !== 'mouse' };
            return;
        }
        if (this.armed && this.canPlace(cell.x, cell.y, null)) {
            this.placeNew(this.pieceFor(this.armed), cell.x, cell.y);
            return;
        }
        if (this.armed) this.denyAt(cell.x, cell.y);
        this.selected = null;
        this.refreshUi();
    }

    /** Buzz + a short reason floating over a tile where a machine cannot go. */
    private denyAt(x: number, y: number): void {
        this.sfx.deny();
        const why = this.board.blockedReason(x, y) ?? (this.placements.some((p) => p.x === x && p.y === y) ? 'already taken' : null);
        if (!why) return;
        const c = this.view.cellCenter(x, y);
        this.view.fx.text(c.x, c.y - this.view.S * 0.3, why, '#c8443a', this.view.S * 0.75);
    }

    /**
     * Snap a free pointer position to a tile, forgivingly: the tile under the point if a machine
     * can go there, else the nearest free tile within ~0.8 tile, else the (invalid) tile under it.
     */
    private snap(px: number, py: number, ignore: Placement | null): { x: number; y: number; ok: boolean; reason: string | null } | null {
        const fx = (px - this.view.ox) / this.view.Sx - 0.5;
        const fy = (py - this.view.oy) / this.view.Sy - 0.5;
        const ux = Math.round(fx);
        const uy = Math.round(fy);
        const okAt = (x: number, y: number) => this.canPlace(x, y, ignore);
        if (okAt(ux, uy)) return { x: ux, y: uy, ok: true, reason: null };
        let best: { x: number; y: number } | null = null;
        let bestD = 0.8;
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                const x = ux + dx;
                const y = uy + dy;
                const d = Math.hypot(fx - x, fy - y);
                if (d < bestD && okAt(x, y)) {
                    best = { x, y };
                    bestD = d;
                }
            }
        }
        if (best) return { ...best, ok: true, reason: null };
        if (!this.board.inside(ux, uy)) return null;
        const reason = this.board.blockedReason(ux, uy) ?? 'already taken';
        return { x: ux, y: uy, ok: false, reason };
    }

    private onMove(e: PointerEvent): void {
        const d = this.drag;
        if (!d || e.pointerId !== d.pointerId) return;
        if (!d.active) {
            // A small dead zone so taps never nudge a machine by accident.
            if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < (d.touch ? 12 : 7)) return;
            d.active = true;
            this.armed = null;
            this.selected = null;
            this.sfx.pick();
            this.showGhost(d.piece);
            this.refreshUi();
        }
        const S = this.view.S;
        // Touch: the piece floats well above the finger so it stays visible.
        const lift = d.touch ? Math.max(S * 0.95, 56) : 0;
        this.ghost.style.transform = `translate(${e.clientX - this.ghost.offsetWidth / 2}px, ${e.clientY - lift - this.ghost.offsetHeight / 2}px) scale(0.92)`;
        const pt = this.localPoint(e);
        this.hover = this.snap(pt.x, pt.y - lift, d.from);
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
            } else if (hover) {
                this.denyAt(hover.x, hover.y);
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
            this.armed = this.armed === item ? null : item;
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
        this.hintGhost = null;
        this.hideTip();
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
            const firstFinale = this.levelNo === CAMPAIGN_LENGTH && !this.done.has(CAMPAIGN_LENGTH);
            this.done.add(this.levelNo);
            if (this.done.has(CAMPAIGN_LENGTH)) this.pregenerate(this.levelNo + 1);
            this.saveProgress();
            const h = hash(this.level.id * 31 + this.attempts);
            $('winTitle').textContent = SUCCESS_MESSAGES[h % SUCCESS_MESSAGES.length];
            $('winSub').textContent = SUCCESS_SUBTITLES[(h >>> 3) % SUCCESS_SUBTITLES.length];
            if (this.levelNo === CAMPAIGN_LENGTH) {
                $('winTitle').textContent = firstFinale ? 'Campaign complete!' : 'Parade delivered!';
                $('winSub').textContent = "The cats aren't done with you yet. Endless mode unlocked!";
            }
            $('win').classList.toggle('finale', this.levelNo === CAMPAIGN_LENGTH);
            $('btnNext').textContent = this.levelNo === CAMPAIGN_LENGTH ? 'Endless mode' : 'Next level';
            this.pregenerate(this.levelNo + 1);
            setTimeout(() => {
                if (this.mode === 'result' && this.sim === sim) {
                    $('win').classList.remove('hidden');
                    this.sfx.meow(1, 'happy');
                }
            }, 1700); // let the happy cats in their boxes be admired first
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
                preview: this.previewState(),
                hintGhost: this.mode === 'edit' ? this.hintGhost : null,
                trajectory: this.mode === 'edit' ? this.trajectory() : null,
                fails: this.sim?.outcome.fails ?? null,
                doorPoke: this.doorPoke,
            },
            dt,
        );
        if (this.selected && !this.toolbar.classList.contains('hidden')) this.placeToolbar();
    }

    /** Translucent machine where the dragged piece would land. */
    private previewState(): Preview | null {
        const d = this.drag;
        if (!d?.active || !this.hover || this.mode !== 'edit') return null;
        return { ...d.piece, x: this.hover.x, y: this.hover.y, ok: this.hover.ok };
    }

    /**
     * Trajectory preview for the directional machine being dragged or edited: a virtual cat
     * runs through the real simulation from that machine (SIM_Run probe), so the preview is
     * exactly what will happen from there. The view only draws the first few tiles of it.
     */
    private trajectory(): { x: number; y: number; sims: SimResult[] } | null {
        let src: Placement | null = null;
        let others = this.placements;
        const d = this.drag;
        if (d?.active) {
            if (!this.hover?.ok) return null;
            src = { ...d.piece, x: this.hover.x, y: this.hover.y };
            others = this.placements.filter((p) => p !== d.from);
        } else if (this.selected) {
            src = this.selected;
            others = this.placements.filter((p) => p !== src);
        }
        if (!src || !COMPONENTS[src.type].rotations) return null;
        const key = JSON.stringify([src, others]);
        if (this.traj?.key !== key) {
            const attrs = this.board.doors[0].cats[0];
            const all = [...others, src];
            // Copycat: probe from the side so both exits show.
            const dirs: Dir[] = src.type === 'copycat' ? [((src.dir % 2) + 1) as Dir] : [src.dir];
            this.traj = { key, sims: dirs.map((dir) => simulate(this.board, all, { probe: { x: src!.x, y: src!.y, dir, attrs } })) };
        }
        return { x: src.x, y: src.y, sims: this.traj.sims };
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
                if (!e.color) {
                    // booth with no colour picked: a dry wheeze, kitty unchanged
                    this.sfx.boop();
                    at(TIMING.paint * 0.2, () => v.fx.puffRing(c.x, c.y - S * 0.1, '#e9e2d8', S, 5));
                    at(TIMING.paint * 0.4, () => v.fx.text(c.x, c.y - S * 0.75, 'no paint?', '#9a8a7a', S));
                    break;
                }
                this.sfx.paint();
                const col = PAINT_SWATCH[e.color];
                // puffs ring the cat (never a cloud on top of it)
                at(TIMING.paint * 0.3, () => v.fx.puffRing(c.x, c.y - S * 0.1, col, S, 7));
                at(TIMING.paint, () => {
                    v.fx.puffRing(c.x, c.y - S * 0.05, col, S, 5);
                    v.fx.text(c.x, c.y - S * 0.75, e.color === 'white' ? 'fresh!' : e.color === 'black' ? 'spooky!' : 'zesty!', '#c07a2a', S);
                });
                break;
            }
            case 'chonk':
                this.sfx.chonk();
                at(TIMING.chonk * 0.8, () => {
                    this.sfx.pop();
                    v.fx.ring(c.x, c.y - S * 0.2, '#b9a6ff', S);
                    v.fx.text(c.x, c.y - S * 1.05, 'CHONK!', '#8f6bff', S, true);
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
                at(TIMING.copy * 0.5, () => {
                    this.sfx.pop();
                    v.fx.ring(c.x, c.y - S * 0.2, '#8ec5ff', S);
                    v.fx.text(c.x, c.y - S * 1.05, '?!', '#3d78b8', S, true);
                });
                at(TIMING.copy + 0.3, () => this.sfx.mrrp(sizeIdx));
                break;
            case 'smol':
            case 'smolmin':
                this.sfx.smol(e.type === 'smolmin');
                if (e.type === 'smol')
                    at(TIMING.smol * 0.7, () => {
                        v.fx.ring(c.x, c.y - S * 0.15, '#7fdc95', S);
                        v.fx.text(c.x, c.y - S * 0.95, 'smol!', '#2f9a52', S, true);
                    });
                else at(TIMING.smol * 0.5, () => v.fx.text(c.x, c.y - S * 0.8, 'already smol', '#2f9a52', S));
                break;
            case 'fluff':
                this.sfx.fluff();
                at(TIMING.fluff * 0.55, () => {
                    v.fx.puffRing(c.x, c.y - S * 0.15, '#ffd6ea', S, 8);
                    v.fx.text(c.x, c.y - S * 1.05, 'FLOOF!', '#e0609e', S, true);
                });
                break;
            case 'fan':
                this.sfx.fan();
                at(TIMING.fanSpin, () => v.fx.text(c.x, c.y - S * 0.8, 'wheee!', '#3d8fd0', S));
                break;
            case 'warp':
                this.sfx.warp();
                v.fx.ring(c.x, c.y, '#c49bff', S);
                break;
            case 'warpout':
                this.sfx.warp(true);
                v.fx.ring(c.x, c.y, '#c49bff', S);
                v.fx.stars(c.x, c.y - S * 0.2, S, 4);
                break;
            case 'jam':
                v.fx.text(c.x, c.y - S * 0.8, 'out of paper', '#3d78b8', S);
                break;
            case 'hop':
                break;
            case 'deliver':
                this.sfx.boxLand();
                v.fx.hearts(c.x, c.y - S * 0.6, S, 3);
                v.fx.text(c.x, c.y - S * 0.9, '✓', '#2fae5c', S, true);
                setTimeout(() => this.sfx.mrrp(sizeIdx), 120);
                setTimeout(() => this.sfx.meow(sizeIdx, 'happy'), 450);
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
        const tile = (n: number, name: string) => {
            const b = document.createElement('button');
            const open = this.isUnlocked(n);
            const done = this.done.has(n);
            const current = !done && open && n === this.continueLevel();
            b.className = `lvBtn${open ? '' : ' locked'}${done ? ' done' : ''}${current ? ' next' : ''}${n === this.levelNo ? ' current' : ''}`;
            b.innerHTML = `<span class="lvNum">${open ? n : ICONS.lock}</span><span class="lvName">${open ? name : ''}</span>${done ? `<span class="lvStamp">${ICONS.paw}</span>` : ''}`;
            b.disabled = !open;
            b.title = open ? name : 'Locked';
            b.addEventListener('click', () => {
                this.sfx.tap();
                this.loadLevel(n);
            });
            return b;
        };
        const section = (title: string) => {
            const h = document.createElement('h3');
            h.className = 'lvSection';
            h.textContent = title;
            grid.appendChild(h);
        };
        section('Campaign');
        for (const lv of CAMPAIGN) grid.appendChild(tile(lv.id, lv.name));
        section(this.done.has(CAMPAIGN_LENGTH) ? 'Endless' : 'Endless · finish level 50');
        if (this.done.has(CAMPAIGN_LENGTH) || this.unlockAll) {
            const last = Math.max(CAMPAIGN_LENGTH + 1, this.continueLevel(), ...[...this.gen.keys()]);
            for (let n = CAMPAIGN_LENGTH + 1; n <= last; n++) {
                const lv = this.gen.get(n);
                grid.appendChild(tile(n, lv?.name ?? 'New puzzle'));
            }
        }
        const next = this.continueLevel();
        $('btnContinue').textContent = `Continue · Level ${next}`;
        $('win').classList.add('hidden');
        $('levels').classList.remove('hidden');
        grid.querySelector('.next, .current')?.scrollIntoView({ block: 'center' });
    }

    // ------------------------------------------------------------------ hints

    /** Is this reference piece already where (and how) the reference has it? */
    private matches(ref: Placement, p: Placement): boolean {
        if (p.type !== ref.type || p.x !== ref.x || p.y !== ref.y) return false;
        const def = COMPONENTS[ref.type];
        if (def.rotations === 4 && p.dir !== ref.dir) return false;
        if (def.rotations === 2 && p.dir % 2 !== ref.dir % 2) return false;
        if (def.colorable && p.color !== ref.color) return false;
        if (ref.type === 'teleporter' && (p.pair ?? 0) !== (ref.pair ?? 0)) return false;
        return true;
    }

    /**
     * Optional hints from the hidden reference solution, one step at a time:
     * 1) which machine helps, 2) where and which way it goes, 3) offer the full solution
     * (only placed if the player taps "Show me"). Accounts for what the player already built.
     */
    private giveHint(): void {
        if (this.mode !== 'edit') return;
        this.sfx.tap();
        const mine = this.placements.filter((p) => !p.fixed);
        const todo = this.level.solution.filter((ref) => !mine.some((p) => this.matches(ref, p)));
        if (!todo.length) {
            this.showTip('Looks right to me! Press the paw.');
            return;
        }
        const ref = todo[0];
        const key = `${ref.type}@${ref.x},${ref.y}`;
        if (this.hint?.key !== key) this.hint = { key, step: 0 };
        this.hint.step++;
        const name = COMPONENTS[ref.type].name;
        const slot = this.level.tray.findIndex((t) => t.type === ref.type && (ref.type !== 'teleporter' || (t.pair ?? 0) === (ref.pair ?? 0)));
        const card = document.querySelector<HTMLElement>(`.trayCard[data-item="${slot}"]`);
        if (this.hint.step === 1) {
            card?.classList.remove('hinted');
            void card?.offsetWidth;
            card?.classList.add('hinted');
            const left = slot >= 0 ? this.remaining(this.level.tray[slot]) : 0;
            this.showTip(left > 0 ? `Try the ${name}.` : `Your ${name} might be happier somewhere else.`);
            return;
        }
        if (this.hint.step === 2) {
            const blocker = this.placements.find((p) => p.x === ref.x && p.y === ref.y);
            this.hintGhost = { ...ref };
            if (blocker && !blocker.fixed) {
                this.selected = blocker;
                this.showTip(`The ${name} goes where your ${COMPONENTS[blocker.type].name} is. Move it first!`);
            } else {
                const how = COMPONENTS[ref.type].rotations ? ', facing the glowing way' : ref.color ? `, set to ${COLOR_LABEL[ref.color].toLowerCase()}` : '';
                this.showTip(`Put a ${name} here${how}.`);
            }
            this.refreshUi();
            return;
        }
        this.showTip('Still stuck? I can build my solution for you.', 'Show me');
    }

    /** Explicitly requested: place the whole reference solution (undoable). */
    private showSolution(): void {
        if (this.mode !== 'edit') return;
        this.snapshot();
        this.placements = [...this.placements.filter((p) => p.fixed), ...this.level.solution.map((p) => ({ ...p }))];
        this.selected = null;
        this.hintGhost = null;
        this.hint = null;
        this.hideTip();
        this.sfx.place();
        this.view.fx.puff(this.view.ox + (this.board.w * this.view.Sx) / 2, this.view.oy + (this.board.h * this.view.Sy) / 2, '#fff3a0', this.view.S, 14);
        this.changed();
    }

    private tipTimer = 0;

    private showTip(text: string, action?: string): void {
        $('tipText').textContent = text;
        const btn = $('btnTipAction');
        btn.textContent = action ?? '';
        btn.classList.toggle('hidden', !action);
        $('tip').classList.remove('hidden');
        clearTimeout(this.tipTimer);
        if (!action) this.tipTimer = window.setTimeout(() => this.hideTip(), 4200);
    }

    private hideTip(): void {
        $('tip')?.classList.add('hidden');
    }

    // ------------------------------------------------------------------ dev tools (?dev only)

    private buildDevPanel(): void {
        const panel = document.createElement('div');
        panel.id = 'dev';
        panel.innerHTML = `
            <b>DEV</b>
            <label>Level <input id="devLevel" type="number" min="1" value="${this.levelNo}" style="width:4em"></label>
            <button id="devGo">Go</button>
            <button id="devRef">Place ref</button>
            <button id="devRun">Run</button>
            <button id="devScore">Difficulty</button>
            <br>
            <label>Seed <input id="devSeed" type="number" value="1" style="width:6em"></label>
            <select id="devTier"><option>easy</option><option selected>medium</option><option>challenging</option></select>
            <select id="devTpl"><option value="">any</option>${TEMPLATES.map((t) => `<option>${t}</option>`).join('')}</select>
            <button id="devGen">Generate</button>
            <button id="devBatch">Validate 50</button>
            <div id="devOut"></div>`;
        document.body.appendChild(panel);
        const val = (id: string) => (document.getElementById(id) as HTMLInputElement).value;
        const out = (t: string) => (document.getElementById('devOut')!.textContent = t);
        $('devGo').addEventListener('click', () => this.loadLevel(Math.max(1, Number(val('devLevel')))));
        $('devRef').addEventListener('click', () => this.showSolution());
        $('devRun').addEventListener('click', () => {
            if (this.mode !== 'edit') this.backToEdit();
            this.play();
            out(this.sim!.outcome.success ? 'reference: SUCCESS' : `fail: ${this.sim!.outcome.fail?.kind}`);
        });
        $('devScore').addEventListener('click', () => {
            const d = analyzeDifficulty(this.level);
            const c = curveFor(this.levelNo);
            out(
                `score ${d.score} (curve ${c.score[0]}-${c.score[1]}), ${d.pieces} ref pieces, ${d.transforms} makeovers, ${d.copies} copies, ${d.startCats} cats / ${d.startSpots} starts -> ${d.deliveredCats} / ${d.boxes} boxes, ` +
                    (d.shortcut ? `SHORTCUT: ${d.searchMin} pieces` : `no shortcut found (${d.sims} setups searched${d.searchCapped ? ', budget hit' : ''})`),
            );
        });
        $('devGen').addEventListener('click', () => {
            const res = generateLevel(Number(val('devSeed')), { tier: val('devTier') as Tier, template: (val('devTpl') || undefined) as TemplateId | undefined, id: 999 });
            if (!res.level) return out(`gave up after ${res.stats.attempts} attempts`);
            out(`${res.template} "${res.level.name}" in ${res.stats.ms} ms, ${res.stats.attempts} attempts`);
            this.loadLevel(999, res.level);
        });
        $('devBatch').addEventListener('click', () => {
            let ok = 0;
            let ms = 0;
            const fails: Record<string, number> = {};
            for (let i = 0; i < 50; i++) {
                const res = generateLevel(Number(val('devSeed')) + i, { tier: val('devTier') as Tier, template: (val('devTpl') || undefined) as TemplateId | undefined });
                ms += res.stats.ms;
                const errs = res.level ? validateLevel(res.level, { strict: true }) : ['gave up'];
                if (!errs.length) ok++;
                else fails[errs[0]] = (fails[errs[0]] ?? 0) + 1;
            }
            out(`${ok}/50 valid, ${(ms / 50).toFixed(1)} ms avg. ${JSON.stringify(fails)}`);
        });
    }
}
