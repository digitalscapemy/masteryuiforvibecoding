import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Barisan metronom menjadi serentak: lengan berayun dari bertabur ke seragam. Teknik: still life realistik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#b9c4b0', '#a3b09c', '#8f9c8a'); G(c, 600, 200, 1000, '#eef3e2', 0.8); R(c, 0, 880, W, 220, 0, LG(c, 0, 880, 0, H, '#d9c8ac', '#b39c7c')); L(c, [[0, 880], [W, 880]], '#9a856866', 4); const u = fr(t + 0.0), sy = sm((0.5 - Math.abs(u - 0.5)) * 3.4 - 0.25), CY = 12; const rl = 16 * Math.sin(TAU * CY * t) * sy; for (const x of [520, 1400]) { E(c, x + rl, 922, 80, 14, 0, '#6a563a66'); C(c, x + rl, 872, 46, RG(c, x + rl - 14, 858, 62, '#f08a6a', '#c9523a', '#8a2f20')); T(c, x + rl, 872, rl / 46, 1, () => { L(c, [[-36, 0], [36, 0]], '#ffffff44', 7); L(c, [[0, -36], [0, 36]], '#ffffff44', 7); }); } R(c, 250 + rl * 2, 796, 1420, 32, 8, LG(c, 0, 796, 0, 828, '#e0b47a', '#a8753c'), '#6d4522', 3);
  for (let i = 0; i < 6; i++) { const x = 400 + i * 224 + rl * 2, ph = [0.1, -0.42, 0.33, -0.2, 0.48, -0.31][i] * (1 - sy), k = [['#9a5a32', '#6d3a1c'], ['#7a4424', '#54290f'], ['#b87440', '#84491f']][i % 3], a = 0.5 * Math.sin(TAU * (CY * t + ph)); E(c, x, 798, 96, 9, 0, '#4a2c1444'); P(c, [[x - 88, 796], [x + 88, 796], [x + 76, 752], [x - 76, 752]], k[1], '#3a1f0c', 3); P(c, [[x - 76, 752], [x + 76, 752], [x + 32, 462], [x - 32, 462]], LG(c, x - 76, 0, x + 76, 0, k[0], M(k[0], '#ffffff', 0.18), k[1]), '#3a1f0c', 3); P(c, [[x - 52, 734], [x + 52, 734], [x + 21, 486], [x - 21, 486]], LG(c, 0, 486, 0, 734, '#2c1a10', '#4a2f1c'), '#d9a441', 3); for (let j = 0; j < 12; j++) { const y = 508 + j * 15, w = j % 3 ? 7 : 13; L(c, [[x - w, y], [x + w, y]], '#d9a44188', 2); }
    T(c, x, 716, a, 1, () => { L(c, [[4, 4], [4, -296]], '#00000044', 8); L(c, [[0, 0], [0, -300]], '#b9bec4', 8); L(c, [[-2, 0], [-2, -300]], '#ffffff', 2.5); const wy = -206; P(c, [[-24, wy - 20], [24, wy - 20], [17, wy + 22], [-17, wy + 22]], LG(c, -24, 0, 24, 0, '#8a5f1c', '#fff0b8', '#b8842e'), '#5a3a0e', 3); }); C(c, x, 716, 11, '#e9c46a', '#5a3a0e', 3); P(c, [[x - 30, 462], [x + 30, 462], [x + 20, 446], [x - 20, 446]], k[1], '#3a1f0c', 3); const tk = Math.pow(Math.abs(Math.sin(TAU * (CY * t + ph))), 24); if (tk > 0.1) { c.beginPath(); c.arc(x + Math.sin(a) * 300, 716 - Math.cos(a) * 300, 22 + 12 * tk, a - 2.2, a - 0.9); c.strokeStyle = `rgba(255,255,255,${tk * 0.9})`; c.lineWidth = 5; c.stroke(); } } GR(c, 0.06);
};

export const Z0090MetronomeSync: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
