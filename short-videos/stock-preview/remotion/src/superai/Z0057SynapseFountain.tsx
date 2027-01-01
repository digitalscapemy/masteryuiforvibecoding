import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dua hujung saraf memancut vesikel: pancutan zarah menyeberang celah. Teknik: canvas zarah. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const rl = mulberry32(53), PA = A(620, () => [rl(), rl(), rl(), rl()]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#050a1e', '#0a1233', '#04071a'); G(c, 960, 640, 900, '#173a8f', 0.5); for (let i = 0; i < 40; i++) C(c, (i * 271) % W, (i * 167) % H, 20 + (i * 31) % 70, i % 2 ? '#4a7aff0c' : '#ff9a4a0a'); const Y = 690, fire = (x: number) => Math.pow(os(t, 3, x), 1.5);
  const knob = (d: number, k: string[], gl: string) => T(c, 960, Y, 0, 1, () => { c.save(); c.scale(d, 1); const pth = 'M-1000 -58C-760 -70 -560 -70 -430 -128C-330 -172 -210 -150 -178 -60C-160 -14 -160 24 -178 64C-210 156 -330 178 -430 134C-560 76 -760 70 -1000 62Z'; for (const [w, a] of [[80, '10'], [46, '1c'], [22, '3a']] as const) Q(c, pth, undefined, gl + a, w); Q(c, pth, LG(c, 0, -170, 0, 180, ...k), gl, 5); c.save(); c.clip(new Path2D(pth)); for (let i = 0; i < 24; i++) { const u = fr(t * 2 + i * 0.618), x = -980 + u * 620, y = Math.sin(i * 2.4) * 46; E(c, x, y, 26, 5, 0, gl + '88'); } for (let i = 0; i < 46; i++) { const a = i * 2.4, r = Math.sqrt(i / 46), x = -320 + Math.cos(a + 0.4 * wave(t, 1, i * 0.1)) * r * 130, y = Math.sin(a + 0.4 * wave(t, 1, i * 0.1)) * r * 120; C(c, x, y, 15, RG(c, x - 4, y - 5, 19, '#ffffff', gl, k[1]), '#ffffff55', 1.5); } c.restore(); for (let i = 0; i < 9; i++) { const y = -90 + i * 23; R(c, -186 + Math.abs(i - 4) * 2.5, y, 26, 12, 5, '#ffffff', gl, 2); } E(c, -460, -76, 120, 14, -0.3, '#ffffff33'); c.restore(); });
  const z = fire(0); G(c, 800, Y, 330, '#ff9a3c', 0.4 + 0.4 * z); G(c, 1120, Y, 330, '#3cc8ff', 0.4 + 0.4 * fire(0.12));
  for (const p of PA) { const u = fr(t * 3 + p[0]), d = p[3] < 0.72 ? 1 : -1, sp = (p[1] - 0.5), h = (120 + p[2] * 500) * (0.5 + 0.5 * Math.cos(sp * 2)), x0 = 960 - d * 160, x = x0 + d * 320 * u + sp * 90 * Math.sin(u * Math.PI), y = Y + sp * 130 - h * 4 * u * (1 - u), fa = Math.sin(u * Math.PI), k = d > 0 ? M('#ffb34a', '#7fe0ff', u) : M('#5fd0ff', '#ffc46a', u); if (p[2] > 0.86) G(c, x, y, 30, k, 0.7 * fa); C(c, x, y, (1.6 + p[2] * 4.2) * fa, k); }
  knob(1, ['#ffb45a', '#d8601e', '#5a1c10'], '#ff9a3c'); knob(-1, ['#7fe4ff', '#1e7ad8', '#0c2260'], '#3cc8ff');
};

export const Z0057SynapseFountain: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
