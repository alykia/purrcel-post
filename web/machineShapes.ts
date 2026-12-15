/**
 * Machine silhouettes. Every machine has its own shape (no shared square plate), so players can
 * tell them apart without reading:
 *
 *   Slide        a teardrop chute pointing where cats leave
 *   Paw Launcher a big boxing paw on a coiled spring
 *   Chonk        a balloon on a little pump (it inflates while working)
 *   Smol         a funnel, wide at the top, narrow at the bottom
 *   Copycat      a Y-shaped pipe: one in, two out along its arrows
 *   Fan          a round fan with spinning blades
 *   Fluffifier   a soft pink cloud
 *   (Paint Booth and Teleporter keep their gantry and portal ring, in machineArt.ts.)
 *
 * All shapes stay inside their tile and sit behind the cats (cats are drawn later, on top).
 * Local sizes are fractions of S, the tile size. Purely visual: mechanics live in SIM_Run.
 */
import type { Dir } from '../scripts/SIM_Types';
import { DX, DY } from '../scripts/SIM_Types';
import type { MachineLook } from './machineArt';

const TAU = Math.PI * 2;
const INK = '#5b4031';

const lwOf = (S: number) => Math.max(1.2, S * 0.03);
const busyU = (m: MachineLook, ...kinds: string[]) => (m.busy && kinds.includes(m.busy.kind) ? m.busy.u : -1);

function floorShadow(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number): void {
    ctx.fillStyle = 'rgba(90,55,30,0.17)';
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
    ctx.fill();
}

function paint(ctx: CanvasRenderingContext2D, fill: string, stroke: string, lw: number): void {
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
}

/** Thick outlined tube along the current path. */
function tube(ctx: CanvasRenderingContext2D, path: () => void, w: number, fill: string, lw: number): void {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    ctx.lineWidth = w + lw * 2;
    path();
    ctx.stroke();
    ctx.strokeStyle = fill;
    ctx.lineWidth = w;
    path();
    ctx.stroke();
}

function arrowTip(ctx: CanvasRenderingContext2D, x: number, y: number, ang: number, s: number, fill: string, lw: number): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(s, 0);
    ctx.lineTo(-s * 0.55, -s * 0.85);
    ctx.lineTo(-s * 0.2, 0);
    ctx.lineTo(-s * 0.55, s * 0.85);
    ctx.closePath();
    paint(ctx, fill, INK, lw);
    ctx.restore();
}

// ---------------------------------------------------------------- Slide (teardrop chute)

export function drawSlide(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    const lw = lwOf(S);
    const pulse = m.busy?.kind === 'slide' ? Math.sin(m.busy.u * Math.PI) : 0;
    const R = S * 0.33;
    const tip = S * 0.47;
    const drop = (k: number) => {
        ctx.beginPath();
        ctx.moveTo(tip * k, 0);
        ctx.bezierCurveTo(S * 0.3 * k, -R * 0.8 * k, S * 0.12 * k, -R * k, -S * 0.07 * k, -R * k);
        ctx.arc(-S * 0.07 * k, 0, R * k, -Math.PI / 2, Math.PI / 2, true);
        ctx.bezierCurveTo(S * 0.12 * k, R * k, S * 0.3 * k, R * 0.8 * k, tip * k, 0);
        ctx.closePath();
    };
    const frame = (dy: number) => {
        ctx.translate(cx, cy + dy);
        ctx.rotate((m.dir * Math.PI) / 2);
        const s = 1 + pulse * 0.06;
        ctx.scale(s, s);
    };
    // side wall / shadow (offset straight down on screen)
    ctx.save();
    frame(S * 0.06);
    drop(1);
    ctx.fillStyle = '#2f8f7a';
    ctx.fill();
    ctx.restore();
    ctx.save();
    frame(0);
    drop(1);
    paint(ctx, '#5fd3b6', '#2a7f6c', lw);
    // shiny slide bed
    ctx.save();
    ctx.translate(S * 0.03, 0);
    drop(0.7);
    ctx.fillStyle = pulse > 0 ? '#fffbd0' : '#c9f6e8';
    ctx.fill();
    ctx.restore();
    // rim highlight round the back
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = Math.max(1.5, S * 0.035);
    ctx.beginPath();
    ctx.arc(-S * 0.07, 0, R * 0.86, -Math.PI * 0.75, -Math.PI * 1.15, true);
    ctx.stroke();
    // chevrons pointing the way out
    ctx.strokeStyle = pulse > 0 ? '#ffb020' : '#2f9f86';
    ctx.lineWidth = Math.max(2, S * 0.06);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const x of [-S * 0.07, S * 0.11]) {
        ctx.beginPath();
        ctx.moveTo(x - S * 0.05, -S * 0.09);
        ctx.lineTo(x + S * 0.04, 0);
        ctx.lineTo(x - S * 0.05, S * 0.09);
        ctx.stroke();
    }
    ctx.restore();
}

