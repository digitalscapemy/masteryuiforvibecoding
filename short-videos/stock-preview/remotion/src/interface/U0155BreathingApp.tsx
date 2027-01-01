import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App meditasi, bulatan nafas mengembang dan teratai. Teknik: cat air. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const BO = (x: number, y: number, r: number, n: number, j: number, sd: number, ky = 1) => { const q = mulberry32(sd); return A(n, (i) => { const a = (i / n) * TAU, k = r * (1 - j / 2 + q() * j); return [x + Math.cos(a) * k, y + Math.sin(a) * k * ky]; }); };
const WC = (c: Ctx, p: Pt[], k: string, sd = 1, a = 0.3, j = 9) => { for (let n = 0; n < 4; n++) { const q = mulberry32(sd * 31 + n); SM(c, p.map((v) => [v[0] + (q() - 0.5) * j * (1 + n * 0.5), v[1] + (q() - 0.5) * j * (1 + n * 0.5)]), true, al(k, a)); } const q = mulberry32(sd * 31); SM(c, p.map((v) => [v[0] + (q() - 0.5) * j, v[1] + (q() - 0.5) * j]), true, null, al(mx(k, '#000000', 0.25), 0.35), 2.5); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#eef1fa', '#dfe6f5', '#d3e0ee'); A(4, (i) => { const y = 430 + i * 90, p = [[-60, 1150], ...A(13, (k) => [k * 170 - 40, y - 130 * Math.abs(Math.sin(k * 0.9 + i * 1.7)) - 20]), [2000, 1150]]; WC(c, p, ['#b3bfe0', '#a2b4dc', '#8fa9d0', '#7f9fc2'][i], i + 3, 0.1, 18); }); A(4, (i) => { const x = fr(t + i * 0.27) * 2800 - 500; EL(c, x, 560 + i * 60, 420, 34, al('#ffffff', 0.3)); }); WC(c, [[-60, 840], [500, 822], [1200, 838], [1980, 820], [1980, 1150], [-60, 1150]], '#8fb3d0', 11, 0.2, 14); A(16, (i) => { const x = (i * 263) % 1920 + 14 * sn(t, 1, i * 0.13); SM(c, [[x, 870 + (i * 31) % 190], [x + 60, 866 + (i * 31) % 190], [x + 130, 871 + (i * 31) % 190]], false, null, al('#ffffff', 0.5), 4); });
  const X = 1260, Y = 500, b = 0.5 - 0.5 * Math.cos(TAU * t * 2); T(c, X, Y, 0, 1, () => { WC(c, [[-190, -350], [-150, -388], [150, -388], [190, -350], [190, 350], [150, 388], [-150, 388], [-190, 350]], '#4a5a8f', 21, 0.24, 5); R(c, -168, -364, 336, 728, 34, '#f7f9fe'); R(c, -34, -350, 68, 11, 5, al('#4a5a8f', 0.5)); R(c, -60, 262, 120, 15, 7, al('#8a94c4', 0.6)); R(c, -38, 292, 76, 10, 5, al('#8a94c4', 0.35)); }); [[330, '#c9b6e8', 0.13], [262, '#a8b4ea', 0.16], [196, '#8fb6e6', 0.2], [132, '#7fc4d8', 0.26]].forEach(([r, k, a], i) => WC(c, BO(X, Y - 30, (r as number) * (0.52 + 0.5 * sm(b, 0, 1 - i * 0.06)), 22, 0.05, i + 31), k as string, i + 40, a as number, 7)); C(c, X, Y - 30, 26 + 22 * b, al('#ffffff', 0.85));
  A(8, (i) => { const a = (i / 8) * TAU + t * TAU / 8, r = 110 + 210 * b; C(c, X + Math.cos(a) * r, Y - 30 + Math.sin(a) * r, 8, al('#ffffff', 0.9)); }); const lot = (x: number, y: number, s: number, o: number) => T(c, x, y + 5 * sn(t, 1, o), 0, s, () => { WC(c, BO(0, 44, 150, 14, 0.12, 60, 0.24), '#6fae96', 61, 0.25, 6); const op = 0.82 + 0.18 * b; [-1, 1].forEach((d) => [1.15, 0.78, 0.4].forEach((a, i) => T(c, 0, 30, d * a * op, 1, () => WC(c, [[0, 0], [-32, -60], [-20, -118], [0, -142], [20, -118], [32, -60]], ['#e8a8c8', '#f0bcd6', '#f6d0e2'][i], 70 + i, 0.27, 5)))); WC(c, [[0, 30], [-34, -36], [-20, -98], [0, -122], [20, -98], [34, -36]], '#fbe2ee', 75, 0.35, 5); C(c, 0, 6, 11, '#f5cf7a'); }); lot(1610, 950, 0.9, 0.2); lot(900, 985, 0.75, 0.6); lot(1290, 1000, 1.05, 0); lot(380, 960, 0.5, 0.4); GR(c, 0.09);
};

export const U0155BreathingApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
