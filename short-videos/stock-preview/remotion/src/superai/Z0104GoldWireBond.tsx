import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Dawai emas dijahit dari die ke kaki cip: kapilari naik turun melengkung dawai. Teknik: makro realistik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const NB1 = 9;

const draw = (c: Ctx, t: number) => {
  BG(c, '#12352c', '#1a4a3c', '#0c231d'); G(c, 1100, 250, 900, '#4fae8a', 0.35); for (let i = 0; i < 16; i++) C(c, (i * 331) % W, (i * 197) % 420, 40 + (i * 43) % 90, '#bff0d00c'); P(c, [[-20, 640], [W + 20, 560], [W + 20, H + 20], [-20, H + 20]], LG(c, 0, 560, 0, H, '#1f5a48', '#0f2f26')); const s = fr(t) * NB1, k = Math.floor(s), f = s - k, LX = (i: number) => 380 + i * 142, LY = (i: number) => 940 - i * 7, CX = (i: number) => 560 + i * 92, CY = (i: number) => 642 - i * 4;
  P(c, [[470, 610], [1400, 556], [1480, 690], [510, 752]], '#8f94a0'); P(c, [[510, 752], [1480, 690], [1480, 738], [510, 802]], '#4a4f5c'); P(c, [[486, 614], [1392, 562], [1462, 682], [520, 742]], LG(c, 480, 560, 1460, 740, '#3a4466', '#7a86b8', '#48527a')); for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) P(c, [[620 + i * 82, 604 + j * 26 - i * 4.6], [674 + i * 82, 601 + j * 26 - i * 4.6], [680 + i * 82, 617 + j * 26 - i * 4.6], [625 + i * 82, 620 + j * 26 - i * 4.6]], i % 2 ? '#9fb0e066' : '#c8b8f055');
  for (let i = 0; i < NB1; i++) { const x = LX(i), y = LY(i); P(c, [[x - 42, y - 20], [x + 42, y - 24], [x + 62, H + 20], [x - 52, H + 20]], LG(c, x - 50, 0, x + 60, 0, '#a87820', '#ffe28a', '#c9942e'), '#5a3d0c', 2); P(c, [[CX(i) + 20 - 20, CY(i) + 66], [CX(i) + 56, CY(i) + 64], [CX(i) + 62, CY(i) + 84], [CX(i) + 4, CY(i) + 87]], '#ffe9a8', '#8a6420', 2); } const wire = (i: number, q: number, al = 1) => { const a = [CX(i) + 30, CY(i) + 72], b = [LX(i), LY(i) + 6]; const p = A(30, (j) => { const u = (j / 29) * q, h = 250 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 0.9); return [mx(a[0], b[0], u), mx(a[1], b[1], u) - h]; }); c.globalAlpha = al * 0.35; L(c, p.map((z, j) => [z[0] + 10, mx(a[1], b[1], (j / 29) * q) + 4]), '#04120d', 8); c.globalAlpha = al; L(c, p, '#8a5f14', 10); L(c, p, '#ffcf4a', 7); L(c, p.map((z) => [z[0] - 1.5, z[1] - 1.5]), '#fff6c8', 2.4); E(c, a[0], a[1], 15, 10, 0, RG(c, a[0] - 4, a[1] - 4, 18, '#fff6c8', '#ffcf4a', '#a8741a')); c.globalAlpha = 1; return p[29]; };
  const fd = 1 - sm((fr(t) - 0.955) / 0.045); for (let i = 0; i < k; i++) { wire(i, 1, fd); E(c, LX(i), LY(i) + 8, 20, 9, 0, '#ffe28a'); } let tp: number[]; if (f < 0.16) { const e = sm(f / 0.16); const a = [CX(k) + 30, CY(k) + 72], from = k ? [LX(k - 1), LY(k - 1)] : [LX(NB1 - 1), LY(NB1 - 1)]; tp = [mx(from[0], a[0], e), mx(from[1], a[1], e) - 210 * Math.sin(e * Math.PI) - 4]; } else if (f < 0.28) { tp = [CX(k) + 30, CY(k) + 68]; G(c, tp[0], tp[1], 120, '#fff0a0', Math.sin(((f - 0.16) / 0.12) * Math.PI)); } else if (f < 0.86) { const e = sm((f - 0.28) / 0.58); const p = wire(k, Math.max(0.02, e)); tp = [p[0], p[1]]; } else { wire(k, 1); tp = [LX(k), LY(k)]; G(c, tp[0], tp[1], 130, '#fff0a0', Math.sin(((f - 0.86) / 0.14) * Math.PI)); }
  T(c, tp[0], tp[1], 0, 1, () => { L(c, [[0, 0], [0, -900]], '#ffcf4a', 4); P(c, [[-9, 0], [9, 0], [46, -190], [46, -330], [-46, -330], [-46, -190]], LG(c, -46, 0, 46, 0, '#8f9aa8', '#ffffff', '#c9d2de', '#6f7988'), '#3a424e', 3); R(c, -74, -460, 148, 140, 10, LG(c, -74, 0, 74, 0, '#3a424e', '#8f9aa8', '#2c333e'), '#1a1f27', 3); R(c, -52, -900, 104, 450, 0, LG(c, -52, 0, 52, 0, '#5a6472', '#c9d2de', '#434c59')); for (let i = 0; i < 4; i++) L(c, [[-30, -130 - i * 46], [-20, -130 - i * 46]], '#ffffff', 4); }); GR(c, 0.05);
};

export const Z0104GoldWireBond: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
