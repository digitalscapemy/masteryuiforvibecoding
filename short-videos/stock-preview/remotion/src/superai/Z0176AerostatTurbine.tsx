import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Belon bercincin dengan turbin di langit: turbin berputar, awan lalu, tali tegang. Teknik: kolaj kertas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#5f9fd0', '#9cc8e4', '#d9ecf2'); const sh = (f: () => void, b = 16) => { c.save(); c.shadowColor = 'rgba(30,50,80,0.35)'; c.shadowBlur = b; c.shadowOffsetX = 9; c.shadowOffsetY = 12; f(); c.restore(); }; for (let i = 0; i < 120; i++) { const x = (i * 263) % W, y = (i * 167) % H; L(c, [[x, y], [x + 16 * Math.cos(i), y + 16 * Math.sin(i)]], '#ffffff22', 2); } sh(() => C(c, 1560, 250, 120, '#ffd88a')); C(c, 1560, 250, 84, '#ffe9b8'); const cloud = (x: number, y: number, s: number, k: string) => sh(() => { c.beginPath(); for (const [a, b, r] of [[-130, 0, 60], [-60, -44, 80], [40, -60, 94], [130, -14, 70], [0, 6, 84]]) { c.moveTo(x + a * s + r * s, y + b * s); c.arc(x + a * s, y + b * s, r * s, 0, TAU); } c.rect(x - 170 * s, y - 6 * s, 340 * s, 72 * s); c.fillStyle = k; c.fill(); }); for (let i = 0; i < 4; i++) { const u = fr(i / 4 + t); cloud(-340 + u * 2600, [330, 560, 180, 660][i], [0.7, 0.9, 0.6, 1][i], ['#e9f3f6', '#f6f9f8', '#dcebf2', '#ffffff'][i]); }
  const BX = 700, BY = 420 + 20 * wave(t, 1), sw = 0.035 * wave(t, 1, 0.25), base = [330, 1010]; for (const d of [-1, 0, 1]) { const a = [BX + d * 90 - 20, BY + 250 - Math.abs(d) * 20]; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(BX - 130 + d * 18, BY + 400, base[0], base[1] - 60); c.strokeStyle = '#3a2c2c'; c.lineWidth = d ? 3 : 6; c.stroke(); } for (let k = 0; k < 5; k++) { const u = fr(t * 2 + k / 5), v = 1 - u, x = v * v * (BX - 20) + 2 * u * v * (BX - 130) + u * u * base[0], y = v * v * (BY + 250) + 2 * u * v * (BY + 400) + u * u * (base[1] - 60); sh(() => T(c, x, y, 0.3, Math.sin(u * Math.PI), () => Q(c, 'M6 -24L-14 4H0L-6 24L14 -6H0Z', '#ffd23f')), 6); }
  T(c, BX, BY, sw, 1, () => { const tail = [[-1, 0], [1, 0]]; void tail; sh(() => { for (const a of [-2.5, -0.64, 0.64, 2.5]) { const x = Math.cos(a) * 232, y = Math.sin(a) * 232; P(c, [[x * 0.94, y * 0.94], [x * 1.42 + 50, y * 1.3], [x * 1.42 + 84, y * 1.16], [x * 1.05 + 30, y * 0.8]], '#c8392c'); } }); sh(() => { c.beginPath(); c.arc(0, 0, 268, 0, TAU); c.arc(0, 0, 176, 0, TAU, true); c.fillStyle = '#f9f4ea'; c.fill(); }, 24); for (let k = 0; k < 16; k += 2) { const a = (k / 16) * TAU, b = ((k + 1) / 16) * TAU; c.beginPath(); c.arc(0, 0, 268, a, b); c.arc(0, 0, 176, b, a, true); c.closePath(); c.fillStyle = '#d9483a'; c.fill(); } for (let k = 0; k < 4; k++) C(c, 0, 0, 190 + k * 22, undefined, '#00000012', 7); c.beginPath(); c.arc(0, 0, 252, 3.5, 4.9); c.strokeStyle = '#ffffff99'; c.lineWidth = 12; c.stroke(); C(c, 0, 0, 176, '#3f74a833'); for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU + 0.5; L(c, [[0, 0], [Math.cos(a) * 176, Math.sin(a) * 176]], '#3a4a5c', 8); } for (let k = 0; k < 3; k++) T(c, 0, 0, TAU * (t * 5 + k / 3), 1, () => sh(() => Q(c, 'M0 8C26 -10 34 -60 8 -164C-10 -160 -20 -60 -8 0Z', '#2f4f78'), 10)); sh(() => C(c, 0, 0, 30, '#ffd23f')); C(c, 0, 0, 13, '#d9483a'); });
  sh(() => S(c, [[-300, 960], [100, 900], [520, 960], [1000, 910], [1500, 970], [2200, 900], [2200, 1500], [-300, 1500]], '#7fae7a')); sh(() => S(c, [[-300, 1030], [300, 990], [900, 1036], [1600, 990], [2200, 1030], [2200, 1500], [-300, 1500]], '#4f8a66')); sh(() => R(c, base[0] - 74, base[1] - 56, 148, 74, 6, '#f9f4ea')); R(c, base[0] - 54, base[1] - 38, 40, 40, 4, '#2f4f78'); T(c, base[0] + 30, base[1] - 18, TAU * t * 2, 1, () => { C(c, 0, 0, 24, '#2f4f78'); L(c, [[-20, 0], [20, 0]], '#f9f4ea', 6); L(c, [[0, -20], [0, 20]], '#f9f4ea', 6); }); for (const [x, y, s] of [[960, 1000, 1], [1060, 1020, 0.7], [1740, 990, 1.1], [1840, 1010, 0.8]]) sh(() => { P(c, [[x - 46 * s, y], [x + 46 * s, y], [x, y - 120 * s]], '#2f6a50'); P(c, [[x - 36 * s, y - 50 * s], [x + 36 * s, y - 50 * s], [x, y - 150 * s]], '#3f7a5a'); }, 8); for (let i = 0; i < 2; i++) { const u = fr(t + i * 0.5); cloud(-380 + u * 2700, 850 + i * 60, 0.8, '#ffffffee'); } GR(c, 0.16);
};

export const Z0176AerostatTurbine: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
