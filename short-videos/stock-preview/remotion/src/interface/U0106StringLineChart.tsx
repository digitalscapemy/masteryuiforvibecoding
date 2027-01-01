import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta garis daripada benang merah pada paku. Teknik: string art. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#c99b66', '#b28350', '#936638'); c.fillRect(0, 0, W, H); A(6, (i) => { R(c, 0, i * 184, W, 182, 0, al(i % 2 ? '#8a5a2c' : '#f0c890', 0.14)); L(c, [[0, i * 184], [W, i * 184]], al('#4a2b10', 0.45), 5); A(9, (k) => SM(c, A(12, (q) => [q * 180 - 30, i * 184 + 14 + k * 19 + Math.sin(q * 0.8 + k * 0.6 + i * 2) * 7]), false, null, al('#5a3515', 0.13), 2 + (k % 3))); }); GL(c, 380, 60, 1200, '#fff0d0', 0.35);
  const n = 10, x0 = 190, dx = 170, V = (i: number, o: number) => 660 - i * 26 * (o ? 0.3 : 1) - 90 * Math.sin(i * 1.7 + o * 2) - 52 * sn(t, 1, i * 0.17 + o * 0.3) - (o ? -90 : 30), sh = '#3a200a'; A(6, (i) => L(c, [[x0 - 40, 920 - i * 120], [x0 + dx * 9 + 40, 920 - i * 120]], al('#fff3dc', 0.35), 3)); const nail = (x: number, y: number, k: string, s = 1) => { L(c, [[x + 4, y + 6], [x + 26, y + 34]], al(sh, 0.35), 9); C(c, x, y, 15 * s, LG(c, x - 10, y - 12, x + 10, y + 12, '#ffffff', k, mx(k, '#000000', 0.45))); C(c, x - 4, y - 5, 4 * s, al('#ffffff', 0.9)); }, strg = (p: Pt[], k: string, w: number, am: number) => { for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1], v = am * Math.exp(-fr(t * 2 - i * 0.05) * 5) * Math.sin(t * TAU * 40 + i), q = A(13, (s) => { const u = s / 12, e = Math.sin(Math.PI * u) * v; return [lp(a[0], b[0], u), lp(a[1], b[1], u) + e]; }); L(c, q.map((z) => [z[0] + 10, z[1] + 17]), al(sh, 0.3), w); L(c, q, k, w); for (let s = 0; s < 12; s++) L(c, [[q[s][0], q[s][1] - w * 0.3], [lp(q[s][0], q[s + 1][0], 0.5), lp(q[s][1], q[s + 1][1], 0.5) + w * 0.3]], al('#ffffff', 0.28), 2); } };
  const p1 = A(n, (i) => [x0 + i * dx, V(i, 0)]), p2 = A(n, (i) => [x0 + i * dx, V(i, 1)]); p1.forEach((p, i) => { const b = 940; L(c, [[p[0] + 8, p[1] + 14], [p[0] + 8, b]], al(sh, 0.16), 3); L(c, [p, [p[0], b]], al('#fffaf0', 0.55), 3); nail(p[0], b, '#b9a88a', 0.7); void i; }); strg(p2, '#f4ead4', 6, 7); strg(p1, '#d62f2a', 9, 11); p2.forEach((p) => nail(p[0], p[1], '#c9b27a', 0.85)); p1.forEach((p, i) => nail(p[0], p[1], i === n - 1 ? '#e8483a' : '#aab2ba', i === n - 1 ? 1.5 : 1)); const e = p1[n - 1]; C(c, e[0], e[1], 34 + 14 * os(t, 4), null, al('#d62f2a', 0.5 * (1 - os(t, 4))), 5); GR(c, 0.09);
};

export const U0106StringLineChart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
