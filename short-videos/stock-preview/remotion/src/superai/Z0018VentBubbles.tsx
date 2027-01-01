import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Corong air panas dasar laut: kepulan dan buih bercorak naik. Teknik: papercut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const sea = (c: Ctx, y: number, a: number, f: number, k: string, s: number) => { const p = [[-20, H + 20], ...A(60, (i) => [i * 34 - 20, y + Math.sin(i * f + s) * a + Math.sin(i * f * 2.3 + s * 2) * a * 0.4]), [W + 40, H + 20]]; P(c, p.map((q) => [q[0], q[1] - 12]), '#00102a33'); P(c, p, k); };
const chim = (x: number, y: number, h: number, w: number, s: number) => { const r = mulberry32(s), l: number[][] = [], q: number[][] = []; for (let i = 0; i <= 9; i++) { const u = i / 9, k = w * (1 - u * 0.58); l.push([x - k * (0.9 + r() * 0.3), y - h * u]); q.unshift([x + k * (0.9 + r() * 0.3), y - h * u]); } return [...l, ...q]; };
const plume = (c: Ctx, x: number, y: number, w: number, k: string, t: number, s: number) => { const L1: number[][] = [], R1: number[][] = []; for (let i = 0; i <= 26; i++) { const u = i / 26, m = Math.sin(u * 7 - TAU * (t * 2) + s) * 46 * u + 90 * u * u, d = w * (0.45 + u * 2.1) * (1 + 0.24 * Math.sin(u * 15 - TAU * t * 3 + s)); L1.push([x + m - d, y - u * (y + 60)]); R1.unshift([x + m + d, y - u * (y + 60)]); } P(c, [...L1, ...R1], k); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#123f6e', '#0e3059', '#0b2247'); G(c, 700, 820, 900, '#2f78a8', 0.6); sea(c, 640, 46, 0.22, '#15406c', 1); sea(c, 760, 52, 0.3, '#113458', 3);
  const V = [[560, 960, 430, 84, 5, '#f58a3c'], [840, 990, 300, 70, 8, '#ffb25a'], [300, 1000, 260, 66, 11, '#ef6a3a']] as const;
  V.forEach((v, i) => { const y = v[1] - v[2] + 12; plume(c, v[0], y, v[3] * 0.5, '#0a1c3c55', t, i * 2 + 0.3); plume(c, v[0], y, v[3] * 0.42, '#7fb8cc', t, i * 2); plume(c, v[0] + 6, y, v[3] * 0.27, '#bfe2e0', t, i * 2 + 0.5); plume(c, v[0] + 8, y, v[3] * 0.13, '#fff3dc', t, i * 2 + 0.9); });
  V.forEach((v, i) => { const p = chim(v[0], v[1], v[2], v[3], v[4]); P(c, p.map((q) => [q[0] + 14, q[1] + 10]), '#04102888'); P(c, p, '#7b3b35'); P(c, chim(v[0] - 10, v[1], v[2] * 0.97, v[3] * 0.72, v[4] + 1), '#a5513c'); P(c, chim(v[0] - 20, v[1], v[2] * 0.9, v[3] * 0.4, v[4] + 2), v[5]); E(c, v[0], v[1] - v[2], v[3] * 0.5, 13, 0, '#fff0c9'); G(c, v[0], v[1] - v[2], 150, '#ffcf7a', 0.5 + 0.2 * wave(t, 3, i / 3)); });
  sea(c, 930, 34, 0.35, '#0d2a4c', 5);
  for (let i = 0; i < 26; i++) { const x = 930 + i * 21 + (i % 3) * 7, h = 90 + (i * 47) % 110, a = 9 * wave(t, 2, i * 0.09); L(c, [[x, 1010], [x + a * 0.5, 1010 - h / 2], [x + a, 1010 - h]], '#f3e6d0', 11); E(c, x + a, 1010 - h - 12, 12, 21, a * 0.02, '#e8492f'); }
  sea(c, 1010, 26, 0.5, '#091d38', 8);
  for (let i = 0; i < 40; i++) { const v = V[i % 3], u = fr(t * (1 + (i % 2)) + i * 0.618), r = (12 + (i * 29) % 40) * Math.min(1, u * 5) * Math.min(1, (1 - u) * 6), x = v[0] + Math.sin(u * 8 + i) * 70 + (i % 7 - 1) * 26 * u * 3, y = v[1] - v[2] - u * 660; C(c, x + 5, y + 7, r, '#04102855'); C(c, x, y, r, ['#ffe6c2', '#8fd0d8', '#f58a3c', '#ffffff'][i % 4]); if (i % 4 === 0) A(6, (k) => C(c, x + Math.cos(k * 1.047 + u * 4) * r * 0.58, y + Math.sin(k * 1.047 + u * 4) * r * 0.58, r * 0.13, '#e8492f')); else if (i % 4 === 1) C(c, x, y, r * 0.6, undefined, '#0e3059', r * 0.13); else if (i % 4 === 2) P(c, A(6, (k) => [x + Math.cos(k * 1.047) * r * 0.6, y + Math.sin(k * 1.047) * r * 0.6]), '#fff0c9'); else for (let k = -1; k < 2; k++) L(c, [[x - r * 0.5, y + k * r * 0.3], [x + r * 0.5, y + k * r * 0.3]], '#3a8bb0', r * 0.1); }
  GR(c, 0.09);
};

export const Z0018VentBubbles: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
