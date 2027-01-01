import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Cip token design system jatuh masuk lubang bentuk sepadan. Teknik: 3D plastik lembut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });

const SHP: ((r: number) => Pt[])[] = [(r) => A(40, (i) => [Math.cos(i / 40 * TAU) * r, Math.sin(i / 40 * TAU) * r]), (r) => A(40, (i) => { const a = i / 40 * TAU, e = 1 / (Math.abs(Math.cos(a)) ** 8 + Math.abs(Math.sin(a)) ** 8) ** 0.125; return [Math.cos(a) * r * e * 0.9, Math.sin(a) * r * e * 0.9]; }), (r) => [[0, -r], [r * 0.96, r * 0.7], [-r * 0.96, r * 0.7]], (r) => A(6, (i) => [Math.cos(i / 6 * TAU) * r, Math.sin(i / 6 * TAU) * r]), (r) => ST(0, 0, r * 1.1, 5, 0.55)];
const draw = (c: Ctx, t: number) => {
  BG(c, '#dff0ff', '#c3defa'); P(c, [[0, 760], [W, 760], [W, H], [0, H]], LG(c, 0, 760, 0, H, '#b4d2f2', '#d6e8fb')); GL(c, 460, 60, 1000, '#ffffff', 0.85);
  const K = ['#f2554a', '#3b82f0', '#f7bd34', '#2fbf8f', '#a869e6'], ky = 0.42, Y = 800; SE(c, 980, 1000, 900, 90, 0.35, '#1c3f6b'); R(c, 180, Y, 1560, 190, [0, 0, 60, 60], LG(c, 0, Y, 0, Y + 190, '#e9eff6', '#b9c8d9')); P(c, [[280, Y - 150], [1640, Y - 150], [1740, Y + 10], [180, Y + 10]], LG(c, 0, Y - 150, 0, Y, '#ffffff', '#f0f5fa')); L(c, [[190, Y + 11], [1730, Y + 11]], '#ffffff', 8);
  A(5, (i) => { const x = 400 + i * 280, y = Y - 72, u = fr(t * 2 + i * 0.2), big = SHP[i](92), sm0 = SHP[i](82), ty = (v: Pt, oy = 0) => [x + v[0], y + v[1] * ky + oy]; SM(c, big.map((v) => ty(v, 5)), i < 2, '#ffffff'); const hole = big.map((v) => ty(v)); const pth = () => { if (i < 2) SM(c, hole, true, '#33465c'); else P(c, hole, '#33465c'); }; pth();
    const rest = 0, d = u < 0.42 ? lp(-960, rest, (u / 0.42) ** 2) : u < 0.52 ? -26 * Math.sin(Math.PI * (u - 0.42) / 0.1) : u < 0.62 ? 0 : 0, sink = sm(u, 0.56, 0.9) * 150, tk = 46, o = 1, fy = d + sink; const sl = (oy: number, k: string) => { const q = sm0.map((v) => ty(v, oy)); if (i < 2) SM(c, q, true, k, k, 10); else P(c, q, k, k, 14); };
    const body = () => { for (let z = 0; z <= 8; z++) sl(fy - z * tk / 8, mx(K[i], '#000000', 0.28 - z * 0.012)); sl(fy - tk, K[i]); const hi = sm0.map((v) => ty([v[0] * 0.78, v[1] * 0.78], fy - tk - 3)); if (i < 2) SM(c, hi, true, al('#ffffff', 0.22)); else P(c, hi, al('#ffffff', 0.22)); EL(c, x - 26, y + fy - tk - 12, 20, 6, al('#ffffff', 0.75), null, 0, -0.2); }; void o;
    if (d < -8 && u < 0.42) { SE(c, x, y, 110 * (1 + d / 1200), 46 * (1 + d / 1200), 0.3 * cl(1 + d / 700), '#1c3f6b'); body(); } else CP(c, () => { c.rect(0, -50, W, y + 50); hole.forEach((v, n) => (n ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); }, body);
    C(c, x, Y + 86, 26, K[i]); C(c, x - 7, Y + 78, 8, al('#ffffff', 0.5)); R(c, x - 46, Y + 126, 92, 12, 6, '#9fb2c8'); if (u > 0.42 && u < 0.6) { const v = (u - 0.42) / 0.18; c.globalAlpha = 1 - v; EL(c, x, y, 110 + v * 50, (110 + v * 50) * ky, null, K[i], 7); c.globalAlpha = 1; } }); GR(c, 0.03);
};

export const U0057TokenSorter: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
