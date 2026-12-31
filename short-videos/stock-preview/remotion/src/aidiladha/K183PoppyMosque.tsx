import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Sapuan impresionis: padang bunga popi beralun, masjid putih di kejauhan bukit Anatolia. */
const Q = (() => { const r = mulberry32(68); return Array.from({length: 12000}, () => [r(), r(), r(), r(), r()]); })();
const mx = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
const PAL = {sky: [[74, 142, 204], [128, 188, 226], [226, 236, 226], [252, 224, 180]], gr: [[52, 104, 58], [96, 146, 66], [156, 186, 84], [214, 210, 112]]};
const pick = (p: number[][], k: number) => { const v = Math.max(0, Math.min(0.999, k)) * (p.length - 1), i = Math.floor(v); return mx(p[i], p[i + 1], v - i); };
const st = (c: C, x: number, y: number, a: number, l: number, w: number, k: number[], o = 0.9) => { c.strokeStyle = `rgba(${k[0] | 0},${k[1] | 0},${k[2] | 0},${o})`; c.lineWidth = w; c.beginPath(); c.moveTo(x - (Math.cos(a) * l) / 2, y - (Math.sin(a) * l) / 2); c.lineTo(x + (Math.cos(a) * l) / 2, y + (Math.sin(a) * l) / 2); c.stroke(); };
const PO = (() => { const r = mulberry32(13); return Array.from({length: 330}, () => { const u = Math.pow(r(), 1.45); return {x: r() * (W + 120) - 60, u, y: 640 + u * 470, k: r(), p: r(), h: r()}; }).sort((a, b) => a.y - b.y); })();

