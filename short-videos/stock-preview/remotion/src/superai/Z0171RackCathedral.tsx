import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Katedral gotik daripada rak pelayan: cahaya menyusur lengkung ke altar. Teknik: garis generatif. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#0d0a2c', '#1a1450', '#0a0820'); const VX = W / 2, VY = 600, F = 700, pj = (x: number, y: number, z: number) => [VX + (x * F) / z, VY + (y * F) / z]; G(c, VX, VY - 40, 620, '#4a3ad0', 0.5); G(c, VX, VY - 30, 260, '#ffd88a', 0.75); const N = 15, arch = (z: number, hw: number, sp: number, ap: number) => { const L1 = A(21, (i) => { const a = (i / 20) * 1.0472; return pj(hw - 2 * hw * Math.cos(a), sp - ((sp - ap) * Math.sin(a)) / 0.866, z); }); return L1; }; const fl = [pj(-3, 1.5, 0.8), pj(3, 1.5, 0.8), pj(3, 1.5, 16), pj(-3, 1.5, 16)]; P(c, fl, LG(c, 0, VY, 0, H, '#3a2c70', '#120d38')); for (let i = -6; i <= 6; i++) L(c, [pj(i * 0.5, 1.5, 0.8), pj(i * 0.5, 1.5, 16)], '#6a5ae033', 2); P(c, [pj(-0.5, 1.5, 0.8), pj(0.5, 1.5, 0.8), pj(0.5, 1.5, 16), pj(-0.5, 1.5, 16)], LG(c, 0, VY, 0, H, '#ffd88a99', '#ffd88a10'));
  for (let i = N; i >= 0; i--) { const z = 1.15 + i, fd = cl(1 - i / 15), g = Math.pow(0.5 + 0.5 * Math.cos(TAU * (t * 3 + -i / 5)), 5), ln = (k: string, a: number) => M('#1f1862', k, fd * a); L(c, [pj(-2.2, 1.5, z), pj(2.2, 1.5, z)], '#6a5ae033', 2); for (const d of [-1, 1]) { const fx = d * 1.5, ox = d * 2.5; P(c, [pj(fx, 1.5, z), pj(ox, 1.5, z), pj(ox, -1.9, z), pj(fx, -1.1, z)], ln('#15104a', 1), ln('#8f7cff', 0.9), Math.max(1, 5 / z)); P(c, [pj(fx, 1.5, z), pj(fx, -1.1, z), pj(fx, -1.1, z + 0.45), pj(fx, 1.5, z + 0.45)], ln('#2a2078', 1), ln('#8f7cff', 0.8), Math.max(1, 4 / z)); for (let k = 0; k < 13; k++) { const y = -0.95 + k * 0.18, a = pj(fx + d * 0.08, y, z), b = pj(ox - d * 0.1, y + 0.12, z); R(c, Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), b[1] - a[1], 2, ln('#2c2286', 1), ln('#6a5ae0', 0.7), Math.max(0.6, 2 / z)); for (let m = 0; m < 4; m++) { const bl = Math.pow(os(t, 2 + (m + k) % 3, fr(k * 0.37 + m * 0.21 + i * 0.13)), 3), q = pj(fx + d * (0.2 + m * 0.1), y + 0.06, z); C(c, q[0], q[1], Math.max(1, 9 / z), M('#4a3ab8', m % 2 ? '#ffd88a' : '#8fe8ff', bl * fd)); } const e0 = pj(fx, y, z + 0.06), e1 = pj(fx, y, z + 0.4); L(c, [e0, e1], ln('#9a8cff', 0.6), Math.max(0.8, 3 / z)); } const cp = pj(fx, -1.1, z); L(c, [pj(fx - d * 0.06, -1.1, z), pj(ox, -1.1, z)], ln('#ffd88a', 0.9), Math.max(1.5, 10 / z)); void cp; } const lf = arch(z, 1.5, -1.1, -2.7), rt = lf.map((q) => [2 * VX - q[0], q[1]]); for (const q of [lf, rt]) { L(c, q, ln('#8f7cff', 0.7), Math.max(1.4, 15 / z)); L(c, q, M(ln('#c9a24a', 0.9), '#fff6d8', g), Math.max(0.9, 6 / z)); } if (i < N) for (const d of [-1, 1]) { const z2 = z + 1, dg = A(17, (j) => { const u = j / 16, a = (u * Math.PI) / 2; return pj(d * (-1.5 + 3 * 0.5 * (1 - Math.cos(a))) , -1.1 - 1.6 * Math.sin(a), mx(z, z2, u * 0.5)); }), d2 = A(17, (j) => { const u = j / 16, a = (u * Math.PI) / 2; return pj(d * (-1.5 * Math.cos(a)), -1.1 - 1.6 * Math.sin(a), mx(z2, z, u * 0.5)); }); L(c, dg, ln('#7a6af0', 0.75), Math.max(0.8, 4 / z)); L(c, d2, ln('#7a6af0', 0.75), Math.max(0.8, 4 / z)); } if (g > 0.05) for (const q of [lf, rt]) { const m = q[10]; G(c, m[0], m[1], 190 / z, '#ffd88a', g * 0.5 * fd); } }
  const ap = A(12, (i) => { const a = (i / 12) * TAU + t * TAU / 12; return [VX + Math.cos(a) * 30, VY - 90 + Math.sin(a) * 30]; }); for (let i = 0; i < 12; i++) { L(c, [[VX, VY - 90], ap[i]], '#fff6d8', 2.5); C(c, ap[i][0], ap[i][1], 4, '#fff6d8'); } C(c, VX, VY - 90, 30, undefined, '#ffe9b0', 4); C(c, VX, VY - 90, 16, '#fff6d8', '#ffd88a', 3); G(c, VX, VY - 90, 170, '#fff0c0', 0.5 + 0.2 * wave(t, 3)); for (let i = 0; i < 40; i++) { const u = fr(t + i * 0.618); C(c, VX + Math.sin(i * 2.4) * (80 + (i * 61) % 700) + 20 * Math.sin(u * 7 + i), 980 - u * 800, 1.6 + (i % 3), `rgba(255,225,160,${0.7 * Math.sin(u * Math.PI)})`); } GR(c, 0.05);
};

export const Z0171RackCathedral: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