// ---------------------------------------------------------------- Paw Launcher (paw on a spring)

export function drawPawLauncher(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    const lw = lwOf(S);
    floorShadow(ctx, cx, cy + S * 0.2, S * 0.4, S * 0.14);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((m.dir * Math.PI) / 2);
    // paw position along the launch axis
    let px = S * 0.02;
    let shake = 0;
    if (m.busy?.kind === 'windup') {
        px = S * 0.02 - S * 0.13 * Math.min(1, m.busy.u * 1.6);
        shake = Math.sin(m.t * 90) * S * 0.015;
    } else if (m.busy?.kind === 'bop') {
        const u = m.busy.u;
        px = u < 0.25 ? -S * 0.11 + (u / 0.25) * S * 0.4 : S * 0.29 - ((u - 0.25) / 0.75) * S * 0.27;
    } else {
        px += Math.sin(m.t * 2.4) * S * 0.012;
    }
    // spring base (a round pink button at the back)
    ctx.beginPath();
    ctx.ellipse(-S * 0.36, 0, S * 0.1, S * 0.17, 0, 0, TAU);
    paint(ctx, '#e0607e', '#8f2f47', lw);
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.ellipse(-S * 0.38, -S * 0.07, S * 0.04, S * 0.05, 0, 0, TAU);
    ctx.fill();
    // coiled spring
    const from = -S * 0.28;
    const to = px - S * 0.17;
    const coils = 4;
    const coil = () => {
        ctx.beginPath();
        ctx.moveTo(from, 0);
        for (let i = 1; i <= coils * 2; i++) {
            const xx = from + ((to - from) * i) / (coils * 2);
            ctx.lineTo(xx, (i % 2 ? -1 : 1) * S * 0.09 + shake);
        }
        ctx.lineTo(to, 0);
    };
    tube(ctx, coil, Math.max(1.5, S * 0.035), '#c9c3d1', lw * 0.6);
    // wrist cuff + big paw (beans facing forward)
    ctx.translate(px, shake);
    const r = S * 0.2;
    ctx.beginPath();
    ctx.ellipse(-r * 0.95, 0, r * 0.32, r * 0.72, 0, 0, TAU);
    paint(ctx, '#ff9fb4', '#8f2f47', lw);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.05, r * 1.18, 0, 0, TAU);
    paint(ctx, '#fff3e6', '#6b4a3a', lw * 1.1);
    ctx.fillStyle = '#ff9fb4';
    ctx.beginPath();
    ctx.ellipse(-r * 0.18, 0, r * 0.4, r * 0.48, 0, 0, TAU);
    ctx.fill();
    for (const a of [-0.95, -0.32, 0.32, 0.95]) {
        ctx.beginPath();
        ctx.arc(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.74, r * 0.18, 0, TAU);
        ctx.fill();
    }
    ctx.restore();
}

// ---------------------------------------------------------------- Chonk (balloon on a pump)

