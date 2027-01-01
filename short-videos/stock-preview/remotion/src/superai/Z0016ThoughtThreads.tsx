import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Benang aliran lahir dari satu titik: benang beralun keluar seperti rambut cahaya. Teknik: garis generatif. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ra = mulberry32(83), TH = A(230, (i) => ({a: -1.25 + (i / 229) * 2.5, p: ra(), l: 0.72 + ra() * 0.35, k: ra(), w: 1 + ra() * 2.6}));

const draw = (c: Ctx, t: number) => {
  BG(c, '#f6efe0', '#efe4cd'); const X = 330, Y = 560;
  for (let i = 0; i < 5; i++) C(c, X, Y, 120 + i * 150 + 20 * wave(t, 1, i * 0.2), undefined, '#22315518', 2);
  TH.forEach((h, i) => {
    let x = X, y = Y, a = h.a * 1.5; const p = [[x, y]], n = 88;
    for (let j = 0; j < n; j++) { const u = j / n, f = Math.sin(x * 0.0042 + TAU * t + h.a) * 0.62 + Math.sin(y * 0.0061 - TAU * t + x * 0.0021) * 0.66 + 0.25 * Math.sin(x * 0.011 - TAU * 2 * t); a = a * 0.955 + (f * 1.05 * u + h.a * 0.3) * 0.085; const s = 19 * h.l; x += Math.cos(a) * s; y += Math.sin(a) * s; p.push([x, y]); }
    const k = h.k < 0.5 ? '#1d2c55' : h.k < 0.86 ? '#d1402f' : '#e8a13a'; c.globalAlpha = 0.62; L(c, p, k, h.w); c.globalAlpha = 1;
    for (let q = 0; q < 2; q++) { const u = fr(t * 2 + h.p + q / 2), m = Math.floor(u * (n - 1)), e = p[m]; if (i % 3 === 0) C(c, e[0], e[1], (3 + h.w * 1.7) * Math.sin(u * Math.PI), k); }
    const e = p[n]; C(c, e[0], e[1], 2 + h.w, k);
  });
  C(c, X, Y, 46 + 5 * wave(t, 2), '#d1402f'); C(c, X, Y, 24, '#f6efe0'); C(c, X, Y, 11 + 3 * wave(t, 2), '#1d2c55'); GR(c, 0.05);
};

export const Z0016ThoughtThreads: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
