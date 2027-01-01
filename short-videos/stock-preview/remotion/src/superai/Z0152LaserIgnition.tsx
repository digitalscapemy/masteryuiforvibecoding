import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Ratusan laser menumpu pada kapsul kecil: pancaran berdenyut ke pusat, kilat. Teknik: garis cahaya. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };

const draw = (c: Ctx, t: number) => {
  const X = 960, Y = 540, u = fr(t * 2 + 0.3); BG(c, '#03060f'); c.fillStyle = RG(c, X, Y, 1100, '#16244a', '#0b1430', '#050a18', '#020409'); c.fillRect(0, 0, W, H); const N = 13; for (let r = 0; r < 6; r++) for (let i = 0; i < N + r * 5; i++) { const n = N + r * 5, a0 = ((i + 0.04) / n) * TAU + r * 0.2, a1 = ((i + 0.96) / n) * TAU + r * 0.2, r0 = 330 + r * 140, r1 = r0 + 130; P(c, [[X + Math.cos(a0) * r0, Y + Math.sin(a0) * r0], [X + Math.cos(a1) * r0, Y + Math.sin(a1) * r0], [X + Math.cos(a1) * r1, Y + Math.sin(a1) * r1], [X + Math.cos(a0) * r1, Y + Math.sin(a0) * r1]], M('#0e1a3a', '#24386e', fr(i * 0.37 + r * 0.21)), '#2f4a8a55', 2); } const chg = sm(u / 0.5), fire = Math.exp(-(((u - 0.56) / 0.035) ** 2)) + (u > 0.56 ? Math.exp(-(u - 0.56) * 9) * 0.9 : 0), on = cl(chg * (u < 0.56 ? 1 : Math.exp(-(u - 0.56) * 16))); const NB2 = 48; for (let i = 0; i < NB2; i++) { const a = (i / NB2) * TAU + 0.06 * Math.sin(i * 7), R1 = 390 + (i % 3) * 190, p = [X + Math.cos(a) * R1, Y + Math.sin(a) * R1], ca = Math.cos(a), sa = Math.sin(a), e = [X + ca * 16, Y + sa * 16], w = 9 + (i % 3) * 7; E(c, p[0], p[1], 15 + (i % 3) * 6, (15 + (i % 3) * 6) * 0.55, a + Math.PI / 2, '#0a1024', '#5f86d8', 4); for (const [m, al] of [[2.6, 0.08], [1.3, 0.2], [0.5, 0.8]] as const) P(c, [[p[0] - sa * w * m, p[1] + ca * w * m], e, [p[0] + sa * w * m, p[1] - ca * w * m]], `rgba(${m < 1 ? '214,234,255' : '90,150,255'},${al * (0.08 + 0.92 * on)})`); for (let k = 0; k < 2; k++) { const v = fr(t * 8 + k / 2 + i * 0.13), q = [mx(p[0], e[0], v), mx(p[1], e[1], v)]; C(c, q[0], q[1], 4 * on, '#ffffff'); } }
  const cr = mx(25, 9, sm((u - 0.3) / 0.25)) * (u > 0.57 ? sm((u - 0.84) / 0.14) * 25 / 9 : 1); G(c, X, Y, 160 + 190 * on, '#8fc0ff', 0.5 * on + 0.1); if (cr > 1) C(c, X, Y, cr, RG(c, X - 7, Y - 8, 34, '#fff6d8', '#ffc46a', '#a8641a')); G(c, X, Y, 1000 * (0.3 + fire), '#bcd8ff', cl(fire) * 0.8); G(c, X, Y, 520 * (0.3 + fire), '#ffffff', cl(fire)); if (u > 0.55) { const v = (u - 0.55) / 0.45, e = Math.pow(1 - v, 2); for (let k = 0; k < 3; k++) C(c, X, Y, 30 + v * (760 - k * 130), undefined, `rgba(${k ? '140,190,255' : '255,255,255'},${e * (0.9 - k * 0.25)})`, 3 + 24 * (1 - v)); for (let i = 0; i < 90; i++) { const a = i * 2.4, d = 20 + v * (180 + (i * 97) % 620) * (1.6 - 0.6 * v); L(c, [[X + Math.cos(a) * d * 0.93, Y + Math.sin(a) * d * 0.93], [X + Math.cos(a) * d, Y + Math.sin(a) * d]], `rgba(255,238,200,${e})`, 4 * (1 - v) + 0.5); } }
};

export const Z0152LaserIgnition: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
