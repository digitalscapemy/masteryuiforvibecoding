import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta serakan kelip-kelip bergerak ke arah garis trend. Teknik: lukisan malam. */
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
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(52), N = 90, FF = A(N, () => ({x: 380 + r0() * 1380, y: 180 + r0() * 620, e: (r0() + r0() - 1) * 120, p: r0(), s: 0.6 + r0() * 0.8}));
const draw = (c: Ctx, t: number) => {
  BG(c, '#081330', '#12284f', '#1f4a5c'); C(c, 300, 190, 74, '#f4f0d4'); GL(c, 300, 190, 420, '#dfe8c8', 0.3); EL(c, 276, 170, 16, 12, al('#c9c3a0', 0.6)); EL(c, 322, 214, 22, 16, al('#c9c3a0', 0.5)); A(70, (i) => C(c, (i * 277) % 1920, (i * 131) % 560, 1 + (i % 3) * 0.7, al('#ffffff', 0.2 + 0.4 * os(t, 2, i * 0.19)))); SM(c, [[-40, 1120], [-40, 820], [360, 760], [820, 830], [1300, 750], [1980, 820], [1980, 1120]], true, '#123a44'); A(22, (i) => { const x = i * 92 - 10, h = 70 + (i * 37) % 90, y = 820 + 20 * Math.sin(i); P(c, [[x - 32, y], [x, y - h], [x + 32, y]], '#0f3039'); P(c, [[x - 26, y - h * 0.4], [x, y - h * 1.3], [x + 26, y - h * 0.4]], '#0f3039'); });
  const g = kf(t, [[0.08, 0], [0.4, 1], [0.64, 1], [0.94, 0]]), ly = (x: number) => 790 - (x - 380) * 0.4; L(c, [[330, 860], [1800, 860]], al('#bfe8d8', 0.35), 4); L(c, [[330, 150], [330, 860]], al('#bfe8d8', 0.35), 4); A(10, (i) => L(c, [[330 + (i + 1) * 145, 852], [330 + (i + 1) * 145, 868]], al('#bfe8d8', 0.35), 4)); A(5, (i) => L(c, [[322, 860 - (i + 1) * 130], [338, 860 - (i + 1) * 130]], al('#bfe8d8', 0.35), 4)); const e = lp(380, 1780, sm(g, 0.3, 1)); if (g > 0.3) { const o = sm(g, 0.3, 0.6); L(c, [[380, ly(380)], [e, ly(e)]], al('#e8ff9a', 0.1 * o), 90); L(c, [[380, ly(380)], [e, ly(e)]], al('#e8ff9a', 0.2 * o), 22); L(c, [[380, ly(380)], [e, ly(e)]], al('#f8ffd0', 0.9 * o), 5); }
  FF.forEach((f, i) => { const w = 1 - g * 0.72, x = f.x + (40 * sn(t, 1, f.p) + 22 * sn(t, 3, f.p * 2)) * w, y = lp(f.y, ly(f.x) + f.e, g) + (34 * sn(t, 2, f.p + 0.3) + 12 * sn(t, 5, f.p)) * w, b = 0.35 + 0.65 * os(t, 4, f.p) ** 1.5, r = 5.5 * f.s; GL(c, x, y, r * 9 * (0.7 + 0.5 * b), '#d8ff6a', 0.6 * b); EL(c, x - 5, y - 4, 7 * f.s, 3 * f.s, al('#ffffff', 0.35), null, 0, -0.6 + 0.5 * sn(t, 30, f.p)); C(c, x, y, r * (0.75 + 0.3 * b), mx('#a8c83a', '#fdffe0', b)); void i; });
  A(130, (i) => { const x = i * 15.2 - 10, h = 70 + (i * 53) % 110, s = 14 * sn(t, 1, i * 0.03); PA(c, `M${x - 6} 1090Q${x + s * 0.4} ${1090 - h * 0.6} ${x + s + (i % 7 - 3) * 5} ${1090 - h}Q${x + 8 + s * 0.4} ${1090 - h * 0.5} ${x + 8} 1090Z`, ['#0b2a2c', '#123c38', '#0e3330'][i % 3]); }); GR(c, 0.08);
};

export const U0117FireflyScatter: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
