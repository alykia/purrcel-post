/**
 * Procedural cat sprites (Canvas 2D). One function draws any cat: colour, size, facing,
 * walk bob, squash, mood (face + little extras like "?" or dizzy stars).
 */
import { CatAttrs, CAT_PALETTES, SIZE_SCALE, SIZE_WIDTH } from '../scripts/DATA_Cats';
import type { Mood } from '../scripts/SIM_Run';

export interface CatPose {
    facing?: 1 | -1;
    mood?: Mood | null;
    /** Seconds (drives blinking, breathing, ears and tail). */
    time?: number;
    /** 0..1 walk bounce height. */
    bob?: number;
    /** Walk cycle phase (radians) for the paws. */
    walk?: number;
    /** >0 squash (wide + short), <0 stretch. */
    squash?: number;
    alpha?: number;
    /** Tilt in radians around the cat's middle (flying, sliding). */
    rot?: number;
    /** Per-cat offset so cats do not blink / breathe in sync. */
    seed?: number;
    shadow?: boolean;
    /** Lift off the ground in px (flying, hopping); the shadow stays on the ground. */
    lift?: number;
    /** Extra overall scale (inflating, pop effects). */
    scale?: number;
    /**
     * Belly slide, 0..1 (blends in and out). The body keeps its normal shape: the cat just lies
     * down, front paws reaching forward, back paws and tail trailing.
     */
    belly?: number;
    /** Airborne: all four little legs splayed out. */
    air?: boolean;
    /** Breathing on/off (on by default; off while walking or flying). */
    breathe?: boolean;
}

const TAU = Math.PI * 2;

/** A fluffy scalloped outline around an ellipse (path only). */
function scallop(ctx: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, n: number, bump: number, wob: number): void {
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
        const a = (i / n) * TAU;
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * ry;
        if (i === 0) {
            ctx.moveTo(x, y);
            continue;
        }
        const am = ((i - 0.5) / n) * TAU;
        const b = bump * (1 + 0.15 * Math.sin(wob + i * 1.7));
        ctx.quadraticCurveTo(cx + Math.cos(am) * (rx + b * 2), cy + Math.sin(am) * (ry + b * 2), x, y);
    }
    ctx.closePath();
}

