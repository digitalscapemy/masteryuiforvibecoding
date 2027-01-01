import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tebing debu kosmik melahirkan bintang: bintang menyala, debu hanyut. Teknik: canvas zarah. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const r8 = mulberry32(12), ST = A(420, () => [r8() * W, r8() * H, r8() ** 3 * 2.4 + 0.5, r8()]);
const ridge = (x: number) => 690 - 130 * Math.sin(x * 0.0029 + 0.4) + 62 * Math.sin(x * 0.0087 + 2) + 30 * Math.sin(x * 0.021) - Math.max(0, 1 - Math.abs(x - 1330) / 130) ** 0.6 * 150;
const CL = A(1100, () => { const x = r8() * 2100 - 90, d = Math.pow(r8(), 1.5), y = ridge(x); return {x, y: y + d * (1130 - y), r: 24 + d * 90 + r8() * 26, h: 1 - d, s: r8(), p: r8()}; }).sort((a, b) => b.h - a.h);
const HZ = A(46, () => [r8() * W, r8() * H, 200 + r8() * 330, r8()]), YS = [[560, 420, 1], [1120, 560, 0.75], [230, 560, 0.7], [1630, 480, 0.85], [820, 700, 0.5], [1440, 820, 0.5]];

const draw = (c: Ctx, t: number) => {
  BG(c, '#0b2a33', '#0a1c2b', '#150f22');
  for (const h of HZ) G(c, h[0] + 30 * wave(t, 1, h[3]), h[1] + 20 * wave(t, 1, h[3] + 0.3), h[2], h[3] < 0.5 ? '#1f8a8f' : h[3] < 0.8 ? '#c9722e' : '#7a3e8f', 0.17);
  for (const s of ST) C(c, s[0], s[1], s[2] * (0.6 + 0.6 * os(t, 2, s[3])), s[3] > 0.7 ? '#ffe3b5' : '#dff6ff');
  G(c, 760, 520, 1000, '#5fd0d0', 0.3); G(c, 1500, 560, 700, '#ffb15c', 0.25);
  for (const q of CL) { const x = q.x + 12 * wave(t, 1, q.p), y = q.y + 9 * wave(t, 1, q.p + 0.25), e = Math.pow(q.h, 5); G(c, x, y, q.r * 1.5, M(M('#2b110f', '#7d3517', q.s * 0.6 + q.h * 0.3), '#ffc37c', e * 0.75), 0.66); }
  for (const q of CL) if (q.s > 0.8) G(c, q.x + 12 * wave(t, 1, q.p), q.y - q.r * 0.5, q.r * 1.1, q.h > 0.9 ? '#a8f0ea' : '#e88a45', 0.2);
  YS.forEach(([x, y, s], i) => { const b = Math.pow(os(t, 1, i / 6), 2), R1 = s * (90 + 260 * b); G(c, x, y, R1, '#ffe9c0', 0.45 + 0.5 * b); C(c, x, y, s * (6 + 12 * b), '#ffffff'); c.globalAlpha = 0.25 + 0.75 * b; for (let k = 0; k < 4; k++) { const a = (k * TAU) / 4 + 0.4, l = s * (60 + 210 * b); P(c, [[x + Math.cos(a) * l, y + Math.sin(a) * l], [x + Math.cos(a + 1.57) * 4 * s, y + Math.sin(a + 1.57) * 4 * s], [x - Math.cos(a + 1.57) * 4 * s, y - Math.sin(a + 1.57) * 4 * s]], '#fff8e4cc'); } c.globalAlpha = 1; });
  for (let i = 0; i < 160; i++) { const u = fr(t + i * 0.618), x0 = (i * 211) % W; C(c, x0 + Math.sin(i * 1.7 + u * 3) * 60, ridge(x0) - u * 420, 2.2 * Math.sin(u * Math.PI), '#ffd9a0aa'); }
};

export const Z0012StellarNursery: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
