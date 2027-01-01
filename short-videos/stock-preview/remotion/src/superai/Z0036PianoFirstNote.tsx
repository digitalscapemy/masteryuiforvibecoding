import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Satu kekunci piano ditekan: kekunci turun, gelung bunyi naik. Teknik: minimal grafik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#ffd33d', '#ffc41f'); const n = 9, KW = 232, Y = 640, SK = 210, seq = [4, 2, 6, 4], u = fr(t) * 4 + 0.35, b = Math.floor(u) % 4, f = u - Math.floor(u), x0 = (i: number) => -80 + i * KW, pr = (i: number) => (i === seq[b] ? Math.sin(Math.PI * cl(f / 0.75)) ** 0.6 : 0);
  for (let j = 0; j < 4; j++) for (let k = 0; k < 2; k++) { const q = (fr(t) * 4 + 0.35 - j + 4) % 4 / 2.4 - k * 0.14; if (q <= 0 || q >= 1) continue; const cx = x0(seq[j]) + KW / 2 + SK * 0.75, r = 60 + q * 640; c.beginPath(); c.arc(cx, Y - 40, r, Math.PI, TAU); c.strokeStyle = k ? '#ffffff' : '#151515'; c.globalAlpha = Math.min(1, (1 - q) * 2); c.lineWidth = (1 - q) * 34 + 2; c.stroke(); c.globalAlpha = 1; }
  P(c, [[0, Y - 46], [W, Y - 46], [W, Y + 20], [0, Y + 20]], '#151515'); R(c, 0, Y - 46, W, 12, 0, '#e5352b');
  for (let i = -2; i < n + 1; i++) { const d = 30 * pr(i), x = x0(i), on = pr(i); P(c, [[x + SK, Y], [x + SK + KW - 6, Y], [x + KW - 6, 985 + d], [x, 985 + d]], LG(c, 0, Y, 0, 990, on > 0.02 ? M('#d8d4ca', '#ffe98a', on) : '#d8d4ca', '#ffffff')); P(c, [[x, 985 + d], [x + KW - 6, 985 + d], [x + KW - 6, 1100], [x, 1100]], M('#cfcabf', '#f2c53a', on)); if (on < 0.5 && pr(i - 1) > 0.02) P(c, [[x + SK, Y], [x, 985], [x, 985 + 30 * pr(i - 1)]], '#8d887c'); L(c, [[x + SK, Y], [x, 985 + d]], '#151515', 5); }
  for (let i = -2; i < n; i++) { const o = (i + 7) % 7; if (o === 2 || o === 6) continue; const x = x0(i) + KW - 70, k = SK / 345, yb = Y + 196, tx = (y: number, a: number) => x + a + (985 - y) * k; P(c, [[tx(yb, 0) + 26, yb + 26], [tx(yb, 128) + 26, yb + 26], [tx(Y, 128) + 20, Y], [tx(Y, 0) + 20, Y]], '#00000022'); P(c, [[tx(yb, 0), yb - 26], [tx(yb, 128), yb - 26], [tx(Y, 128), Y - 40], [tx(Y, 0), Y - 40]], LG(c, 0, Y, 0, yb, '#111111', '#3a3a3a')); P(c, [[tx(yb, 0), yb - 26], [tx(yb, 128), yb - 26], [tx(yb, 128) - 8, yb + 12], [tx(yb, 0) - 8, yb + 12]], '#1b1b1b'); L(c, [[tx(yb, 18), yb - 36], [tx(Y, 18), Y - 36]], '#ffffff33', 7); }
  for (let j = 0; j < 4; j++) { const q = (fr(t) * 4 + 0.35 - j + 4) % 4 / 3; if (q >= 1) continue; const cx = x0(seq[j]) + KW / 2 + SK * 0.75 + 50 * Math.sin(q * 6), y = Y - 90 - q * 560, s = Math.min(1, q * 7) * Math.min(1, (1 - q) * 4); C(c, cx, y, 34 * s, j % 2 ? '#e5352b' : '#151515'); C(c, cx - 8 * s, y - 8 * s, 9 * s, '#ffffff'); }
};

export const Z0036PianoFirstNote: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
