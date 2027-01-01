import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pokok dengan komponen UI sebagai daun. Teknik: cat air. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const BO = (x: number, y: number, r: number, n: number, j: number, sd: number, ky = 1) => { const q = mulberry32(sd); return A(n, (i) => { const a = (i / n) * TAU, k = r * (1 - j / 2 + q() * j); return [x + Math.cos(a) * k, y + Math.sin(a) * k * ky]; }); };
const WC = (c: Ctx, p: Pt[], k: string, sd = 1, a = 0.3, j = 9) => { for (let n = 0; n < 4; n++) { const q = mulberry32(sd * 31 + n); SM(c, p.map((v) => [v[0] + (q() - 0.5) * j * (1 + n * 0.5), v[1] + (q() - 0.5) * j * (1 + n * 0.5)]), true, al(k, a)); } const q = mulberry32(sd * 31); SM(c, p.map((v) => [v[0] + (q() - 0.5) * j, v[1] + (q() - 0.5) * j]), true, null, al(mx(k, '#000000', 0.25), 0.35), 2.5); };

const r0 = mulberry32(19), TW: {a: Pt; b: Pt; w: number; d: number}[] = []; const grow = (x: number, y: number, a: number, l: number, d: number) => { const e = [x + Math.cos(a) * l, y + Math.sin(a) * l]; TW.push({a: [x, y], b: e, w: 46 * 0.62 ** d, d}); if (d < 5) { const n = d < 1 ? 3 : 2; for (let i = 0; i < n; i++) grow(e[0], e[1], a + (i - (n - 1) / 2) * (d < 1 ? 0.62 : 0.72) + (r0() - 0.5) * 0.25, l * (0.7 + r0() * 0.14), d + 1); } }; grow(1290, 900, -Math.PI / 2 - 0.03, 210, 0);
const LV = TW.filter((q) => q.d > 2).map((q, i) => ({p: q.b, k: ['#5aa46a', '#8cc07a', '#3f8fb5', '#f0a98a', '#6fb7a8', '#e8c36a'][i % 6], s: r0(), v: i % 5, sd: 100 + i})).filter((_, i) => i % 3 !== 2);
const cp = (c: Ctx, k: string, v: number, sd: number) => { const w = [44, 34, 50, 26, 40][v], h = [17, 25, 12, 26, 20][v]; WC(c, [[-w, -h + 5], [-w + 5, -h], [0, -h - 1], [w - 5, -h], [w, -h + 5], [w, h - 5], [w - 5, h], [0, h + 1], [-w + 5, h], [-w, h - 5]], k, sd, 0.3, 4); if (v === 0) R(c, -20, -4, 40, 8, 4, al('#ffffff', 0.85)); else if (v === 1) { R(c, -24, -16, 48, 18, 4, al('#ffffff', 0.7)); R(c, -24, 8, 30, 6, 3, al('#ffffff', 0.7)); } else if (v === 2) C(c, 34, 0, 9, al('#ffffff', 0.9)); else if (v === 3) PA(c, 'M-9 1L-3 8L10-7', null, al('#ffffff', 0.9), 5); else { R(c, -28, -9, 34, 6, 3, al('#ffffff', 0.75)); R(c, -28, 4, 52, 5, 2, al('#ffffff', 0.6)); } };
const draw = (c: Ctx, t: number) => {
  BG(c, '#fdf8ee', '#f4ecd9'); WC(c, BO(1250, 420, 640, 16, 0.25, 5, 0.66), '#bfe0e6', 5, 0.13, 30); WC(c, BO(360, 250, 240, 12, 0.3, 6, 0.5), '#f9d7b8', 6, 0.16, 20); WC(c, [[-60, 930], [300, 880], [800, 915], [1300, 870], [1980, 920], [1980, 1140], [-60, 1140]], '#a9c98a', 7, 0.26, 26); WC(c, [[-60, 1000], [500, 960], [1100, 1000], [1980, 965], [1980, 1140], [-60, 1140]], '#7fb07a', 8, 0.24, 22);
  const sw = (x: number, y: number) => x + 16 * sn(t, 1, y / 1400) * ((900 - y) / 800) ** 1.4; TW.forEach((q, i) => { const a = [sw(q.a[0], q.a[1]), q.a[1]], b = [sw(q.b[0], q.b[1]), q.b[1]], nx = (b[1] - a[1]) / 200, w = q.w, an = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, cx = Math.cos(an), cy = Math.sin(an); void nx; const w2 = w * 0.62; P(c, [[a[0] - cx * w / 2, a[1] - cy * w / 2], [b[0] - cx * w2 / 2, b[1] - cy * w2 / 2], [b[0] + cx * w2 / 2, b[1] + cy * w2 / 2], [a[0] + cx * w / 2, a[1] + cy * w / 2]], al(['#8a6448', '#7a563c', '#97704f'][i % 3], 0.8)); });
  LV.forEach((l, i) => { const x = sw(l.p[0], l.p[1]), y = l.p[1], g = 0.8 + 0.25 * os(t, 1, l.s); T(c, x, y, 0.16 * sn(t, 2, l.s), g * 0.95, () => cp(c, l.k, l.v, l.sd)); if (i % 6 === 0) { const u = fr(t + l.s); T(c, x - u * 900 + 60 * sn(t, 3, l.s) * u, y + u * u * (960 - y), u * 7 + 0.3, 0.7 * (1 - sm(u, 0.85, 1)) * sm(u, 0, 0.1), () => cp(c, l.k, l.v, l.sd)); } });
  A(16, (i) => { const x = 40 + i * 122; SM(c, [[x, 1075], [x + 6 + 8 * sn(t, 1, i * 0.1), 1020], [x + 14 + 14 * sn(t, 1, i * 0.1), 970 + (i % 3) * 16]], false, null, al('#5f8f5a', 0.6), 6); }); GR(c, 0.09);
};

export const U0078ComponentTree: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
