import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hidra dengan jaring saraf lutsinar: tentakel beralun, kilat merambat. Teknik: lutsinar neon lembut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rA = mulberry32(67), NN = A(190, () => [rA(), rA() * 2 - 1]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#04100e', '#071d1a', '#020807'); G(c, 1260, 500, 820, '#1f7a66', 0.4); for (let i = 0; i < 46; i++) { const u = fr(t + i * 0.618); C(c, (i * 271) % W + 20 * Math.sin(u * 6), (i * 167) % H - u * 60, (4 + (i * 13) % 26) * Math.sin(u * Math.PI), '#7fffd40a', '#7fffd41c', 2); }
  const ctr = (v: number) => [1260 + 90 * Math.sin(v * 2.4 + 0.3) * v + 34 * v * wave(t, 1, v * 0.3), 1040 - v * 600], wd = (v: number) => (46 + 40 * Math.sin(v * 2.7 + 0.2) + 7 * wave(t, 2, v)) * (v < 0.05 ? 0.9 : 1); const bp = (v: number, s: number) => { const a = ctr(v), b = ctr(v + 0.01), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] - ((b[1] - a[1]) / l) * s * wd(v), a[1] + ((b[0] - a[0]) / l) * s * wd(v)]; }; const act = (v: number) => Math.exp(-(((fr(v - t * 2 + 0.5) - 0.5) / 0.1) ** 2));
  Q(c, 'M900 1090C1060 1010 1420 1006 1640 1090Z', '#0c2b26'); const top = ctr(1); const TN1 = A(9, (k) => { const a0 = -Math.PI / 2 + (k - 4) * 0.52; return A(36, (i) => { const u = i / 35; let a = a0 + (k - 4) * 0.13 * u * 2; a += 0.55 * Math.sin(u * 4 - TAU * t * (1 + (k % 2)) + k * 1.3) * u; return [u, a]; }).reduce((p, [u, a], i) => { if (i) { const q = p[p.length - 1]; p.push([q[0] + Math.cos(a) * (9 + (k % 3) * 2.4), q[1] + Math.sin(a) * (9 + (k % 3) * 2.4)]); } void u; return p; }, [[top[0] + (k - 4) * 15, top[1] + 10 + Math.abs(k - 4) * 5]] as number[][]); });
  for (const q of TN1) { for (let i = 0; i < 35; i++) { const w = 26 * (1 - i / 40); L(c, [q[i], q[i + 1]], '#9fffe01e', w); } L(c, q, '#9fffe055', 2); for (let i = 2; i < 35; i++) { const g = act(1 + i / 60); C(c, q[i][0], q[i][1], (i % 3 === 0 ? 5 : 2.4) * (1 - i / 55) * (1 + 0.5 * g), M('#2f9a80', '#eafff6', g)); if (g > 0.5 && i % 4 === 0) G(c, q[i][0], q[i][1], 42, '#7fffd4', g * 0.8); } }
  const V = A(40, (i) => i / 39), out = [...V.map((v) => bp(v, -1)), ...V.slice().reverse().map((v) => bp(v, 1))]; P(c, out, LG(c, 1160, 0, 1400, 0, '#7fffd43a', '#bfffe812', '#7fffd43a'), '#c8ffee99', 4); P(c, [...V.map((v) => bp(v, -0.62)), ...V.slice().reverse().map((v) => bp(v, 0.62))], '#2fae9022', '#7fffd433', 2); const ps = NN.map((n) => [...bp(n[0], n[1] * 0.92), n[0]]); for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) { const d = Math.hypot(ps[i][0] - ps[j][0], ps[i][1] - ps[j][1]); if (d < 44) { const g = act((ps[i][2] + ps[j][2]) / 2); L(c, [ps[i], ps[j]], M('#1c6f5c', '#d8fff2', g), 1.4 + 1.8 * g); } } for (const p of ps) { const g = act(p[2]); if (g > 0.55) G(c, p[0], p[1], 36, '#7fffd4', 0.55 * g); C(c, p[0], p[1], 3 + 2.6 * g, M('#37b394', '#ffffff', g)); } const gl = act(0.99); G(c, top[0], top[1], 190, '#7fffd4', 0.25 + 0.5 * gl); E(c, top[0], top[1] + 6, 62, 20, 0, '#bfffe833', '#c8ffeeaa', 3);
  const bu = ctr(0.4), sb = [bu[0] + 90, bu[1] - 30 + 8 * wave(t, 1)]; c.beginPath(); c.moveTo(bu[0] + 60, bu[1] + 26); c.quadraticCurveTo(sb[0] + 30, sb[1] + 20, sb[0] + 64, sb[1] - 40); c.strokeStyle = '#9fffe02a'; c.lineWidth = 44; c.stroke(); c.strokeStyle = '#c8ffee66'; c.lineWidth = 3; c.stroke(); for (let k = 0; k < 5; k++) { const a = -1.3 + (k - 2) * 0.5; L(c, A(9, (i) => [sb[0] + 64 + Math.cos(a + 0.3 * Math.sin(i * 0.6 - TAU * t + k)) * i * 9, sb[1] - 50 + Math.sin(a + 0.3 * Math.sin(i * 0.6 - TAU * t + k)) * i * 9]), '#9fffe088', 4); }
};

export const Z0082HydraNerveNet: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