export function drawCat(ctx: CanvasRenderingContext2D, x: number, y: number, S: number, attrs: CatAttrs, pose: CatPose = {}): void {
    const pal = CAT_PALETTES[attrs.color];
    const k = S * SIZE_SCALE[attrs.size] * (pose.scale ?? 1);
    const wM = SIZE_WIDTH[attrs.size];
    const headMul = attrs.size === 'small' ? 1.14 : 1;
    const lw = Math.max(1.2, S * 0.03);
    const time = pose.time ?? 0;
    const seed = pose.seed ?? 0;
    const facing = pose.facing ?? 1;
    const mood = pose.mood ?? null;
    const lift = pose.lift ?? 0;
    const bob = (pose.bob ?? 0) * 0.07 * S;
    const bl = Math.max(0, Math.min(1, pose.belly ?? 0));
    const belly = bl > 0.5;
    const L = (a: number, b: number) => a + (b - a) * bl;
    const fluffy = !!attrs.fluffy;
    const air = !!pose.air;

    ctx.save();
    ctx.globalAlpha *= pose.alpha ?? 1;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    if (pose.shadow !== false) {
        const sh = Math.max(0.35, 1 - lift / (S * 2.2));
        ctx.fillStyle = 'rgba(90,55,30,0.2)';
        ctx.beginPath();
        ctx.ellipse(x, y, L(0.32, 0.4) * k * wM * sh, 0.085 * k * sh, 0, 0, TAU);
        ctx.fill();
    }

    ctx.translate(x, y - bob - lift);
    if (pose.rot) {
        ctx.translate(0, -0.4 * k);
        ctx.rotate(pose.rot);
        ctx.translate(0, 0.4 * k);
    }
    // Gentle breathing when not busy moving.
    const breath = pose.breathe === false || bl > 0 || air ? 0 : Math.sin(time * 2.6 + seed * 2) * 0.025;
    const sq = (pose.squash ?? 0) + breath;
    ctx.save();
    ctx.scale((1 + sq * 0.6) * facing, 1 - sq);

    // ---- tail (behind the body) ----
    const sway = air ? Math.sin(time * 14 + seed) * 0.05 * k : Math.sin(time * L(2.2, 16) + seed) * L(0.08, 0.035) * k;
    const tail = () => {
        ctx.beginPath();
        if (bl > 0) {
            // standing curl -> trailing behind (same length), fluttering with speed
            ctx.moveTo(L(-0.18, -0.22) * k * wM, L(-0.14, -0.16) * k);
            ctx.bezierCurveTo(
                L(-0.46, -0.36) * k * wM,
                L(-0.12, -0.2) * k + sway * bl,
                L(-0.48, -0.46) * k * wM,
                L(-0.42, -0.14) * k - sway,
                L(-0.36, -0.58) * k * wM + sway * (1 - bl),
                L(-0.6, -0.24) * k + sway,
            );
        } else if (air) {
            ctx.moveTo(-0.22 * k * wM, -0.2 * k);
            ctx.bezierCurveTo(-0.42 * k * wM, -0.3 * k, -0.5 * k * wM, -0.1 * k + sway, -0.62 * k * wM, -0.28 * k + sway);
        } else {
            ctx.moveTo(-0.18 * k * wM, -0.14 * k);
            ctx.bezierCurveTo(-0.46 * k * wM, -0.12 * k, -0.48 * k * wM, -0.42 * k, -0.36 * k * wM + sway, -0.6 * k);
        }
    };
    const tw = (fluffy ? 0.22 : 0.12) * k;
    ctx.lineWidth = tw + lw * 2;
    ctx.strokeStyle = pal.outline;
    tail();
    ctx.stroke();
    ctx.lineWidth = tw;
    ctx.strokeStyle = pal.fur;
    tail();
    ctx.stroke();

    // ---- legs drawn behind the body when sliding / flying ----
    const paw = (px: number, py: number, rx = 0.075, ry = 0.05, rot = 0) => {
        ctx.fillStyle = pal.fur;
        ctx.strokeStyle = pal.outline;
        ctx.beginPath();
        ctx.ellipse(px, py, rx * k, ry * k, rot, 0, TAU);
        ctx.fill();
        ctx.stroke();
    };
    ctx.lineWidth = lw;
    if (bl > 0) {
        // back paws trail out behind (normal paw size), with a tiny happy kick
        const kick = Math.sin(time * 18 + seed) * 0.015 * k * bl;
        paw(L(-0.12, -0.3) * k * wM, L(-0.05, -0.05) * k + kick, 0.075, 0.05, L(0, 0.3));
        paw(L(-0.08, -0.25) * k * wM, L(-0.03, -0.01) * k - kick, 0.075, 0.05, L(0, 0.3));
    } else if (air) {
        const flail = Math.sin(time * 18 + seed) * 0.03 * k;
        paw(-0.3 * k * wM, -0.02 * k + flail, 0.07, 0.05, 0.6);
        paw(0.3 * k * wM, -0.02 * k - flail, 0.07, 0.05, -0.6);
    }

    // ---- body ----
    // Same body shape in every pose (no stretching); lying down only lowers it a touch.
    const bodyY = L(-0.2, -0.18) * k;
    const bodyRx = 0.29 * k * wM;
    const bodyRy = 0.215 * k;
    ctx.lineWidth = lw;
    ctx.strokeStyle = pal.outline;
    ctx.fillStyle = pal.fur;
    if (fluffy) {
        // a cloud of floof around the body (the scallops show outside the body)
        scallop(ctx, 0, bodyY, bodyRx * 1.1, bodyRy * 1.14, 13, Math.max(bodyRx, bodyRy) * 0.16, time * 0.6 + seed);
        ctx.fill();
        ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(0, bodyY, bodyRx, bodyRy, 0, 0, TAU);
    ctx.fill();
    if (!fluffy) ctx.stroke();
    ctx.fillStyle = pal.muzzle;
    ctx.beginPath();
    ctx.ellipse(0.02 * k, bodyY + 0.05 * k, bodyRx * 0.52, bodyRy * 0.56, 0, 0, TAU);
    ctx.fill();

    // ---- front paws ----
    const walk = pose.walk ?? 0;
    if (bl > 0) {
        // front paws reach forward under the chin, like a little superhero
        const walkUp = (s: number) => Math.max(0, Math.sin(walk + (s > 0 ? 0 : Math.PI))) * 0.05 * k * (1 - bl);
        paw(L(0.12, 0.46) * k * wM, L(-0.03, -0.06) * k - walkUp(1), 0.075, 0.05, L(0, -0.25));
        paw(L(-0.12, 0.4) * k * wM, L(-0.03, -0.01) * k - walkUp(-1), 0.075, 0.05, L(0, -0.25));
    } else if (air) {
        const flail = Math.cos(time * 18 + seed) * 0.03 * k;
        paw(-0.18 * k * wM, 0.03 * k + flail, 0.065, 0.055, 0.3);
        paw(0.18 * k * wM, 0.03 * k - flail, 0.065, 0.055, -0.3);
    } else {
        for (const s of [-1, 1]) {
            const up = Math.max(0, Math.sin(walk + (s > 0 ? 0 : Math.PI))) * 0.05 * k;
            paw(s * 0.12 * k * wM, -0.03 * k - up);
        }
    }

    // ---- head ----
    const hr = 0.27 * k * headMul;
    const hrx = hr * (1 + (wM - 1) * 0.4);
    const hy = L(-0.5 * k - hr * 0.08, -0.43 * k - hr * 0.04);
    ctx.save();
    ctx.translate(L(0.02 * k, 0.16 * k * wM), hy);

    // ears
    for (const s of [-1, 1]) {
        // Now and then one ear flicks; sliding / flying ears are blown back.
        const flick = Math.max(0, Math.sin(time * (s === 1 ? 1.3 : 0.9) + seed * 3 + (s === 1 ? 0 : 2)) - 0.94) * 5;
        // ears swept back with speed, fluttering a little
        const twitch = air ? -1.1 : L(flick * s, -0.75 + Math.sin(time * 26 + s + seed) * 0.12);
        ctx.save();
        ctx.rotate(twitch * 0.15);
        ctx.fillStyle = pal.fur;
        ctx.beginPath();
        ctx.moveTo(s * 0.86 * hrx, -0.28 * hr);
        ctx.quadraticCurveTo(s * 0.8 * hrx, -1.08 * hr, s * 0.62 * hrx, -1.1 * hr);
        ctx.quadraticCurveTo(s * 0.45 * hrx, -1.06 * hr, s * 0.12 * hrx, -0.82 * hr);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = pal.earInner;
        ctx.beginPath();
        ctx.moveTo(s * 0.74 * hrx, -0.45 * hr);
        ctx.quadraticCurveTo(s * 0.68 * hrx, -0.92 * hr, s * 0.6 * hrx, -0.93 * hr);
        ctx.lineTo(s * 0.32 * hrx, -0.76 * hr);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    ctx.fillStyle = pal.fur;
    if (fluffy) {
        scallop(ctx, 0, hr * 0.02, hrx * 1.1, hr * 1.02, 15, hr * 0.15, time * 0.4 + seed * 2);
        ctx.fill();
        ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(0, 0, hrx, hr * 0.92, 0, 0, TAU);
    ctx.fill();
    if (!fluffy) ctx.stroke();

    if (pal.stripe) {
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = Math.max(1.2, 0.07 * hr);
        for (const sx of [-0.28, 0, 0.28]) {
            ctx.beginPath();
            ctx.moveTo(sx * hrx, -0.88 * hr);
            ctx.lineTo(sx * 0.8 * hrx, -0.6 * hr);
            ctx.stroke();
        }
        // cheek stripes
        for (const s of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(s * 0.98 * hrx, -0.05 * hr);
            ctx.lineTo(s * 0.78 * hrx, 0.0);
            ctx.stroke();
        }
        ctx.strokeStyle = pal.outline;
    }

    // muzzle
    ctx.fillStyle = pal.muzzle;
    ctx.beginPath();
    ctx.ellipse(0, 0.33 * hr, 0.36 * hrx, 0.24 * hr, 0, 0, TAU);
    ctx.fill();

    // blush (bigger when offended)
    ctx.fillStyle = pal.blush;
    const blushR = mood === 'offended' ? 1.35 : 1;
    for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(s * 0.6 * hrx, 0.3 * hr, 0.15 * hrx * blushR, 0.09 * hr * blushR, 0, 0, TAU);
        ctx.fill();
    }

    drawEyes(ctx, hr, hrx, pal, mood, time, seed, lw);

    // nose
    ctx.fillStyle = pal.nose;
    ctx.beginPath();
    ctx.moveTo(-0.07 * hr, 0.17 * hr);
    ctx.lineTo(0.07 * hr, 0.17 * hr);
    ctx.lineTo(0, 0.25 * hr);
    ctx.closePath();
    ctx.fill();

    drawMouth(ctx, hr, pal, mood, lw);

    // whiskers
    ctx.globalAlpha *= 0.55;
    ctx.lineWidth = Math.max(0.8, lw * 0.55);
    ctx.strokeStyle = attrs.color === 'black' ? '#cfc6d8' : pal.outline;
    for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 0.42 * hrx, 0.28 * hr);
        ctx.lineTo(s * 0.95 * hrx, 0.18 * hr);
        ctx.moveTo(s * 0.42 * hrx, 0.36 * hr);
        ctx.lineTo(s * 0.95 * hrx, 0.42 * hr);
        ctx.stroke();
    }
    ctx.globalAlpha /= 0.55;
    ctx.restore(); // head
    ctx.restore(); // flip / squash

    // ---- extras above the head (not mirrored) ----
    const topY = hy - hr * 1.25;
    drawMoodExtras(ctx, mood, topY, hr, time, S);
    ctx.restore();
}


