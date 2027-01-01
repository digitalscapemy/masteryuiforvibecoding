import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App buku, buku terbang seperti burung dari telefon senja. Teknik: ilustrasi hangat bertekstur. */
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
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });

const BK = A(15, (i) => ({p: i / 15, k: ['#e8654a', '#4f8fc9', '#f2b84a', '#5fa883', '#c96a9a'][i % 5], r: 0.7 + ((i * 0.618) % 1) * 0.6, o: ((i * 0.382) % 1)}));
const draw = (c: Ctx, t: number) => {
  BG(c, '#3a2f6b', '#9a5f8f', '#f5a983'); GL(c, 960, 900, 900, '#ffd9a0', 0.55); A(50, (i) => C(c, (i * 271) % 1920, (i * 109) % 420, 1.5 + (i % 3), al('#fff3d8', 0.25 + 0.55 * os(t, 2, i * 0.17)))); A(5, (i) => { const x = fr(t + i * 0.22) * 2700 - 420, y = 260 + i * 90; A(4, (k) => EL(c, x + k * 90, y + 12 * Math.sin(k * 2 + i), 130 - Math.abs(k - 1.5) * 20, 26, al('#ffd0b8', 0.28))); }); SM(c, [[-60, 1160], [-60, 860], [300, 800], [760, 870], [1300, 790], [1980, 860], [1980, 1160]], true, '#6b4580'); SM(c, [[-60, 1160], [-60, 950], [500, 900], [1100, 960], [1980, 900], [1980, 1160]], true, '#4a3068'); A(44, (i) => { const x = i * 45, h = 26 + (i * 29) % 46; PA(c, `M${x - 6} ${950 + 20 * Math.sin(i * 0.3)}Q${x + 2} ${930 - h} ${x + 9 + 8 * sn(t, 1, i * 0.06)} ${920 - h}Q${x + 8} 940 ${x + 9} ${960 + 20 * Math.sin(i * 0.3)}Z`, '#4a3068'); });
  const X = 960, Y = 900; P(c, [[X - 150, Y - 40], [X + 150, Y - 40], [X + 520, -20], [X - 520, -20]], LG(c, 0, Y, 0, 0, al('#ffe9a8', 0.5), al('#ffe9a8', 0))); SE(c, X, Y + 90, 330, 44, 0.5, '#1c1030'); P(c, [[X - 210, Y + 76], [X + 210, Y + 76], [X + 156, Y - 74], [X - 156, Y - 74]], '#241a44'); P(c, [[X - 210, Y + 76], [X + 210, Y + 76], [X + 206, Y + 96], [X - 206, Y + 96]], '#120c28'); P(c, [[X - 186, Y + 60], [X + 186, Y + 60], [X + 140, Y - 62], [X - 140, Y - 62]], LG(c, 0, Y - 62, 0, Y + 60, '#fff6d0', '#ffd98a')); A(4, (i) => R(c, X - 100 - i * 10, Y - 36 + i * 24, 200 + i * 20 - (i % 2) * 50, 8 + i, 4, al('#c9803a', 0.55)));
  const pos = (b: (typeof BK)[0], d = 0) => { const u = fr(t + b.p - d), a = TAU * (u * 1.6 + b.o), r = 60 + 620 * u ** 0.8 * b.r; return {u, x: X + Math.cos(a) * r, y: Y - 60 - u * 980 + Math.sin(a) * r * 0.22, z: Math.sin(a), a}; }; BK.map((b) => ({b, q: pos(b)})).sort((m, n) => m.q.z - n.q.z).forEach(({b, q}) => { const nx = pos(b, -0.004), s = (0.55 + 0.45 * (q.z * 0.5 + 0.5)) * sm(q.u, 0.01, 0.16) * 1.3, o = 1 - sm(q.u, 0.88, 0.98), fp = Math.sin(TAU * (t * 9 + b.o * 3)), hd = cl((nx.x - q.x) * 0.06, -0.45, 0.45); if (s < 0.03 || o < 0.01) return; OP(c, o, () => T(c, q.x, q.y + fp * 8, hd, s, () => { const wy = -58 * fp, wm = -26 * fp - 22; for (const d of [-1, 1]) { const ed: Pt[] = [[0, 0], [d * 54, wm], [d * 124, wy]]; c.beginPath(); c.moveTo(0, 12); c.quadraticCurveTo(d * 54, wm + 12, d * 130, wy + 12); c.lineTo(d * 118, wy + 82); c.quadraticCurveTo(d * 50, wm + 82, 0, 78); c.closePath(); c.fillStyle = b.k; c.fill(); for (let k = 2; k >= 0; k--) { c.beginPath(); c.moveTo(0, k * 3); c.quadraticCurveTo(d * 54, wm + k * 3 - 6, d * 122, wy + k * 3); c.lineTo(d * 111, wy + 68 + k * 3); c.quadraticCurveTo(d * 50, wm + 62 + k * 3, 0, 66 + k * 3); c.closePath(); c.fillStyle = k ? '#e5d3b0' : d < 0 ? '#fffaf0' : '#f6ebd6'; c.fill(); } A(4, (k) => { c.beginPath(); c.moveTo(d * 16, lp(0, 58, (k + 1) / 5) + wm * 0.3); c.quadraticCurveTo(d * 54, wm + 6 + (k + 1) * 11, d * 100, wy * 0.84 + wm * 0.1 + (k + 1) * 12); c.strokeStyle = al('#8a6a4a', 0.35); c.lineWidth = 3.5; c.stroke(); }); void ed; } L(c, [[0, 0], [0, 76]], al('#8a6a4a', 0.6), 4); P(c, [[-5, 70], [5, 70], [7, 108], [0, 98], [-7, 108]], '#ffe08a'); })); }); A(26, (i) => { const u = fr(t * 2 + i * 0.137), x = X + Math.sin(i * 2.3 + u * 5) * (60 + u * 330); P(c, ST(x, Y - 60 - u * 800, 9 * Math.sin(Math.PI * u), 4, 0.3), '#fff0b8'); }); GR(c, 0.1);
};

export const U0179FlyingBooksApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
