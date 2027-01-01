import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Graf strim sebagai lapisan sutera berombak. Teknik: sutera gradien. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const K = ['#f9d9c2', '#f2b08f', '#d96a5c', '#9c2f45', '#5f1833', '#c98a3a', '#f0cf8a'], n = K.length;
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#fff7ef', '#fde9da', '#f6d5c2'); c.fillRect(0, 0, W, H); const th = (i: number, x: number) => { const u = x / 1920; return (62 + 46 * Math.sin(TAU * (u * 1 - t) + i * 1.3) + 26 * Math.sin(TAU * (u * 2 - t * 2) + i * 2.1)) * (0.55 + 0.75 * Math.sin(Math.PI * (0.12 + u * 0.8)) ** 1.4); }, xs = A(81, (i) => i * 24), tot = xs.map((x) => K.reduce((a, _, i) => a + th(i, x), 0)), top = xs.map((x, j) => 650 - tot[j] / 2 + 50 * Math.sin(TAU * (x / 1920 - t) + 0.6)); const ed = [top]; K.forEach((_, i) => ed.push(xs.map((x, j) => ed[i][j] + th(i, x))));
  const path = (a: number[], b: number[]) => { c.moveTo(xs[0], a[0]); xs.forEach((x, j) => c.lineTo(x, a[j])); for (let j = xs.length - 1; j >= 0; j--) c.lineTo(xs[j], b[j]); c.closePath(); }; c.beginPath(); path(ed[0].map((v) => v + 40), ed[n].map((v) => v + 54)); c.fillStyle = al('#7a3a2c', 0.16); c.fill();
  K.forEach((k, i) => { const a = ed[i], b = ed[i + 1]; c.beginPath(); path(a, b); c.fillStyle = k; c.fill(); CP(c, () => path(a, b), () => { const g = c.createLinearGradient(0, 0, W, 0); for (let s = 0; s <= 16; s++) { const v = 0.5 + 0.5 * Math.sin(TAU * (s / 16 * 2 - t * 2) + i * 1.7); g.addColorStop(s / 16, v > 0.5 ? al('#ffffff', (v - 0.5) * 0.55) : al('#2a0614', (0.5 - v) * 0.5)); } c.fillStyle = g; c.fillRect(0, 0, W, H); for (let q = 1; q < 9; q++) { const u = q / 9; L(c, xs.map((x, j) => [x, lp(a[j], b[j], u) + 3 * Math.sin(x * 0.01 + q + TAU * t)]), q % 2 ? al('#ffffff', 0.17) : al('#2a0614', 0.1), 2.5); } L(c, xs.map((x, j) => [x, a[j] + 5]), al('#ffffff', 0.5), 6); L(c, xs.map((x, j) => [x, b[j] - 4]), al('#2a0614', 0.28), 12); }); });
  GR(c, 0.05);
};

export const U0121SilkStreamgraph: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
