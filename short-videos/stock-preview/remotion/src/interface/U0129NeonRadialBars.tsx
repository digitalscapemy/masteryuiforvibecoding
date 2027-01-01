import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bar jejari neon memanjang keliling bulatan. Teknik: neon. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = RG(c, 960, 540, 1150, '#1d1238', '#0e0a22', '#06050f'); c.fillRect(0, 0, W, H); const n = 72, K = ['#a24dff', '#3fe0ff', '#ffe14d']; GL(c, 960, 540, 620, '#7a3dff', 0.25); for (const s of [0, 1, 2]) C(c, 960, 540, 232 + s * 6, null, al('#a24dff', [0.95, 0.25, 0.1][s]), [5, 18, 40][s]); C(c, 960, 540, 232, null, al('#ffffff', 0.7), 2);
  A(n, (i) => { const a = (i / n) * TAU - Math.PI / 2, v = 0.34 + 0.3 * Math.sin(TAU * (t * 4) + a * 3) * Math.sin(TAU * t + a * 2) + 0.2 * Math.sin(a * 6 - TAU * t * 2) + 0.14 * Math.sin(TAU * t * 7 + i * 2.4), h = 24 + 220 * cl(v, 0.02, 1), q = fr(i / n + t) * 3, k = mx(K[Math.floor(q) % 3], K[(Math.floor(q) + 1) % 3], q - Math.floor(q)), p0 = [960 + Math.cos(a) * 262, 540 + Math.sin(a) * 262], p1 = [960 + Math.cos(a) * (262 + h), 540 + Math.sin(a) * (262 + h)], l = (w: number, s: string) => L(c, [p0, p1], s, w); l(44, al(k, 0.05)); l(28, al(k, 0.12)); l(12, k); l(4, al('#ffffff', 0.85)); const e = 262 + h + 20 + 14 * os(t, 4, i * 0.05); C(c, 960 + Math.cos(a) * e, 540 + Math.sin(a) * e, 4, al(k, 0.9)); });
  A(3, (i) => { const a = t * TAU * (i % 2 ? -1 : 1) + i * 2; AR(c, 960, 540, 206 - i * 16, a, a + 1.7 - i * 0.3, al(K[i], 0.85), 4); AR(c, 960, 540, 206 - i * 16, a, a + 1.7 - i * 0.3, al(K[i], 0.18), 16); }); A(50, (i) => C(c, (i * 389) % 1920, (i * 223) % 1080, 1.3 + (i % 3) * 0.8, al(K[i % 3], 0.2 + 0.4 * os(t, 2, i * 0.17)))); GR(c, 0.05);
};

export const U0129NeonRadialBars: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
