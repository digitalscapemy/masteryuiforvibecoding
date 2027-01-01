import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bilik simpanan ais untuk penyejukan: kipas udara sejuk, bongkah ais berkilau. Teknik: low-poly. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const B = (c: Ctx, x: number, y: number, z: number, w: number, d: number, h: number, k: Paint[]) => { P(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[1]); P(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], k[2]); P(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[0]); };
const OX = 960, OY = 612;

const draw = (c: Ctx, t: number) => {
  BG(c, '#16305c', '#244a82', '#0f2244'); const u0 = 42; const bx = (x: number, y: number, z: number, w: number, d: number, h: number, k: string[]) => B(c, x * u0, y * u0, z * u0, w * u0, d * u0, h * u0, k); bx(-7, -7, -1, 14, 14, 1, ['#dfeefa', '#8fb4d8', '#6a92bc']); for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { const q = [[0, 0], [2, 0], [2, 2], [0, 2]].map(([a, b]) => I((-7 + i * 2 + a) * u0, (-7 + j * 2 + b) * u0, 0)); const g = ((i * 7 + j * 5) % 5) / 5; P(c, [q[0], q[1], q[2]], M('#c8e0f4', '#e9f6ff', g)); P(c, [q[0], q[2], q[3]], M('#b4d2ec', '#d8ecfb', g)); } for (let i = 0; i < 7; i++) { for (const s of [0, 1]) { const y0 = -7, x0 = -7 + i * 2, p = (a: number, z: number) => s ? I(-7 * u0, (-7 + i * 2 + a) * u0, z * u0) : I((x0 + a) * u0, y0 * u0, z * u0); for (let z = 0; z < 3; z++) { const g = fr(i * 0.37 + z * 0.61 + s * 0.3); P(c, [p(0, z * 2), p(2, z * 2), p(2, z * 2 + 2)], M(s ? '#3f6aa4' : '#4f7fbc', '#8fb8e0', g * 0.4)); P(c, [p(0, z * 2), p(2, z * 2 + 2), p(0, z * 2 + 2)], M(s ? '#355c94' : '#4673b0', '#7fa8d8', g * 0.4)); } } } const fan = (x: number, z: number, s: number, dr: number) => { const o = s ? I(-6.9 * u0, x * u0, z * u0) : I(x * u0, -6.9 * u0, z * u0), ex = s ? [-0.866, 0.5] : [0.866, 0.5]; c.save(); c.transform(ex[0], ex[1], 0, 1, o[0], o[1]); c.scale(0.78, 0.78); R(c, -84, -84, 168, 168, 10, '#dfeefa', '#16305c', 5); C(c, 0, 0, 70, '#16305c'); c.save(); c.rotate(TAU * t * 5 * dr); for (let k = 0; k < 5; k++) { c.save(); c.rotate((k * TAU) / 5); P(c, [[0, 0], [30, -26], [26, -64], [-4, -62]], k % 2 ? '#8fc4f0' : '#b4dcfa'); c.restore(); } c.restore(); C(c, 0, 0, 14, '#ffffff'); c.restore(); }; fan(-3.4, 3.7, 0, 1); fan(1.6, 3.7, 0, 1); fan(-3.4, 3.7, 1, -1); fan(1.6, 3.7, 1, -1); const bl: number[][] = []; for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) { const h = [3, 2, 1, 2, 2, 1, 1, 1, 0][x + y * 3]; for (let z = 0; z < h; z++) bl.push([-5 + x * 3.3, -5 + y * 3.3, z * 2.1]); } for (const [x, y, z] of bl) { const s = 2.9, h = 2, v = (a: number, b: number, e: number) => I((x + a * s) * u0, (y + b * s) * u0, (z + e * h) * u0), ph = fr(x * 0.21 + y * 0.33 + z * 0.19), g = Math.pow(os(t, 2, ph), 4), m = v(0.46, 0.55, 1); const T4 = [v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1)]; for (let k = 0; k < 4; k++) P(c, [T4[k], T4[(k + 1) % 4], m], M(['#e4f6ff', '#c8eaff', '#b8e2fc', '#d8f2ff'][k], '#ffffff', g * (k % 2 ? 0.4 : 0.9))); const Lf = [v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), v(0, 1, 0)], ml = v(0.4, 1, 0.56); for (let k = 0; k < 4; k++) P(c, [Lf[k], Lf[(k + 1) % 4], ml], M(['#8fcdf4', '#6fb8ea', '#5aa6de', '#7cc2f0'][k], '#ffffff', g * (k === 1 ? 0.7 : 0.15))); const Rt = [v(1, 1, 1), v(1, 0, 1), v(1, 0, 0), v(1, 1, 0)], mr = v(1, 0.42, 0.5); for (let k = 0; k < 4; k++) P(c, [Rt[k], Rt[(k + 1) % 4], mr], M(['#5f9fd8', '#4c8cca', '#3f7cba', '#5494d0'][k], '#ffffff', g * (k === 0 ? 0.6 : 0.1))); if (g > 0.05) { const q = v(0.16, 0.9, 1); T(c, q[0], q[1], t * TAU, g, () => Q(c, 'M0 -34C4 -6 6 -4 34 0C6 4 4 6 0 34C-4 6 -6 4 -34 0C-6 -4 -4 -6 0 -34Z', '#ffffff')); } } for (let i = 0; i < 34; i++) { const u = fr(t * 2 + i * 0.618), s = i % 2, a = -5.5 + ((i * 37) % 80) / 10, q = s ? I((-6 + u * 12) * u0, a * u0, (3.4 - u * 3.2) * u0) : I(a * u0, (-6 + u * 12) * u0, (3.4 - u * 3.2) * u0); G(c, q[0], q[1], 60 + u * 110, '#e9f8ff', 0.2 * Math.sin(u * Math.PI)); } GR(c, 0.05);
};

export const Z0189IceVault: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
