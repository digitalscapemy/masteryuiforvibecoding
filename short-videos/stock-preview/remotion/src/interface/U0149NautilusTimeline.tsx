import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Garis masa lingkaran cangkerang nautilus, ruang terisi. Teknik: ilustrasi sains. */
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
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(66), SD = A(700, () => [r0() * W, r0() * H, 1 + r0() * 3, r0()]), B = 0.196, RS = (a: number) => 410 * Math.exp(-B * a);
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#f4e2c0', '#e9d0a4', '#d9ba88'); c.fillRect(0, 0, W, H); A(9, (i) => SM(c, A(12, (k) => [k * 180 - 30, 70 + i * 130 + Math.sin(k * 0.8 + i) * 22]), false, null, al('#b8925a', 0.16), 16)); SD.forEach((s) => C(c, s[0], s[1], s[2], al(s[3] > 0.5 ? '#ffffff' : '#a87c44', 0.45))); const X = 720, Y = 560, n = 26, rt = -0.35 + 0.05 * sn(t), pt = (a: number, f = 1) => { const r = RS(a) * f; return [X + Math.cos(-a + rt) * r, Y + Math.sin(-a + rt) * r]; }, T0 = TAU * 2.9; SE(c, X + 40, Y + 60, 470, 430, 0.45, '#6b4a1c'); const ou = A(181, (i) => pt((i / 180) * T0)); P(c, ou.map((p) => [p[0] + 12, p[1] + 18]), al('#6b4a1c', 0.3)); P(c, A(73, (i) => pt((i / 72) * TAU)), '#fff8ec');
  const g = kf(t, [[0.04, 0], [0.58, 1], [0.78, 1], [0.97, 0]]) * n; for (let i = 0; i < n; i++) { const a0 = 0.62 + (i / n) * (T0 - 1.2), a1 = 0.62 + ((i + 1) / n) * (T0 - 1.2), inr = Math.exp(-B * TAU), v = cl(g - i), sp = (a: number) => A(9, (q) => { const u = q / 8; return pt(a + 0.17 * Math.sin(Math.PI * u), lp(0.975, inr * 1.03, u)); }), ch = [...A(7, (q) => pt(lp(a0, a1, q / 6), 0.97)), ...sp(a1).slice(1), ...A(7, (q) => pt(lp(a1, a0, q / 6), inr * 1.03)), ...sp(a0).slice(1, -1).reverse()], m = pt((a0 + a1) / 2, 0.68), rr = RS(a0) * 0.42; P(c, ch, RG(c, m[0], m[1], rr * 1.5, '#fffaf0', '#f4dcc2', '#d9a888')); if (v > 0) { const k = mx(mx('#ffb08a', '#f2786a', i / n), '#1f9a94', cl((i - 12) / 14)); CP(c, () => ch.forEach((p, q) => (q ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))), () => { C(c, m[0], m[1], rr * 2.2 * sm(v), RG(c, m[0] - rr * 0.3, m[1] - rr * 0.3, rr * 2.2, mx(k, '#ffffff', 0.5), k, mx(k, '#5a1a1a', 0.25))); EL(c, m[0] - rr * 0.3, m[1] - rr * 0.35, rr * 0.34, rr * 0.16, al('#ffffff', 0.55 * v), null, 0, -0.6); }); } P(c, ch, null, '#fffdf6', Math.max(2.5, 9 * RS(a0) / 410)); P(c, ch, null, al('#b0785a', 0.35), 2); if (i < 12) { const e = pt((a0 + a1) / 2, 1.075); C(c, e[0], e[1], 8 + 3 * v, mx('#c9a57a', '#1f9a94', v)); } }
  const op = [...A(25, (i) => pt(-0.05 + (i / 24) * 0.72)), ...A(13, (i) => { const u = i / 12; return pt(0.67 + 0.17 * Math.sin(Math.PI * u) - u * 0.0, lp(1, 0.3, u)); }), pt(0, 0.34)]; P(c, op, LG(c, ...(pt(0) as [number, number]), ...(pt(0.6, 0.4) as [number, number]), '#fff6e8', '#e5b898')); L(c, A(160, (i) => pt((i / 159) * T0)), '#c9825f', 12); L(c, A(160, (i) => pt((i / 159) * T0, 0.985)), '#fffaf0', 6); A(20, (i) => { const a = 0.7 + i * 0.27; if (a < TAU) L(c, [pt(a, 1.012), pt(a + 0.05, 0.955)], al('#b0623f', 0.75), 9 * (1 - i / 34)); });
  A(4, (i) => { const y = 380 + i * 104; C(c, 1390, y, 20, ['#ffb08a', '#f2786a', '#8fb09a', '#1f9a94'][i]); R(c, 1436, y - 16, [300, 240, 270, 190][i], 18, 9, al('#7a5228', 0.6)); R(c, 1436, y + 12, [180, 150, 160, 120][i], 10, 5, al('#7a5228', 0.25)); }); GR(c, 0.08);
};

export const U0149NautilusTimeline: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.66) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
