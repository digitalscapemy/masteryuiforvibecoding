import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Otak sebagai peta kontur: garis kontur mengalir, puncak menyala. Teknik: garis kontur. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const GX = 150, GY = 112, HF = (x: number, y: number, t: number) => { const u = (x - 0.5) * 2.3, v = (y - 0.47) * 2.5; const e = Math.hypot(u * 0.86, (v + 0.08 * u) * (v > 0 ? 1.28 : 1.06)); const cb = Math.exp(-(((u - 0.62) / 0.3) ** 2) - (((v - 0.62) / 0.2) ** 2)) * 0.75, st = Math.exp(-(((u - 0.28) / 0.1) ** 2) - (((v - 0.92) / 0.24) ** 2)) * 0.6; let h = Math.max(0, 1 - e ** 2.6) * 1.05 + cb + st; h += h > 0.02 ? 0.2 * Math.sin(u * 7 + Math.sin(v * 6) * 1.4 + TAU * t) * Math.sin(v * 8 - Math.cos(u * 5)) * Math.min(1, h * 2) : 0; return h; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f5ecd6', '#eadfc2'); for (let i = 0; i < 20; i++) { L(c, [[i * 120 - 60, 0], [i * 120 - 60, H]], '#b9a98022', 2); L(c, [[0, i * 120 - 30], [W, i * 120 - 30]], '#b9a98022', 2); } const X0 = 130, Y0 = 20, SX = 1060 / GX, SY = 1060 / GY, F = A(GY + 1, (j) => A(GX + 1, (i) => HF((i / GX) * 1.06 - 0.02, j / GY, t)));
  for (let k = 0; k < 15; k++) { const lv = 0.035 + k * 0.085, seg: number[] = []; c.beginPath(); for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const a = F[j][i], b = F[j][i + 1], d = F[j + 1][i + 1], e = F[j + 1][i], id = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (d > lv ? 2 : 0) | (e > lv ? 1 : 0); if (id === 0 || id === 15) continue; const px = X0 + i * SX, py = Y0 + j * SY, tp = [px + (SX * (lv - a)) / (b - a), py], rt = [px + SX, py + (SY * (lv - b)) / (d - b)], bm = [px + (SX * (lv - e)) / (d - e), py + SY], lf = [px, py + (SY * (lv - a)) / (e - a)]; const ln = (m: number[], n: number[]) => { c.moveTo(m[0], m[1]); c.lineTo(n[0], n[1]); }; if (id === 1 || id === 14) ln(lf, bm); else if (id === 2 || id === 13) ln(bm, rt); else if (id === 3 || id === 12) ln(lf, rt); else if (id === 4 || id === 11) ln(tp, rt); else if (id === 6 || id === 9) ln(tp, bm); else if (id === 7 || id === 8) ln(lf, tp); else { ln(lf, tp); ln(bm, rt); } seg.push(1); } const g = Math.pow(Math.max(0, Math.cos(TAU * (t * 2 - k / 15))), 6), k0 = M(M('#8fb08a', '#1f5a3c', k / 14), '#ef7a2a', g); c.strokeStyle = k0; c.lineWidth = k === 0 ? 9 : k % 4 === 0 ? 5.5 : 3; c.globalAlpha = 1; c.stroke(); }
  for (const [u, v, p] of [[0.36, 0.3, 0], [0.62, 0.34, 0.33], [0.46, 0.56, 0.66]]) { const x = X0 + u * 1060, y = Y0 + v * 1060, b = os(t, 2, p); P(c, [[x, y - 17], [x + 15, y + 10], [x - 15, y + 10]], '#ef7a2a', '#fffaf0', 4); C(c, x, y, 22 + 46 * fr(t * 2 + p), undefined, `rgba(239,122,42,${1 - fr(t * 2 + p)})`, 4); void b; }
  for (let i = 0; i < 4; i++) R(c, 1380 + i * 90, 990, 90, 13, 0, i % 2 ? '#1f5a3c' : '#fffaf0', '#1f5a3c', 3); T(c, 1690, 170, 0.06 * wave(t, 1), 1, () => { C(c, 0, 0, 74, undefined, '#1f5a3c', 4); P(c, [[0, -66], [15, 0], [-15, 0]], '#ef7a2a'); P(c, [[0, 66], [15, 0], [-15, 0]], '#1f5a3c'); C(c, 0, 0, 7, '#fffaf0'); }); GR(c, 0.08);
};

export const Z0059ContourCortex: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
