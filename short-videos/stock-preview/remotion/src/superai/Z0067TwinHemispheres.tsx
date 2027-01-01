import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Dua hemisfera, satu geometri satu tumbuhan: roda berputar, daun tumbuh. Teknik: flat grafik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };
/** Potongan laluan dari pecahan a ke b. */
const PT = (p: number[][], a: number, b: number) => { const o: number[][] = [], d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), all = d.reduce((x, y) => x + y, 0); let s = 0; for (let i = 0; i < d.length; i++) { const u = (Math.max(0, a) * all - s) / d[i], v = (Math.min(1, b) * all - s) / d[i]; if (v > 0 && u < 1) { const f = (k: number) => [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; if (!o.length) o.push(f(Math.max(0, u))); o.push(f(Math.min(1, v))); } s += d[i]; } return o; };

const draw = (c: Ctx, t: number) => {
  P(c, [[0, 0], [960, 0], [960, H], [0, H]], '#1f4f8f'); P(c, [[960, 0], [W, 0], [W, H], [960, H]], '#ffe2d0'); for (let i = 0; i < 12; i++) for (let j = 0; j < 14; j++) R(c, 30 + i * 80, 30 + j * 80, 8, 8, 0, '#ffffff14'); for (let i = 0; i < 9; i++) S(c, A(7, (k) => [1060 + (i * 263) % 860 + Math.cos(k * 0.9) * 90, 60 + (i * 197) % 1000 + Math.sin(k * 0.9) * 60]), '#ffd0b855');
  const X = 960, Y = 530, L0 = 'M948 130C880 84 780 104 748 160C660 150 590 216 600 296C526 336 506 436 556 502C510 572 530 668 606 706C610 790 690 842 764 824C806 880 896 890 948 850Z', mir = L0.replace(/[\d.]+ [\d.]+/g, (q) => { const [a, b] = q.split(' ').map(Number); return `${1920 - a} ${b}`; }); void X; Q(c, L0, '#f2f6fb', '#0f2f5c', 10); Q(c, mir, '#fff7ef', '#d8523a', 10); c.save(); c.clip(new Path2D(L0));
  const gear = (x: number, y: number, r: number, n: number, a: number, k: string, k2: string) => { P(c, A(n * 4, (i) => { const q = i % 4 < 2 ? r : r * 0.82, h = ((i + 0.5) / (n * 4)) * TAU + a; return [x + Math.cos(h) * q, y + Math.sin(h) * q]; }), k); C(c, x, y, r * 0.52, '#f2f6fb'); for (let i = 0; i < 3; i++) L(c, [[x + Math.cos(a + i * 1.047) * r * 0.6, y + Math.sin(a + i * 1.047) * r * 0.6], [x - Math.cos(a + i * 1.047) * r * 0.6, y - Math.sin(a + i * 1.047) * r * 0.6]], k, r * 0.14); C(c, x, y, r * 0.2, k2); };
  for (let i = 0; i < 9; i++) L(c, [[520 + i * 56, 90], [520 + i * 56, 900]], '#1f4f8f16', 3); for (let i = 0; i < 15; i++) L(c, [[500, 110 + i * 56], [950, 110 + i * 56]], '#1f4f8f16', 3); gear(690, 300, 104, 12, TAU * t, '#1f4f8f', '#ffb52e'); gear(848, 404, 98, 12, -TAU * t + 0.13, '#3f86d8', '#0f2f5c'); gear(676, 560, 78, 9, TAU * t * 1 + 0.2, '#ffb52e', '#1f4f8f');
  for (let i = 0; i < 6; i++) { const h = 40 + 90 * os(t, 2, i * 0.15); R(c, 760 + i * 29, 800 - h, 20, h, 3, i % 2 ? '#3f86d8' : '#1f4f8f'); } P(c, A(3, (i) => { const a = TAU * t + i * 2.094; return [830 + Math.cos(a) * 60, 210 + Math.sin(a) * 60]; }), undefined, '#1f4f8f', 9); R(c, 600, 690, 84, 84, 4, undefined, '#3f86d8', 9); T(c, 642, 732, -TAU * t / 2, 1, () => R(c, -22, -22, 44, 44, 3, '#ffb52e')); c.restore();
  c.save(); c.clip(new Path2D(mir)); const vine = (pts: number[][], k: string, ph: number) => { const g = 0.55 + 0.45 * os(t, 1, ph), q = PT(pts, 0, g); L(c, q, '#2f8f5a', 9); const n = 9; for (let i = 1; i < n; i++) { const u = i / n; if (u > g) continue; const s = sm((g - u) * 7), m = DP(pts, u); T(c, m[0], m[1], m[2] + (i % 2 ? 1 : -1) * (0.9 + 0.1 * wave(t, 2, i * 0.13)), s, () => { Q(c, 'M0 0C16 -34 64 -40 92 0C64 32 16 28 0 0Z', i % 2 ? '#4fb573' : k); L(c, [[6, 0], [78, 0]], '#ffffff88', 3); }); } const e = q[q.length - 1]; for (let i = 0; i < 6; i++) { const a = i * 1.047 + t * TAU; C(c, e[0] + Math.cos(a) * 24, e[1] + Math.sin(a) * 24, 16, '#ff7a5c'); } C(c, e[0], e[1], 13, '#ffd25a'); }; const sp = (x0: number, y0: number, f: (u: number) => number[]) => A(40, (i) => { const q = f(i / 39); return [x0 + q[0], y0 + q[1]]; });
  vine(sp(985, 840, (u) => [u * 300 + 40 * Math.sin(u * 6), -u * 640]), '#8fd08a', 0); vine(sp(1000, 700, (u) => [u * 90 - 20 + 46 * Math.sin(u * 7), -u * 530]), '#2f8f5a', 0.3); vine(sp(1080, 830, (u) => [u * 260, -u * 260 - 60 * Math.sin(u * 5)]), '#8fd08a', 0.6); c.restore(); L(c, [[960, 90], [960, 900]], '#ffffff', 8);
};

export const Z0067TwinHemispheres: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
