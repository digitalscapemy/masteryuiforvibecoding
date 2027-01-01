import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Penala jarum radio tahun 70-an. Teknik: retro 70-an. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f3dfb4'); ['#c8482a', '#e6792b', '#f2ab3c', '#7c4a2d'].forEach((k, i) => { const o = i * 54; PA(c, `M-40 ${120 + o}H620C${820 - o * 0.3} ${120 + o} ${860 - o} ${200 + o} ${860 - o} ${420 + o}V1200`, null, k, 50); });
  const x = 200, y = 430, w = 1520, h = 540; SH(c, x + 8, y + 34, w, h, 60, 46, 0.42, '#3a1d0c'); R(c, x, y, w, h, 60, LG(c, 0, y, 0, y + h, '#8a5431', '#6a3c20', '#4e2a15')); CP(c, () => c.roundRect(x, y, w, h, 60), () => A(34, (i) => SM(c, A(10, (k) => [x - 20 + k * 175, y + i * 17 + Math.sin(k * 0.9 + i * 0.35) * 12]), false, null, al(i % 3 ? '#2e160a' : '#c58a58', 0.18), 3 + (i % 4))));
  R(c, x + 44, y + 44, w - 88, h - 88, 34, LG(c, 0, y, 0, y + h, '#2b2521', '#17130f')); R(c, x + 44, y + 44, w - 88, h - 88, 34, null, '#d8cbb0', 6);
  const sx = x + 90, sy = y + 90, sw = 900, sh = 210, u = kf(t, [[0, 0.12], [0.16, 0.46], [0.24, 0.42], [0.44, 0.88], [0.52, 0.82], [0.74, 0.28], [0.8, 0.33], [0.94, 0.12]]), nx = sx + 40 + u * (sw - 80); R(c, sx, sy, sw, sh, 18, LG(c, 0, sy, 0, sy + sh, '#ffce73', '#f59c34', '#d8691c')); GL(c, nx, sy + 100, 260, '#fff6cf', 0.75);
  CP(c, () => c.roundRect(sx, sy, sw, sh, 18), () => { A(61, (i) => { const px = sx + 40 + i * (sw - 80) / 60; L(c, [[px, sy + 66], [px, sy + (i % 10 ? i % 5 ? 88 : 98 : 112)]], '#4a1f0c', i % 10 ? 3 : 6); }); A(41, (i) => { const px = sx + 40 + i * (sw - 80) / 40; L(c, [[px, sy + 160], [px, sy + (i % 5 ? 144 : 130)]], '#4a1f0c', i % 5 ? 3 : 6); }); A(7, (i) => C(c, sx + 40 + i * (sw - 80) / 6, sy + 42, 8, '#4a1f0c')); A(9, (i) => R(c, sx + 27 + i * (sw - 80) / 8, sy + 174, 26, 9, 4, '#4a1f0c')); R(c, nx - 1, sy, 14, sh, 0, al('#4a1f0c', 0.3)); R(c, nx - 5, sy, 10, sh, 0, '#d8261c'); P(c, [[sx, sy], [sx + 380, sy], [sx + 240, sy + sh], [sx, sy + sh]], al('#ffffff', 0.13)); });
  R(c, sx, sy, sw, sh, 18, null, '#8a7b60', 5); const st = [0.44, 0.85, 0.31].reduce((a, b) => a + Math.exp(-(((u - b) / 0.035) ** 2)), 0);
  A(3, (i) => { const px = sx + 90 + i * 150; C(c, px, sy + 300, 46, '#0e0b09'); C(c, px, sy + 295, 42, LG(c, px - 30, sy + 260, px + 30, sy + 330, '#f4efe4', '#a79c88', '#5d5443')); const a = -2.2 + i + 0.8 * sn(t, 1, i * 0.3); L(c, [[px + Math.cos(a) * 12, sy + 295 + Math.sin(a) * 12], [px + Math.cos(a) * 34, sy + 295 + Math.sin(a) * 34]], '#2b2521', 7); }); A(8, (i) => R(c, sx + 530 + i * 46, sy + 322 - 66 * cl(0.18 + st * (0.5 + 0.5 * sn(t, 8, i * 0.13))), 32, 66 * cl(0.18 + st * (0.5 + 0.5 * sn(t, 8, i * 0.13))) + 6, 4, i > 5 ? '#e6792b' : '#f2ab3c'));
  const kx = x + 1250, ky = y + 270, ka = u * 9; SE(c, kx + 22, ky + 34, 205, 190, 0.7); A(36, (i) => { const a = (i / 36) * TAU; L(c, [[kx + Math.cos(a) * 184, ky + Math.sin(a) * 184], [kx + Math.cos(a) * (i % 3 ? 192 : 200), ky + Math.sin(a) * (i % 3 ? 192 : 200)]], '#d8cbb0', 4); }); P(c, A(160, (i) => { const a = (i / 160) * TAU + ka, r = 166 + (i % 4 < 2 ? 4 : -2); return [kx + Math.cos(a) * r, ky + Math.sin(a) * r]; }), LG(c, kx - 120, ky - 130, kx + 120, ky + 130, '#f8f3e8', '#8f8570', '#e9e0cc', '#6b614d')); C(c, kx, ky, 142, LG(c, kx - 100, ky - 110, kx + 100, ky + 110, '#a06a3e', '#5d3319')); CP(c, () => c.arc(kx, ky, 142, 0, TAU), () => T(c, kx, ky, ka, 1, () => A(12, (i) => SM(c, [[-150, -130 + i * 23], [-50, -142 + i * 24], [50, -122 + i * 23], [150, -132 + i * 24]], false, null, al('#2e160a', 0.22), 5)))); C(c, kx + Math.cos(ka) * 104, ky + Math.sin(ka) * 104, 15, '#f2ab3c'); AR(c, kx, ky, 134, 3.3, 4.6, al('#ffffff', 0.35), 7);
  GR(c, 0.09);
};

export const U0039TunerDial: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
