/**
 * Procedural art for the board: floor, pads, crates, puddles, delivery boxes, doors and the
 * five machines. Everything is drawn around a tile centre (cx, cy) with tile size S, in a soft
 * 3/4 top-down look (top faces + front faces), so the board reads at a glance on a phone.
 */
import { CatColor, CAT_PALETTES } from '../scripts/DATA_Cats';
import { ComponentType, COMPONENTS, LAUNCH_DISTANCE } from '../scripts/DATA_Components';
import { Dir } from '../scripts/SIM_Types';

const TAU = Math.PI * 2;
export const OUTLINE = '#5b4031';
export const BOX_TAG_COLORS = ['#35b8a0', '#ff6f9f', '#8f7dff'];
export const PAINT_SWATCH: Record<CatColor, string> = { white: '#ffffff', orange: '#ff9d3c', black: '#3b3346' };

export function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
}

function shade(hex: string, f: number): string {
    const n = parseInt(hex.slice(1), 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    const m = (c: number) => Math.max(0, Math.min(255, Math.round(f < 0 ? c * (1 + f) : c + (255 - c) * f)));
    return `rgb(${m(r)},${m(g)},${m(b)})`;
}

// ---------------------------------------------------------------- floor & terrain

export function drawFloorTile(ctx: CanvasRenderingContext2D, x: number, y: number, S: number, odd: boolean): void {
    ctx.fillStyle = odd ? '#f3e2cb' : '#f8ead6';
    ctx.fillRect(x, y, S + 0.5, S + 0.5);
}

export function drawPad(ctx: CanvasRenderingContext2D, x: number, y: number, S: number, glow = 0): void {
    const i = S * 0.07;
    ctx.fillStyle = glow > 0 ? `rgba(255,236,170,${0.6 + 0.4 * glow})` : '#fff7ea';
    rr(ctx, x + i, y + i, S - 2 * i, S - 2 * i, S * 0.18);
    ctx.fill();
    ctx.setLineDash([S * 0.09, S * 0.07]);
    ctx.lineWidth = Math.max(1.2, S * 0.03);
    ctx.strokeStyle = glow > 0 ? '#f0a43a' : '#e5b98c';
    ctx.stroke();
    ctx.setLineDash([]);
    // faint paw print
    ctx.fillStyle = 'rgba(229,185,140,0.35)';
    const cx = x + S / 2;
    const cy = y + S / 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy + S * 0.06, S * 0.09, S * 0.075, 0, 0, TAU);
    ctx.fill();
    for (const [dx, dy] of [
        [-0.11, -0.06],
        [-0.04, -0.12],
        [0.04, -0.12],
        [0.11, -0.06],
    ]) {
        ctx.beginPath();
        ctx.arc(cx + dx * S, cy + dy * S, S * 0.035, 0, TAU);
        ctx.fill();
    }
}

export function drawCrate(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number): void {
    const w = S * 0.84;
    const top = cy - S * 0.5;
    const frontY = cy + S * 0.1;
    const bottom = cy + S * 0.42;
    const lw = Math.max(1.2, S * 0.03);
    ctx.lineWidth = lw;
    ctx.strokeStyle = '#7a4b26';
    // shadow
    ctx.fillStyle = 'rgba(90,55,30,0.18)';
    rr(ctx, cx - w / 2 + S * 0.04, bottom - S * 0.06, w, S * 0.14, S * 0.06);
    ctx.fill();
    // front
    ctx.fillStyle = '#c98a4e';
    rr(ctx, cx - w / 2, frontY - S * 0.05, w, bottom - frontY + S * 0.05, S * 0.08);
    ctx.fill();
    ctx.stroke();
    // top
    ctx.fillStyle = '#e7ad6b';
    rr(ctx, cx - w / 2, top, w, frontY - top, S * 0.1);
    ctx.fill();
    ctx.stroke();
    // planks
    ctx.strokeStyle = 'rgba(122,75,38,0.5)';
    ctx.beginPath();
    for (const f of [0.33, 0.66]) {
        ctx.moveTo(cx - w / 2 + S * 0.06, top + (frontY - top) * f);
        ctx.lineTo(cx + w / 2 - S * 0.06, top + (frontY - top) * f);
    }
    ctx.moveTo(cx - w / 2 + S * 0.1, frontY + S * 0.04);
    ctx.lineTo(cx + w / 2 - S * 0.1, bottom - S * 0.04);
    ctx.stroke();
    // a fish stencil on top, because cats
    ctx.fillStyle = 'rgba(122,75,38,0.35)';
    const fx = cx;
    const fy = top + (frontY - top) * 0.5;
    ctx.beginPath();
    ctx.ellipse(fx - S * 0.03, fy, S * 0.12, S * 0.06, 0, 0, TAU);
    ctx.moveTo(fx + S * 0.08, fy);
    ctx.lineTo(fx + S * 0.18, fy - S * 0.06);
    ctx.lineTo(fx + S * 0.18, fy + S * 0.06);
    ctx.closePath();
    ctx.fill();
}

