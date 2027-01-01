import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Koordinat selari sebagai tali harpa bergetar. Teknik: garis gradien halus. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(83), AX = [200, 580, 960, 1340, 1720], LN = A(64, (i) => { const g = i % 3, b = [0.25, 0.55, 0.8][g]; return {g, v: A(5, (k) => cl([b, 1 - b, b * 0.8 + 0.1, 1 - b * 0.7, b][k] + (r0() - 0.5) * 0.24, 0.02, 0.98)), p: r0()}; });
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#15163f', '#1b1a52', '#0e0d2c'); c.fillRect(0, 0, W, H); GL(c, 960, 640, 1000, '#5a4bb0', 0.28); const Y = (v: number) => 990 - v * 640, K = ['#ffd98a', '#f5a96a', '#a9c4ff'];
  LN.forEach((l, i) => { const k = K[l.g], hit = Math.max(pulse(t, l.g / 3 + 0.12 + l.p * 0.05, 0.05), 0.12), am = 13 * Math.max(0, hit - 0.12) * 1.15; c.beginPath(); for (let s = 0; s < 4; s++) for (let q = s ? 1 : 0; q <= 16; q++) { const u = q / 16, e = u * u * (3 - 2 * u), x = lp(AX[s], AX[s + 1], u), y = lp(Y(l.v[s]), Y(l.v[s + 1]), e) + Math.sin(Math.PI * u) * am * Math.sin(TAU * (t * 50 + l.p * 7 + s * 0.3)); q || s ? c.lineTo(x, y) : c.moveTo(x, y); } c.strokeStyle = al(k, 0.05 + 0.13 * hit); c.lineWidth = 12; c.stroke(); c.strokeStyle = al(mx(k, '#ffffff', hit * 0.5), 0.28 + 0.65 * hit); c.lineWidth = 2.4; c.stroke(); void i; });
  LN.forEach((l) => { const u = fr(t * 2 + l.p) * 4, s = Math.min(3, Math.floor(u)), q = u - s, e = q * q * (3 - 2 * q), x = lp(AX[s], AX[s + 1], q), y = lp(Y(l.v[s]), Y(l.v[s + 1]), e); C(c, x, y, 3.6, al('#fff6dc', 0.75 * Math.sin(Math.PI * fr(t * 2 + l.p)))); });
  AX.forEach((x, i) => { c.fillStyle = LG(c, x - 7, 0, x + 7, 0, '#fff0c0', '#d9a83f', '#8a5f18'); c.fillRect(x - 6, 320, 12, 700); C(c, x, 320, 15, LG(c, x - 10, 308, x + 10, 334, '#fff6d6', '#c9922c')); R(c, x - 46, 1012, 92, 20, 10, LG(c, 0, 1012, 0, 1032, '#f5d27a', '#a87424')); A(9, (q) => L(c, [[x - 15, 350 + q * 80], [x + 15, 350 + q * 80]], '#f0cd7a', 3)); R(c, x - 46, 264, 92, 13, 6, al('#fff0c8', 0.55)); void i; }); GR(c, 0.06);
};

export const U0133HarpCoordinates: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