export function drawChonkBalloon(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    const u = busyU(m, 'chonk', 'chonkmax');
    const lw = lwOf(S);
    floorShadow(ctx, cx, cy + S * 0.24, S * 0.36, S * 0.12);
    // pump on the floor (left), plunging while busy
    const plunge = u >= 0 ? Math.abs(Math.sin(u * Math.PI * 3)) * S * 0.08 : 0;
    ctx.beginPath();
    ctx.ellipse(cx - S * 0.3, cy + S * 0.26, S * 0.13, S * 0.06, 0, 0, TAU);
    paint(ctx, '#7d6bd6', INK, lw);
    tube(ctx, () => {
        ctx.beginPath();
        ctx.moveTo(cx - S * 0.3, cy + S * 0.22);
        ctx.lineTo(cx - S * 0.3, cy - S * 0.02 + plunge);
    }, S * 0.07, '#b9a6ff', lw);
    ctx.beginPath();
    ctx.ellipse(cx - S * 0.3, cy - S * 0.04 + plunge, S * 0.11, S * 0.035, 0, 0, TAU);
    paint(ctx, '#7d6bd6', INK, lw);
    // hose to the balloon's knot
    tube(ctx, () => {
        ctx.beginPath();
        ctx.moveTo(cx - S * 0.22, cy + S * 0.24);
        ctx.quadraticCurveTo(cx - S * 0.05, cy + S * 0.34, cx + S * 0.04, cy + S * 0.13);
    }, S * 0.04, '#ff8fc0', lw * 0.8);
    // the balloon: inflates while working (overshoots on MAX CHONK)
    const grow = u >= 0 ? Math.sin(Math.min(1, u * 1.1) * Math.PI) * (m.busy?.kind === 'chonkmax' ? 0.22 : 0.14) : Math.sin(m.t * 2) * 0.015;
    const r = S * 0.27 * (1 + grow);
    const by = cy - S * 0.12;
    ctx.beginPath();
    ctx.moveTo(cx + S * 0.04, by + r);
    ctx.bezierCurveTo(cx + S * 0.04 + r * 1.35, by + r * 0.9, cx + S * 0.04 + r * 1.25, by - r * 1.05, cx + S * 0.04, by - r * 1.02);
    ctx.bezierCurveTo(cx + S * 0.04 - r * 1.25, by - r * 1.05, cx + S * 0.04 - r * 1.35, by + r * 0.9, cx + S * 0.04, by + r);
    ctx.closePath();
    paint(ctx, '#c4b3ff', '#6a58c4', lw);
    // knot
    ctx.beginPath();
    ctx.moveTo(cx + S * 0.04, by + r - S * 0.01);
    ctx.lineTo(cx - S * 0.01, by + r + S * 0.06);
    ctx.lineTo(cx + S * 0.09, by + r + S * 0.06);
    ctx.closePath();
    paint(ctx, '#a593f2', '#6a58c4', lw);
    // shine + plus sign
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath();
    ctx.ellipse(cx - r * 0.35, by - r * 0.45, r * 0.16, r * 0.26, -0.5, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = Math.max(2, S * 0.05);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + S * 0.04 - r * 0.3, by);
    ctx.lineTo(cx + S * 0.04 + r * 0.3, by);
    ctx.moveTo(cx + S * 0.04, by - r * 0.3);
    ctx.lineTo(cx + S * 0.04, by + r * 0.3);
    ctx.stroke();
}

// ---------------------------------------------------------------- Smol (funnel)

