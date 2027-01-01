import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buku pop-up terbuka berpokok bulat cahaya: lapisan pokok berdiri, helaian bergoyang. Teknik: papercut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#a63d33', '#8d2e2a'); G(c, 960, 430, 1000, '#e2785a', 0.7); const X = 960, Y = 850, o = 0.14 + 0.86 * sm(os(t) * 1.5); P(c, [[0, 800], [W, 800], [W, H], [0, H]], '#6b211f'); for (let i = 0; i < 8; i++) L(c, [[0, 830 + i * i * 5 + i * 8], [W, 830 + i * i * 5 + i * 8]], '#00000018', 3);
  E(c, X, 950, 760, 70, 0, '#2a070866');
  for (let k = 7; k >= 0; k--) for (const d of [-1, 1]) { const e = k * 5; P(c, [[X, Y + 62 + e], [X + d * 690, Y + 20 + e], [X + d * 600, Y - 130 + e], [X, Y - 92 + e]], k ? (k % 2 ? '#e8d8b6' : '#fff7e3') : d < 0 ? '#fff6e0' : '#fbeed2', k === 7 ? '#3d1210' : undefined, 7); }
  for (const d of [-1, 1]) for (let i = 0; i < 4; i++) L(c, [[X + d * (400 + i * 6), Y + 14 - i * 30], [X + d * (610 - i * 20), Y - 2 - i * 30]], '#d9b98a', 7);
  const pop = (x: number, y: number, h: number, sh: () => void, z: number) => { c.save(); c.translate(x + 10 * z, y + 8); c.scale(1, h); c.globalAlpha = 0.25; c.restore(); T(c, x, y, 0, 1, sh, h); };
  const cloud = (r: number, n: number, k: string, s: number, cy: number, st = '#00000022') => S(c, A(n * 2, (i) => { const a = (i / (n * 2)) * TAU, q = r * (i % 2 ? 1.1 : 0.9) * (1 + 0.06 * Math.sin(i * 3 + s)); return [Math.cos(a) * q * 1.18, cy + Math.sin(a) * q * 0.9]; }), k, st, 4);
  const sw = (p: number) => 7 * wave(t, 2, p) * o;
  pop(X, Y - 70, o, () => { for (let i = 0; i < 6; i++) P(c, [[-560 + i * 220 - 120, 0], [-560 + i * 220, -170 - (i % 2) * 70], [-560 + i * 220 + 120, 0]], '#c9dcc0', '#00000018', 4); }, 1);
  pop(X, Y - 42, o, () => { T(c, sw(0), 0, 0, 1, () => cloud(268, 11, '#2f6b52', 1, -450)); P(c, [[-54, 0], [-34, -260], [-130, -400], [-104, -412], [-16, -310], [-6, -450], [18, -450], [22, -310], [110, -400], [134, -386], [42, -260], [58, 0]], '#7c4a2c', '#00000022', 4); }, 1);
  pop(X, Y - 20, o, () => { T(c, -100 + sw(0.2), 0, 0, 1, () => cloud(150, 9, '#4f9a6a', 2, -400)); T(c, 120 + sw(0.35), 0, 0, 1, () => cloud(164, 9, '#3f8a5f', 4, -460)); T(c, 10 + sw(0.5), 0, 0, 1, () => cloud(140, 8, '#7dbd7c', 5, -560)); }, 2);
  const g = sm(o * 1.6 - 0.5); for (let i = 0; i < 15; i++) { const a = i * 2.4, r = 50 + (i * 61) % 210, x = X + Math.cos(a) * r * 1.2 + sw(i * 0.1), y = Y - 20 - o * (470 - Math.sin(a) * r * 0.85), b = 0.55 + 0.45 * wave(t, 2, i * 0.27); G(c, x, y, 95 * g, '#ffe27a', 0.9 * b * g); C(c, x, y, 17 * g, M('#ffb93a', '#fff6c8', b), '#c97a1a', 3); }
  pop(X, Y + 20, sm(o * 1.3 - 0.2), () => { for (const [x, s, k] of [[-430, 1, '#e8a23c'], [-300, 0.7, '#f4d06a'], [330, 0.9, '#e8a23c'], [460, 0.7, '#f4d06a']] as const) { L(c, [[x, 0], [x, -90 * s]], '#3d7a52', 7); for (let i = 0; i < 6; i++) C(c, x + Math.cos(i * 1.047) * 24 * s, -90 * s + Math.sin(i * 1.047) * 24 * s, 17 * s, k); C(c, x, -90 * s, 14 * s, '#fff6e0'); } Q(c, 'M-240 0C-236 -50 -214 -60 -200 -60C-196 -84 -170 -84 -166 -60C-130 -56 -120 -30 -118 0Z', '#fff6e0', '#00000022', 3); }, 3);
  for (let i = 0; i < 26; i++) { const u = fr(t + i * 0.618); C(c, X + Math.sin(i * 2.4 + u * 3) * (200 + i * 12), Y - 120 - u * 680, 5 * Math.sin(u * Math.PI) * g, '#ffe9a8'); } GR(c, 0.08);
};

export const Z0027PopUpTree: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
