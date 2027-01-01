import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan neon palam dengan kilat: wayar menyala menuju palam. Teknik: neon. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#1a1030'); for (let i = 0; i < 25; i++) for (let j = 0; j < 14; j++) { const x = i * 80, y = j * 80, d = Math.hypot(x - 680, y - 500); R(c, x + 2, y + 2, 76, 76, 4, LG(c, x, y, x + 76, y + 76, M('#4a2a78', '#1c1236', cl(d / 1100)), M('#331c58', '#140c28', cl(d / 1100)))); L(c, [[x + 8, y + 8], [x + 62, y + 8]], '#ffffff10', 3); } const pu = os(t, 2), fk = 0.88 + 0.12 * Math.cos(TAU * t * 20) * Math.pow(os(t, 1, 0.3), 12); const gas = (f: (w: number, k: string, a: number) => void, k: string, b: number) => { f(54, k, 0.05 * b); f(34, k, 0.1 * b); f(20, k, 0.28 * b); f(12, k, 0.35 + 0.65 * b); f(5, '#ffffff', 0.25 + 0.7 * b); }; const ln = (p: number[][], k: string, b: number) => gas((w, kk, a) => { c.globalAlpha = a; L(c, p, kk, w); c.globalAlpha = 1; }, k, b); const pa = (d: string, k: string, b: number) => gas((w, kk, a) => { c.globalAlpha = a; Q(c, d, undefined, kk, w); c.globalAlpha = 1; }, k, b); c.lineJoin = 'round'; G(c, 680, 500, 760, '#5aff9a', 0.16 * fk); G(c, 1090, 500, 420, '#c86aff', 0.2); const cb = A(60, (i) => { const u = i / 59; return [60 + u * 430, 820 - 320 * sm(u) + 70 * Math.sin(u * 9) * (1 - u)]; }); ln(cb, '#3fff8f', 0.35); for (let k = 0; k < 4; k++) { const e = fr(t * 2 + k / 4); for (let j = 0; j < 9; j++) { const u = e - j * 0.014; if (u < 0.01 || u > 0.99) continue; const m = DP(cb, u), al = (1 - j / 9) * Math.sin(e * Math.PI); G(c, m[0], m[1], 60, '#c8ffb0', 0.5 * al); C(c, m[0], m[1], 7, `rgba(255,255,255,${al})`); } } const g1 = (0.72 + 0.28 * pu) * fk, sx = 14 * wave(t, 1); c.save(); c.translate(sx * 0 + 0, 0); pa('M490 500H540M540 400V600M540 400H610C690 400 740 440 740 500C740 560 690 600 610 600H540', '#3fff8f', g1); pa('M736 452H850M736 548H850', '#3fff8f', g1); c.restore(); const g2 = 0.55 + 0.45 * os(t, 2, 0.15); pa('M1010 330H1220C1250 330 1270 350 1270 380V620C1270 650 1250 670 1220 670H1010C980 670 960 650 960 620V380C960 350 980 330 1010 330Z', '#c86aff', g2); pa('M1030 452H1080M1030 548H1080', '#c86aff', g2); pa('M1150 440V560', '#c86aff', g2); const sp = Math.pow(os(t, 4), 3); for (let k = 0; k < 2; k++) { const y = 452 + k * 96; ln(A(9, (i) => [862 + i * 11, y + (i % 2 ? 12 : -12) * (i && i < 8 ? 1 : 0)]), '#ffe24a', 0.25 + 0.75 * sp); } const g3 = 0.5 + 0.5 * Math.pow(os(t, 2, -0.25), 1.5); void g3; pa('M690 90L600 232H676L640 340L760 196H684L720 90Z', '#ffe24a', g3); for (const [x, y] of [[540, 372], [740, 470], [960, 360], [1270, 640], [690, 70], [300, 660]]) { R(c, x - 9, y - 9, 18, 18, 4, '#2c2040', '#6a5a88', 2); } GR(c, 0.08);
};

export const Z0182NeonPlug: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