export function drawSmolFunnel(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    const u = busyU(m, 'smol', 'smolmin');
    const lw = lwOf(S);
    floorShadow(ctx, cx, cy + S * 0.24, S * 0.22, S * 0.09);
    const squeeze = u >= 0 ? Math.sin(u * Math.PI * 2) * 0.05 : 0;
    const topY = cy - S * 0.36;
    const botY = cy + S * 0.16;
    const wTop = S * 0.43 * (1 - squeeze);
    const wBot = S * 0.1;
    // little legs
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw * 1.4;
    for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(cx + s * S * 0.2, cy - S * 0.08);
        ctx.lineTo(cx + s * S * 0.3, cy + S * 0.24);
        ctx.stroke();
    }
    // funnel body
    ctx.beginPath();
    ctx.moveTo(cx - wTop, topY);
    ctx.bezierCurveTo(cx - wTop * 0.9, topY + S * 0.24, cx - wBot * 1.6, botY - S * 0.14, cx - wBot, botY);
    ctx.lineTo(cx + wBot, botY);
    ctx.bezierCurveTo(cx + wBot * 1.6, botY - S * 0.14, cx + wTop * 0.9, topY + S * 0.24, cx + wTop, topY);
    ctx.closePath();
    paint(ctx, '#8edc9c', '#2f8f4a', lw);
    // spout
    ctx.beginPath();
    ctx.ellipse(cx, botY, wBot, S * 0.035, 0, 0, TAU);
    paint(ctx, '#5fc77a', '#2f8f4a', lw);
    // wide mouth (dark inside)
    ctx.beginPath();
    ctx.ellipse(cx, topY, wTop, S * 0.1, 0, 0, TAU);
    paint(ctx, '#2f6b44', '#2f8f4a', lw);
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = Math.max(1.5, S * 0.03);
    ctx.beginPath();
    ctx.ellipse(cx, topY, wTop * 0.88, S * 0.075, 0, Math.PI * 1.1, Math.PI * 1.6);
    ctx.stroke();
    // minus sign
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = Math.max(2, S * 0.05);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - S * 0.09, cy - S * 0.15);
    ctx.lineTo(cx + S * 0.09, cy - S * 0.15);
    ctx.stroke();
    // shrink rings while busy
    if (u >= 0 && u < 0.85) {
        ctx.strokeStyle = 'rgba(90,220,120,0.85)';
        ctx.lineWidth = Math.max(1.5, S * 0.03);
        for (let i = 0; i < 3; i++) {
            const k = (u * 4 + i / 3) % 1;
            ctx.beginPath();
            ctx.ellipse(cx, topY + k * (botY - topY), wTop * (1 - k * 0.75), S * 0.06 * (1 - k * 0.5), 0, 0, TAU);
            ctx.stroke();
        }
    }
}

// ---------------------------------------------------------------- Copycat (Y pipe)

