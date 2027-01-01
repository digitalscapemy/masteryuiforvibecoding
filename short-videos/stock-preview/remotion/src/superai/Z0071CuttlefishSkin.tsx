import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kulit sotong katak menukar corak ikut fikiran: bintik kromatofor mengembang bergelombang. Teknik: simulasi corak. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rs = mulberry32(27), CP = (() => { const o: number[][] = []; for (let j = 0; j < 36; j++) for (let i = 0; i < 62; i++) o.push([i * 32 + (j % 2) * 16 + (rs() - 0.5) * 15 - 20, j * 31 + (rs() - 0.5) * 15 - 10, rs(), rs()]); return o; })();

const draw = (c: Ctx, t: number) => {
  const bd = (x: number) => 560 + 90 * Math.sin(x * 0.0021 + 0.6) - x * 0.02; BG(c, '#0f4a66', '#0b3350', '#072238'); for (let i = 0; i < 8; i++) { const s = 50 * wave(t, 1, i * 0.13); c.fillStyle = LG(c, 0, 0, 0, 600, '#9fe8f52e', '#9fe8f500'); c.beginPath(); c.moveTo(i * 260, 0); c.lineTo(i * 260 + 90, 0); c.lineTo(i * 260 - 40 + s, 640); c.lineTo(i * 260 - 190 + s, 640); c.fill(); }
  const fin = (o: number, k: string, a: number) => P(c, [...A(80, (i) => { const x = i * 25 - 20; return [x, bd(x) - 46 - o - 20 * Math.sin(x * 0.014 - TAU * t * 3) - 8 * Math.sin(x * 0.031 - TAU * t * 5)]; }), ...A(80, (i) => { const x = W + 20 - i * 25; return [x, bd(x) + 20]; })], k + Math.round(a * 255).toString(16).padStart(2, '0')); fin(16, '#8fd8e0', 0.25); fin(0, '#cfeaf0', 0.5); for (let i = 0; i < 90; i++) { const x = i * 22; L(c, [[x, bd(x) + 6], [x + 5, bd(x) - 48 - 20 * Math.sin(x * 0.014 - TAU * t * 3)]], '#5aa6c066', 2); }
  const body = [...A(80, (i) => { const x = i * 25 - 20; return [x, bd(x)]; }), [W + 20, H + 20], [-20, H + 20]]; P(c, body, LG(c, 0, 500, 0, H, '#f3e6cf', '#dcc4a0', '#a98a6a')); c.save(); c.beginPath(); body.forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.clip();
  for (const q of CP) { const [x, y, r, k] = q; if (y < bd(x) - 20) continue; const m = 0.5 - 0.5 * Math.cos(TAU * t), z = Math.sin(x * 0.011 + 1.3 * Math.sin(y * 0.009) - TAU * t * 2), s = Math.sin(x * 0.016) * Math.sin(y * 0.021 + 0.8) * 1.6, v = cl(0.5 + 0.62 * mx(z, s, m) + (r - 0.5) * 0.22), rad = mx(2.6, 20, Math.pow(v, 1.3)); G(c, x, y, rad * 0.1 + 15, '#5ab0d8', 0.24 * (1 - v)); S(c, A(9, (i) => { const a = (i / 9) * TAU + r * 6, h = rad * (1 + (i % 2 ? 0.1 : -0.1)); return [x + Math.cos(a) * h, y + Math.sin(a) * h]; }), (k < 0.55 ? '#4a2318' : k < 0.82 ? '#8a4a22' : '#c98a2e') + (v > 0.5 ? 'e6' : 'cc')); if (rad > 9) C(c, x - rad * 0.2, y - rad * 0.2, rad * 0.3, '#ffffff14'); }
  c.fillStyle = LG(c, 0, 480, 0, H, '#ffffff3a', '#ffffff00', '#1a0a0a66'); c.fillRect(0, 400, W, 700); c.restore(); L(c, A(80, (i) => { const x = i * 25 - 20; return [x, bd(x)]; }), '#fff6e666', 7); for (let i = 0; i < 40; i++) { const u = fr(t + i * 0.618); C(c, (i * 197) % W, 560 - u * 560, (2 + (i % 4)) * Math.sin(u * Math.PI), undefined, '#dff8ff88', 2); }
};

export const Z0071CuttlefishSkin: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
