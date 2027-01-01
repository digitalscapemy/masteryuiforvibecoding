import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Jaring segi tiga berjitter: [[x,y]×3, hingar, cx, cy]. */
const tris = (x0: number, y0: number, w: number, h: number, nx: number, ny: number, seed: number) => { const r = mulberry32(seed), P = arr((nx + 1) * (ny + 1), (i) => { const a = i % (nx + 1), b = Math.floor(i / (nx + 1)); return [x0 + ((a + (b % 2) * 0.5 + (r() - 0.5) * 0.55) * w) / nx, y0 + ((b + (r() - 0.5) * 0.55) * h) / ny]; }), o: {p: number[][]; n: number; x: number; y: number}[] = []; for (let b = 0; b < ny; b++) for (let a = 0; a < nx; a++) { const i = b * (nx + 1) + a, q = [P[i], P[i + 1], P[i + nx + 1], P[i + nx + 2]]; for (const p of b % 2 ? [[q[0], q[1], q[3]], [q[0], q[3], q[2]]] : [[q[0], q[1], q[2]], [q[1], q[3], q[2]]]) o.push({p, n: r(), x: (p[0][0] + p[1][0] + p[2][0]) / 3, y: (p[0][1] + p[1][1] + p[2][1]) / 3}); } return o; };
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Low-poly: bakul tembikai berukir dengan bebola buah melambung di taman musim panas. */
const X = 1270, Y = 560; const BK = tris(-400, -200, 2700, 1500, 15, 10, 5), ML = tris(X - 480, Y - 60, 960, 480, 15, 8, 9), RIM = arr(25, (i) => { const a = (i / 24) * Math.PI; return [X - Math.cos(a) * 430, Y + Math.sin(a) * 86]; });
const bg = (c: C) => { for (const q of BK) { const g = q.y > 760 + 50 * Math.sin(q.x * 0.004); pg(c, q.p, g ? mx(mx('#5fb84a', '#2f8a3c', Math.min(1, Math.max(0, (q.y - 760) / 320))), '#b4e06a', q.n * 0.35) : mx(mx('#58c3ee', '#d6f3f7', Math.max(0, Math.min(1, q.y / 780))), '#ffffff', q.n * 0.3)); } const s = [330, 210]; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; pg(c, [s, [s[0] + Math.cos(a) * 92, s[1] + Math.sin(a) * 92], [s[0] + Math.cos(a + TAU / 12) * 92, s[1] + Math.sin(a + TAU / 12) * 92]], mx('#ffd43a', '#fff0a0', (i * 5 % 7) / 7)); } sh(c, X + 30, Y + 400, 480, 60, 0.5, '#0f3a1c'); };
const lp = (c: C, x: number, y: number, r: number, h: string, rot: number) => { const n = 8, P = arr(n, (i) => [x + Math.cos((i / n) * TAU + rot) * r, y + Math.sin((i / n) * TAU + rot) * r]), Q = arr(5, (i) => [x - r * 0.12 + Math.cos((i / 5) * TAU + rot) * r * 0.5, y - r * 0.12 + Math.sin((i / 5) * TAU + rot) * r * 0.5]); el(c, x, y, r * 0.9, r * 0.9, h); const sd = (p: number[]) => 0.5 - ((p[0] - x) * 0.5 + (p[1] - y) * 0.8) / r / 1.9; const col = (k: number) => (k > 0.5 ? mx(h, '#ffffff', (k - 0.5) * 1.1) : mx(h, '#3a0a30', (0.5 - k) * 0.9)); for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], q = Q[Math.round((i / n) * 5) % 5]; pg(c, [a, b, q], col(sd([(a[0] + b[0] + q[0]) / 3, (a[1] + b[1] + q[1]) / 3])), undefined); } for (let i = 0; i < 5; i++) { const a = Q[i], b = Q[(i + 1) % 5]; pg(c, [a, b, [x - r * 0.15, y - r * 0.2]], col(sd([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]) + 0.1)); const p = P[(Math.round((i / 5) * n) + 1) % n]; pg(c, [a, b, p], col(sd([(a[0] + b[0] + p[0]) / 3, (a[1] + b[1] + p[1]) / 3]))); } };
const BL = (() => { const r = mulberry32(8); return arr(46, (i) => ({x: (r() * 2 - 1), z: r(), h: ['#ff4f5e', '#ffb83a', '#8fd14f', '#5a4fc0', '#ff7a8a', '#fff08a'][i % 6], s: 42 + r() * 22, p: r(), j: i > 27})); })().sort((a, b) => a.z - b.z);
const draw = (c: C, t: number) => {
  // pemegang belakang
  const hd = (s: number) => arr(17, (i) => { const a = (i / 16) * Math.PI; return [X - Math.cos(a) * (410 - s * 74), Y - Math.sin(a) * (430 - s * 70)]; }); const A = hd(0), B = hd(1), Cc = hd(0.3); for (let i = 0; i < 16; i++) { const k = 0.5 + 0.5 * Math.sin(i * 1.9 - TAU * t); pg(c, [A[i], A[i + 1], B[i + 1]], mx('#ff8a90', '#ffd2cf', k * 0.6)); pg(c, [A[i], B[i], B[i + 1]], mx('#ff6a76', '#ffb0b0', k * 0.6)); pg(c, [A[i], A[i + 1], Cc[i + 1], Cc[i]], i % 2 ? '#1f7a3a' : mx('#2f9a48', '#8fd66a', k)); }
  el(c, X, Y, 430, 86, '#d93a4c'); for (const b of BL) { const a = b.j ? Math.sin(Math.PI * fr(t * 2 + b.p)) : 0.04 * Math.sin(TAU * (t * 2 + b.p)), x = X + b.x * 350 * (1 - 0.15 * a), y = Y - 26 - 60 * (1 - b.x * b.x) * (1 - b.z) + b.z * 40 - a * (230 + 160 * b.p); lp(c, x, y, b.s, b.h, b.p * 6 + (b.j ? TAU * t * (b.p > 0.5 ? 1 : -1) : 0)); }
  for (let i = 0; i < 7; i++) at(c, X - 300 + i * 100, Y - 20 + Math.sin(i * 2) * 20, -1.2 + Math.sin(i * 3) * 0.7 + wave(t, 2, i * 0.2) * 0.1, 1, () => { pg(c, [[0, 0], [34, -24], [84, 0]], '#4fb84e'); pg(c, [[0, 0], [34, 24], [84, 0]], '#2c8f42'); });
  // badan tembikai
  const body = `M${X - 430} ${Y}C${X - 440} ${Y + 250} ${X - 250} ${Y + 410} ${X} ${Y + 410}C${X + 250} ${Y + 410} ${X + 440} ${Y + 250} ${X + 430} ${Y}` + [...RIM].reverse().map((p) => `L${p[0]} ${p[1]}`).join('') + 'Z'; clip(c, body, () => ML.forEach((q) => { const u = Math.asin(Math.max(-1, Math.min(1, (q.x - X) / 440))) / Math.PI + t / 4, s = Math.sin(u * TAU * 4 + 0.6 * Math.sin(q.y * 0.03)), l = 0.5 - ((q.x - X) / 900 + (q.y - Y - 180) / 800), b = s > 0 ? '#1d6b36' : '#7cc657'; pg(c, q.p, mx(mx(b, '#eaffb0', Math.max(0, l - 0.45) * 0.9), '#06301c', Math.max(0, 0.5 - l) * 0.9 + q.n * 0.14)); }));
  for (let i = 0; i < 24; i++) { const a = RIM[i], b = RIM[i + 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; pg(c, [a, b, [b[0], b[1] + 26], [a[0], a[1] + 26]], i % 2 ? '#f2fbd8' : '#dff2b8'); pg(c, [a, b, [m[0], m[1] - 34]], i % 2 ? '#ff6a76' : '#ff8a90'); pg(c, [[a[0], a[1] + 26], [b[0], b[1] + 26], [m[0], m[1] + 52]], i % 2 ? '#c9eb9a' : '#e6f7c4'); }
  for (let i = 0; i < 3; i++) { const u = fr(t + i / 3), x = -100 + 2120 * u, y = 300 + i * 110 + 60 * Math.sin(u * 9), f = Math.abs(wave(t, 10, i * 0.2)); for (const s of [-1, 1]) { pg(c, [[x, y], [x + s * 50 * f, y - 44], [x + s * 56 * f, y - 4]], ['#ffb83a', '#ff6fa0', '#fff'][i]); pg(c, [[x, y], [x + s * 40 * f, y + 2], [x + s * 30 * f, y + 32]], ['#f08a1c', '#d94a80', '#dfe9ff'][i]); } }
};
export const C0430MelonBasket: React.FC = () => <Cv draw={draw} bg={bg} />;
