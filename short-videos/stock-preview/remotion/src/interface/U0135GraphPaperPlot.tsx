import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Lengkung fungsi atas kertas graf dengan pensel memplot. Teknik: lakaran pensel. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const SK = (c: Ctx, p: Pt[], k: Paint, w = 3, sd = 1, j = 4) => { for (let n = 0; n < 2; n++) { const q = mulberry32(sd * 17 + n), o: Pt[] = []; for (let i = 0; i < p.length - 1; i++) { const d = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]), m = Math.max(1, Math.round(d / 70)); for (let s = i ? 1 : 0; s <= m; s++) o.push([lp(p[i][0], p[i + 1][0], s / m) + (q() - 0.5) * j, lp(p[i][1], p[i + 1][1], s / m) + (q() - 0.5) * j]); } L(c, o, k, w * (n ? 0.6 : 1)); } };

const F = (u: number) => 560 - 250 * Math.sin(u * 5.1 - 0.5) * Math.exp(-u * 0.55) - u * 130;
const draw = (c: Ctx, t: number) => {
  BG(c, '#fdfaf0'); A(97, (i) => L(c, [[i * 20, 0], [i * 20, H]], al('#5aa6c9', i % 5 ? 0.16 : 0.42), i % 5 ? 1.5 : 2.5)); A(55, (i) => L(c, [[0, i * 20], [W, i * 20]], al('#5aa6c9', i % 5 ? 0.16 : 0.42), i % 5 ? 1.5 : 2.5)); c.fillStyle = LG(c, 0, 0, W, H, al('#ffffff', 0.5), al('#c9b88a', 0.14)); c.fillRect(0, 0, W, H); const K = al('#33373f', 0.88); SK(c, [[200, 900], [1760, 900]], K, 5, 3, 3); SK(c, [[240, 940], [240, 150]], K, 5, 4, 3); SK(c, [[1735, 885], [1762, 900], [1735, 915]], K, 5, 5, 2); SK(c, [[226, 176], [240, 148], [254, 176]], K, 5, 6, 2); A(13, (i) => SK(c, [[360 + i * 100, 888], [360 + i * 100, 912]], K, 4, i + 10, 2)); A(7, (i) => SK(c, [[228, 800 - i * 100], [252, 800 - i * 100]], K, 4, i + 30, 2));
  const u = fr(t), g = cl((u - 0.3) / 0.38), np = 8, fd = 1 - sm(u, 0.86, 0.96), X = (v: number) => 300 + v * 1300; OP(c, fd, () => { A(np, (i) => { const s = 0.05 + i * 0.028, a = sm(u, s, s + 0.012), v = (i + 0.35) / np; if (a > 0) { const x = X(v), y = F(v) + [6, -9, 4, -5, 8, -4, 5, -7][i]; C(c, x, y, 17 * a, al('#e5483a', 0.9)); C(c, x, y, 26 * a, null, al('#e5483a', 0.35), 4); c.setLineDash([9, 9]); L(c, [[x, y + 26], [x, 896]], al('#e5483a', 0.35 * a), 3); c.setLineDash([]); } }); if (g > 0) { const p = A(Math.max(2, Math.round(g * 90)), (i, ) => { const v = (i / 90); return [X(v), F(v)]; }); SM(c, p.map((q, i) => [q[0], q[1] + Math.sin(i * 1.9) * 1.6]), false, null, al('#2f5fb0', 0.9), 8); SM(c, p.map((q, i) => [q[0] + 2, q[1] + 4 + Math.sin(i * 2.7) * 2]), false, null, al('#2f5fb0', 0.35), 5); const sh = sm(g, 0.6, 1); A(22, (i) => { const v = 0.32 + i * 0.0165; if (v < g) SK(c, [[X(v), 894], [X(v) + 16, lp(894, F(v) + 16, sh)]], al('#f2b632', 0.5), 7, i + 60, 4); }); } });
  let tip: Pt; const rs = [1660, 300]; if (u < 0.05) tip = [lp(rs[0], X(0.35 / np), sm(u, 0, 0.05)), lp(rs[1], F(0.35 / np), sm(u, 0, 0.05))]; else if (u < 0.28) { const f = (u - 0.05) / 0.028, i = Math.min(np - 1, Math.floor(f)), q = sm(f - i, 0.45, 1), v = (i + 0.35 + (i < np - 1 ? q : 0)) / np; tip = [X(v), F(v) - 40 * Math.sin(Math.PI * q) * (i < np - 1 ? 1 : 0)]; } else if (u < 0.3) { const q = sm(u, 0.274, 0.3); tip = [lp(X((np - 0.65) / np), X(0), q), lp(F((np - 0.65) / np), F(0), q)]; } else if (u < 0.68) tip = [X(g), F(g)]; else { const q = sm(u, 0.69, 0.8); tip = [lp(X(1), rs[0], q), lp(F(1), rs[1], q)]; } const pc = (ox: number, oy: number, s: boolean) => T(c, tip[0] + ox, tip[1] + oy, -0.85, 1, () => { const z = (k: string) => (s ? al('#4a3a1c', 0.18) : k); P(c, [[0, 0], [58, -19], [58, 19]], z('#f0cfa0')); if (!s) P(c, [[0, 0], [18, -6], [18, 6]], '#2f5fb0'); R(c, 56, -20, 430, 40, 0, z('#3f78d0')); if (!s) { R(c, 56, -20, 430, 13, 0, '#6b9ce6'); R(c, 56, 8, 430, 12, 0, '#2c58a4'); } R(c, 484, -21, 40, 42, 2, z('#d5dae0')); R(c, 522, -21, 46, 42, [0, 16, 16, 0], z('#f08a96')); }); pc(24, 36, true); pc(0, 0, false); GR(c, 0.07);
};

export const U0135GraphPaperPlot: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.8) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
