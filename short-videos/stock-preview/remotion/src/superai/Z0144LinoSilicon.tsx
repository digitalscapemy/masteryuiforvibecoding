import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cip sebagai matahari atas ladang: sinar berputar, ladang beralun. Teknik: linocut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f4e8cf'); const X = 960, Y = 560, K = '#17120f', RD1 = '#d6321f'; R(c, 50, 50, W - 100, H - 100, 0, K); c.save(); c.beginPath(); c.rect(62, 62, W - 124, H - 124); c.clip(); c.fillStyle = '#f4e8cf'; c.fillRect(0, 0, W, H); const N = 30; for (let i = 0; i < N; i++) { const a = (i / N) * TAU + (TAU / N) * t * 2, w = 0.052, j = i % 3; for (let k = 0; k < 7; k++) { const r0 = 300 + k * 150 + (i % 2) * 40, r1 = r0 + 118 - (k % 2) * 26; P(c, [[X + Math.cos(a - w) * r0, Y + Math.sin(a - w) * r0], [X + Math.cos(a - w * 1.05) * r1, Y + Math.sin(a - w * 1.05) * r1], [X + Math.cos(a) * (r1 + 16), Y + Math.sin(a) * (r1 + 16)], [X + Math.cos(a + w * 1.02) * r1, Y + Math.sin(a + w * 1.02) * r1], [X + Math.cos(a + w) * r0, Y + Math.sin(a + w) * r0]], '#e5a032'); } void j; } for (let i = 0; i < 90; i++) { const a = i * 2.4, r = 280 + (i * 97) % 900; L(c, [[X + Math.cos(a) * r, Y + Math.sin(a) * r], [X + Math.cos(a) * (r + 30), Y + Math.sin(a) * (r + 30)]], '#17120f44', 4); }
  for (let s = 0; s < 4; s++) for (let i = 0; i < 7; i++) T(c, X, Y - 30, (s * TAU) / 4, 1, () => { const g = os(t, 2, (s * 7 + i) / 28); R(c, -174 + i * 52, -286 - 12 * g, 30, 76, 3, K); R(c, -166 + i * 52, -278 - 12 * g, 13, 44, 2, '#f4e8cf'); }); R(c, X - 212, Y - 242, 424, 424, 10, K); for (let i = 0; i < 26; i++) { const o = -190 + i * 15.4; L(c, [[X - 196, Y - 30 + o], [X - 196 + 22 + (i * 7) % 20, Y - 30 + o]], '#f4e8cf', 5); L(c, [[X + 196, Y - 30 + o], [X + 196 - 22 - (i * 5) % 20, Y - 30 + o]], '#f4e8cf', 5); L(c, [[X + o, Y - 226], [X + o, Y - 226 + 18 + (i * 11) % 20]], '#f4e8cf', 5); } R(c, X - 124, Y - 154, 248, 248, 6, RD1); R(c, X - 124, Y - 154, 248, 248, 6, undefined, '#f4e8cf', 9); for (let i = 0; i < 4; i++) { const q = 100 - i * 25, l = fr(t * 2 - i * 0.12 + 0.07) < 0.5 ? '#f4e8cf' : K; P(c, [[X, Y - 30 - q], [X + q, Y - 30], [X, Y - 30 + q], [X - q, Y - 30]], i % 2 ? RD1 : l === K ? K : '#f4e8cf', K, 5); }
  const hl = (y: number, a: number, f: number, s: number) => A(60, (i) => [i * 34 - 20, y + a * Math.sin(i * f + s)]); P(c, [...hl(790, 26, 0.12, 1), [W, H], [0, H]], K); const nF = 26; for (let i = 0; i < nF; i++) { const u = (i + fr(t * 2)) / nF - 0.5, x0 = X + u * 900, x1 = X + u * 5200; const w0 = 5, w1 = 62; P(c, [[x0 - w0, 808 + 20 * Math.sin(x0 * 0.0035 + 1)], [x0 + w0, 808 + 20 * Math.sin(x0 * 0.0035 + 1)], [x1 + w1, H], [x1 - w1, H]], '#f4e8cf'); for (let k = 1; k < 8; k++) { const v = Math.pow(k / 8, 1.6), x = mx(x0, x1, v), y = mx(808, H, v), s = 5 + 24 * v; L(c, [[x - s * 0.8, y + s * 0.5], [x + s * 0.8, y - s * 0.5]], K, 2 + 4 * v); } } for (const [x, s] of [[210, 1], [330, 0.7], [1630, 0.85], [1750, 1.1]]) { const y = 800, sw = 5 * wave(t, 1, x / 500); L(c, [[x, y + 20], [x + sw * 0.4, y - 110 * s]], K, 16 * s); S(c, A(14, (i) => { const a = (i / 14) * TAU, r = (i % 2 ? 70 : 58) * s; return [x + sw + Math.cos(a) * r, y - 150 * s + Math.sin(a) * r * 1.25]; }), K); for (let i = 0; i < 9; i++) L(c, [[x + sw - 34 * s + (i % 3) * 26 * s, y - 200 * s + Math.floor(i / 3) * 38 * s], [x + sw - 14 * s + (i % 3) * 26 * s, y - 212 * s + Math.floor(i / 3) * 38 * s]], '#f4e8cf', 5 * s); } c.restore(); GR(c, 0.16);
};

export const Z0144LinoSilicon: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
