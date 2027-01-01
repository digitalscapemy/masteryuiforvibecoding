import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mesin menjalin kabel kuasa: gelendong menari berselang, jalinan naik. Teknik: flat mekanikal. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#e4e6ea', '#d4d8de'); const X = 760, Y = 540, N = 16, RR = 372, AM = 44, K = '#2a303c'; for (let i = 0; i < 20; i++) for (let j = 0; j < 12; j++) C(c, i * 100 + (j % 2) * 50, j * 96 + 10, 4, '#c0c6ce'); C(c, X + 12, Y + 18, 486, '#00000018'); C(c, X, Y, 484, '#f6f7f9', K, 8); C(c, X, Y, 452, '#c9ced6', K, 5); for (let k = 0; k < 24; k++) { const a = (k / 24) * TAU; C(c, X + Math.cos(a) * 468, Y + Math.sin(a) * 468, 6, K); } const pr = (a: number, d: number) => RR + d * AM * Math.cos((N / 2) * a); for (const d of [-1, 1]) { const tr = A(361, (i) => { const a = (i / 360) * TAU; return [X + Math.cos(a) * pr(a, d), Y + Math.sin(a) * pr(a, d)]; }); L(c, tr, K, 24); } for (const d of [-1, 1]) { const tr = A(361, (i) => { const a = (i / 360) * TAU; return [X + Math.cos(a) * pr(a, d), Y + Math.sin(a) * pr(a, d)]; }); L(c, tr, '#8f98a6', 15); } for (let k = 0; k < N; k++) { const a = ((k + 0) / N) * TAU; T(c, X + Math.cos(a) * RR, Y + Math.sin(a) * RR, (k % 2 ? -1 : 1) * TAU * t * 2 + a, 1, () => { C(c, 0, 0, 27, '#dfe3e9', K, 4); for (let m = 0; m < 4; m++) L(c, [[0, 0], [Math.cos(m * 1.5708) * 23, Math.sin(m * 1.5708) * 23]], K, 5); C(c, 0, 0, 7, K); }); } C(c, X, Y, 272, '#f6f7f9', K, 6); C(c, X, Y, 236, '#e4e8ee', '#aab2be', 4); const CO = ['#e8483a', '#f5b82a', '#2f7fd8', '#3fb08a']; const sp: [number, number, string, number, number][] = []; for (let k = 0; k < N; k++) { const d = k % 2 ? 1 : -1, i = Math.floor(k / 2), a = (i / 8) * TAU + d * t * TAU / 4 * 1 + (d > 0 ? 0 : TAU / 16) * 1; const kk = d > 0 ? CO[i % 2] : CO[2 + (i % 2)]; sp.push([a, pr(a, d > 0 ? 1 : 1) , kk, d, i]); }
  const over = (s: typeof sp[0]) => Math.cos(8 * s[0] + (s[3] > 0 ? 0 : Math.PI)); const pass = (s: typeof sp[0]) => { const [a, , k, d] = s, r = RR + AM * Math.cos(8 * a) * (d > 0 ? 1 : 1), x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r, tg = a + d * 1.15, ex = X + Math.cos(tg) * 66, ey = Y + Math.sin(tg) * 66; L(c, [[x + 5, y + 8], [ex + 4, ey + 6]], '#00000022', 12); L(c, [[x, y], [ex, ey]], K, 14); L(c, [[x, y], [ex, ey]], k, 9); }; for (const s of sp) if (s[3] < 0) pass(s); for (const s of sp) if (s[3] > 0) pass(s); void over; for (const s of sp) { const [a, , k] = s, r = RR + AM * Math.cos(8 * a), x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r; C(c, x + 7, y + 10, 36, '#00000026'); T(c, x, y, -a * 6, 1, () => { C(c, 0, 0, 36, '#ffffff', K, 5); C(c, 0, 0, 28, k); for (let m = 0; m < 3; m++) C(c, 0, 0, 25 - m * 5, undefined, '#00000022', 2); C(c, 0, 0, 11, '#ffffff', K, 4); L(c, [[-11, 0], [11, 0]], K, 4); }); } C(c, X, Y, 96, '#2a303c'); for (let r = 5; r >= 0; r--) { const rr = 26 + r * 12; for (let m = 0; m < 16; m++) { const d = m % 2 ? 1 : -1, a = (Math.floor(m / 2) / 8) * TAU + d * (t * TAU / 4) + (d > 0 ? 0 : TAU / 16) + d * 1.15 + d * (5 - r) * 0.24; T(c, X + Math.cos(a) * rr, Y + Math.sin(a) * rr, a + Math.PI / 2 + d * 0.6, 1, () => R(c, -rr * 0.24, -5, rr * 0.48, 10, 5, d > 0 ? CO[Math.floor(m / 2) % 2] : CO[2 + (Math.floor(m / 2) % 2)], '#2a303c', 2)); } } C(c, X, Y, 22, '#d9803a', K, 4); for (let k = 0; k < 7; k++) { const a = (k / 6) * TAU, r = k === 6 ? 0 : 11; C(c, X + Math.cos(a) * r, Y + Math.sin(a) * r, 5, '#ffc890', '#a8561a', 1.5); } { const g = os(t, 4); R(c, 1500, 820, 250, 110, 16, '#f6f7f9', K, 7); for (let i = 0; i < 3; i++) C(c, 1548 + i * 76, 875, 22, M('#c9ced6', CO[i], Math.pow(os(t, 2, -i / 3), 2)), K, 5); void g; } GR(c, 0.05);
};

export const Z0180CableBraider: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
