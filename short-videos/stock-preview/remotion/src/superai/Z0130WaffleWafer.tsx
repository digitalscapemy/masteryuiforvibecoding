import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Wafel berpetak disiram sirap: sirap mengisi petak seperti data. Teknik: ilustrasi makanan. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#a9dcd6', '#8fccc6'); for (let i = 0; i < 20; i++) for (let j = 0; j < 12; j++) if ((i + j) % 2) c.fillStyle = '#ffffff1f', c.fillRect(i * 100, j * 100, 100, 100); const X = 740, Y = 540; C(c, X + 16, Y + 26, 512, '#3f7f7a55'); C(c, X, Y, 506, '#fffdf8'); C(c, X, Y, 462, '#f2ece0'); C(c, X, Y, 452, '#fffdf8'); C(c, X + 8, Y + 14, 396, '#c9b99a66'); S(c, A(40, (i) => { const a = (i / 40) * TAU, r = 388 + 7 * Math.sin(i * 2.7); return [X + Math.cos(a) * r, Y + Math.sin(a) * r]; }), RG(c, X - 100, Y - 120, 560, '#f6c06a', '#e39a3e', '#b86a22'), '#a85c1c', 7); const Z = 74, CE: number[][] = []; for (let j = -5; j < 5; j++) for (let i = -5; i < 5; i++) { const x = i * Z + 37, y = j * Z + 37; if (Math.hypot(Math.abs(x) + 26, Math.abs(y) + 26) < 380) CE.push([x, y]); }
  const ord = (x: number, y: number) => { const a = Math.atan2(y, x) / TAU + 0.5; return Math.hypot(x, y) / 340 + a * 0.16; }; const u = fr(t + 0.3), g = u < 0.62 ? sm(u / 0.62) * 1.45 : u < 0.86 ? 1.45 : 1.45 * (1 - sm((u - 0.86) / 0.14)); for (const [x, y] of CE) { const px = X + x, py = Y + y, f = cl((g - ord(x, y)) / 0.13); R(c, px - 27, py - 27, 54, 54, 10, '#a85c1c'); R(c, px - 24, py - 20, 50, 48, 8, LG(c, 0, py - 24, 0, py + 28, '#b86a22', '#d98a34')); if (f > 0) { c.save(); c.beginPath(); c.roundRect(px - 25, py - 24, 51, 50, 8); c.clip(); const r = 42 * f; S(c, A(9, (k) => { const a = (k / 9) * TAU; return [px + Math.cos(a) * r * (1 + 0.1 * Math.sin(k * 3)), py + Math.sin(a) * r]; }), '#8a3f0c'); S(c, A(9, (k) => { const a = (k / 9) * TAU; return [px - 2 + Math.cos(a) * r * 0.9, py - 3 + Math.sin(a) * r * 0.9]; }), '#c86a14'); c.restore(); if (f > 0.5) { c.globalAlpha = (f - 0.5) * 2; c.beginPath(); c.roundRect(px - 18, py - 17, 24 + 3 * wave(t, 2, x / 300), 9, 4); c.fillStyle = '#ffe2a0'; c.fill(); C(c, px + 15, py - 12, 4, '#ffe2a0'); c.globalAlpha = 1; } } } for (let i = -5; i < 6; i++) { const q = i * Z, h = Math.sqrt(Math.max(0, 372 ** 2 - q * q)); L(c, [[X + q - 2, Y - h], [X + q - 2, Y + h]], '#ffd48a66', 6); L(c, [[X - h, Y + q - 2], [X + h, Y + q - 2]], '#ffd48a66', 6); }
  T(c, X + 6, Y - 4, 0.3, 1, () => { const m = 0.5 + 0.5 * sm(g); S(c, A(12, (i) => { const a = (i / 12) * TAU, r = 66 * m * (1 + 0.1 * Math.sin(i * 2.3)); return [Math.cos(a) * r * 1.2, 10 + Math.sin(a) * r]; }), '#fff0b0cc'); R(c, -46, -36, 92, 78, 12, '#f0cf6a'); R(c, -46, -44, 92, 76, 12, '#fff3b8'); R(c, -34, -36, 50, 12, 6, '#ffffff'); }); if (u < 0.62) { const a = u * 15, r = 30 + 260 * (u / 0.62), px = X + Math.cos(a) * r, py = Y + Math.sin(a) * r, al = Math.min(1, u * 20, (0.62 - u) * 20); c.globalAlpha = al; L(c, [[px + 6, py + 8], [px + 240, py - 330]], '#00000018', 26); L(c, [[px, py], [px + 226, py - 350]], '#a8500e', 20); L(c, [[px, py], [px + 226, py - 350]], '#e08a24', 11); L(c, [[px - 3, py - 3], [px + 222, py - 353]], '#ffe2a0', 3); C(c, px, py, 21 + 3 * wave(t, 20), '#c86a14'); c.globalAlpha = 1; } for (const [x, y] of [[1290, 300], [1370, 360], [1300, 390], [1420, 270]]) { C(c, x + 8, y + 12, 40, '#3f7f7a55'); C(c, x, y, 40, RG(c, x - 12, y - 14, 60, '#8fa8f0', '#4a5cc0', '#232a70')); P(c, A(10, (i) => { const r = i % 2 ? 7 : 16, a = i * 0.628; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }), '#1c2258'); } for (const [x, y, a] of [[1360, 790, 0.3], [1410, 850, 1]] as const) T(c, x, y, a + 0.05 * wave(t, 1), 1, () => { Q(c, 'M0 0C30 -50 100 -60 150 0C100 50 30 46 0 0Z', '#4f9f5a'); L(c, [[6, 0], [136, 0]], '#bfe6b0', 4); }); GR(c, 0.06);
};

export const Z0130WaffleWafer: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