export function drawPuddle(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, t: number, seed: number): void {
    ctx.fillStyle = '#8fd3f4';
    ctx.strokeStyle = '#5fb4de';
    ctx.lineWidth = Math.max(1, S * 0.025);
    ctx.beginPath();
    const n = 9;
    for (let i = 0; i <= n; i++) {
        const a = (i / n) * TAU;
        const r = S * (0.4 + 0.05 * Math.sin(a * 3 + seed));
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r * 0.82;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.ellipse(cx - S * 0.14, cy - S * 0.12, S * 0.1, S * 0.04, -0.4, 0, TAU);
    ctx.fill();
    const f = (t * 0.5 + seed * 0.37) % 1;
    ctx.strokeStyle = `rgba(255,255,255,${0.6 * (1 - f)})`;
    ctx.beginPath();
    ctx.ellipse(cx + S * 0.08, cy + S * 0.06, S * 0.05 + f * S * 0.2, (S * 0.05 + f * S * 0.2) * 0.6, 0, 0, TAU);
    ctx.stroke();
}

// ---------------------------------------------------------------- doors

/** A welcome mat just outside the board, where cats wait and enter. */
export function drawDoor(ctx: CanvasRenderingContext2D, ex: number, ey: number, dir: Dir, S: number, t: number): void {
    ctx.save();
    ctx.translate(ex, ey);
    ctx.rotate((dir * Math.PI) / 2);
    // local frame: +x points into the board; mat spans x in [-0.95S, 0]
    ctx.fillStyle = 'rgba(90,55,30,0.15)';
    rr(ctx, -S * 0.95, -S * 0.4 + S * 0.04, S * 0.95, S * 0.8, S * 0.18);
    ctx.fill();
    ctx.fillStyle = '#ffcf8a';
    ctx.strokeStyle = '#d9934a';
    ctx.lineWidth = Math.max(1.2, S * 0.03);
    rr(ctx, -S * 0.95, -S * 0.4, S * 0.95, S * 0.8, S * 0.18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffb760';
    rr(ctx, -S * 0.88, -S * 0.33, S * 0.81, S * 0.66, S * 0.13);
    ctx.fill();
    // moving chevrons into the board
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = Math.max(2, S * 0.06);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 0; i < 2; i++) {
        const ph = (t * 0.8 + i * 0.5) % 1;
        const px = -S * 0.8 + ph * S * 0.7;
        ctx.globalAlpha = Math.sin(ph * Math.PI);
        ctx.beginPath();
        ctx.moveTo(px - S * 0.06, -S * 0.12);
        ctx.lineTo(px + S * 0.06, 0);
        ctx.lineTo(px - S * 0.06, S * 0.12);
        ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
}

// ---------------------------------------------------------------- delivery boxes

export interface BoxLook {
    index: number;
    id: string;
    /** 0..1 wiggle after a cat lands in it. */
    bump: number;
    /** Wanted cat colour (for the sticker) and how many. */
    wantColor: CatColor;
    wantCount: number;
}

/** Back half of an open box (draw cats peeking in between back and front). */
export function drawBoxBack(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, look: BoxLook): void {
    const w = S * 0.86;
    const rimY = cy - S * 0.05 - look.bump * S * 0.04;
    const lw = Math.max(1.2, S * 0.03);
    ctx.lineWidth = lw;
    ctx.strokeStyle = '#8a5a2e';
    // shadow
    ctx.fillStyle = 'rgba(90,55,30,0.2)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + S * 0.44, w * 0.55, S * 0.08, 0, 0, TAU);
    ctx.fill();
    // back flap
    ctx.fillStyle = '#e0a868';
    ctx.beginPath();
    ctx.moveTo(cx - w / 2 + S * 0.04, rimY - S * 0.28);
    ctx.lineTo(cx + w / 2 - S * 0.04, rimY - S * 0.28);
    ctx.lineTo(cx + w / 2 - S * 0.1, rimY - S * 0.52);
    ctx.lineTo(cx - w / 2 + S * 0.1, rimY - S * 0.52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // inside
    ctx.fillStyle = '#8f5d32';
    rr(ctx, cx - w / 2, rimY - S * 0.3, w, S * 0.32, S * 0.05);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#6e4423';
    rr(ctx, cx - w / 2 + S * 0.05, rimY - S * 0.26, w - S * 0.1, S * 0.24, S * 0.04);
    ctx.fill();
}

export function drawBoxFront(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, look: BoxLook, t: number): void {
    const w = S * 0.86;
    const rimY = cy - S * 0.05 - look.bump * S * 0.04;
    const bottom = cy + S * 0.44;
    const lw = Math.max(1.2, S * 0.03);
    ctx.lineWidth = lw;
    ctx.strokeStyle = '#8a5a2e';
    // side flaps, flapping a little after a landing
    const flap = Math.sin(t * 18) * look.bump * 0.25;
    for (const s of [-1, 1]) {
        ctx.save();
        ctx.translate(cx + (s * w) / 2, rimY - S * 0.02);
        ctx.rotate(s * (0.35 + flap));
        ctx.fillStyle = '#e6b073';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(s * S * 0.24, -S * 0.1);
        ctx.lineTo(s * S * 0.22, -S * 0.3);
        ctx.lineTo(0, -S * 0.27);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }
    // front face
    ctx.fillStyle = '#d99c5c';
    rr(ctx, cx - w / 2, rimY, w, bottom - rimY, S * 0.06);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fillRect(cx - w / 2 + lw, rimY + lw, w - lw * 2, S * 0.06);
    // tape
    ctx.fillStyle = 'rgba(255,236,190,0.75)';
    ctx.fillRect(cx - S * 0.06, rimY, S * 0.12, bottom - rimY);
    // tag with the box letter
    const tagC = BOX_TAG_COLORS[look.index % BOX_TAG_COLORS.length];
    const ty = rimY + (bottom - rimY) * 0.52;
    ctx.fillStyle = tagC;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = Math.max(1.5, S * 0.035);
    rr(ctx, cx - w / 2 + S * 0.05, ty - S * 0.13, S * 0.26, S * 0.26, S * 0.07);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = `900 ${S * 0.2}px ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(look.id, cx - w / 2 + S * 0.18, ty + S * 0.01);
    // sticker: the wanted cat's face colour
    drawMiniCatFace(ctx, cx + w / 2 - S * 0.19, ty, S * 0.12, look.wantColor);
    if (look.wantCount > 1) {
        ctx.font = `900 ${S * 0.15}px ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", sans-serif`;
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#fff';
        ctx.strokeText(`×${look.wantCount}`, cx + w / 2 - S * 0.08, ty + S * 0.13);
        ctx.fillStyle = '#6b3d1f';
        ctx.fillText(`×${look.wantCount}`, cx + w / 2 - S * 0.08, ty + S * 0.13);
    }
}

export function drawMiniCatFace(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: CatColor): void {
    const pal = CAT_PALETTES[color];
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x, y, r * 1.35, 0, TAU);
    ctx.fill();
    ctx.fillStyle = pal.fur;
    ctx.strokeStyle = pal.outline;
    ctx.lineWidth = Math.max(1, r * 0.14);
    ctx.beginPath();
    ctx.moveTo(x - r * 0.95, y - r * 0.1);
    ctx.lineTo(x - r * 0.75, y - r * 1.05);
    ctx.lineTo(x - r * 0.25, y - r * 0.7);
    ctx.lineTo(x + r * 0.25, y - r * 0.7);
    ctx.lineTo(x + r * 0.75, y - r * 1.05);
    ctx.lineTo(x + r * 0.95, y - r * 0.1);
    ctx.arc(x, y, r * 0.95, -0.1, Math.PI + 0.1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = pal.iris ?? pal.eye;
    for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(x + s * r * 0.38, y, r * 0.14, 0, TAU);
        ctx.fill();
    }
}

// ---------------------------------------------------------------- machines

export interface MachineLook {
    type: ComponentType;
    dir: Dir;
    color?: CatColor;
    fixed?: boolean;
    /** Seconds, idle animation. */
    t: number;
    /** Current activity: which action and how far through it (0..1). */
    busy?: { kind: 'slide' | 'windup' | 'bop' | 'paint' | 'chonk' | 'chonkmax' | 'copy'; u: number } | null;
    ghost?: boolean;
}

export function drawMachine(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    ctx.save();
    if (m.ghost) ctx.globalAlpha *= 0.85;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    const accent = COMPONENTS[m.type].accent;
    basePlate(ctx, cx, cy, S, accent, m.fixed);
    switch (m.type) {
        case 'redirector':
            drawRedirector(ctx, cx, cy, S, m);
            break;
        case 'launcher':
            drawLauncher(ctx, cx, cy, S, m);
            break;
        case 'paint':
            drawPaint(ctx, cx, cy, S, m);
            break;
        case 'chonk':
            drawChonk(ctx, cx, cy, S, m);
            break;
        case 'copycat':
            drawCopycat(ctx, cx, cy, S, m);
            break;
    }
    if (m.fixed) bolts(ctx, cx, cy, S);
    ctx.restore();
}

function basePlate(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, accent: string, fixed?: boolean): void {
    const i = S * 0.06;
    const w = S - 2 * i;
    ctx.fillStyle = shade(accent, -0.25);
    rr(ctx, cx - w / 2, cy - w / 2 + S * 0.05, w, w, S * 0.2);
    ctx.fill();
    ctx.fillStyle = fixed ? shade(accent, -0.08) : accent;
    rr(ctx, cx - w / 2, cy - w / 2, w, w, S * 0.2);
    ctx.fill();
    ctx.strokeStyle = shade(accent, -0.4);
    ctx.lineWidth = Math.max(1.2, S * 0.028);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    rr(ctx, cx - w / 2 + S * 0.05, cy - w / 2 + S * 0.04, w - S * 0.1, S * 0.08, S * 0.04);
    ctx.fill();
}

function bolts(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number): void {
    const d = S * 0.34;
    for (const [sx, sy] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
    ]) {
        const x = cx + sx * d;
        const y = cy + sy * d;
        ctx.fillStyle = '#d8d2cc';
        ctx.strokeStyle = '#7d736b';
        ctx.lineWidth = Math.max(1, S * 0.018);
        ctx.beginPath();
        ctx.arc(x, y, S * 0.045, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - S * 0.025, y + S * 0.025);
        ctx.lineTo(x + S * 0.025, y - S * 0.025);
        ctx.stroke();
    }
}