export function drawCopyY(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    const u = busyU(m, 'copy');
    const lw = lwOf(S);
    const horizontal = m.dir % 2 === 0;
    floorShadow(ctx, cx, cy + S * 0.22, S * 0.42, S * 0.13);
    ctx.save();
    ctx.translate(cx, cy + S * 0.04);
    if (!horizontal) ctx.rotate(Math.PI / 2);
    // stem comes in from behind (up on screen when horizontal), forks into two arms
    const stemFrom = horizontal ? -S * 0.42 : -S * 0.42;
    const path = () => {
        ctx.beginPath();
        ctx.moveTo(0, stemFrom);
        ctx.lineTo(0, -S * 0.12);
        ctx.quadraticCurveTo(0, 0, -S * 0.16, S * 0.02);
        ctx.lineTo(-S * 0.33, S * 0.02);
        ctx.moveTo(0, -S * 0.12);
        ctx.quadraticCurveTo(0, 0, S * 0.16, S * 0.02);
        ctx.lineTo(S * 0.33, S * 0.02);
    };
    const glow = u >= 0 ? 0.5 + 0.5 * Math.sin(m.t * 30) : 0;
    tube(ctx, path, S * 0.13, glow > 0 ? `rgb(${156 + 60 * glow},${202 + 40 * glow},255)` : '#9ccaff', lw);
    // inner highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = S * 0.035;
    ctx.beginPath();
    ctx.moveTo(-S * 0.03, stemFrom + S * 0.05);
    ctx.lineTo(-S * 0.03, -S * 0.15);
    ctx.stroke();
    // stem cap
    ctx.beginPath();
    ctx.ellipse(0, stemFrom, S * 0.1, S * 0.05, 0, 0, TAU);
    paint(ctx, '#3d78b8', INK, lw);
    // exit arrows at both arm ends
    arrowTip(ctx, -S * 0.39, S * 0.02, Math.PI, S * 0.1, '#fff', lw);
    arrowTip(ctx, S * 0.39, S * 0.02, 0, S * 0.1, '#fff', lw);
    ctx.restore();
    // ×2 badge on the stem
    const bx = horizontal ? cx + S * 0.2 : cx + S * 0.3;
    const by = horizontal ? cy - S * 0.3 : cy - S * 0.3;
    ctx.beginPath();
    ctx.arc(bx, by, S * 0.1, 0, TAU);
    paint(ctx, '#3d78b8', '#fff', Math.max(1.5, S * 0.03));
    ctx.fillStyle = '#fff';
    ctx.font = `900 ${Math.round(S * 0.12)}px ui-rounded, "Arial Rounded MT Bold", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('×2', bx, by + S * 0.005);
}

// ---------------------------------------------------------------- Fan (round, spinning)

export function drawRoundFan(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    const u = busyU(m, 'fan');
    const lw = lwOf(S);
    const dir = m.dir as Dir;
    // the fan sits on the back edge, blowing across the tile
    const fx = cx - DX[dir] * S * 0.17;
    const fy = cy - DY[dir] * S * 0.17 - S * 0.06;
    floorShadow(ctx, fx, cy + S * 0.24, S * 0.24, S * 0.08);
    // wind streaks + arrow towards the front edge
    const flow = (m.t * (u >= 0 ? 3 : 0.8)) % 1;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((dir * Math.PI) / 2);
    ctx.strokeStyle = u >= 0 ? 'rgba(120,190,240,0.95)' : 'rgba(120,190,240,0.6)';
    ctx.lineWidth = Math.max(1.5, S * 0.03);
    ctx.lineCap = 'round';
    for (const [oy, ph] of [
        [-0.17, 0],
        [0, 0.33],
        [0.17, 0.66],
    ]) {
        const k = (flow + ph) % 1;
        const x0 = S * 0.08 + k * S * 0.22;
        ctx.beginPath();
        ctx.moveTo(x0, oy * S);
        ctx.quadraticCurveTo(x0 + S * 0.05, oy * S - S * 0.04, x0 + S * 0.11, oy * S);
        ctx.stroke();
    }
    arrowTip(ctx, S * 0.42, 0, 0, S * 0.08, '#a9defa', lw);
    ctx.restore();
    // stand
    tube(ctx, () => {
        ctx.beginPath();
        ctx.moveTo(fx, fy + S * 0.12);
        ctx.lineTo(fx, cy + S * 0.22);
    }, S * 0.06, '#c9c3d1', lw);
    ctx.beginPath();
    ctx.ellipse(fx, cy + S * 0.23, S * 0.13, S * 0.045, 0, 0, TAU);
    paint(ctx, '#5aa9e6', INK, lw);
    // round cage + spinning blades
    const R = S * 0.24;
    ctx.beginPath();
    ctx.arc(fx, fy, R, 0, TAU);
    paint(ctx, '#e9f6ff', INK, lw);
    const spin = m.t * (u >= 0 ? 24 : 3);
    ctx.fillStyle = '#5aa9e6';
    ctx.strokeStyle = '#3d78b8';
    ctx.lineWidth = Math.max(1, lw * 0.7);
    for (let i = 0; i < 3; i++) {
        const a = spin + (i * TAU) / 3;
        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(a);
        ctx.beginPath();
        ctx.ellipse(R * 0.48, 0, R * 0.42, R * 0.2, 0.3, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }
    // cage wires
    ctx.strokeStyle = 'rgba(91,64,49,0.35)';
    ctx.lineWidth = Math.max(1, S * 0.015);
    for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(fx + Math.cos((i * Math.PI) / 4) * R, fy + Math.sin((i * Math.PI) / 4) * R);
        ctx.lineTo(fx - Math.cos((i * Math.PI) / 4) * R, fy - Math.sin((i * Math.PI) / 4) * R);
        ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(fx, fy, R * 0.18, 0, TAU);
    paint(ctx, '#3d78b8', INK, lw);
}

// ---------------------------------------------------------------- Fluffifier (cloud)

export function drawFluffCloud(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, m: MachineLook): void {
    const u = busyU(m, 'fluff');
    const lw = lwOf(S);
    floorShadow(ctx, cx, cy + S * 0.24, S * 0.38, S * 0.12);
    const puff = u >= 0 ? 1 + Math.sin(u * Math.PI) * 0.1 : 1 + Math.sin(m.t * 1.8) * 0.02;
    const by = cy - S * 0.06;
    const bumps: [number, number, number][] = [
        [-0.27, 0.06, 0.15],
        [-0.13, -0.11, 0.19],
        [0.08, -0.15, 0.21],
        [0.26, 0.0, 0.16],
        [0.12, 0.12, 0.16],
        [-0.1, 0.13, 0.16],
    ];
    const cloud = (grow: number) => {
        ctx.beginPath();
        for (const [x, y, r] of bumps) {
            ctx.moveTo(cx + x * S * puff + r * S * puff + grow, by + y * S * puff);
            ctx.arc(cx + x * S * puff, by + y * S * puff, r * S * puff + grow, 0, TAU);
        }
    };
    // outline: draw a fat pink version first, then the fill on top (one soft silhouette)
    cloud(lw * 1.2);
    ctx.fillStyle = '#e48ab6';
    ctx.fill();
    cloud(0);
    ctx.fillStyle = '#ffe3f0';
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.ellipse(cx - S * 0.12, by - S * 0.15 * puff, S * 0.08, S * 0.04, -0.3, 0, TAU);
    ctx.fill();
    // sparkles
    const tw = 0.6 + 0.4 * Math.sin(m.t * 4);
    ctx.fillStyle = `rgba(255,140,200,${tw})`;
    for (const [x, y, s] of [
        [0.34, -0.3, 0.06],
        [-0.36, -0.2, 0.045],
    ]) {
        const px = cx + x * S;
        const py = cy + y * S;
        const r = s * S;
        ctx.beginPath();
        ctx.moveTo(px, py - r);
        ctx.quadraticCurveTo(px, py, px + r, py);
        ctx.quadraticCurveTo(px, py, px, py + r);
        ctx.quadraticCurveTo(px, py, px - r, py);
        ctx.quadraticCurveTo(px, py, px, py - r);
        ctx.fill();
    }
    if (u >= 0 && u < 0.8) {
        ctx.fillStyle = 'rgba(255,190,225,0.9)';
        for (let i = 0; i < 5; i++) {
            const k = (u * 3 + i / 5) % 1;
            const a = (i / 5) * TAU + u * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * S * (0.2 + k * 0.2), by + Math.sin(a) * S * (0.1 + k * 0.15), S * (0.025 + 0.02 * k), 0, TAU);
            ctx.fill();
        }
    }
}

/** Small padlock badge for machines bolted down by the level. */
export function drawLockBadge(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number): void {
    const x = cx + S * 0.34;
    const y = cy + S * 0.3;
    const lw = Math.max(1, S * 0.022);
    ctx.strokeStyle = '#7d736b';
    ctx.lineWidth = Math.max(1.5, S * 0.03);
    ctx.beginPath();
    ctx.arc(x, y - S * 0.035, S * 0.045, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#d8d2cc';
    ctx.strokeStyle = '#7d736b';
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.rect(x - S * 0.07, y - S * 0.04, S * 0.14, S * 0.11);
    ctx.fill();
    ctx.stroke();
}
