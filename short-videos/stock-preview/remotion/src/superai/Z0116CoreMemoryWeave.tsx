import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Cincin ferit dianyam dawai tembaga: arus memilih satu cincin bergilir. Teknik: tenunan dawai. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#2a1a16', '#3a241c', '#1c110e'); const Z = 108, N = 20, M1 = 12, seq = A(8, (i) => [2 + ((i * 7) % 15), 1 + ((i * 5) % 9)]), s = fr(t) * 8, k = Math.floor(s), f = s - k, sel = seq[k], on = sm(f / 0.16) * (1 - sm((f - 0.72) / 0.2)); const wire = (p: number[][], k0: string, k1: string, w: number, g: number) => { L(c, p.map((q) => [q[0] + 5, q[1] + 8]), '#0c060588', w); L(c, p, k0, w); L(c, p.map((q) => [q[0] - w * 0.15, q[1] - w * 0.2]), k1, w * 0.3); if (g > 0.01) { L(c, p, `rgba(255,200,120,${0.25 * g})`, w * 3.4); L(c, p, `rgba(255,236,190,${0.9 * g})`, w * 0.6); } };
  for (let i = 0; i < N; i++) wire([[i * Z - 30, -20], [i * Z - 30, H + 20]], '#a8552a', '#f0a870', 11, i === sel[0] ? on : 0); for (let j = 0; j < M1; j++) wire([[-20, j * Z - 6], [W + 20, j * Z - 6]], '#b86230', '#ffb880', 11, j === sel[1] ? on : 0); for (let d = -11; d < 20; d++) wire([[d * Z - 30 - 20, -6 - 20], [d * Z - 30 + 1200, -6 + 1200]], '#7a2f22', '#c8644a', 7, 0);
  for (let j = 0; j < M1; j++) for (let i = 0; i < N; i++) { const x = i * Z - 30, y = j * Z - 6, a = (i + j) % 2 ? 0.785 : -0.785, h = i === sel[0] && j === sel[1] ? on : 0, hf = (i === sel[0] || j === sel[1]) && !h ? on * 0.25 : 0, bit = ((i * 7 + j * 11 + ((i * j) % 5)) % 3 === 0); T(c, x + 6, y + 12, a, 1, () => E(c, 0, 0, 41, 20, 0, undefined, '#0a050488', 17)); T(c, x, y, a, 1, () => { E(c, 0, 0, 41, 20, 0, undefined, M(bit ? '#9a94a6' : '#4c4856', '#ffcf7a', h + hf), 17); c.beginPath(); c.ellipse(-2, -3, 43, 21, 0, Math.PI * 1.02, Math.PI * 1.8); c.strokeStyle = h > 0.1 ? '#fffbe0' : '#a8a4b0'; c.lineWidth = 4; c.stroke(); }); if (h > 0.02) { G(c, x, y, 230, '#ffc46a', 0.75 * h); const u = f; C(c, x, y, 50 + u * 130, undefined, `rgba(255,230,170,${h * (1 - u)})`, 5); } L(c, [[x - 17, y - 17], [x + 17, y + 17]], '#c8644a', 6); L(c, (i + j) % 2 ? [[x - 20, y], [x + 20, y]] : [[x, y - 20], [x, y + 20]], i === sel[0] || j === sel[1] ? M('#c9743a', '#fff0c8', on) : '#c9743a', 9); } const v = c.createRadialGradient(960, 540, 480, 960, 540, 1180); v.addColorStop(0, '#00000000'); v.addColorStop(1, '#0c0605cc'); c.fillStyle = v; c.fillRect(0, 0, W, H); GR(c, 0.06);
};

export const Z0116CoreMemoryWeave: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