function chevron(ctx: CanvasRenderingContext2D, x: number, s: number, color: string, width: number): void {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x - s, -s * 1.1);
    ctx.lineTo(x + s * 0.4, 0);
    ctx.lineTo(x - s, s * 1.1);
    ctx.stroke();
}

function drawRedirector(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((m.dir * Math.PI) / 2);
    const pulse = m.busy?.kind === 'slide' ? Math.sin(m.busy.u * Math.PI) : 0;
    ctx.scale(1 + pulse * 0.06, 1 + pulse * 0.06);
    // curved bumper lip around the three closed sides
    const lip = () => {
        ctx.beginPath();
        ctx.moveTo(S * 0.26, -S * 0.34);
        ctx.lineTo(-S * 0.12, -S * 0.34);
        ctx.quadraticCurveTo(-S * 0.36, -S * 0.34, -S * 0.36, -S * 0.1);
        ctx.lineTo(-S * 0.36, S * 0.1);
        ctx.quadraticCurveTo(-S * 0.36, S * 0.34, -S * 0.12, S * 0.34);
        ctx.lineTo(S * 0.26, S * 0.34);
    };
    ctx.strokeStyle = '#2f8f7a';
    ctx.lineWidth = S * 0.13;
    lip();
    ctx.stroke();
    ctx.strokeStyle = '#aef0de';
    ctx.lineWidth = S * 0.05;
    lip();
    ctx.stroke();
    // slide lane
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    rr(ctx, -S * 0.24, -S * 0.2, S * 0.6, S * 0.4, S * 0.18);
    ctx.fill();
    const glow = pulse > 0 ? '#fff27a' : '#ffffff';
    chevron(ctx, -S * 0.02, S * 0.09, glow, S * 0.07);
    chevron(ctx, S * 0.18, S * 0.09, glow, S * 0.07);
    ctx.restore();
}

