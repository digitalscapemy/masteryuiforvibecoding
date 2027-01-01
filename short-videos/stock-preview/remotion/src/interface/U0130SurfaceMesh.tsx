import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Plot permukaan tiga dimensi beralun dan berputar. Teknik: 3D unjuran canvas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const CM = (cx: number, cy: number, rx: number, ry: number, D: number, F: number) => (x: number, y: number, z: number): Pt => { const a = x * Math.cos(ry) + z * Math.sin(ry), b = z * Math.cos(ry) - x * Math.sin(ry), e = y * Math.cos(rx) - b * Math.sin(rx), d = b * Math.cos(rx) + y * Math.sin(rx) + D, s = F / d; return [cx + a * s, cy + e * s, d, s]; };

const N = 44;
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#1a1f33', '#121626', '#0b0e1a'); c.fillRect(0, 0, W, H); GL(c, 1060, 600, 900, '#3a5fb0', 0.28); const q = CM(1060, 600, 0.52, TAU * t, 2500, 1830), S = 640, KH = ['#2b2f8f', '#2f6fc4', '#1fa8a0', '#6fcf5a', '#f5d63a', '#fff3a8'], hc = (v: number) => { const a = cl(v) * 4.999, i = Math.floor(a); return mx(KH[i], KH[i + 1], a - i); }, f = (x: number, z: number) => 0.6 * Math.exp(-((x - 0.35) ** 2 + (z + 0.2) ** 2) * 6) * (1 + 0.35 * sn(t, 2)) + 0.48 * Math.exp(-((x + 0.45) ** 2 + (z - 0.4) ** 2) * 8) * (1 + 0.4 * sn(t, 2, 0.35)) - 0.3 * Math.exp(-((x + 0.3) ** 2 + (z + 0.5) ** 2) * 9) + 0.06 * Math.sin(x * 7 + TAU * t * 2) * Math.cos(z * 6) + 0.16 * Math.exp(-((x - 0.5) ** 2 + (z - 0.6) ** 2) * 14);
  const fl = 230; for (let i = 0; i <= 10; i++) { const a = -1 + i / 5, l = (p: number[], r: number[]) => { const u = q(p[0] * S, fl, p[1] * S), v = q(r[0] * S, fl, r[1] * S); L(c, [u, v], al('#8fa8e0', i % 5 ? 0.16 : 0.4), i % 5 ? 2 : 3); }; l([a, -1], [a, 1]); l([-1, a], [1, a]); }
  const V = A(N + 1, (j) => A(N + 1, (i) => { const x = -1 + (2 * i) / N, z = -1 + (2 * j) / N, h = f(x, z), p = q(x * S, 60 - h * 430, z * S); return [p[0], p[1], p[2], h]; })), F: {d: number; p: Pt[]; h: number; s: number; i: number; j: number}[] = []; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = V[j][i], b = V[j][i + 1], e = V[j + 1][i + 1], g = V[j + 1][i]; F.push({d: (a[2] + b[2] + e[2] + g[2]) / 4, p: [a, b, e, g], h: (a[3] + b[3] + e[3] + g[3]) / 4, s: (b[3] - a[3]) * 3 + (a[3] - g[3]) * 2, i, j}); } F.sort((a, b) => b.d - a.d).forEach((o) => { const k = mx(hc((o.h + 0.32) / 1.05), o.s > 0 ? '#ffffff' : '#060818', cl(Math.abs(o.s), 0, 0.35)); P(c, o.p, k, k, 1); if (o.i % 2 === 0) L(c, [o.p[0], o.p[3]], al('#ffffff', 0.22), 1.6); if (o.j % 2 === 0) L(c, [o.p[0], o.p[1]], al('#ffffff', 0.22), 1.6); });
  A(40, (i) => R(c, 130, 330 + i * 10, 30, 11, 0, hc(1 - i / 39))); A(6, (i) => R(c, 178, 334 + i * 78, [70, 50, 60, 44, 66, 50][i], 11, 5, al('#ffffff', 0.35))); GR(c, 0.04);
};

export const U0130SurfaceMesh: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
