import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolam purba berisi gelembung membran: membran bercantum dan berputar. Teknik: cat air. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const r4 = mulberry32(44), CE = A(34, (i) => { const a = i * 2.4, d = 60 + Math.sqrt(i / 34) * 470; return {x: Math.cos(a) * d * 1.25, y: Math.sin(a) * d * 0.88, r: 34 + r4() * 62, p: r4(), k: Math.floor(r4() * 4), s: r4() < 0.5 ? 1 : -1}; });
const KO = ['#2f8f83', '#d99a3a', '#5aa86e', '#c9624a'];

const draw = (c: Ctx, t: number) => {
  BG(c, '#f3ead6'); const X = 690, Y = 545;
  for (let k = 0; k < 12; k++) S(c, A(26, (i) => { const a = (i / 26) * TAU, r = 1 + 0.05 * Math.sin(a * 3 + k) + 0.04 * Math.sin(a * 5 - k * 2) + 0.012 * wave(t, 1, i / 13 + k * 0.1); return [X + Math.cos(a) * (780 - k * 34) * r, Y + Math.sin(a) * (590 - k * 30) * r]; }), k < 3 ? '#c7a26a22' : k < 6 ? '#8fbfa433' : '#3f9c9422', k === 2 ? '#8a6a3a55' : undefined, 3);
  for (let i = 0; i < 9; i++) S(c, A(40, (j) => { const a = (j / 40) * TAU; const r = 90 + i * 52; return [X + Math.cos(a + TAU * t) * r * 1.25 * (1 + 0.05 * Math.sin(a * 2 + i)), Y + Math.sin(a + TAU * t) * r * 0.88 * (1 + 0.05 * Math.sin(a * 2 + i))]; }), undefined, '#1f6f7018', 5);
  CE.forEach((q, i) => {
    const a = TAU * 0, x = X + q.x + 34 * wave(t, 1, q.p) * 1.2, y = Y + q.y + 34 * wave(t, 1, q.p + 0.25) * q.s, r = q.r * (1 + 0.08 * wave(t, 2, q.p)), ring = (m: number, w: number) => A(16, (j) => { const b = (j / 16) * TAU + a; return [x + Math.cos(b) * r * m * (1 + w * Math.sin(b * 3 + TAU * (t * q.s + q.p))), y + Math.sin(b) * r * m * (1 + w * Math.sin(b * 2 + TAU * (t + q.p)))]; });
    S(c, ring(1.12, 0.1), KO[q.k] + '22'); S(c, ring(1, 0.1), KO[q.k] + '55', KO[q.k] + 'cc', 5); S(c, ring(0.84, 0.13), '#fff8e655'); S(c, ring(0.84, 0.13), undefined, KO[q.k] + '66', 2);
    for (let j = 0; j < 5; j++) { const b = j * 1.256 + TAU * t * q.s + i; C(c, x + Math.cos(b) * r * 0.45, y + Math.sin(b) * r * 0.45, 5 + (j * 3) % 7, KO[(q.k + j) % 4] + 'aa'); }
    C(c, x, y, r * 0.2, KO[(q.k + 1) % 4] + 'cc'); C(c, x - r * 0.38, y - r * 0.42, r * 0.11, '#ffffffbb');
  });
  for (let i = 0; i < 60; i++) { const u = fr(t + i * 0.618), a = i * 2.4; C(c, X + Math.cos(a) * 560 * Math.sqrt((i % 30) / 30) * 1.2, Y + Math.sin(a) * 440 * Math.sqrt((i % 30) / 30), 11 * u, undefined, `rgba(255,255,255,${0.85 * (1 - u)})`, 3); }
  for (let i = 0; i < 30; i++) C(c, 1380 + (i * 191) % 520, (i * 277) % H, 2 + (i % 5) * 2.4, '#b98d5033');
  GR(c, 0.1);
};

export const Z0007PrimordialPond: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
