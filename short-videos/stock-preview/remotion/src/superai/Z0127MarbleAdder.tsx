import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Penambah binari guli kayu: guli jatuh membalik suis. Teknik: mainan kayu. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f3dfc0', '#e6c99e'); G(c, 300, 200, 900, '#fff8ea', 0.7); const X0 = 180, PW1 = 1130; R(c, X0 + 14, 54, PW1, 990, 26, '#7a4c2455'); R(c, X0, 36, PW1, 990, 26, LG(c, X0, 0, X0 + PW1, 0, '#e8bd84', '#f4d2a0', '#dca86a')); for (let i = 0; i < 13; i++) { c.beginPath(); for (let y = 40; y <= 1020; y += 50) c.lineTo(X0 + 50 + i * 86 + 9 * Math.sin(y * 0.005 + i * 1.9), y); c.strokeStyle = '#b87c3e2e'; c.lineWidth = 4; c.stroke(); } const nT = 8, s = fr(t) * nT, tick = Math.floor(s), f = s - tick, bx = (b: number) => 1100 - b * 290, by = (b: number) => 250 + b * 190; const bit = (b: number, k: number) => (k >> b) & 1;
  const tilt = (b: number) => { const a = bit(b, tick % 8), n = bit(b, (tick + 1) % 8), hit = 0.14 + b * 0.19, al = A(b, (i) => bit(i, tick % 8)).every((q) => q === 1); const flip = a !== n && al ? sm((f - hit) / 0.06) : 0; return mx(a ? 1 : -1, n !== a ? (n ? 1 : -1) : a ? 1 : -1, flip); }; const rail = (p: number[][]) => { L(c, p.map((q) => [q[0] + 4, q[1] + 8]), '#7a4c2466', 20); L(c, p, '#8a5226', 20); L(c, p.map((q) => [q[0], q[1] - 4]), '#c98a4e', 9); }; for (let b = 0; b < 3; b++) { rail([[bx(b) - 62, by(b) + 62], [bx(b) - 232, by(b) + 126]]); rail([[bx(b) + 66, by(b) + 70], [bx(b) + 128, by(b) + 96], [bx(b) + 128, 880 - b * 0]]); } rail([[300, 944], [1260, 972]]); rail([[1260, 972], [1260, 910]]); rail([[1210, 110], [1120, 150]]); rail([[1000, 110], [1060, 150]]);
  const ms: number[][] = []; for (let k = 0; k < 5; k++) ms.push([1236 - ((k + 1 - f * 0) * 0) + (k - sm(cl((f - 0.0) / 0.2)) + 1) * 0 + 1 * 0 + 1130 - 1236 + (k + 1 - sm(f / 0.25)) * 36 + 0, 128 - (k + 1 - sm(f / 0.25)) * 14, 1]); const path: number[][] = []; { let b = 0; path.push([1118, 138, 0], [bx(0), by(0) - 46, 0.12]); let T0 = 0.14; while (b < 3) { if (bit(b, tick % 8)) { path.push([bx(b) - 50, by(b) + 34, T0 + 0.05], [bx(b) - 232, by(b) + 104, T0 + 0.13]); b++; if (b < 3) path.push([bx(b), by(b) - 46, T0 + 0.18]); T0 += 0.19; } else { path.push([bx(b) + 50, by(b) + 40, T0 + 0.05], [bx(b) + 108, by(b) + 74, T0 + 0.09], [bx(b) + 108, 940, Math.min(0.9, T0 + 0.28)]); break; } } const e = path[path.length - 1]; if (b === 3) path.push([bx(2) - 232, 920, T0 + 0.16]); path.push([e[0] < 300 ? 420 : e[0] + 20, 948, 1]); } let m = path[0]; for (let i = 0; i < path.length - 1; i++) if (f >= path[i][2] && f <= path[i + 1][2]) { const u = (f - path[i][2]) / (path[i + 1][2] - path[i][2] || 1); m = [mx(path[i][0], path[i + 1][0], u), mx(path[i][1], path[i + 1][1], u * u * 0.5 + u * 0.5)]; } const ball = (x: number, y: number, k: string) => { C(c, x + 7, y + 11, 23, '#7a4c2455'); C(c, x, y, 23, RG(c, x - 8, y - 9, 34, '#ffffff', k, M(k, '#101020', 0.55))); C(c, x - 8, y - 9, 6, '#ffffff'); };
  for (let b = 0; b < 3; b++) { const q = tilt(b); T(c, bx(b), by(b), 0, 1, () => { C(c, 6, 10, 15, '#7a4c2455'); T(c, 0, 0, q * 0.55, 1, () => { P(c, [[-82, 12], [82, 12], [82, 32], [-82, 32]], '#a8231c'); R(c, -82, 4, 164, 24, 10, '#e8452f', '#8a1c14', 4); R(c, -11, -74, 22, 90, 10, '#e8452f', '#8a1c14', 4); R(c, -5, -66, 6, 60, 3, '#ff8f7a'); }); C(c, 0, 14, 16, '#f0c060', '#8a5a1c', 4); }); const lx = bx(b) + 12, ly = by(b) - 132; R(c, lx - 50, ly - 32, 100, 60, 12, '#8a5226'); C(c, lx, ly - 2, 20, M('#5a3416', '#ffd23f', (q + 1) / 2), '#5a3416', 4); G(c, lx, ly - 2, 80, '#ffe27a', 0.8 * ((q + 1) / 2)); } ms.forEach((q, k) => T(c, q[0], q[1], 0, k === 4 ? sm(f / 0.2) : 1, () => ball(0, 0, '#2f78d8'))); T(c, m[0], m[1], 0, 1 - sm((f - 0.92) / 0.08), () => ball(0, 0, '#2f78d8')); for (let i = 0; i < 9; i++) { const x = 420 + i * 92 + f * 92; if (x < 1230) ball(x, 924 + (x - 300) * 0.029, '#2f78d8'); } GR(c, 0.06);
};

export const Z0127MarbleAdder: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
