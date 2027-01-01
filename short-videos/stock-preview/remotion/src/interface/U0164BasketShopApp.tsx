import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App beli-belah tanah liat, barang melompat ke bakul. Teknik: claymation. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(5), FP = A(40, () => [r0(), r0(), r0() * TAU, 9 + r0() * 20]);
const fp = (c: Ctx, x: number, y: number, w: number, h: number, n = 24) => FP.slice(0, n).forEach((f) => A(2, (i) => AR(c, x + f[0] * w, y + f[1] * h, f[3] + i * 6, f[2], f[2] + 1.2, al(i ? '#ffffff' : '#5a2010', 0.06), 3)));
const cb = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], k: string) => { R(c, x, y, w, h, r, LG(c, x, y, x + w * 0.5, y + h, mx(k, '#ffffff', 0.35), k, mx(k, '#4a1a10', 0.22))); CP(c, () => c.roundRect(x, y, w, h, r), () => fp(c, x, y, w, h)); };
const draw = (c: Ctx, t0: number) => {
  const t = Math.floor(t0 * 150 + 1e-6) / 150; BG(c, '#ffe1d3', '#ffcdb9'); P(c, [[0, 800], [W, 800], [W, H], [0, H]], LG(c, 0, 800, 0, H, '#f5b59c', '#ffd3c0')); GL(c, 500, 80, 1000, '#ffffff', 0.75); SE(c, 1420, 985, 320, 40, 0.42, '#8a3a20'); T(c, 1400, 520, 0.05, 1, () => { cb(c, -235, -430, 470, 890, 80, '#5f8fe0'); R(c, -200, -394, 400, 818, 54, '#fff6ec'); cb(c, -170, -350, 200, 30, 15, '#5f8fe0'); C(c, 156, -336, 24, '#ff8a6b'); for (let i = 0; i < 4; i++) { const x = -172 + (i % 2) * 180, y = -290 + Math.floor(i / 2) * 260; cb(c, x, y, 164, 160, 34, ['#ffd7a8', '#bfe3c9', '#f7bccb', '#c9d7f7'][i]); cb(c, x + 6, y + 176, 104, 18, 9, '#c9b3a4'); cb(c, x + 6, y + 204, 64, 24, 12, '#ff8a6b'); } cb(c, -172, 264, 344, 70, 35, '#4fae86'); R(c, -60, 291, 120, 15, 7, '#ffffff'); });
  const it = (i: number, x: number, y: number, r: number, s: number, sq: number) => T(c, x, y, r, s * (2 - sq), () => { if (i === 0) { cb(c, -96, 32, 196, 30, 15, '#ffffff'); PA(c, 'M-92 36C-100-10-92-50-70-62C-52-50-30-50-14-64C10-20 50-6 84 2C102 8 102 30 98 38Z', LG(c, -90, -60, 90, 40, '#ff9f86', '#f0604a', '#c9412e')); A(3, (k) => L(c, [[-10 + k * 20, -44 + k * 15], [12 + k * 20, -54 + k * 15]], '#ffffff', 9)); } else if (i === 1) { AR(c, 62, 4, 30, -1.4, 1.4, '#3f9ab0', 18); cb(c, -62, -60, 124, 124, [16, 16, 34, 34], '#4fb0c4'); EL(c, 0, -58, 60, 15, '#2f7a8c'); EL(c, 0, -56, 50, 10, '#7a4a2c'); } else { cb(c, -48, 6, 96, 70, [10, 10, 26, 26], '#e88a5f'); [-0.9, -0.35, 0.2, 0.75].forEach((a, k) => T(c, 0, 8, a, 1, () => { PA(c, 'M0 0C-26-30-22-80 0-104C22-80 26-30 0 0Z', k % 2 ? '#4fae6a' : '#7fcf86'); L(c, [[0, -8], [0, -84]], al('#ffffff', 0.3), 4); })); } }, s * sq);
  const bx = 640, by = 690, n = 3, u = fr(t), st = (i: number) => 0.06 + i * 0.22, fr1 = (i: number) => cl((u - st(i)) / 0.2), rest = [[bx - 130, by - 36], [bx + 20, by - 50], [bx + 140, by - 46]], lv = sm(u, 0.82, 0.96), bn = [0, 1, 2].reduce((a, i) => a + (u > st(i) + 0.19 ? Math.exp(-(u - st(i) - 0.19) * 40) * Math.sin((u - st(i) - 0.19) * 130) : 0), 0); SE(c, bx, 985, 380, 44, 0.45, '#8a3a20'); AR(c, bx, by - 10, 250, Math.PI * 1.04, Math.PI * 1.96, '#a86a35', 34); AR(c, bx, by - 16, 250, Math.PI * 1.04, Math.PI * 1.96, '#d99a5a', 20); EL(c, bx, by, 300, 62, '#6b3f1c'); A(n, (i) => { const v = fr1(i); if (v <= 0) return; if (v < 1) return; const o = lv; it(i, rest[i][0], rest[i][1] + 190 * o, 0.1 * (i - 1), 1.25 * (1 - o * 0.2), 1 - 0.08 * bn); });
  T(c, bx, by, 0, 1, () => { PA(c, 'M-304 0C-290 120-262 220-240 268C-236 284 236 284 240 268C262 220 290 120 304 0C240 62-240 62-304 0Z', LG(c, -300, 0, 300, 0, '#eab678', '#cf9050', '#a5672f')); CP(c, () => { c.moveTo(-304, 0); c.bezierCurveTo(-290, 120, -262, 220, -240, 268); c.lineTo(240, 268); c.bezierCurveTo(262, 220, 290, 120, 304, 0); c.bezierCurveTo(240, 62, -240, 62, -304, 0); }, () => { for (let j = 0; j < 6; j++) for (let i = 0; i < 14; i++) { const x = -310 + i * 46 + (j % 2) * 23, y = 14 + j * 46; R(c, x, y, 40, 30, 14, LG(c, 0, y, 0, y + 30, al('#ffe0b0', 0.6), al('#8a5020', 0.35))); } }); SM(c, [[-310, -4], [-220, 52], [0, 70], [220, 52], [310, -4]], false, null, '#a86a35', 34); SM(c, [[-310, -10], [-220, 46], [0, 64], [220, 46], [310, -10]], false, null, '#e0a768', 20); }, 1 - 0.03 * bn);
  A(n, (i) => { const v = fr1(i); if (v > 0 && v < 1) { const sx = 1310 + (i % 2) * 180, sy = 330 + Math.floor(i / 2) * 250, x = lp(sx, rest[i][0], v), y = lp(sy, rest[i][1], v) - Math.sin(Math.PI * v) * 320; it(i, x, y, v * -6.28 + 0.1 * (i - 1) * v, 0.7 + v * 0.55, 1 + 0.12 * Math.sin(Math.PI * v)); } }); const cn = [0, 1, 2].filter((i) => fr1(i) >= 1).length * (lv > 0.5 ? 0 : 1); C(c, bx + 290, by - 60, 46, LG(c, bx + 260, by - 90, bx + 320, by - 30, '#ff9a86', '#e8503f')); A(cn, (i) => C(c, bx + 290 + (i - (cn - 1) / 2) * 24, by - 60, 9, '#ffffff')); GR(c, 0.06);
};

export const U0164BasketShopApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
