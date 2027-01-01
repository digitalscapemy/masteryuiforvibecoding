import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kad dengan lima aras bayang naik dan turun bergilir. Teknik: kertas putih minimal. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const IS = (ox: number, oy: number, u: number) => (x: number, y: number, z = 0): Pt => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];
const IT = (c: Ctx, q: (x: number, y: number, z?: number) => Pt, z: number, f: () => void) => { const o = q(0, 0, z), a = q(1, 0, z), b = q(0, 1, z); c.save(); c.transform(a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]); f(); c.restore(); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#ffffff', '#f1f3f6', '#e2e6ec'); c.fillRect(0, 0, W, H); const q = IS(1180, 150, 74);
  A(5, (i) => { const x = i * 1.5 - 0.3, y = 6.4 - i * 1.65, l = Math.max(0, kf(t, [[fr(i * 0.07), 0], [fr(i * 0.07 + 0.2), 1], [fr(i * 0.07 + 0.42), 1], [fr(i * 0.07 + 0.64), 0]].sort((a, b) => a[0] - b[0]))) * (0.4 + i * 0.42) + 0.06; const w = 3.1, d = 2; A(12, (k) => { const e = (k / 11 - 0.5) * l * 0.95 + 0.06, sh = l * 0.55; IT(c, q, 0, () => R(c, x - e + sh, y - e + sh, w + e * 2, d + e * 2, 0.22 + Math.max(0, e), al('#4a5a78', 0.034))); }); for (let k = 3; k >= 0; k--) IT(c, q, l * 1.05 - k * 0.012, () => R(c, x, y, w, d, 0.22, k ? '#cfd6e0' : LG(c, x, y, x + w, y + d, '#ffffff', '#f4f6f9'))); IT(c, q, l * 1.05, () => { C(c, x + 0.5, y + 0.5, 0.24, mx('#d9dfe8', '#4f8df5', cl(l / 1.4))); R(c, x + 0.94, y + 0.36, 1.1, 0.13, 0.06, '#c4ccd8'); R(c, x + 0.94, y + 0.58, 0.7, 0.09, 0.04, '#dde2ea'); A(3, (k) => R(c, x + 0.28, y + 1.02 + k * 0.24, 2.5 - k * 0.5, 0.1, 0.05, '#e3e7ee')); A(i + 1, (k) => C(c, x + 2.84 - k * 0.2, y + 0.34, 0.06, '#4f8df5')); }); });
  GR(c, 0.02);
};

export const U0074ElevationSteps: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
