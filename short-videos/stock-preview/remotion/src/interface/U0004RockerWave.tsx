import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Barisan suis jongkang isometrik berayun membentuk ombak. Teknik: isometrik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const IS = (ox: number, oy: number, u: number) => (x: number, y: number, z = 0): Pt => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];
const IB = (c: Ctx, q: (x: number, y: number, z?: number) => Pt, x: number, y: number, z: number, w: number, d: number, h: number, top: Paint, left: Paint, right: Paint) => { P(c, [q(x, y + d, z), q(x + w, y + d, z), q(x + w, y + d, z + h), q(x, y + d, z + h)], left, left, 1); P(c, [q(x + w, y, z), q(x + w, y + d, z), q(x + w, y + d, z + h), q(x + w, y, z + h)], right, right, 1); P(c, [q(x, y, z + h), q(x + w, y, z + h), q(x + w, y + d, z + h), q(x, y + d, z + h)], top, top, 1); };

const q = IS(1180, 40, 92);
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#ffe3d3', '#ffc9b0', '#f7ad95'); c.fillRect(0, 0, W, H); GL(c, 250, 120, 800, '#fff8ee', 0.7);
  const N = 7; P(c, [q(-0.3 + 0.6, N * 1.5 + 0.7, -0.5), q(N * 1.5 + 0.9, N * 1.5 + 0.7, -0.5), q(N * 1.5 + 0.9, 0.1, -0.5), q(0.3, 0.1, -0.5)], al('#b65a45', 0.25));
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i * 1.5, y = j * 1.5, a = 0.34 * Math.tanh(2.2 * sn(t, 2, -(i + j) * 0.09)), on = cl(a / 0.6 + 0.5), h = [['#2e9c95', '#1e6f74', '#175b62'], ['#fff6ee', '#e9cdbf', '#d9b3a4']][(i + j) % 2];
    const s = q(x + 0.9, y + 1.5, 0); EL(c, s[0], s[1], 105, 48, al('#a34b3a', 0.18));
    IB(c, q, x, y, 0, 1.25, 1.25, 0.32, h[0], h[1], h[2]); P(c, [q(x + 0.14, y + 0.1, 0.32), q(x + 1.11, y + 0.1, 0.32), q(x + 1.11, y + 1.15, 0.32), q(x + 0.14, y + 1.15, 0.32)], '#3b2b33');
    const z0 = 0.5 + a * 0.55, z1 = 0.5 - a * 0.55, zm = 0.44, f = [[x + 0.18, x + 1.07]][0], ya = y + 0.14, ym = y + 0.62, yb = y + 1.11, kt = mx('#fffaf4', '#ffd9c2', on), kb = mx('#ffd9c2', '#fffaf4', on);
    P(c, [q(f[1], ya, 0.3), q(f[1], ya, z0), q(f[1], ym, zm), q(f[1], yb, z1), q(f[1], yb, 0.3)], '#e0a48d'); P(c, [q(f[0], yb, 0.3), q(f[1], yb, 0.3), q(f[1], yb, z1), q(f[0], yb, z1)], '#f0b9a2');
    P(c, [q(f[0], ya, z0), q(f[1], ya, z0), q(f[1], ym, zm), q(f[0], ym, zm)], kt); P(c, [q(f[0], ym, zm), q(f[1], ym, zm), q(f[1], yb, z1), q(f[0], yb, z1)], kb);
    L(c, [q(x + 0.62, ya + 0.14, lp(z0, zm, 0.3)), q(x + 0.62, ya + 0.34, lp(z0, zm, 0.72))], mx('#cf7a62', '#16a394', on), 9);
    const o = q(x + 0.62, yb - 0.24, lp(z1, zm, 0.5)); EL(c, o[0], o[1], 15, 9, null, mx('#e2543c', '#d8a899', on), 6);
  }
  GR(c, 0.035);
};

export const U0004RockerWave: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
