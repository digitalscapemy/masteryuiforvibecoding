import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Palang bas tembaga membawa arus besar: cahaya arus meluncur sepanjang palang. Teknik: perspektif satu titik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#14161b'); const VX = 960, VY = 520, F = 640, pj = (x: number, y: number, z: number) => [VX + (x * F) / z, VY + (y * F) / z], Q4 = (p: number[][], k: Paint, s?: Paint, w = 2) => P(c, p.map((q) => pj(q[0], q[1], q[2])), k, s, w), ZN = 0.62, ZF = 22, fg = (z: number, k: string) => M(k, '#3a2a20', cl((z - 1) / 16) * 0.9); Q4([[-3, 1.6, ZN], [3, 1.6, ZN], [3, 1.6, ZF], [-3, 1.6, ZF]], LG(c, 0, VY, 0, H, '#3a2a20', '#1c1e24')); Q4([[-3, -1.7, ZN], [3, -1.7, ZN], [3, -1.7, ZF], [-3, -1.7, ZF]], LG(c, 0, VY, 0, 0, '#3a2a20', '#16181d')); for (const d of [-1, 1]) Q4([[d * 3, -1.7, ZN], [d * 3, 1.6, ZN], [d * 3, 1.6, ZF], [d * 3, -1.7, ZF]], LG(c, VX, 0, VX + d * 960, 0, '#3a2a20', '#22252c')); for (let i = 21; i >= 0; i--) { const z = i + 0.7; for (const d of [-1, 1]) { Q4([[d * 3, -1.7, z], [d * 3, 1.6, z], [d * 3, 1.6, z + 0.1], [d * 3, -1.7, z + 0.1]], fg(z, '#4a505c')); } Q4([[-3, -1.7, z], [3, -1.7, z], [3, -1.7, z + 0.1], [-3, -1.7, z + 0.1]], fg(z, '#3f444f')); if (i % 2 === 0) Q4([[-0.5, -1.68, z + 0.2], [0.5, -1.68, z + 0.2], [0.5, -1.68, z + 0.9], [-0.5, -1.68, z + 0.9]], M('#ffe8c8', '#8a5a3a', cl(z / 20))); for (let k = -3; k < 3; k++) Q4([[k + 0.05, 1.6, z], [k + 0.95, 1.6, z], [k + 0.95, 1.6, z + 0.92], [k + 0.05, 1.6, z + 0.92]], fg(z, (k + i) % 2 ? '#2a2e36' : '#30353e')); }
  const SG = 44, zs = A(SG + 1, (i) => ZN * Math.pow(ZF / ZN, i / SG)); const bar = (x: number, y: number, w: number, h: number, ph: number) => { for (let i = SG - 1; i >= 0; i--) { const z0 = zs[i], z1 = zs[i + 1], zm = (z0 + z1) / 2, g = Math.pow(0.5 + 0.5 * Math.cos(TAU * (Math.log(zm) * 0.9 + t * 4 + ph)), 7), f = (k: string) => M(fg(zm, k), '#fff0c0', g * 0.8), ix = x > 0 ? x - w : x + w; const ty = y > 0 ? y - h : y + h; Q4([[x - w, ty, z0], [x + w, ty, z0], [x + w, ty, z1], [x - w, ty, z1]], f('#f0a468'), undefined); Q4([[ix, y - h, z0], [ix, y + h, z0], [ix, y + h, z1], [ix, y - h, z1]], f('#c9713a'), undefined); if (i % 6 === 2) { const p = pj(ix, y, zm); C(c, p[0], p[1], (0.055 * F) / zm, fg(zm, '#dfe3e8'), fg(zm, '#4a505c'), Math.min(4, 4 / zm)); } } Q4([[x - w, y - h, ZN], [x + w, y - h, ZN], [x + w, y + h, ZN], [x - w, y + h, ZN]], '#e89a5c'); const e = (s: number) => [pj(x > 0 ? x - w : x + w, y + s * h, ZN), pj(x > 0 ? x - w : x + w, y + s * h, ZF)]; L(c, e(y > 0 ? -1 : 1), '#ffdcb4aa', 3); }; const LYS = [[-1.1, 0], [-0.45, 0.33], [0.25, 0.66], [0.9, 0.15]]; for (const [y, p] of LYS) for (const d of [-1, 1]) { for (let i = 9; i >= 0; i--) { const z = 1.1 + i * 2; Q4([[d * 2.96, y - 0.1, z], [d * 2.1, y - 0.1, z], [d * 2.1, y + 0.1, z], [d * 2.96, y + 0.1, z]], fg(z, '#d8c8a8')); } bar(d * 2.05, y, 0.11, 0.21, p + (d > 0 ? 0.5 : 0)); } for (let k = 0; k < 5; k++) { const g = os(t, 4, k * 0.2); G(c, VX, VY, 200 + k * 60, '#ffb06a', 0.1 + 0.08 * g); } G(c, VX, VY, 150, '#fff0d0', 0.9); for (let i = 0; i < 40; i++) { const u = fr(t * 2 + i * 0.618), z = 9 * (1 - u) + 0.6, p = pj(((i * 37) % 40) / 10 - 2, ((i * 53) % 30) / 10 - 1.5, z); C(c, p[0], p[1], Math.min(5, 3 / z), `rgba(255,220,170,${0.6 * Math.sin(u * Math.PI)})`); } GR(c, 0.06);
};

export const Z0169CopperBusbars: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
