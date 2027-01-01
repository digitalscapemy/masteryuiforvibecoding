import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Garis tebal dan petak warna primer beralih. Teknik: neo-plastik geometri. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f7f5ef'); const v = [kf(t, [[0, 300], [0.25, 420], [0.6, 240], [0.9, 300]]), kf(t, [[0.05, 700], [0.35, 560], [0.65, 820], [0.95, 700]]), kf(t, [[0, 1500], [0.3, 1620], [0.55, 1440], [0.85, 1500]])], h = [kf(t, [[0.02, 220], [0.3, 330], [0.62, 160], [0.92, 220]]), kf(t, [[0.08, 760], [0.38, 660], [0.7, 850], [0.98, 760]])], m = kf(t, [[0, 480], [0.33, 520], [0.66, 420], [0.95, 480]]);
  const X = [-20, ...v, 1940], Y = [-20, ...h, 1100], cell = (i: number, j: number, k: string, x1?: number, y1?: number, y0?: number) => { c.fillStyle = k; c.fillRect(X[i], y0 ?? Y[j], (x1 ?? X[i + 1]) - X[i], (y1 ?? Y[j + 1]) - (y0 ?? Y[j])); };
  cell(0, 0, '#ece8dd'); cell(1, 0, '#1d4fa3'); cell(3, 0, '#f2c81e'); cell(0, 1, '#d9281f', undefined, m); cell(0, 1, '#f7f5ef', undefined, undefined, m); cell(3, 1, '#ece8dd'); cell(0, 2, '#f2c81e'); cell(1, 2, '#f7f5ef'); cell(2, 2, '#ece8dd'); cell(3, 2, '#d9281f'); cell(1, 1, '#f7f5ef', X[3]);
  const V = (x: number, y0: number, y1: number, w: number) => R(c, x - w / 2, y0, w, y1 - y0, 0, '#151412'), HZ = (y: number, x0: number, x1: number, w: number) => R(c, x0, y - w / 2, x1 - x0, w, 0, '#151412'); V(v[0], -20, 1100, 26); V(v[1], -20, h[0], 20); V(v[1], h[1], 1100, 20); V(v[2], -20, 1100, 30); HZ(h[0], -20, 1940, 24); HZ(h[1], -20, 1940, 28); HZ(m, -20, v[0], 18); HZ((h[0] + h[1]) / 2 + 40 * sn(t, 1, 0.2), v[2], 1940, 18);
  for (let i = 0; i < 180; i++) { c.fillStyle = al('#6b604a', 0.02 + (i % 4) * 0.007); c.fillRect(0, i * 6, W, 2); } for (let i = 0; i < 320; i++) { c.fillStyle = al('#6b604a', 0.018 + (i % 3) * 0.008); c.fillRect(i * 6, 0, 2, H); } GL(c, 300, 0, 1300, '#ffffff', 0.18); GR(c, 0.06);
};

export const U0073PrimaryLineGrid: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