function drawLauncher(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((m.dir * Math.PI) / 2);
    // paw position along the launch axis
    let px = -S * 0.06;
    let shake = 0;
    if (m.busy?.kind === 'windup') {
        px = -S * 0.06 - S * 0.12 * Math.min(1, m.busy.u * 1.6);
        shake = Math.sin(m.t * 90) * S * 0.015;
    } else if (m.busy?.kind === 'bop') {
        const u = m.busy.u;
        px = u < 0.25 ? -S * 0.18 + (u / 0.25) * S * 0.5 : S * 0.32 - ((u - 0.25) / 0.75) * S * 0.38;
    } else {
        px += Math.sin(m.t * 2.4) * S * 0.01;
    }
    // arrow tip
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(S * 0.44, 0);
    ctx.lineTo(S * 0.32, -S * 0.1);
    ctx.lineTo(S * 0.32, S * 0.1);
    ctx.closePath();
    ctx.fill();
    // housing at the back
    ctx.fillStyle = '#e0607e';
    ctx.strokeStyle = '#8f2f47';
    ctx.lineWidth = Math.max(1.2, S * 0.028);
    rr(ctx, -S * 0.42, -S * 0.22, S * 0.18, S * 0.44, S * 0.07);
    ctx.fill();
    ctx.stroke();
    // spring arm
    ctx.strokeStyle = '#8f8a96';
    ctx.lineWidth = Math.max(1.5, S * 0.035);
    ctx.beginPath();
    const from = -S * 0.25;
    const to = px - S * 0.12;
    const coils = 5;
    ctx.moveTo(from, 0);
    for (let i = 1; i <= coils * 2; i++) {
        const xx = from + ((to - from) * i) / (coils * 2);
        ctx.lineTo(xx, (i % 2 ? -1 : 1) * S * 0.07 + shake);
    }
    ctx.lineTo(to, 0);
    ctx.stroke();
    // the big paw (seen from above), toe beans pointing forward
    const r = S * 0.17;
    ctx.translate(px, shake);
    ctx.fillStyle = '#fff3e6';
    ctx.strokeStyle = '#6b4a3a';
    ctx.lineWidth = Math.max(1.4, S * 0.032);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.05, r * 1.15, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ff9fb4';
    ctx.beginPath();
    ctx.ellipse(-r * 0.2, 0, r * 0.38, r * 0.45, 0, 0, TAU);
    ctx.fill();
    for (const a of [-0.95, -0.32, 0.32, 0.95]) {
        ctx.beginPath();
        ctx.arc(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.72, r * 0.17, 0, TAU);
        ctx.fill();
    }
    ctx.restore();
}

