import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Periskop kapal selam naik turun sebagai bar carta. Teknik: kartun garis tebal. */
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
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const O = '#1d2540';
const draw = (c: Ctx, t: number) => {
  BG(c, '#ffe9b8', '#ffd59a'); C(c, 1640, 210, 110, '#ff8f5a', O, 9); A(3, (i) => { const x = fr(t + i * 0.34) * 2500 - 300, y = 140 + i * 90; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x - 50, y - 50, x + 30, y - 90, x + 70, y - 56); c.bezierCurveTo(x + 110, y - 110, x + 190, y - 70, x + 180, y - 34); c.bezierCurveTo(x + 240, y - 40, x + 240, y, x + 210, y); c.closePath(); FS(c, '#ffffff', O, 8); }); A(3, (i) => { const x = 420 + i * 130 + 30 * sn(t, 1, i * 0.2), y = 210 + i * 36 + 18 * sn(t, 2, i * 0.3), f = 22 * sn(t, 6, i * 0.3); SM(c, [[x - 42, y - f], [x - 18, y - 16 - f * 0.4], [x, y], [x + 18, y - 16 - f * 0.4], [x + 42, y - f]], false, null, O, 8); });
  const wv = (y: number, k: string, am: number, kx: number, sp: number, ph: number) => { const p = A(65, (i) => [i * 30, y + am * Math.sin(i * 30 / 1920 * TAU * kx - TAU * t * sp + ph) + am * 0.4 * Math.sin(i * 30 / 1920 * TAU * kx * 2 - TAU * t * sp * 2)]); P(c, [...p, [1960, 1120], [-40, 1120]], k, O, 9); }; wv(700, '#7fd6d0', 20, 4, 2, 0); const KB = ['#ffcf3f', '#ff7a6b', '#4fa8e6', '#ffcf3f', '#8fd66a', '#ff7a6b', '#b58af0'];
  A(7, (i) => { const x = 270 + i * 228, v = 0.5 + 0.3 * sn(t, 1, i * 0.15) + 0.2 * sn(t, 2, i * 0.31), h = 130 + 380 * v, y = 840 - h, tr = Math.tanh(3 * sn(t, 2, i * 0.23 + 0.1)), k = KB[i]; R(c, x - 31, y, 62, h + 160, 0, k, O, 9); c.fillStyle = al('#ffffff', 0.35); c.fillRect(x - 22, y + 30, 13, h + 100); A(4, (q) => { const yy = y + 130 + q * 130; R(c, x - 40, yy, 80, 24, 8, mx(k, O, 0.25), O, 7); }); T(c, x, y, 0, 1, () => { PA(c, 'M-31 6V-30C-31-86 0-92 30-92H96V-16H44C36-16 31-12 31 6Z', k, O, 9); R(c, 88, -102, 32, 96, 10, mx(k, O, 0.3), O, 9); EL(c, 120, -54, 18, 40, '#dff6ff', O, 8); EL(c, 120 + 4, -66, 6, 13, '#ffffff'); PA(c, 'M-18-36C-14-66 0-74 26-76', null, al('#ffffff', 0.6), 9); const bl = pulse(t, fr(i * 0.37), 0.008); if (bl > 0.3) EL(c, 120, -54, 18, 40, mx(k, O, 0.2), O, 8); }, 1); void tr; A(3, (q) => { const u = fr(t * 3 + q / 3 + i * 0.2); c.globalAlpha = 1 - u; EL(c, x, 846, 44 + u * 60, 12 + u * 14, null, '#ffffff', 7); c.globalAlpha = 1; }); });
  wv(830, '#3fb0b8', 24, 3, 2, 1.4); wv(930, '#1f7f96', 22, 3, 1, 3); A(6, (i) => { const x = 160 + i * 320, y = 990 + (i % 2) * 40; SM(c, [[x, y], [x + 30, y - 14], [x + 60, y], [x + 90, y - 14]], false, null, al('#ffffff', 0.6), 8); }); GR(c, 0.05);
};

export const U0132PeriscopeBars: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
