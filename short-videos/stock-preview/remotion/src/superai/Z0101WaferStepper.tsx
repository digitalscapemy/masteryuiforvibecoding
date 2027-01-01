import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Mesin litografi mendedah wafer petak demi petak: pentas melangkah, pancaran turun. Teknik: isometrik. */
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
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const B = (c: Ctx, x: number, y: number, z: number, w: number, d: number, h: number, k: Paint[]) => { P(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[1]); P(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], k[2]); P(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[0]); };
const OX = 1120, OY = 600, FD = (() => { const o: number[][] = []; for (let j = -4; j <= 4; j++) { const r: number[][] = []; for (let i = -4; i <= 4; i++) if (Math.hypot(Math.abs(i) * 44 + 16, Math.abs(j) * 44 + 16) < 205) r.push([i * 44, j * 44]); if (j % 2) r.reverse(); o.push(...r); } return o; })();

const draw = (c: Ctx, t: number) => {
  BG(c, '#ffdf7a', '#ffcf55', '#f5b93a'); for (let i = -14; i < 15; i++) { L(c, [I(i * 110, -1700, -150), I(i * 110, 1700, -150)], '#ffffff55', 2.5); L(c, [I(-1700, i * 110, -150), I(1700, i * 110, -150)], '#ffffff55', 2.5); } P(c, [I(-380, -330, -150), I(480, -330, -150), I(480, 430, -150), I(-380, 430, -150)], '#b8801c44');
  c.save(); c.translate(134, 128); c.scale(0.86, 0.86); const n = FD.length, s = fr(t) * (n + 7), k = Math.min(n - 1, Math.floor(s)), lst = k === n - 1, f = lst ? (s - k) / 8 : s - k, nx = FD[(k + 1) % n], pv = FD[k], e = lst ? sm((f - 0.08) / 0.9) : sm((f - 0.55) / 0.45), px = mx(pv[0], nx[0], e), py = mx(pv[1], nx[1], e), on = lst ? Math.max(0, Math.sin(Math.min(1, f * 16) * Math.PI)) : f < 0.5 ? Math.sin((f / 0.5) * Math.PI) : 0; const WH = ['#fffdf4', '#d9d3c4', '#b8b09e'], DK = ['#5a6270', '#3c434f', '#2b313b'];
  B(c, -340, -290, -150, 680, 640, 90, WH); B(c, -310, -260, -60, 620, 580, 18, DK); for (const y of [-190, 210]) B(c, -290, y, -42, 580, 26, 14, ['#c9ced8', '#8f96a4', '#70778a']); B(c, -215 - px, -230, -28, 430, 500, 14, WH); const wx = -px, wy = -py, el = (r: number, z: number) => A(60, (i) => I(wx + Math.cos((i / 60) * TAU) * r, wy + 20 + Math.sin((i / 60) * TAU) * r, z)); B(c, wx - 226, wy - 206, -14, 452, 452, 14, DK); P(c, el(212, 4), '#6f5aa8'); P(c, el(212, 10), LG(c, 820, 400, 1400, 800, '#e6dcff', '#b9a0e8', '#8fc4e8', '#c8b4f0'), '#ffffff', 3);
  FD.forEach((q, i) => { const x = wx + q[0], y = wy + 20 + q[1], r = 19, done = i < k || (i === k && f > (lst ? 0.03 : 0.25)), a = [I(x - r, y - r, 11), I(x + r, y - r, 11), I(x + r, y + r, 11), I(x - r, y + r, 11)], fade = Math.min(1, (n + 7 - s) / 4); P(c, a, done ? M('#a890dc', '#4a3a9a', fade) : '#a890dc', '#ffffff66', 1.5); if (done) { c.globalAlpha = fade; for (const o of [-9, 0, 9]) L(c, [I(x - 13, y + o, 11), I(x + 13, y + o, 11)], '#9fd8ff', 1.8); c.globalAlpha = 1; } });
  const t0 = I(0, 20, 11), t1 = I(0, 20, 190); P(c, [I(-19, 1, 11), I(19, 1, 11), I(19, 39, 11), I(-19, 39, 11)], `rgba(255,255,255,${on})`); c.globalAlpha = 0.25 + 0.75 * on; P(c, [[t1[0] - 62, t1[1]], [t1[0] + 62, t1[1]], I(19, 1, 11), [t0[0], t0[1] + 19], I(-19, 39, 11)], LG(c, 0, t1[1], 0, t0[1], '#7a4cff66', '#5a7cff22')); c.globalAlpha = 1; G(c, t0[0], t0[1], 130, '#a88cff', 0.9 * on);
  for (const [x, y] of [[-290, -250], [250, -250], [-290, 290]]) B(c, x, y, -42, 40, 40, 330, WH); B(c, -290, -250, 288, 580, 40, 46, WH); B(c, -290, -250, 288, 40, 580, 46, WH); for (let i = 0; i < 4; i++) { const q = I(0, 20, 190 + i * 34), r = [66, 84, 70, 92][i]; R(c, q[0] - r, q[1] - 30, r * 2, 34, 4, LG(c, q[0] - r, 0, q[0] + r, 0, '#6f7788', '#f2f5fa', '#555d6c')); E(c, q[0], q[1] - 30, r, r * 0.36, 0, '#dfe4ee', '#555d6c', 2); } B(c, -290, 0, 288, 580, 40, 40, ['#e8e2d4', '#c9c2b2', '#a8a08e']); const c0 = I(0, 20, 334); E(c, c0[0], c0[1] - 8, 92, 50, 0, RG(c, c0[0], c0[1] - 8, 92, M('#8f7cff', '#ffffff', on), '#5a3cff', '#2b1f6a')); B(c, 250, 290, -42, 40, 40, 330, WH); B(c, 250, -210, 288, 40, 540, 46, WH); B(c, -290, 290, 288, 580, 40, 46, WH); c.restore(); for (let i = 0; i < 3; i++) { const q = I(330, 120 + i * 60, 300); C(c, q[0] * 0.86 + 134, q[1] * 0.86 + 128 + 24, 10, M('#7a8090', ['#5fe08a', '#ff8f4a', '#5fb8ff'][i], os(t, 3, i / 3))); }
};

export const Z0101WaferStepper: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
