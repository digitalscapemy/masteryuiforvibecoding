import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Peta haba jam lawan hari, sel berubah hangat sejuk. Teknik: flat vector. */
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
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#fff8ec', '#ffeeda'); C(c, 1700, 130, 380, al('#ffd9b0', 0.45)); R(c, 110, 92, 380, 30, 15, '#5a1e22'); R(c, 110, 142, 240, 15, 7, '#e5c4a8'); const gx = 66, gy = 92, x0 = 210, y0 = 260, sx = fr(t), K = ['#ffeed2', '#ffd08a', '#ff9f4d', '#ec5a33', '#a81f2e', '#5f0f24'], hc = (v: number) => { const q = cl(v) * 4.999, i = Math.floor(q); return mx(K[i], K[i + 1], q - i); };
  for (let j = 0; j < 7; j++) { R(c, 110, y0 + j * gy + 31, 62 - (j % 3) * 10, 13, 6, '#cfa98c'); for (let i = 0; i < 24; i++) { const d = Math.exp(-(((i - 10) / 3.4) ** 2)) * 0.62 + Math.exp(-(((i - 19) / 2.6) ** 2)) * 0.75, wk = j > 4 ? 0.62 : 1, v = d * wk * (0.75 + 0.45 * sn(t, 1, -(i * 0.04 + j * 0.07))) + 0.16 * os(t, 2, i * 0.13 + j * 0.31), cu = Math.exp(-((((i + 0.5) / 24 - sx) * 24 / 0.9) ** 2)) * sm(sx, 0, 0.05) * (1 - sm(sx, 0.95, 1)), x = x0 + i * gx, y = y0 + j * gy, e = 3 - cu * 4; R(c, x + e, y + e + 4, gx - 8 - e * 2, gy - 12 - e * 2, 15, al('#a8502c', 0.13)); R(c, x + e, y + e, gx - 8 - e * 2, gy - 12 - e * 2, 15, hc(v)); R(c, x + e + 5, y + e + 5, gx - 18 - e * 2, 9, 5, al('#ffffff', 0.22)); } }
  A(13, (i) => R(c, x0 + i * gx * 2 - 4, y0 + 7 * gy + 14, 30, 11, 5, '#cfa98c')); const cx = x0 + sx * 24 * gx; OP(c, sm(sx, 0, 0.05) * (1 - sm(sx, 0.95, 1)), () => { L(c, [[cx, y0 - 30], [cx, y0 + 7 * gy]], al('#5a1e22', 0.55), 4); P(c, [[cx - 16, y0 - 48], [cx + 16, y0 - 48], [cx, y0 - 22]], '#5a1e22'); }); A(6, (i) => R(c, 1480 + i * 52, 104, 44, 44, 12, K[i])); GR(c, 0.04);
};

export const U0107HeatmapQuilt: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