function drawEyes(
    ctx: CanvasRenderingContext2D,
    hr: number,
    hrx: number,
    pal: (typeof CAT_PALETTES)['white'],
    mood: Mood | null,
    time: number,
    seed: number,
    lw: number,
): void {
    const ex = 0.38 * hrx;
    const ey = 0.0;
    ctx.strokeStyle = pal.eye;
    ctx.fillStyle = pal.eye;
    ctx.lineWidth = Math.max(1.3, lw * 1.05);

    const arcEye = (cx: number, up: boolean) => {
        ctx.beginPath();
        if (up) ctx.arc(cx, ey + 0.06 * hr, 0.11 * hr, Math.PI * 1.1, Math.PI * 1.9);
        else ctx.arc(cx, ey - 0.04 * hr, 0.11 * hr, Math.PI * 0.1, Math.PI * 0.9);
        ctx.stroke();
    };
    const dotEye = (cx: number, scale = 1) => {
        if (pal.iris) {
            ctx.fillStyle = pal.iris;
            ctx.beginPath();
            ctx.ellipse(cx, ey, 0.12 * hr * scale, 0.15 * hr * scale, 0, 0, TAU);
            ctx.fill();
            ctx.fillStyle = pal.eye;
            ctx.beginPath();
            ctx.ellipse(cx, ey, 0.045 * hr * scale, 0.12 * hr * scale, 0, 0, TAU);
            ctx.fill();
        } else {
            ctx.fillStyle = pal.eye;
            ctx.beginPath();
            ctx.ellipse(cx, ey, 0.1 * hr * scale, 0.14 * hr * scale, 0, 0, TAU);
            ctx.fill();
        }
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(cx + 0.035 * hr, ey - 0.05 * hr, 0.04 * hr * scale, 0, TAU);
        ctx.fill();
    };
    const lineEye = (cx: number, tilt: number) => {
        ctx.beginPath();
        ctx.moveTo(cx - 0.12 * hr, ey + tilt);
        ctx.lineTo(cx + 0.12 * hr, ey - tilt);
        ctx.stroke();
    };

    switch (mood) {
        case 'happy':
            arcEye(-ex, true);
            arcEye(ex, true);
            return;
        case 'surprised':
            for (const s of [-1, 1]) {
                ctx.fillStyle = '#fff';
                ctx.beginPath();
                ctx.arc(s * ex, ey, 0.15 * hr, 0, TAU);
                ctx.fill();
                ctx.lineWidth = Math.max(1, lw * 0.8);
                ctx.stroke();
                ctx.fillStyle = pal.eye;
                ctx.beginPath();
                ctx.arc(s * ex, ey, 0.06 * hr, 0, TAU);
                ctx.fill();
            }
            return;
        case 'offended':
            // Unimpressed half-lidded eyes.
            for (const s of [-1, 1]) {
                dotEye(s * ex);
                ctx.fillStyle = pal.fur;
                ctx.fillRect(s * ex - 0.16 * hr, ey - 0.2 * hr, 0.32 * hr, 0.19 * hr);
                ctx.strokeStyle = pal.eye;
                ctx.beginPath();
                ctx.moveTo(s * ex - 0.15 * hr, ey - 0.01 * hr - s * 0.03 * hr);
                ctx.lineTo(s * ex + 0.15 * hr, ey - 0.01 * hr + s * 0.03 * hr);
                ctx.stroke();
            }
            return;
        case 'confused':
            dotEye(-ex, 1.15);
            dotEye(ex, 0.7);
            return;
        case 'dazed':
            for (const s of [-1, 1]) {
                const c = s * ex;
                ctx.beginPath();
                ctx.moveTo(c - 0.09 * hr, ey - 0.09 * hr);
                ctx.lineTo(c + 0.09 * hr, ey + 0.09 * hr);
                ctx.moveTo(c + 0.09 * hr, ey - 0.09 * hr);
                ctx.lineTo(c - 0.09 * hr, ey + 0.09 * hr);
                ctx.stroke();
            }
            return;
        case 'dizzy':
            ctx.lineWidth = Math.max(1, lw * 0.8);
            for (const s of [-1, 1]) {
                ctx.beginPath();
                const spin = time * 6 * s;
                for (let a = 0; a < 3.2 * Math.PI; a += 0.3) {
                    const r = 0.02 * hr + a * 0.012 * hr;
                    const px = s * ex + Math.cos(a + spin) * r;
                    const py = ey + Math.sin(a + spin) * r;
                    if (a === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.stroke();
            }
            return;
        case 'grumpy':
            lineEye(-ex, -0.03 * hr);
            lineEye(ex, 0.03 * hr);
            return;
        case 'sad':
            dotEye(-ex);
            dotEye(ex);
            ctx.fillStyle = '#7cc8ff';
            ctx.beginPath();
            ctx.ellipse(ex + 0.02 * hr, ey + 0.22 * hr, 0.05 * hr, 0.08 * hr, 0, 0, TAU);
            ctx.fill();
            return;
        default: {
            // Idle: blink now and then.
            const cycle = (time + seed * 1.7) % 3.6;
            if (cycle < 0.13) {
                lineEye(-ex, 0);
                lineEye(ex, 0);
            } else {
                dotEye(-ex);
                dotEye(ex);
            }
        }
    }
}

function drawMouth(ctx: CanvasRenderingContext2D, hr: number, pal: (typeof CAT_PALETTES)['white'], mood: Mood | null, lw: number): void {
    ctx.strokeStyle = pal.outline;
    ctx.lineWidth = Math.max(1, lw * 0.8);
    const my = 0.27 * hr;
    switch (mood) {
        case 'surprised':
            ctx.fillStyle = '#7a3a40';
            ctx.beginPath();
            ctx.ellipse(0, my + 0.1 * hr, 0.07 * hr, 0.09 * hr, 0, 0, TAU);
            ctx.fill();
            return;
        case 'happy':
            ctx.fillStyle = '#d9576b';
            ctx.beginPath();
            ctx.moveTo(-0.12 * hr, my + 0.02 * hr);
            ctx.quadraticCurveTo(0, my + 0.26 * hr, 0.12 * hr, my + 0.02 * hr);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            return;
        case 'offended':
        case 'grumpy':
        case 'sad':
            ctx.beginPath();
            ctx.moveTo(-0.1 * hr, my + 0.12 * hr);
            ctx.quadraticCurveTo(0, my + 0.04 * hr, 0.1 * hr, my + 0.12 * hr);
            ctx.stroke();
            return;
        case 'confused':
            ctx.beginPath();
            ctx.moveTo(-0.1 * hr, my + 0.08 * hr);
            ctx.quadraticCurveTo(-0.05 * hr, my + 0.02 * hr, 0, my + 0.08 * hr);
            ctx.quadraticCurveTo(0.05 * hr, my + 0.14 * hr, 0.1 * hr, my + 0.08 * hr);
            ctx.stroke();
            return;
        default:
            // The classic "ω".
            ctx.beginPath();
            ctx.arc(-0.065 * hr, my, 0.065 * hr, 0.1 * Math.PI, 0.95 * Math.PI);
            ctx.moveTo(0.13 * hr, my);
            ctx.arc(0.065 * hr, my, 0.065 * hr, 0.05 * Math.PI, 0.9 * Math.PI);
            ctx.stroke();
    }
}

function drawMoodExtras(ctx: CanvasRenderingContext2D, mood: Mood | null, topY: number, hr: number, time: number, S: number): void {
    if (!mood) return;
    const fs = Math.max(11, S * 0.3);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const label = (txt: string, color: string, wobble = 0) => {
        ctx.save();
        ctx.translate(hr * 0.6, topY + Math.sin(time * 5) * wobble);
        ctx.font = `900 ${fs}px ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", sans-serif`;
        ctx.lineWidth = Math.max(2, fs * 0.18);
        ctx.strokeStyle = '#fff';
        ctx.strokeText(txt, 0, 0);
        ctx.fillStyle = color;
        ctx.fillText(txt, 0, 0);
        ctx.restore();
    };
    switch (mood) {
        case 'confused':
            label('?', '#6a7bff', S * 0.03);
            label('?', '#6a7bff', 0);
            return;
        case 'surprised':
            label('!', '#ff6a6a', S * 0.02);
            return;
        case 'offended':
            label('hmph', '#a678ff');
            return;
        case 'dazed':
        case 'dizzy':
            for (let i = 0; i < 3; i++) {
                const a = time * 3 + (i * TAU) / 3;
                drawStar(ctx, Math.cos(a) * hr * 0.9, topY + hr * 0.3 + Math.sin(a) * hr * 0.25, hr * 0.17, '#ffd54a');
            }
            return;
        case 'grumpy':
            for (let i = 0; i < 2; i++) {
                const f = (time * 1.3 + i * 0.5) % 1;
                ctx.fillStyle = `rgba(110,190,255,${1 - f})`;
                ctx.beginPath();
                ctx.ellipse((i ? 0.5 : -0.6) * hr, topY + hr * 0.4 + f * hr, hr * 0.07, hr * 0.11, 0, 0, TAU);
                ctx.fill();
            }
            return;
        case 'happy':
            ctx.globalAlpha *= 0.5 + 0.5 * Math.sin(time * 4);
            drawHeart(ctx, hr * 0.7, topY + hr * 0.1, hr * 0.32, '#ff7aa2');
            return;
        default:
    }
}

export function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string): void {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const rr = i % 2 === 0 ? r : r * 0.45;
        const px = x + Math.cos(a) * rr;
        const py = y + Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
}

export function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string): void {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y + r * 0.9);
    ctx.bezierCurveTo(x - r * 1.4, y - r * 0.1, x - r * 0.6, y - r * 1.1, x, y - r * 0.35);
    ctx.bezierCurveTo(x + r * 0.6, y - r * 1.1, x + r * 1.4, y - r * 0.1, x, y + r * 0.9);
    ctx.fill();
}

/** Draws a cat into a small standalone canvas (target card, level previews). */
export function catPreviewCanvas(attrs: CatAttrs, px: number, mood: Mood | null = null): HTMLCanvasElement {
    const c = document.createElement('canvas');
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    c.width = Math.round(px * dpr);
    c.height = Math.round(px * dpr);
    c.style.width = `${px}px`;
    c.style.height = `${px}px`;
    const ctx = c.getContext('2d')!;
    ctx.scale(dpr, dpr);
    // Large cats fill the slot; smaller ones are drawn to scale so size reads at a glance.
    // Sized so a large fluffy cat (tail included) fits, nudged right because the tail sticks out left.
    const S = px * 0.8;
    drawCat(ctx, px / 2 + S * 0.11, px * 0.93, S, attrs, { mood, time: 0.5, seed: 1 });
    return c;
}
