import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Palet cat air dengan petak pelbagai saiz seperti layout, berus mencelup. Teknik: cat air. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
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
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const BO = (x: number, y: number, r: number, n: number, j: number, sd: number, ky = 1) => { const q = mulberry32(sd); return A(n, (i) => { const a = (i / n) * TAU, k = r * (1 - j / 2 + q() * j); return [x + Math.cos(a) * k, y + Math.sin(a) * k * ky]; }); };
const WC = (c: Ctx, p: Pt[], k: string, sd = 1, a = 0.3, j = 9) => { for (let n = 0; n < 4; n++) { const q = mulberry32(sd * 31 + n); SM(c, p.map((v) => [v[0] + (q() - 0.5) * j * (1 + n * 0.5), v[1] + (q() - 0.5) * j * (1 + n * 0.5)]), true, al(k, a)); } const q = mulberry32(sd * 31); SM(c, p.map((v) => [v[0] + (q() - 0.5) * j, v[1] + (q() - 0.5) * j]), true, null, al(mx(k, '#000000', 0.25), 0.35), 2.5); };

const PN = [[0, 0, 4, 1.3, '#e8503f'], [4, 0, 2, 2.6, '#f2a93a'], [0, 1.3, 2, 2.6, '#2f86c4'], [2, 1.3, 2, 1.3, '#f4cf45'], [2, 2.6, 4, 1.3, '#3fa577'], [0, 3.9, 2, 1.3, '#8a5bc0'], [2, 3.9, 2, 1.3, '#e06a9a'], [4, 3.9, 2, 1.3, '#2b4a7a']] as [number, number, number, number, string][], SQ = [0, 2, 1, 4];
const draw = (c: Ctx, t: number) => {
  BG(c, '#efe6d6', '#e0d3bc'); A(20, (i) => SM(c, A(10, (k) => [k * 220 - 30, i * 58 + Math.sin(k + i) * 8]), false, null, al('#a68f66', 0.1), 4)); R(c, 1090 + 12, 96 + 20, 760, 880, 6, al('#5a4a2c', 0.25)); R(c, 1090, 96, 760, 880, 6, '#fffdf7');
  const n = 4, f = fr(t) * n, i0 = Math.floor(f), u = f - i0, x0 = 130, y0 = 150, S = 138; const sy = (i: number) => 230 + i * 205, str = (i: number, v: number, o: number) => { if (v <= 0.01) return; const k = PN[SQ[i]][4], L0 = 560 * v, y = sy(i), q = mulberry32(i * 7 + 3); const tp = A(12, (m) => [1180 + (L0 * m) / 11, y - 46 + (q() - 0.5) * 16 + Math.sin(m * 0.7 + i) * 10]), bt = A(12, (m) => [1180 + (L0 * (11 - m)) / 11, y + 46 + (q() - 0.5) * 18 + Math.sin(m * 0.8) * 10]); OP(c, o, () => { WC(c, [...tp, ...bt], k, i + 3, 0.27, 9); A(3, (m) => SM(c, tp.map((p, z) => [p[0], p[1] + 24 + m * 20 + Math.sin(z + m) * 4]), false, null, al(mx(k, '#ffffff', 0.5), 0.3), 5)); }); };
  A(4, (i) => { const age = fr(t - i / 4 - 0.14); const v = i === i0 ? sm(u, 0.56, 0.86) : 1, o = i === i0 ? (u > 0.56 ? 1 : 0) : 1 - sm(age, 0.62, 0.84); str(i, v, o); });
  SH(c, x0 - 40 + 8, y0 - 40 + 24, S * 6 + 80, S * 5.2 + 80, 44, 36, 0.35, '#4a3a1c'); R(c, x0 - 40, y0 - 40, S * 6 + 80, S * 5.2 + 80, 44, LG(c, x0, y0, x0 + 900, y0 + 800, '#ffffff', '#eceae4', '#d2cfc6')); PN.forEach((p, i) => { const x = x0 + p[0] * S + 9, y = y0 + p[1] * S + 9, w = p[2] * S - 18, h = p[3] * S - 18, dp = SQ[i0] === i ? kf(u, [[0.14, 0], [0.24, 1], [0.36, 1], [0.44, 0]]) : 0; R(c, x - 3, y - 3, w + 6, h + 6, 22, '#bdb9ae'); R(c, x, y, w, h, 20, LG(c, x, y, x + w, y + h, mx(p[4], '#000000', 0.18), p[4], mx(p[4], '#ffffff', 0.12))); CP(c, () => c.roundRect(x, y, w, h, 20), () => { WC(c, BO(x + w / 2, y + h / 2, Math.min(w, h) * 0.42, 12, 0.3, i + 9, 0.8), mx(p[4], '#ffffff', 0.35), i, 0.14, 8); EL(c, x + w * 0.3 + 6 * sn(t, 1, i * 0.2), y + h * 0.28, w * 0.2, 9, al('#ffffff', 0.55), null, 0, -0.08); A(3, (k) => { const v = fr(u * 2.5 + k / 3); if (dp > 0.1) EL(c, x + w / 2, y + h / 2, 20 + v * 70, 14 + v * 48, null, al('#ffffff', 0.5 * dp * (1 - v)), 4); }); }); });
  const pc = (i: number) => { const p = PN[SQ[i]]; return [x0 + (p[0] + p[2] / 2) * S, y0 + (p[1] + p[3] / 2) * S]; }, a = pc(i0), nx = pc((i0 + 1) % n); let X = 0, Y = 0, l = 0; if (u < 0.46) { X = a[0] + 16 * Math.sin(u * 60) * sm(u, 0.16, 0.2) * (1 - sm(u, 0.36, 0.42)); Y = a[1]; l = 1 - kf(u, [[0, 0], [0.12, 0], [0.22, 1], [0.38, 1], [0.46, 0]]); } else if (u < 0.58) { const v = sm(u, 0.46, 0.58); X = lp(a[0], 1180, v); Y = lp(a[1], sy(i0), v); l = Math.sin(Math.PI * cl(v, 0.1, 1)); if (v < 0.1) l = 1; } else if (u < 0.86) { X = 1180 + 560 * sm(u, 0.56, 0.86); Y = sy(i0) + 10 * Math.sin(u * 40); } else { const v = sm(u, 0.86, 1); X = lp(1740, nx[0], v); Y = lp(sy(i0), nx[1], v); l = v; }
  const k = u > 0.2 ? PN[SQ[i0]][4] : PN[SQ[(i0 + 3) % 4]][4], br = (ox: number, oy: number, s: boolean) => T(c, X + ox, Y - l * 46 + oy, -0.95 + 0.25 * (X - 900) / 900, 1, () => { const q = (z: Paint) => (s ? al('#4a3a1c', 0.22) : z); PA(c, 'M0 0C30-30 80-32 128-20V20C80 32 30 30 0 0Z', q(LG(c, 0, 0, 128, 0, k, mx(k, '#5a3a1c', 0.5), '#6b4a2c'))); R(c, 124, -23, 92, 46, 5, q(LG(c, 0, -23, 0, 23, '#f4f4f4', '#a8adb4', '#dfe2e6'))); PA(c, 'M214-19C360-26 560-14 700-6V6C560 14 360 26 214 19Z', q(LG(c, 0, -20, 0, 20, '#ef6a4a', '#c2402a'))); }); br(20 + l * 30, 34 + l * 50, true); br(0, 0, false); GR(c, 0.07);
};

export const U0085PaintPanLayout: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
