import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Geganti elektromekanikal membuat logik: angker tertarik, sentuhan tertutup. Teknik: flat mekanikal. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f4ead2'); R(c, 0, 250, W, 620, 0, '#8fb3a0'); R(c, 0, 250, W, 14, 0, '#6d9480'); R(c, 0, 856, W, 14, 0, '#6d9480'); for (let i = 0; i < 26; i++) for (let j = 0; j < 8; j++) C(c, 30 + i * 76, 300 + j * 76, 6, '#7ba28e'); const N = 6, st = (i: number) => { const u = fr(t * 2 - i / 6); return sm(u / 0.035) * (1 - sm((u - 0.5) / 0.035)); }; for (let i = 0; i < N; i++) { const x = 60 + i * 304, s = st(i), nx = x + 304; L(c, [[x + 130, 840], [x + 130, 960], [nx + 60, 960], [nx + 60, 840]], '#3a4a44', 13); L(c, [[x + 130, 840], [x + 130, 960], [nx + 60, 960], [nx + 60, 840]], M('#8a9a92', '#ff8f3c', s), 8); const q = [[x + 130, 840], [x + 130, 960], [nx + 60, 960], [nx + 60, 840]]; for (let k = 0; k < 5; k++) { const m = DP(q, fr(k / 5 + t * 6)); C(c, m[0], m[1], 9 * s, '#fff3c8'); } }
  for (let i = 0; i < N; i++) { const x = 60 + i * 304, s = st(i), X = x + 110; E(c, X + 6, 846, 128, 12, 0, '#4a6a5a55'); R(c, x - 6, 800, 240, 40, 8, '#33443e'); P(c, [[x, 800], [x + 30, 800], [x + 30, 412], [x, 412]], '#c9ced0', '#33443e', 5); R(c, x + 62, 520, 112, 280, 10, '#33443e'); for (let k = 0; k < 15; k++) R(c, x + 54, 536 + k * 17, 128, 14, 7, M(k % 2 ? '#c9743a' : '#e0924e', '#ffc46a', s * (0.45 + 0.3 * os(t, 8, k * 0.06)))); R(c, x + 48, 506, 140, 22, 6, '#f4ead2', '#33443e', 5); R(c, x + 48, 792, 140, 16, 6, '#f4ead2', '#33443e', 5); R(c, x + 98, 480, 40, 30, 4, '#8f9a9e', '#33443e', 5); if (s > 0.5) for (let k = 0; k < 2; k++) { const u = fr(t * 4 + k / 2); c.beginPath(); c.ellipse(X + 8, 650, 84 + u * 46, 130 + u * 60, 0, 0, TAU); c.strokeStyle = `rgba(255,240,200,${0.55 * (1 - u)})`; c.lineWidth = 5; c.stroke(); } T(c, x + 15, 424, mx(-0.15, 0.085, s), 1, () => { R(c, -16, -12, 224, 24, 6, '#dfe3e4', '#33443e', 5); R(c, 190, -66, 15, 66, 4, '#e0924e', '#33443e', 4); C(c, 197, -68, 13, '#ffd98a', '#33443e', 4); }); C(c, x + 15, 424, 13, '#33443e'); const sp = 430, cy = mx(372, 424, s) - 10; L(c, A(13, (k) => [x - 2 + (k % 2 ? 13 : -13), 436 + k * ((sp - 300 + (1 - s) * 22) / 13)]), '#33443e', 4); void cy; const tx = x + 232; R(c, tx - 20, 262, 15, 64, 3, '#e0924e', '#33443e', 4); R(c, tx - 20, 440, 15, 200, 3, '#e0924e', '#33443e', 4); C(c, tx - 13, 326, 13, '#ffd98a', '#33443e', 4); C(c, tx - 13, 440, 13, '#ffd98a', '#33443e', 4); const im = Math.exp(-(((fr(t * 2 - i / 6) - 0.04) / 0.02) ** 2)); if (im > 0.05) P(c, A(12, (k) => { const r = (k % 2 ? 14 : 42) * im, a = k * 0.5236; return [tx - 13 + Math.cos(a) * r, 428 + Math.sin(a) * r]; }), '#fff3c8', '#ff8f3c', 3); C(c, X + 8, 200, 34, M('#d8ccb0', '#ff8f3c', s), '#33443e', 6); if (s > 0.3) for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; L(c, [[X + 8 + Math.cos(a) * 48, 200 + Math.sin(a) * 48], [X + 8 + Math.cos(a) * (48 + 18 * s), 200 + Math.sin(a) * (48 + 18 * s)]], '#ff8f3c', 7); } } GR(c, 0.07);
};

export const Z0115RelayClicks: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
