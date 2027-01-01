import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kelalang kaca dengan nyahcas elektrik: arka, wap dan titisan beredar dalam tiub. Teknik: line art. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#ffffff', '#f1f5fb'); for (let i = 0; i < 49; i++) L(c, [[i * 40, 0], [i * 40, H]], '#3a6ad010', 1.5); for (let i = 0; i < 28; i++) L(c, [[0, i * 40], [W, i * 40]], '#3a6ad010', 1.5);
  const B1 = '#16326e', f = [470, 420, 190], w = [860, 800, 140];
  L(c, [[130, 960], [1180, 960]], B1, 7); for (let i = 0; i < 26; i++) L(c, [[140 + i * 40, 980], [164 + i * 40, 962]], '#16326e66', 3);
  const loop = [[470, 236], [470, 150], [560, 110], [900, 110], [980, 170], [980, 560], [930, 690]], back = [[724, 820], [560, 880], [300, 880], [220, 800], [220, 520], [296, 460]];
  for (const q of [loop, back]) { L(c, q, B1, 44); L(c, q, '#f7faff', 32); }
  c.save(); C(c, f[0], f[1], f[2], '#eaf2ff88', B1, 8); c.restore(); R(c, 444, 214, 52, 42, 6, '#f7faff', B1, 6);
  C(c, w[0], w[1], w[2], '#ffffff', B1, 8); c.save(); c.beginPath(); c.arc(w[0], w[1], w[2] - 8, 0, TAU); c.clip(); P(c, [...A(40, (i) => [700 + i * 8.5, 800 + 7 * Math.sin(i * 0.5 - TAU * t * 2)]), [1040, 960], [700, 960]], '#4f8bff55', '#2f66d8', 4); for (let i = 0; i < 16; i++) { const u = fr(t * 3 + i * 0.618); C(c, 770 + (i * 47) % 180, 930 - u * 125, 4 + (i % 4) * 3, undefined, '#2f66d8', 3); } c.restore();
  R(c, 900, 658, 60, 30, 6, '#f7faff', B1, 6);
  for (let i = 0; i < 12; i++) { const y = 260 + i * 24; c.beginPath(); c.ellipse(980, y, 46, 12, 0.18, 0, TAU); c.strokeStyle = '#2f9ae0'; c.lineWidth = 6; c.stroke(); }
  for (let k = 0; k < 7; k++) { const u = fr(t * 2 + k / 7), m = DP(loop, u); c.globalAlpha = Math.sin(u * Math.PI); if (u < 0.55) { C(c, m[0], m[1], 9, undefined, '#7aa5ff', 3); C(c, m[0] + 9, m[1] - 5, 6, undefined, '#7aa5ff', 3); } else T(c, m[0], m[1], 0, 0.9, () => Q(c, 'M0 -12C4 -5 9 0 9 5A9 9 0 0 1 -9 5C-9 0 -4 -5 0 -12Z', '#2f9ae0')); const n = DP(back, u); C(c, n[0], n[1], 8, undefined, '#7aa5ff', 3); c.globalAlpha = 1; }
  L(c, [[280, 350], [430, 420]], B1, 12); L(c, [[660, 350], [512, 420]], B1, 12); C(c, 430, 420, 12, '#e23b3b', B1, 4); C(c, 512, 420, 12, '#e23b3b', B1, 4); L(c, [[280, 350], [190, 310], [150, 200]], '#e23b3b', 6); L(c, [[660, 350], [760, 300], [760, 200]], '#e23b3b', 6);
  const s = Math.floor(fr(t) * 60), r = mulberry32(s * 13 + 1), on = 0.35 + 0.65 * r(); G(c, 471, 420, 170, '#ff5a4a', 0.5 * on); G(c, 471, 420, 70, '#ffe066', 0.9 * on); for (let k = 0; k < 4; k++) L(c, A(9, (i) => [430 + i * 10.25, 420 + (i % 8 ? (r() - 0.5) * (34 + k * 26) : 0)]), k ? '#e23b3b' : '#ffb400', k ? 3 : 6);
  for (let i = 0; i < 9; i++) { const a = i * 0.7 + TAU * t; C(c, 471 + Math.cos(a) * 110, 430 + Math.sin(a * 2) * 62, 8 + (i % 3) * 3, undefined, i % 2 ? '#e23b3b' : '#2f66d8', 4); }
  const fl = 1 + 0.16 * wave(t, 7); T(c, 860, 1010, 0, 1, () => Q(c, `M0 ${-58 * fl}C24 -34 34 -20 22 0C14 12 -14 12 -22 0C-34 -20 -14 -30 0 ${-58 * fl}Z`, '#ffb400', '#e23b3b', 4)); c.beginPath(); c.arc(f[0], f[1], f[2] - 26, 3.5, 4.3); c.strokeStyle = '#9cc0ff'; c.lineWidth = 9; c.stroke();
};

export const Z0019SparkFlask: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
