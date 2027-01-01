import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Kepingan salji dengan dahan dendrit: dahan tumbuh simetri, berputar. Teknik: simetri hablur. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
type Sg = {a: number[]; b: number[]; d: number; w: number}; const SFL: Sg[] = (() => { const o: Sg[] = []; o.push({a: [0, 0], b: [0, -430], d: 0, w: 15}); for (let i = 1; i < 11; i++) { const y = -i * 39, l = [0, 50, 104, 60, 168, 92, 196, 120, 150, 86, 46][i]; for (const s of [-1, 1]) { const e = [s * l * 0.866, y - l * 0.5]; o.push({a: [0, y], b: e, d: -y, w: 10 - i * 0.35}); for (let k = 1; k < Math.floor(l / 30); k++) { const q = [s * k * 30 * 0.866, y - k * 15], m = (l - k * 30) * 0.5; if (m > 9) { o.push({a: q, b: [q[0], q[1] - m], d: -y + k * 30, w: 5}); o.push({a: q, b: [q[0] + s * m * 0.866, q[1] + m * 0.5], d: -y + k * 30, w: 5}); } } } } return o; })();

const draw = (c: Ctx, t: number) => {
  BG(c, '#0e2a52', '#1b4a80', '#0c2244'); G(c, 1260, 540, 820, '#5fb0ea', 0.4); for (let i = 0; i < 60; i++) { const u = fr(t + i * 0.618), x = (i * 311) % W + 40 * Math.sin(u * 6 + i), y = u * 1160 - 40; G(c, x, y, 12 + (i % 5) * 9, '#dff2ff', 0.3); } for (let i = 0; i < 12; i++) C(c, (i * 373) % W, (i * 227) % H, 50 + (i * 47) % 110, '#bfe4ff0b');
  const X = 1260, Y = 540, g = 70 + 620 * sm(0.12 + 0.88 * os(t)); for (let k = 0; k < 6; k++) T(c, X, Y, (k * TAU) / 6 + (TAU / 6) * t, 1.05, () => { const pass = (w: number, f: string, dy: number) => { for (const s of SFL) { const l = Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]), q = cl((g - s.d) / l); if (q <= 0) continue; const e = [mx(s.a[0], s.b[0], q), mx(s.a[1], s.b[1], q)]; c.beginPath(); c.moveTo(s.a[0], s.a[1] + dy); c.lineTo(e[0], e[1] + dy); c.strokeStyle = f; c.lineWidth = (s.w * 1.0 + w) * Math.min(1, 0.4 + q); c.stroke(); } }; pass(20, '#8fd0ff1f', 0); pass(7, '#0c2a5588', 5); pass(3, '#a8dcff', 0); pass(-3.5, '#ffffff', 0); P(c, [[0, 0], [30, -52], [0, -104], [-30, -52]], '#dff4ff66', '#ffffff', 4); for (let i = 1; i < 11; i++) { const r = g - i * 39, z = Math.exp(-((r / 60) ** 2)); if (z > 0.05) G(c, 0, -i * 39, 60, '#ffffff', z * 0.8); } });
  P(c, A(6, (i) => { const a = (i * TAU) / 6 + (TAU / 6) * t; return [X + Math.cos(a) * 46, Y + Math.sin(a) * 46]; }), '#eaf8ff', '#ffffff', 4); P(c, A(6, (i) => { const a = (i * TAU) / 6 + (TAU / 6) * t; return [X + Math.cos(a) * 27, Y + Math.sin(a) * 27]; }), '#9fd4f8', '#ffffff', 2); G(c, X, Y, 190, '#ffffff', 0.35 + 0.1 * wave(t, 2));
};

export const Z0088NeuronSnowflake: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
