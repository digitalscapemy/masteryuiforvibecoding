import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Papan pin keluli membentuk bar dan lengkung. Teknik: 3D unjuran canvas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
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
const CM = (cx: number, cy: number, rx: number, ry: number, D: number, F: number) => (x: number, y: number, z: number): Pt => { const a = x * Math.cos(ry) + z * Math.sin(ry), b = z * Math.cos(ry) - x * Math.sin(ry), e = y * Math.cos(rx) - b * Math.sin(rx), d = b * Math.cos(rx) + y * Math.sin(rx) + D, s = F / d; return [cx + a * s, cy + e * s, d, s]; };

const NX = 46, NZ = 24;
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#1a2130', '#10151f', '#080b12'); c.fillRect(0, 0, W, H); GL(c, 1500, 100, 1100, '#4f8fe0', 0.28); const q = CM(960, 560, 0.72, -0.3 + 0.1 * sn(t), 2500, 2150), S = 36, mo = kf(t, [[0.05, 0], [0.18, 1], [0.45, 1], [0.58, 0]]); const bs = [[-NX / 2 - 1, -NZ / 2 - 1], [NX / 2 + 1, -NZ / 2 - 1], [NX / 2 + 1, NZ / 2 + 1], [-NX / 2 - 1, NZ / 2 + 1]]; P(c, bs.map((b) => { const p = q(b[0] * S, 60, b[1] * S); return [p[0], p[1]]; }), '#05070c'); P(c, bs.map((b) => { const p = q(b[0] * S, 0, b[1] * S); return [p[0], p[1]]; }), LG(c, 0, 300, 0, 950, '#2a3346', '#161c28'), '#4a566e', 5);
  const pn: {d: number; a: Pt; b: Pt; s: number; h: number}[] = []; for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const u = (i + 0.5) / NX, v = (j + 0.5) / NZ, bi = Math.floor(u * 8), bu = fr(u * 8), bh = 0.3 + 0.35 * sn(t, 2, bi * 0.12) + 0.3 * sn(t, 1, bi * 0.27), bar = bu > 0.16 && bu < 0.84 && v < 0.12 + 0.76 * cl(0.45 + bh * 0.75) && v > 0.08 ? 0.85 : 0, wv = 0.5 + 0.5 * Math.sin(TAU * (Math.hypot(u - 0.5, (v - 0.5) * 0.55) * 3.2 - t * 3)), h = (lp(wv * 0.8, bar, mo) * 130 + 12), x = (i - NX / 2 + 0.5) * S, z = (j - NZ / 2 + 0.5) * S, p = q(x, 0, z), e = q(x, -h, z); pn.push({d: p[2], a: p, b: e, s: e[3], h: h / 142}); }
  pn.sort((a, b) => b.d - a.d).forEach((p) => { const w = 15 * p.s, k = mx('#5f708c', '#dfe9f8', p.h); c.lineCap = 'butt'; L(c, [[p.a[0], p.a[1]], [p.b[0], p.b[1]]], mx('#1f2736', '#6f829f', p.h * 0.7), w); L(c, [[p.a[0] + w * 0.24, p.a[1]], [p.b[0] + w * 0.24, p.b[1]]], mx('#33415a', '#b5c8e6', p.h), w * 0.28); c.lineCap = 'round'; EL(c, p.b[0], p.b[1], w * 0.66, w * 0.5, k); EL(c, p.b[0] + w * 0.14, p.b[1] - w * 0.12, w * 0.28, w * 0.18, mx('#8fa3c4', '#ffffff', p.h)); if (p.h > 0.6) EL(c, p.b[0], p.b[1], w * 0.66, w * 0.5, al('#4fa8ff', (p.h - 0.6) * 0.55)); }); GR(c, 0.05);
};

export const U0144PinArtChart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
