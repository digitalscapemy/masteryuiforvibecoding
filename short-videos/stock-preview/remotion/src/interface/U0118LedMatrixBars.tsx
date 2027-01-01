import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Panel matriks LED menunjuk bar melompat. Teknik: LED matriks canvas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const NX = 48, NY = 24, CS = 36;
const draw = (c: Ctx, t: number) => {
  BG(c, '#1a1c20', '#101114'); R(c, 60, 70, W - 120, H - 140, 30, '#08090b'); R(c, 60, 70, W - 120, H - 140, 30, null, '#2c2f36', 6); for (const [x, y] of [[92, 102], [1828, 102], [92, 978], [1828, 978]]) { C(c, x, y, 11, '#3a3e47'); L(c, [[x - 6, y - 4], [x + 6, y + 4]], '#15171b', 3); } const x0 = 960 - (NX - 1) * CS / 2, y0 = 540 + (NY - 1) * CS / 2, lev = (k: number, tt: number) => { const b = 0.42 + 0.26 * Math.sin(TAU * (tt * 4 - k * 0.11)) + 0.2 * Math.sin(TAU * (tt * 7 + k * 0.23)) + 0.14 * Math.sin(TAU * (tt * 11 - k * 0.37)); return cl(b * (0.62 + 0.38 * Math.sin(k * 0.42 + 0.9)) + 0.1, 0.05, 1) * 16; };
  for (let g = 0; g < 16; g++) { const v = lev(g, t); let pk = 0; for (let q = 0; q < 30; q++) pk = Math.max(pk, lev(g, t - q * 0.004) - (q * q) * 0.012); for (let s = 0; s < 3; s++) for (let j = 0; j < NY; j++) { const x = x0 + (g * 3 + s) * CS, y = y0 - j * CS, blank = s === 2, k = j > 13 ? '#ff4436' : j > 9 ? '#ffc42e' : '#3dea6a', on = blank ? 0 : Math.round(pk) === j ? 1 : j < Math.round(v) ? 0.92 : 0; if (on) { c.fillStyle = al(k, 0.16); c.beginPath(); c.arc(x, y, 21, 0, TAU); c.fill(); C(c, x, y, 12.5, k); C(c, x - 3, y - 4, 5, al('#ffffff', 0.55)); } else { C(c, x, y, 12.5, '#16181c'); C(c, x - 3, y - 4, 4, al('#ffffff', 0.05)); } } }
  P(c, [[60, 70], [760, 70], [380, 1010], [60, 1010]], al('#ffffff', 0.028)); GR(c, 0.05);
};

export const U0118LedMatrixBars: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
