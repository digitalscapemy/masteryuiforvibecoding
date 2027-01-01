import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bingkai skrin neon bersarang, kamera masuk satu demi satu. Teknik: neon. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#07061a'); GL(c, 960, 540, 520, '#ff9a7a', 0.35); const n = 14, K = ['#3f7bff', '#8a4dff', '#ff8f6b', '#4fd0ff'];
  for (let i = 0; i < n; i++) { const d = (n - i) - fr(t * 4), z = d, s = 3.1 / (z + 0.22), w = 560 * s, h = 315 * s, k = K[(((i - Math.floor(t * 4 + 1e-9)) % 4) + 4) % 4], a = cl((n - z) / 4) * cl(1.05 - 0.12 / (z + 0.01) * 0), tw = 0.05 * Math.sin(z * 0.5) * 0; if (w > 6400) continue; const X = 960 + 26 * Math.sin(z * 0.45 + TAU * t) * Math.min(1, z / 6), Y = 540 + 18 * Math.cos(z * 0.4 + TAU * t) * Math.min(1, z / 6); T(c, X, Y, tw, 1, () => { const r = 30 * s, lw = 6 * s; if (i < n - 1) R(c, -w / 2, -h / 2, w, h, r, null, al(k, 0.1 * a), lw * 7); R(c, -w / 2, -h / 2, w, h, r, null, al(k, 0.16 * a), lw * 3.4); R(c, -w / 2, -h / 2, w, h, r, null, al(k, a), lw); R(c, -w / 2, -h / 2, w, h, r, null, al('#ffffff', 0.75 * a), lw * 0.3); const b = h / 2 + 20 * s; void b; A(3, (q) => C(c, -w / 2 + (34 + q * 18) * s, -h / 2 + 24 * s, 5 * s, al(k, 0.9 * a))); R(c, w / 2 - 120 * s, -h / 2 + 20 * s, 84 * s, 8 * s, 4 * s, al(k, 0.55 * a)); }); }
  A(40, (i) => { const u = fr(t * 2 + i * 0.618), a = i * 2.4, r0 = 60 + 1200 * u * u, r1 = r0 + 20 + 120 * u; L(c, [[960 + Math.cos(a) * r0, 540 + Math.sin(a) * r0 * 0.6], [960 + Math.cos(a) * r1, 540 + Math.sin(a) * r1 * 0.6]], al(K[i % 4], 0.5 * Math.sin(Math.PI * u)), 1 + 4 * u); }); GR(c, 0.05);
};

export const U0084NeonFrameTunnel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
