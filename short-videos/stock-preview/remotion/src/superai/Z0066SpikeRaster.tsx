import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Plot raster tembakan neuron: titik menatal, gelombang purata bergerak. Teknik: visualisasi data. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rq = mulberry32(61), NRW = 34, SPK = A(NRW, (r) => { const o: number[] = []; for (let i = 0; i < 240; i++) { const x = i / 240, b = Math.pow(0.5 + 0.5 * Math.sin(TAU * (3 * x + r * 0.011)), 3) + 0.5 * Math.pow(0.5 + 0.5 * Math.sin(TAU * (7 * x + 0.3 - r * 0.006)), 6); if (rq() < 0.05 + b * 0.55) o.push(x + (rq() - 0.5) * 0.003); } return o; }); const RT = (x: number) => 0.2 + 0.62 * Math.pow(0.5 + 0.5 * Math.sin(TAU * (3 * x + 0.19)), 3) + 0.3 * Math.pow(0.5 + 0.5 * Math.sin(TAU * (7 * x + 0.2)), 6);

const draw = (c: Ctx, t: number) => {
  BG(c, '#14161b', '#1b1e26'); const X0 = 150, X1 = 1770, Wd = X1 - X0, Y0 = 430, RH = 17; c.fillStyle = '#0f1115'; R(c, X0 - 60, 40, Wd + 120, 1000, 26, '#101217', '#2a2f3b', 3); for (let i = 0; i < 9; i++) L(c, [[X0 + (i * Wd) / 8, 110], [X0 + (i * Wd) / 8, Y0 + NRW * RH]], '#ffffff0d', 2); c.save(); c.beginPath(); c.rect(X0, 60, Wd, 980); c.clip();
  const WN = 0.5, pos = (x: number) => X0 + (fr(x - t) / WN) * Wd; SPK.forEach((s, r) => { const y = Y0 + r * RH; L(c, [[X0, y + 7], [X1, y + 7]], '#ffffff07', 1); for (const x of s) { const p = pos(x); if (p > X1 + 4) continue; const e = (p - X0) / Wd, hot = Math.exp(-(((e - 0.62) / 0.03) ** 2)); c.fillStyle = M(M('#2c8aa8', '#7ff0ff', RT(x)), '#fff3a0', hot); c.fillRect(p - 2.5 - hot * 2, y - hot * 2, 5 + hot * 4, 13 + hot * 4); } });
  const cv = A(220, (i) => { const e = i / 219, x = e * WN + t; return [X0 + e * Wd, 370 - RT(x) * 250]; }); P(c, [[X0, 385], ...cv, [X1, 385]], LG(c, 0, 100, 0, 385, '#ffd23f66', '#ffd23f00')); L(c, cv, '#ffd23f33', 18); L(c, cv, '#ffd23f', 6); L(c, [[X0, 385], [X1, 385]], '#ffffff22', 2); const px = X0 + 0.62 * Wd, pv = 370 - RT(0.62 * WN + t) * 250; L(c, [[px, 90], [px, Y0 + NRW * RH]], '#ffffff77', 3); G(c, px, pv, 90, '#ffd23f', 0.9); C(c, px, pv, 13, '#ffffff', '#ffd23f', 5); c.restore();
  for (let i = 0; i < NRW; i++) { const v = SPK[i].reduce((a, x) => a + Math.exp(-(((fr(x - t) / WN - 0.62) / 0.03) ** 2)), 0); R(c, X1 + 12, Y0 + i * RH, Math.min(40, v * 11), 11, 4, M('#2c8aa8', '#fff3a0', v / 4)); }
};

export const Z0066SpikeRaster: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