/** Shared booth body for paint / chonk / copycat. Returns the roof line y. */
function booth(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, body: string, roof: string, squashX = 1, squashY = 1): number {
    const w = S * 0.66 * squashX;
    const frontTop = cy - S * 0.06 * squashY;
    const bottom = cy + S * 0.36;
    const roofTop = frontTop - S * 0.26 * squashY;
    ctx.lineWidth = Math.max(1.2, S * 0.03);
    ctx.strokeStyle = OUTLINE;
    ctx.fillStyle = body;
    rr(ctx, cx - w / 2, frontTop, w, bottom - frontTop, S * 0.08);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = roof;
    rr(ctx, cx - w / 2, roofTop, w, frontTop - roofTop + S * 0.04, S * 0.1);
    ctx.fill();
    ctx.stroke();
    // doorway the cat walks through
    ctx.fillStyle = '#4a3530';
    ctx.beginPath();
    const dw = S * 0.22 * squashX;
    ctx.moveTo(cx - dw / 2, bottom - lwOf(S));
    ctx.lineTo(cx - dw / 2, bottom - S * 0.16);
    ctx.arc(cx, bottom - S * 0.16, dw / 2, Math.PI, 0);
    ctx.lineTo(cx + dw / 2, bottom - lwOf(S));
    ctx.closePath();
    ctx.fill();
    return roofTop;
}

