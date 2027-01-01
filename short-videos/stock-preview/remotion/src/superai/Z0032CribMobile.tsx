import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mainan gantung buaian planet dan cip felt: berputar perlahan. Teknik: felt lembut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#dfeaf7', '#f5eef3'); for (let i = 0; i < 24; i++) for (let j = 0; j < 14; j++) C(c, 40 + i * 84 + (j % 2) * 42, 40 + j * 84, 5, '#ffffff99'); const X = 960, Y = 170; G(c, X, 420, 800, '#fffbe2', 0.8);
  L(c, [[X, -10], [X, Y]], '#b7a7c9', 7); const it = A(8, (i) => { const a = TAU * (t + i / 8); return {i, x: X + Math.sin(a) * 470, z: Math.cos(a), y: Y + 60 + Math.cos(a) * 42, l: 190 + (i % 3) * 66}; }).sort((a, b) => a.z - b.z);
  const st = (f: () => void, k: string) => { f(); c.setLineDash([11, 8]); c.strokeStyle = k; c.lineWidth = 4; c.stroke(); c.setLineDash([]); };
  const toy = (i: number) => { const z = '#ffffffcc'; if (i === 0) { st(() => C(c, 0, 0, 70, '#f7c85c'), z); for (const y of [-26, 4, 32]) L(c, [[-54, y], [54, y - 8]], '#e9a63d', 11); } else if (i === 1) { st(() => P(c, A(10, (k) => { const r = k % 2 ? 36 : 82, a = k * 0.6283 - 1.57; return [Math.cos(a) * r, Math.sin(a) * r]; }), '#f59cae'), z); } else if (i === 2) { for (let k = -2; k < 3; k++) { R(c, -84, k * 25 - 6, 168, 12, 5, '#c7cedd'); R(c, k * 25 - 6, -84, 12, 168, 5, '#c7cedd'); } st(() => R(c, -64, -64, 128, 128, 20, '#6bb9ad'), z); R(c, -32, -32, 64, 64, 12, '#3f8f86'); c.beginPath(); c.arc(0, 0, 15, 0.3, Math.PI - 0.3); c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.stroke(); C(c, -14, -8, 5, '#ffffff'); C(c, 14, -8, 5, '#ffffff'); } else if (i === 3) { Q(c, 'M20 -76A78 78 0 1 0 64 40A60 60 0 1 1 20 -76Z', '#fbe7a5', '#e2c36c', 5); } else if (i === 4) { st(() => C(c, 0, 0, 56, '#b79be0'), z); E(c, 0, 0, 104, 24, -0.3, undefined, '#f7c85c', 13); c.beginPath(); c.arc(0, 0, 56, Math.PI + 0.1, TAU - 0.6); c.lineTo(0, 0); c.fillStyle = '#b79be0'; c.fill(); } else if (i === 5) { st(() => Q(c, 'M-84 34A36 36 0 0 1 -62 -26A48 48 0 0 1 22 -46A42 42 0 0 1 78 -6A30 30 0 0 1 74 40Z', '#ffffff'), '#a9bddb'); } else if (i === 6) { st(() => C(c, 0, 0, 62, '#7fb4ea'), z); S(c, A(9, (k) => [Math.cos(k * 0.7) * (30 + (k % 3) * 9) - 8, Math.sin(k * 0.7) * (24 + (k % 2) * 12)]), '#8fd3a5'); } else { Q(c, 'M0 -92C44 -50 44 20 30 58H-30C-44 20 -44 -50 0 -92Z', '#ff8f7a', '#ffffffcc', 5); C(c, 0, -22, 17, '#dff1ff', '#ffffff', 5); P(c, [[-32, 16], [-62, 66], [-28, 56]], '#e86b58'); P(c, [[32, 16], [62, 66], [28, 56]], '#e86b58'); P(c, [[-15, 60], [0, 98], [15, 60]], '#f7c85c'); } };
  const draw1 = (q: {i: number; x: number; z: number; y: number; l: number}) => { const s = 1 + 0.22 * q.z, sw = 0.05 * wave(t, 2, q.i * 0.17), ex = q.x - Math.sin(sw) * q.l, ey = q.y + q.l * s; L(c, [[q.x, q.y], [ex, ey]], '#a897bd', 3.5); T(c, ex + 9, ey + 92 * s, sw, s, () => toy(q.i)); if (q.z < 0) { c.globalAlpha = -q.z * 0.25; } c.globalAlpha = 1; };
  it.filter((q) => q.z < 0).forEach(draw1); E(c, X, Y + 60, 470, 42, 0, undefined, '#e8b98c', 21); E(c, X, Y + 56, 470, 42, 0, undefined, '#f8dcb9', 7); for (let i = 0; i < 4; i++) { const a = TAU * (t + i / 4); L(c, [[X, Y - 16], [X + Math.sin(a) * 470, Y + 60 + Math.cos(a) * 42]], '#b7a7c9', 4); } C(c, X, Y - 16, 27, '#f59cae', '#ffffffcc', 5); it.filter((q) => q.z >= 0).forEach(draw1);
  P(c, [[330, H], [380, 930], [1540, 930], [1590, H]], '#ffffff'); R(c, 350, 908, 1220, 34, 17, '#f2dcc4'); for (let i = 0; i < 19; i++) R(c, 392 + i * 61, 940, 22, 160, 6, '#f2dcc4'); S(c, A(14, (i) => [X + Math.cos(i * 0.449) * 470, 1060 + Math.sin(i * 0.449) * 80]), '#cfe3f6'); GR(c, 0.1);
};

export const Z0032CribMobile: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
