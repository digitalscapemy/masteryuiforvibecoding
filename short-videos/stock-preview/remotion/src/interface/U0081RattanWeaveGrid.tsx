import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, useT, W} from '../lib';

/** Anyaman rotan jadi grid layout, bilah menyusup atas bawah. Teknik: kraf rakyat lukis. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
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
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const N = 16, M = 10, G = 124;
const draw = (c: Ctx, t: number) => {
  BG(c, '#3a2412'); const co = (i: number, v: boolean) => { const g = [['#dcae6a', '#b98443'], ['#e8c488', '#c8985a'], ['#5f8a4a', '#43683a'], ['#dcae6a', '#b98443'], ['#4a3222', '#33200f']]; return v ? g[[0, 1, 0, 3, 2, 2, 0, 1, 4, 0, 1, 2, 2, 0, 1, 3][i % 16]] : g[[1, 0, 2, 0, 1, 4, 0, 2, 1, 0][i % 10]]; };
  const strip = (x: number, y: number, w: number, h: number, k: string[], v: boolean, off: number) => { R(c, x, y, w, h, 3, v ? LG(c, x, 0, x + w, 0, k[1], mx(k[0], '#ffffff', 0.12), k[1]) : LG(c, 0, y, 0, y + h, k[1], mx(k[0], '#ffffff', 0.12), k[1])); for (let q = 1; q < 7; q++) { const o = (q / 7) * (v ? w : h); L(c, v ? [[x + o, y], [x + o, y + h]] : [[x, y + o], [x + w, y + o]], al('#3a2009', 0.13 + (q % 2) * 0.1), 2.5); } const kn = fr(off) * (v ? h : w); if (v) L(c, [[x + 6, y + kn], [x + w - 6, y + kn]], al('#3a2009', 0.25), 4); else L(c, [[x + kn, y + 6], [x + kn, y + h - 6]], al('#3a2009', 0.25), 4); };
  const s = 102, e = (G - s) / 2, dr = (i: number) => kf(t, [[fr(i * 0.055), 0], [fr(i * 0.055 + 0.12), 1], [fr(i * 0.055 + 0.3), 0]].sort((a, b) => a[0] - b[0]));
  for (let i = 0; i < N; i++) strip(i * G + e - 30, -20, s, H + 40, co(i, true), true, t + i * 0.37); for (let j = 0; j < M; j++) { const y = j * G + e - 70, l = dr(j), x = l * (j % 2 ? 1 : -1) * 90; void x; for (let i = 0; i < N; i++) { const over = (i + j) % 2 === 0, cx = i * G - 30; if (over) { SH(c, cx - 5, y + 7, G + 10, s, 4, 9, 0.5, '#1a0d03'); } } strip(-40, y, W + 80, s, co(j, false), false, t + j * 0.23); const u = fr(t * 2 + j * 0.13) * 2600 - 340; P(c, [[u, y], [u + 120, y], [u + 90, y + s], [u - 30, y + s]], al('#fff3d2', 0.16)); for (let i = 0; i < N; i++) if ((i + j) % 2) { const cx = i * G + e - 30, k = co(i, true); SH(c, cx, y - 6, s, s + 14, 4, 9, 0.5, '#1a0d03'); strip(cx, y - 10, s, s + 20, k, true, t + i * 0.37 + j * 0.2); const bl = pulse(t, fr((i + j) / 26), 0.05); if (bl > 0.02) R(c, cx, y - 10, s, s + 20, 3, al('#fff3d2', 0.35 * bl)); } }
  c.fillStyle = RG(c, 800, 420, 1400, al('#fff0c8', 0.2), al('#1a0d03', 0), al('#1a0d03', 0.5)); c.fillRect(0, 0, W, H); GR(c, 0.09);
};

export const U0081RattanWeaveGrid: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