function lwOf(S: number): number {
    return Math.max(1.2, S * 0.03);
}

function busyShake(m: MachineLook, S: number): number {
    if (!m.busy) return 0;
    const k = m.busy.kind;
    if (k !== 'paint' && k !== 'chonk' && k !== 'chonkmax' && k !== 'copy') return 0;
    return Math.sin(m.t * 60) * S * 0.02 * Math.sin(m.busy.u * Math.PI);
}

function drawPaint(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    const color = m.color ?? 'orange';
    const paint = PAINT_SWATCH[color];
    const dx = busyShake(m, S);
    const x = cx + dx;
    const roofTop = booth(ctx, x, cy, S, '#fff4e2', paint);
    // big paint splat on the front so the colour reads at a glance
    ctx.fillStyle = paint;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = lwOf(S);
    ctx.beginPath();
    ctx.arc(x + S * 0.2, cy + S * 0.2, S * 0.075, 0, TAU);
    ctx.arc(x - S * 0.21, cy + S * 0.22, S * 0.06, 0, TAU);
    ctx.fill();
    ctx.stroke();
    // colour band
    ctx.fillStyle = paint;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = lwOf(S);
    rr(ctx, x - S * 0.33, cy - S * 0.03, S * 0.66, S * 0.1, S * 0.03);
    ctx.fill();
    ctx.stroke();
    // bucket on the roof, tipping while busy
    const tip = m.busy?.kind === 'paint' ? Math.sin(m.busy.u * Math.PI) * 0.6 : Math.sin(m.t * 2) * 0.04;
    ctx.save();
    ctx.translate(x + S * 0.02, roofTop + S * 0.06);
    ctx.rotate(tip);
    ctx.fillStyle = '#c9d2dc';
    ctx.beginPath();
    ctx.moveTo(-S * 0.15, -S * 0.22);
    ctx.lineTo(S * 0.15, -S * 0.22);
    ctx.lineTo(S * 0.11, 0);
    ctx.lineTo(-S * 0.11, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = paint;
    ctx.beginPath();
    ctx.ellipse(0, -S * 0.22, S * 0.15, S * 0.05, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    // drip
    ctx.beginPath();
    ctx.moveTo(S * 0.06, -S * 0.2);
    ctx.quadraticCurveTo(S * 0.1, -S * 0.08, S * 0.07, -S * 0.06);
    ctx.quadraticCurveTo(S * 0.03, -S * 0.08, S * 0.06, -S * 0.2);
    ctx.fill();
    // handle
    ctx.beginPath();
    ctx.arc(0, -S * 0.2, S * 0.17, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.restore();
}

function drawChonk(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    let puff = Math.sin(m.t * 2.2) * 0.015;
    if (m.busy && (m.busy.kind === 'chonk' || m.busy.kind === 'chonkmax')) {
        const u = m.busy.u;
        puff = u < 0.8 ? (u / 0.8) * (m.busy.kind === 'chonk' ? 0.22 : 0.1) : (m.busy.kind === 'chonk' ? 0.22 : 0.1) * (1 - (u - 0.8) / 0.2);
    }
    const x = cx + busyShake(m, S);
    const roofTop = booth(ctx, x, cy, S, '#d7caff', '#b9a6ff', 1 + puff, 1 + puff * 0.7);
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = lwOf(S);
    // "+1 size" sign
    ctx.fillStyle = '#ff7fb0';
    ctx.beginPath();
    ctx.arc(x - S * 0.21 * (1 + puff), cy + S * 0.06, S * 0.08, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = Math.max(1.5, S * 0.035);
    ctx.beginPath();
    ctx.moveTo(x - S * 0.21 * (1 + puff) - S * 0.045, cy + S * 0.06);
    ctx.lineTo(x - S * 0.21 * (1 + puff) + S * 0.045, cy + S * 0.06);
    ctx.moveTo(x - S * 0.21 * (1 + puff), cy + S * 0.06 - S * 0.045);
    ctx.lineTo(x - S * 0.21 * (1 + puff), cy + S * 0.06 + S * 0.045);
    ctx.stroke();
    // balloon on the roof
    const br = S * (0.13 + puff * 0.6);
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = lwOf(S) * 0.8;
    ctx.beginPath();
    ctx.moveTo(x + S * 0.12, roofTop + S * 0.04);
    ctx.lineTo(x + S * 0.12, roofTop - S * 0.08);
    ctx.stroke();
    ctx.fillStyle = '#ff8fc0';
    ctx.lineWidth = lwOf(S);
    ctx.beginPath();
    ctx.ellipse(x + S * 0.12, roofTop - S * 0.08 - br, br * 0.92, br, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath();
    ctx.ellipse(x + S * 0.08, roofTop - S * 0.11 - br * 1.3, br * 0.22, br * 0.32, -0.4, 0, TAU);
    ctx.fill();
}

function drawCopycat(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    // exit arrows on the plate (both ways along the axis)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(m.dir % 2 === 0 ? 0 : Math.PI / 2);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#3d78b8';
    ctx.lineWidth = Math.max(1.2, S * 0.025);
    for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * S * 0.46, 0);
        ctx.lineTo(s * S * 0.33, -S * 0.12);
        ctx.lineTo(s * S * 0.33, S * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
    ctx.restore();
    const busy = m.busy?.kind === 'copy' ? m.busy.u : 0;
    const x = cx + busyShake(m, S);
    const roofTop = booth(ctx, x, cy, S * 0.92, '#cfe6ff', '#9ccaff');
    // scanner light
    const on = busy > 0 ? 0.5 + 0.5 * Math.sin(m.t * 30) : 0.25 + 0.15 * Math.sin(m.t * 3);
    ctx.fillStyle = `rgba(120,255,170,${on})`;
    rr(ctx, x - S * 0.24, roofTop + S * 0.08, S * 0.48, S * 0.06, S * 0.03);
    ctx.fill();
    // two little cat-ear bumps on the lid (it makes two cats, after all)
    ctx.fillStyle = '#9ccaff';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = lwOf(S);
    for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(x + s * S * 0.08, roofTop + S * 0.02);
        ctx.lineTo(x + s * S * 0.17, roofTop - S * 0.12 - busy * S * 0.05);
        ctx.lineTo(x + s * S * 0.25, roofTop + S * 0.02);
        ctx.fill();
        ctx.stroke();
    }
    // "x2" label
    ctx.fillStyle = '#3d78b8';
    ctx.font = `900 ${S * 0.15}px ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('×2', x + S * 0.19, cy + S * 0.1);
}

// ---------------------------------------------------------------- previews / markers

/** Dotted arc from a launcher to where cats will land. */
export function drawLaunchPreview(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, S: number, t: number, bad: boolean): void {
    ctx.save();
    const mx = (x0 + x1) / 2;
    const my = (y0 + y1) / 2 - S * 0.9;
    ctx.strokeStyle = bad ? 'rgba(230,80,80,0.7)' : 'rgba(224,96,126,0.7)';
    ctx.lineWidth = Math.max(2, S * 0.045);
    ctx.setLineDash([S * 0.02, S * 0.1]);
    ctx.lineDashOffset = -t * S * 0.4;
    ctx.beginPath();
    ctx.moveTo(x0, y0 - S * 0.1);
    ctx.quadraticCurveTo(mx, my, x1, y1);
    ctx.stroke();
    ctx.setLineDash([]);
    // landing target
    const pulse = 1 + Math.sin(t * 4) * 0.08;
    ctx.strokeStyle = bad ? 'rgba(230,80,80,0.85)' : 'rgba(224,96,126,0.85)';
    ctx.lineWidth = Math.max(1.5, S * 0.035);
    ctx.beginPath();
    ctx.ellipse(x1, y1, S * 0.3 * pulse, S * 0.2 * pulse, 0, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x1, y1, S * 0.12 * pulse, S * 0.08 * pulse, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
}

export { LAUNCH_DISTANCE };
