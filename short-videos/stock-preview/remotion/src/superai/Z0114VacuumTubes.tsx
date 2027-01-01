import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Deretan tiub vakum berfilamen: filamen menyala bergelombang. Teknik: retro still life. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#1c120e', '#2a1a13', '#120b08'); for (let i = 0; i < 12; i++) { R(c, i * 164, -10, 160, 800, 0, LG(c, i * 164, 0, i * 164 + 160, 0, '#33201700', '#3f281c', '#33201700')); } const gw = (i: number) => 0.28 + 0.72 * Math.pow(0.5 + 0.5 * Math.cos(TAU * (t * 2 - i / 7)), 2); for (let i = 0; i < 7; i++) G(c, 240 + i * 240, 560, 420, '#ff8a2e', 0.34 * gw(i)); R(c, 60, 790, 1800, 300, 14, LG(c, 0, 790, 0, H, '#8a5530', '#5a341b', '#3a200f')); for (let i = 0; i < 6; i++) { c.beginPath(); for (let x = 70; x < 1850; x += 50) c.lineTo(x, 850 + i * 40 + 5 * Math.sin(x * 0.006 + i * 2)); c.strokeStyle = '#2c170a55'; c.lineWidth = 3; c.stroke(); } R(c, 60, 768, 1800, 46, 8, LG(c, 0, 768, 0, 814, '#d8b06a', '#8f6428', '#5a3c14'), '#2c1a08', 3);
  for (let i = 0; i < 7; i++) { const x = 240 + i * 240, big = i % 2 === 0, w = big ? 82 : 62, h = big ? 400 : 310, b = 768, g = gw(i), fk = 1 - 0.04 * wave(t, 11, i * 0.3); E(c, x, b + 6, w + 34, 20, 0, '#00000066'); R(c, x - w * 0.86, b - 74, w * 1.72, 78, 10, LG(c, x - w, 0, x + w, 0, '#1a100a', '#6a4a34', '#2c1a10', '#120a06'), '#0a0504', 3); for (let k = 0; k < 3; k++) L(c, [[x - w * 0.84, b - 56 + k * 20], [x + w * 0.84, b - 56 + k * 20]], '#00000066', 3); const gl = `M${x - w * 0.8} ${b - 74}V${b - h * 0.52}C${x - w * 1.3} ${b - h * 0.6} ${x - w * 1.3} ${b - h * 0.92} ${x - w * 0.5} ${b - h * 0.98}C${x - 16} ${b - h} ${x - 13} ${b - h - 16} ${x} ${b - h - 30}C${x + 13} ${b - h - 16} ${x + 16} ${b - h} ${x + w * 0.5} ${b - h * 0.98}C${x + w * 1.3} ${b - h * 0.92} ${x + w * 1.3} ${b - h * 0.6} ${x + w * 0.8} ${b - h * 0.52}V${b - 74}Z`; Q(c, gl, LG(c, x - w, 0, x + w, 0, '#ffffff22', '#ffb86a14', '#ffffff0a', '#ffffff2c')); const pt = b - h * 0.8, pb = b - 112; R(c, x - w * 0.5, pt, w, pb - pt, 6, LG(c, x - w * 0.5, 0, x + w * 0.5, 0, '#2c2a2c', '#7a767a', '#3a383a', '#1c1a1c')); R(c, x - w * 0.24, pt + 18, w * 0.48, pb - pt - 36, 4, M('#3a1408', '#ff7a1e', g)); for (let k = 0; k < 5; k++) L(c, [[x - w * 0.2 + k * w * 0.1, pt + 22], [x - w * 0.2 + k * w * 0.1, pb - 22]], M('#8a3a14', '#fff0b0', g * fk), 3.4); G(c, x, (pt + pb) / 2, w * 2.4, '#ff9a3a', 0.75 * g * fk); G(c, x, pb + 8, w * 1.3, '#ffc46a', 0.8 * g); for (const d of [-1, 1]) { L(c, [[x + d * w * 0.56, pt - 12], [x + d * w * 0.56, pb + 30]], '#a8a4a8', 4); } E(c, x, pt - 12, w * 0.68, 11, 0, '#8f8b8f', '#3a383a', 2); E(c, x, b - h * 0.93, w * 0.62, 20, 0, '#4a4a5088'); Q(c, gl, undefined, '#ffe3c0aa', 4); Q(c, `M${x - w * 0.86} ${b - h * 0.84}C${x - w * 0.98} ${b - h * 0.76} ${x - w * 0.96} ${b - h * 0.66} ${x - w * 0.7} ${b - h * 0.52}L${x - w * 0.66} ${b - 100}`, undefined, '#ffffff99', 8); G(c, x, 790, 170, '#ffb86a', 0.35 * g); } for (let i = 0; i < 3; i++) { const x = 700 + i * 260; C(c, x, 950, 46, RG(c, x - 14, 936, 64, '#e0c08a', '#8f6428', '#4a2f10'), '#2c1a08', 4); const a = -2.2 + 2.4 * os(t, 1, i * 0.3); L(c, [[x, 950], [x + Math.cos(a) * 36, 950 + Math.sin(a) * 36]], '#2c1a08', 7); } GR(c, 0.07);
};

export const Z0114VacuumTubes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
