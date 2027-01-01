import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dewan turbin gaya deco: pemutar berputar, sinar menyapu. Teknik: art deco. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  const GD = '#d9b45a', G1 = '#f8e4a8', DK = '#06231e'; BG(c, '#0a3a32', '#0f4a3e', '#06231e'); const X = W / 2; for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.3 + 0.11 * wave(t, 1, i * 0.05), w = 0.05; P(c, [[X, 780], [X + Math.cos(a - w) * 1500, 780 + Math.sin(a - w) * 1500], [X + Math.cos(a + w) * 1500, 780 + Math.sin(a + w) * 1500]], LG(c, X, 780, X + Math.cos(a) * 1000, 780 + Math.sin(a) * 1000, '#f8e4a855', '#f8e4a808')); } for (const d of [-1, 1]) for (let i = 0; i < 4; i++) { const x = X + d * (560 + i * 130), h = 760 - i * 90, y = 900 - h; R(c, x - 46, y, 92, h, 0, LG(c, x - 46, 0, x + 46, 0, '#0c4438', '#1a6a58', '#0a3a30'), GD, 4); for (let k = -1; k <= 1; k++) L(c, [[x + k * 22, y + 70], [x + k * 22, 860]], GD + '99', 4); for (let m = 0; m < 3; m++) R(c, x - 58 + m * 9, y - 14 - m * 15, 116 - m * 18, 15, 0, m % 2 ? '#1a6a58' : GD, DK, 2); for (let m = 0; m < 5; m++) { const a = Math.PI + (m + 0.5) * (Math.PI / 5); L(c, [[x, y + 54], [x + Math.cos(a) * 38, y + 54 + Math.sin(a) * 38]], G1, 4); } const g = os(t, 2, i / 4); R(c, x - 13, y + 110, 26, 84, 13, M('#8a6a2a', '#fff6d0', g), GD, 4); G(c, x, y + 152, 120, '#ffe9a8', 0.45 * g); } R(c, 0, 900, W, 200, 0, LG(c, 0, 900, 0, H, '#0f4a3e', '#041a16')); L(c, [[0, 900], [W, 900]], GD, 8); L(c, [[0, 916], [W, 916]], GD, 3); for (let i = -12; i <= 12; i++) L(c, [[X + i * 90, 922], [X + i * 190, H]], GD + '66', 3); for (const y of [956, 1008]) L(c, [[0, y], [W, y]], GD + '44', 3); for (let m = 0; m < 4; m++) R(c, X - 430 + m * 34, 880 - m * 34, 860 - m * 68, 36, 0, m % 2 ? '#1a6a58' : '#0c3f34', GD, 4); const Y = 560; C(c, X, Y, 352, DK, GD, 10); C(c, X, Y, 330, '#0f4a3e', GD, 4); for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU, on = Math.pow(0.5 + 0.5 * Math.cos(a * 2 - TAU * t * 2), 4); T(c, X + Math.cos(a) * 308, Y + Math.sin(a) * 308, a + Math.PI / 2, 1, () => P(c, [[-15, 16], [15, 16], [0, -17]], M('#a8843a', '#fff6d0', on), DK, 2)); } C(c, X, Y, 282, DK, GD, 6); T(c, X, Y, TAU * t, 1, () => { for (let k = 0; k < 20; k++) { c.save(); c.rotate((k * TAU) / 20); Q(c, 'M-8 -64C-30 -140 -22 -220 22 -268C44 -262 52 -250 50 -244C20 -200 14 -130 24 -62Z', LG(c, -20, -260, 40, -60, k % 2 ? '#f8e4a8' : '#e0bc62', '#a8802e', '#6a4c18'), DK, 3); c.restore(); } }); C(c, X, Y, 92, LG(c, X - 80, Y - 80, X + 80, Y + 80, '#fff3c8', '#c99a3a', '#7a5818'), DK, 5); T(c, X, Y, TAU * t, 1, () => { for (let k = 0; k < 12; k++) { c.save(); c.rotate((k * TAU) / 12); P(c, [[-9, -40], [9, -40], [0, -84]], '#0f4a3e'); c.restore(); } C(c, 0, 0, 36, '#0f4a3e', G1, 5); C(c, 0, 0, 16, G1); }); c.beginPath(); c.arc(X, Y, 316, -2.4, -1.2); c.strokeStyle = '#ffffff22'; c.lineWidth = 50; c.stroke(); for (const d of [-1, 1]) { R(c, X + d * 400 - 30, 590, 60, 300, 0, '#0c3f34', GD, 4); for (let k = 0; k < 5; k++) R(c, X + d * 400 - 20, 610 + k * 54, 40, 34, 4, M('#1a6a58', '#f8e4a8', Math.pow(os(t, 3, k / 5), 3)), GD, 3); } GR(c, 0.08);
};

export const Z0194DecoTurbineHall: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