export const K183PoppyMosque: React.FC = () => {
  const t = useT(), wd = (x: number, y: number) => wave(t, 2, -x / 1300 - y / 1500) + 0.35 * wave(t, 3, -x / 700);
  return <AbsoluteFill><Cv draw={(c) => {
    c.lineCap = 'round'; c.fillStyle = '#9fc8dc'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 1500; i++) { const q = Q[i], x = q[0] * W, y = q[1] * 640, dx = 14 * wave(t, 1, q[2]); const cl = Math.sin(x / 210 + y / 60 + 1) + Math.sin(x / 90 - y / 45); const k = cl > 0.85 && y < 440 ? mx([255, 250, 238], [220, 214, 226], q[3]) : mx(pick(PAL.sky, y / 640 + (q[3] - 0.5) * 0.16), [255, 255, 255], q[4] * 0.12); st(c, x + dx, y, 0.1 + 0.3 * Math.sin(x / 260 + y / 120), 42 + q[4] * 46, 15 + q[3] * 9, k, 0.78); }
    // matahari
    for (let i = 0; i < 90; i++) { const q = Q[i + 1600], a = q[0] * TAU, d = Math.sqrt(q[1]) * 78; st(c, 1520 + Math.cos(a) * d, 190 + Math.sin(a) * d, a + 1.57, 34, 13, mx([255, 236, 160], [255, 252, 226], q[2]), 0.85); } for (let i = 0; i < 60; i++) { const a = (i / 60) * TAU + (TAU * t) / 30, d = 112 + (i % 2) * 34; st(c, 1520 + Math.cos(a) * d, 190 + Math.sin(a) * d, a + 1.57, 30, 8, [255, 232, 170], 0.42); }
    // bukit
    for (let i = 0; i < 900; i++) { const q = Q[i + 2000], x = q[0] * W, l = i % 3, top = [560 - 74 * Math.sin(x / 330 + 0.5), 600 - 52 * Math.sin(x / 260 + 2.4), 640 - 30 * Math.sin(x / 380 + 4)][l], y = top + 10 + q[1] * (l === 2 ? 60 : 80); st(c, x, y, [-0.22 * Math.cos(x / 330 + 0.5), -0.2 * Math.cos(x / 260 + 2.4), 0][l], 36 + q[2] * 26, 11 + q[3] * 6, mx([[116, 142, 178], [122, 158, 134], [142, 172, 92]][l], [[188, 194, 206], [176, 196, 138], [206, 206, 124]][l], q[4]), 0.88); }
    // pokok sipres
    for (let k = 0; k < 11; k++) { const x = [150, 210, 330, 520, 1120, 1190, 1276, 1420, 1600, 1690, 1850][k], h = 70 + (k * 37) % 60, by = 634 + (k % 3) * 8; for (let i = 0; i < 20; i++) { const q = Q[i + k * 20 + 3000], v = q[0]; st(c, x + (q[1] - 0.5) * 24 * (1 - v) + 3 * v * wave(t, 2, k * 0.1), by - v * h, -1.5 + (q[2] - 0.5) * 0.5, 22, 8, mx([34, 74, 62], [78, 122, 78], q[3]), 0.92); } }
    // masjid putih: badan, kubah, dua menara dalam sapuan
    const MX = 820, MY = 640; const blk = (x0: number, y0: number, w: number, h: number, n: number, sd: number, a: number[], b: number[], vert = false) => { for (let i = 0; i < n; i++) { const q = Q[sd + i], x = x0 + q[0] * w, y = y0 + q[1] * h; st(c, x, y, vert ? 1.57 : (q[2] - 0.5) * 0.2, vert ? 24 : 26, 9, mx(a, b, (x - x0) / w + (q[3] - 0.5) * 0.3), 0.94); } };
    blk(MX - 120, MY - 74, 240, 76, 190, 4000, [255, 250, 236], [186, 188, 212]); blk(MX - 74, MY - 104, 148, 34, 60, 4200, [255, 248, 230], [190, 192, 214]); for (let i = 0; i < 170; i++) { const q = Q[4300 + i], a = Math.PI * (1 + q[0]), d = Math.sqrt(q[1]), x = MX + Math.cos(a) * 62 * d, y = MY - 104 + Math.sin(a) * 66 * d; st(c, x, y, a + 1.57, 20, 8, mx([176, 206, 224], [86, 118, 164], (x - MX + 62) / 124 + (q[2] - 0.5) * 0.3), 0.92); } for (const s of [-1, 1]) { blk(MX + s * 154 - 9, MY - 250, 18, 252, 60, s > 0 ? 4500 : 4600, [255, 250, 236], [188, 190, 212], true); st(c, MX + s * 154, MY - 162, 0, 26, 7, [150, 152, 178]); st(c, MX + s * 154, MY - 262, -1.57, 46, 13, [86, 118, 164]); st(c, MX + s * 154, MY - 292, -1.57, 26, 5, [70, 100, 146]); } st(c, MX, MY - 186, -1.57, 34, 4, [222, 176, 84]); for (let i = 0; i < 7; i++) { st(c, MX - 96 + i * 32, MY - 28, 1.57, 24, 9, [98, 120, 158]); }
    c.fillStyle = lin(c, 0, 634, 0, H, [0, '#a9bf62'], [0.3, '#6fa04c'], [1, '#2f6a3a']); c.fillRect(0, 640, W, 450);
    // padang: sapuan rumput dari jauh ke dekat, popi disusun ikut y
    for (let i = 0; i < 1500; i++) { const q = Q[i + 5000], u = Math.pow(q[1], 1.35), x = q[0] * (W + 80) - 40, y = 640 + u * 460, h = 16 + 90 * u, w = wd(x, y); st(c, x + w * h * 0.12, y, -1.57 + w * 0.32 + (q[2] - 0.5) * 0.4, h, 4 + 9 * u, pick(PAL.gr, q[3] * 0.75 + 0.18 * w + 0.1 - u * 0.12), 0.85); }
    for (let i = 0; i < 520; i++) { const q = Q[i + 7000], y = 636 + q[1] * 74, x = q[0] * W; st(c, x + 3 * wd(x, y), y, 0, 9 + 9 * q[2], 6 + 5 * ((y - 636) / 74), mx([214, 52, 40], [244, 112, 74], q[3]), 0.86); }
    for (const p of PO) { const s = 5 + 44 * p.u, w = wd(p.x, p.y), h = 20 + 150 * p.u * (0.7 + p.h * 0.5), x = p.x + w * h * 0.3, y = p.y - h; if (p.u > 0.12) { c.strokeStyle = `rgba(${64 + 40 * p.k | 0},${116 + 40 * p.k | 0},62,0.9)`; c.lineWidth = 1.6 + 4 * p.u; c.beginPath(); c.moveTo(p.x, p.y); c.quadraticCurveTo(p.x + w * h * 0.04, p.y - h * 0.6, x, y); c.stroke(); } const n = p.u > 0.3 ? 5 : 3, A = [206, 38, 34], B = p.k > 0.75 ? [252, 160, 96] : [250, 96, 66]; c.save(); c.translate(x, y); c.rotate(w * 0.24); for (let i = 0; i < n; i++) { const a = (i / n) * TAU + p.p * 6, q = Q[(i + Math.floor(p.p * 9000)) % 12000]; c.strokeStyle = `rgb(${mx(A, B, 0.5 + 0.5 * Math.sin(a + 2.4) + (q[0] - 0.5) * 0.3).map(Math.round).join(',')})`; c.lineWidth = s * 0.62; c.beginPath(); c.moveTo(Math.cos(a) * s * 0.2, Math.sin(a) * s * 0.13); c.lineTo(Math.cos(a) * s * 0.62, Math.sin(a) * s * 0.36); c.stroke(); } if (p.u > 0.2) { c.strokeStyle = 'rgba(255,206,170,0.75)'; c.lineWidth = s * 0.13; c.beginPath(); c.moveTo(-s * 0.55, -s * 0.36); c.quadraticCurveTo(-s * 0.2, -s * 0.6, s * 0.2, -s * 0.52); c.stroke(); c.fillStyle = '#2b1a2c'; c.beginPath(); c.ellipse(0, 0, s * 0.2, s * 0.14, 0, 0, TAU); c.fill(); } c.restore(); }
    // rama-rama putih
    for (let i = 0; i < 4; i++) { const u = fr(t + i * 0.27), x = -40 + u * (W + 80), y = 720 + i * 46 - 90 * Math.sin(u * TAU * 2 + i), f = Math.abs(wave(t, 12, i * 0.2)); for (const s of [-1, 1]) { c.fillStyle = s > 0 ? '#fffaf0' : '#f2dcc0'; c.beginPath(); c.ellipse(x + s * 9 * (0.25 + f * 0.8), y - 6, 13 * (0.25 + f * 0.8), 17, s * 0.5, 0, TAU); c.fill(); } }
  }} /></AbsoluteFill>;
};
