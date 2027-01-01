import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Corak ulang objek fikiran kecil: ikon berputar dan melompat bergilir. Teknik: corak geometri. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };

const draw = (c: Ctx, t: number) => {
  const Z = 216, K = ['#ff8fb0', '#2f5fd0', '#ffd03f', '#1fa88f', '#fff3e0', '#ff7043']; const ic = [(k: string, k2: string) => { C(c, 0, -14, 46, k); R(c, -20, 24, 40, 15, 5, k2); R(c, -16, 43, 32, 11, 5, k2); C(c, 0, -14, 14, undefined, k2, 6); L(c, [[0, 2], [0, 22]], k2, 6); }, (k: string, k2: string) => { P(c, A(32, (i) => { const r = i % 4 < 2 ? 58 : 44, a = (i / 32) * TAU; return [Math.cos(a) * r, Math.sin(a) * r]; }), k); C(c, 0, 0, 20, k2); }, (k: string, k2: string) => { R(c, -44, -44, 88, 88, 8, k); C(c, 0, -46, 17, k); C(c, 46, 0, 17, k); C(c, 0, 42, 16, k2); C(c, -42, 0, 16, k2); }, (k: string, k2: string) => { Q(c, 'M-4 54C-34 58 -54 38 -50 16C-64 -6 -50 -34 -30 -36C-20 -60 2 -56 0 -40Z', k); Q(c, 'M4 54C34 58 54 38 50 16C64 -6 50 -34 30 -36C20 -60 -2 -56 0 -40Z', k); for (const d of [-1, 1]) { Q(c, `M${d * 14} -24C${d * 34} -22 ${d * 20} 2 ${d * 42} -2`, undefined, k2, 6); Q(c, `M${d * 12} 30C${d * 30} 14 ${d * 30} 40 ${d * 40} 20`, undefined, k2, 6); } L(c, [[0, -38], [0, 52]], k2, 5); }, (k: string, k2: string) => { P(c, A(16, (i) => { const r = i % 2 ? 24 : 58, a = (i / 16) * TAU; return [Math.cos(a) * r, Math.sin(a) * r]; }), k); C(c, 0, 0, 13, k2); }, (k: string, k2: string) => { for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(0, 30, 24 + i * 22, Math.PI, TAU); c.strokeStyle = i === 1 ? k2 : k; c.lineWidth = 13; c.stroke(); } }];
  for (let j = -1; j < 6; j++) for (let i = -1; i < 10; i++) { const x = i * Z + 96, y = j * Z + 108, h = ((i + 2) * 5 + (j + 2) * 7) % 6, n = ((i + 1) * 3 + (j + 1) * 5) % 6, bg = K[h], fg = K[(h + 2 + (n % 2)) % 6], k2 = bg, w = fr(t * 2 - (i + j) * 0.0625 * 1), e = sm(w / 0.3), hop = Math.sin(cl(w / 0.3) * Math.PI); c.fillStyle = bg; c.fillRect(x - Z / 2, y - Z / 2, Z + 1, Z + 1); E(c, x, y + 66, 46 * (1 - 0.35 * hop), 9, 0, '#00000022'); T(c, x, y - 30 * hop, n === 5 || n === 0 || n === 3 ? 0.24 * Math.sin(w * TAU * 2) * (1 - w) : n === 1 ? (e * TAU) / 8 : n === 4 ? (e * TAU) / 8 : (e * TAU) / 1, 1 + 0.12 * hop, () => ic[n](fg, k2)); }
};

export const Z0079MindPattern: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
