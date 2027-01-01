import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Telefon bertindih dua warna dengan corak titik. Teknik: risograph. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#f6efe2'; c.fillRect(0, 0, W, H); const Or = '#ff6a3d', Bl = '#2f5fd0', Mi = '#6a2548', s = sn(t), ax = 700 - 210 * s, bx = 700 + 210 * s, ay = 500 - 26 * sn(t, 1, 0.25), by = 580 + 26 * sn(t, 1, 0.25), pa = (x: number, y: number, r: number) => () => { const q = (u: number, v: number): [number, number] => [x + u * Math.cos(r) - v * Math.sin(r), y + u * Math.sin(r) + v * Math.cos(r)], w = 190, h = 390, k = 54; A(4, (i) => { const sx = i === 0 || i === 3 ? 1 : -1, sy = i < 2 ? 1 : -1; A(8, (e) => { const g = (i + e / 7) * 1.5708, m = q(sx * (w - k) + Math.cos(g) * k, sy * (h - k) + Math.sin(g) * k); if (i === 0 && e === 0) c.moveTo(m[0], m[1]); else c.lineTo(m[0], m[1]); }); }); c.closePath(); }, pA = pa(ax, ay, -0.1), pB = pa(bx, by, 0.1), sC = () => c.arc(1380, 420 + 30 * sn(t, 1, 0.5), 210, 0, TAU), sD = () => c.arc(1530, 560 - 30 * sn(t, 1, 0.5), 210, 0, TAU), fl = (p: () => void, k: Paint) => { c.beginPath(); p(); c.fillStyle = k; c.fill(); }; const dots = (x0: number, y0: number, x1: number, y1: number, k: string, f: (u: number, v: number) => number) => { const g = 19; for (let y = y0, j = 0; y < y1; y += g * 0.866, j++) for (let x = x0 + (j % 2) * g / 2; x < x1; x += g) { const r = f((x - x0) / (x1 - x0), (y - y0) / (y1 - y0)) * g * 0.62; if (r > 0.6) C(c, x, y, r, k); } };
  fl(pA, Or); fl(sC, Or); c.save(); c.translate(5, -4); fl(pB, Bl); fl(sD, Bl); c.restore(); CP(c, pA, () => { c.save(); c.translate(5, -4); fl(pB, Mi); c.restore(); }); CP(c, sC, () => { c.save(); c.translate(5, -4); fl(sD, Mi); c.restore(); }); const scr = (x: number, y: number, r: number, k: string, d: number) => T(c, x, y, r, 1, () => { R(c, -50, -368, 100, 14, 7, '#f6efe2'); R(c, -150, -320, 190, 30, 15, '#f6efe2'); R(c, -150, -274, 120, 15, 7, '#f6efe2'); R(c, -110, 290, 220, 50, 25, '#f6efe2'); R(c, -40, 309, 80, 12, 6, k); void d; }); scr(ax, ay, -0.1, Or, 1); scr(bx + 5, by - 4, 0.1, Bl, -1); const ov = Math.exp(-((s / 0.5) ** 2)); T(c, 700, 540, 0, 1, () => { C(c, 0, 0, 118 + 10 * sn(t, 4), '#f6efe2'); T(c, 0, 0, TAU * t, 1, () => { for (const q of [0, 1]) T(c, 0, 0, q * Math.PI, 1, () => { AR(c, 0, 0, 64, 0.35, 2.5, q ? Bl : Or, 20); T(c, Math.cos(2.5) * 64, Math.sin(2.5) * 64, 2.5 + Math.PI / 2, 1, () => P(c, [[36, 0], [-8, -28], [-8, 28]], q ? Bl : Or)); }); }); void ov; }); CP(c, sC, () => dots(1160, 180, 1600, 660, '#f6efe2', (u, v) => cl(0.62 - v * 0.9))); CP(c, sD, () => dots(1300, 320, 1760, 800, '#f6efe2', (u, v) => cl(v * 1.1 - 0.52))); CP(c, pA, () => dots(ax - 260, ay + 80, ax + 260, ay + 420, '#f6efe2', (u, v) => cl(v * 0.6 - 0.1) * 0.7 * (Math.abs(u - 0.5) < 0.5 ? 1 : 0))); CP(c, pB, () => dots(bx - 260, by - 420, bx + 260, by - 60, '#f6efe2', (u, v) => cl(0.5 - v * 0.7) * 0.7)); A(7, (i) => { const u = fr(t + i / 7), o = Math.sin(Math.PI * u); R(c, 1140 + u * 560, 880 + (i % 3) * 46, 90 * o, 20, 10, i % 2 ? Bl : Or); }); scr(ax, ay, -0.1, Or, 1); scr(bx + 5, by - 4, 0.1, Bl, -1); A(170, (i) => C(c, (i * 733) % 1920, (i * 419) % 1080, 1.4 + (i % 3) * 0.7, al('#f6efe2', 0.55))); GR(c, 0.15);
};

export const U0197OverprintPhones: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
