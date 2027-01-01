import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Lajur kaca berisi cecair berwarna, paras berubah. Teknik: kaca frosted. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f5f7fb', '#e3e8f1'); P(c, [[0, 800], [W, 800], [W, H], [0, H]], LG(c, 0, 800, 0, H, '#dfe5ef', '#f7f9fc')); GL(c, 500, 80, 1000, '#ffffff', 0.9); const K = ['#15b8d8', '#e0389c', '#ffc21f', '#7a4df0', '#1fc48a'];
  K.forEach((k, i) => { const x = 420 + i * 250, v = cl(0.5 + 0.28 * sn(t, 1, i * 0.18) + 0.16 * sn(t, 2, i * 0.31)), hh = 190 + 430 * v, dx = 120; P(c, [[x - 78, 880], [x + 78, 880], [x + 78 + dx * 2.4, 880 + hh * 0.3], [x - 78 + dx * 2.4, 880 + hh * 0.3]], LG(c, x, 880, x + dx * 2, 880 + hh * 0.3, al(k, 0.42), al(k, 0.02))); A(5, (q) => { const u = (q + 0.5) / 5; SM(c, A(6, (m) => [x - 50 + m * 20 + u * dx * 2.2 + 10 * Math.sin(m * 1.3 + TAU * t * 2 + q), 886 + u * hh * 0.28 + 4 * Math.cos(m + TAU * t + q)]), false, null, al('#ffffff', 0.5 * (1 - u)), 5); }); });
  K.forEach((k, i) => { const x = 420 + i * 250, v = cl(0.5 + 0.28 * sn(t, 1, i * 0.18) + 0.16 * sn(t, 2, i * 0.31)), w = 156, top = 220, bt = 880, ly = bt - 20 - (190 + 430 * v) + 30, tl = 6 * Math.cos(TAU * (t + i * 0.18)); EL(c, x, bt, w / 2 + 4, 20, al('#4a5a7a', 0.25)); c.beginPath(); c.moveTo(x - w / 2, top); c.lineTo(x - w / 2, bt); c.ellipse(x, bt, w / 2, 20, 0, Math.PI, 0, true); c.lineTo(x + w / 2, top); c.ellipse(x, top, w / 2, 20, 0, 0, Math.PI, false); c.closePath(); c.fillStyle = LG(c, x - w / 2, 0, x + w / 2, 0, al('#ffffff', 0.85), al('#dfe7f2', 0.4), al('#ffffff', 0.35), al('#c3cfe0', 0.6)); c.fill();
    c.beginPath(); c.moveTo(x - w / 2 + 9, ly - tl); c.lineTo(x - w / 2 + 9, bt - 8); c.ellipse(x, bt - 8, w / 2 - 9, 17, 0, Math.PI, 0, true); c.lineTo(x + w / 2 - 9, ly + tl); c.closePath(); c.fillStyle = LG(c, x - w / 2, 0, x + w / 2, 0, al(mx(k, '#0a0a30', 0.16), 0.9), al(k, 0.88), al(mx(k, '#ffffff', 0.42), 0.9), al(k, 0.92)); c.fill(); EL(c, x, ly, w / 2 - 9, 16, mx(k, '#ffffff', 0.45), al('#ffffff', 0.7), 3, Math.atan2(tl, w / 2)); A(6, (q) => { const u = fr(t * 2 + q / 6 + i * 0.21); C(c, x - 48 + ((q * 37) % 96) + 5 * Math.sin(u * 12), lp(bt - 30, ly + 24, u), 3 + (q % 3) * 2, al('#ffffff', 0.55 * Math.sin(Math.PI * u))); }); GL(c, x + 20, bt - 110, 110, '#ffffff', 0.2);
    EL(c, x, top, w / 2, 20, al('#ffffff', 0.55), al('#ffffff', 0.95), 5); R(c, x - w / 2 + 16, top + 34, 15, bt - top - 80, 8, al('#ffffff', 0.72)); R(c, x + w / 2 - 22, top + 60, 7, bt - top - 180, 4, al('#ffffff', 0.55)); L(c, [[x - w / 2, top], [x - w / 2, bt]], al('#a9b8d0', 0.55), 3); L(c, [[x + w / 2, top], [x + w / 2, bt]], al('#a9b8d0', 0.55), 3); R(c, x - 34, 948, 68, 12, 6, al('#4a5a7a', 0.3)); }); GR(c, 0.02);
};

export const U0146GlassColumnBars: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
