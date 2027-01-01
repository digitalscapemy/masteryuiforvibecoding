import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolam penyejuk dengan pancutan tersusun: pancutan mengembang, riak bertindih. Teknik: landskap udara. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
  BG(c, '#9fb98c', '#8aa87a'); for (let i = 0; i < 240; i++) C(c, (i * 263) % W, (i * 151) % H, 10 + (i % 5) * 7, i % 2 ? '#7f9f7018' : '#b4cc9c22'); const X0 = 640, Y0 = 90, WW = 1160, HH = 880; R(c, X0 - 62 + 12, Y0 - 62 + 16, WW + 124, HH + 124, 120, '#4a604044'); R(c, X0 - 62, Y0 - 62, WW + 124, HH + 124, 120, '#d8d6cc', '#b4b2a6', 5); for (let i = 0; i < 24; i++) { const x = X0 + 40 + i * 48; L(c, [[x, Y0 - 62], [x, Y0]], '#b4b2a6', 3); L(c, [[x, Y0 + HH], [x, Y0 + HH + 62]], '#b4b2a6', 3); } const pd = () => { c.beginPath(); c.roundRect(X0, Y0, WW, HH, 70); }; pd(); c.fillStyle = LG(c, X0, Y0, X0 + WW, Y0 + HH, '#3fb0ac', '#2a9096', '#1c7480'); c.fill(); c.save(); pd(); c.clip(); for (let i = 0; i < 70; i++) { const x = X0 + (i * 197) % WW, y = Y0 + (i * 131) % HH; L(c, A(8, (k) => [x + k * 15, y + 5 * Math.sin(k * 0.9 + i + TAU * t * 2)]), '#8fe0d844', 4); } const NZ: number[][] = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) NZ.push([X0 + 160 + i * 280, Y0 + 160 + j * 280, (i + j) % 2 ? 0.5 : 0]); for (const [x] of [[X0 + 160], [X0 + 440], [X0 + 720], [X0 + 1000]]) { L(c, [[x, Y0], [x, Y0 + HH]], '#1c5a66', 15); L(c, [[x - 3, Y0], [x - 3, Y0 + HH]], '#6ab0b4', 4); } for (const [x, y, p] of NZ) for (let k = 0; k < 4; k++) { const u = fr(t * 2 + k / 4 + p); C(c, x, y, 60 + u * 230, undefined, `rgba(210,250,245,${0.5 * (1 - u) * Math.min(1, u * 8)})`, 7 * (1 - u) + 1); } for (const [x, y, p] of NZ) { const e = 0.72 + 0.28 * wave(t, 2, p), rr = 92 * e; C(c, x + 20, y + 28, rr, '#0c4a5433'); G(c, x, y, rr * 1.7, '#ffffff', 0.55); for (let k = 0; k < 24; k++) { const a = (k / 24) * TAU; for (let m = 0; m < 5; m++) { const u = fr(t * 5 + m / 5 + (k % 3) / 15), r = 8 + u * rr * (k % 2 ? 1 : 0.72); C(c, x + Math.cos(a) * r, y + Math.sin(a) * r, 2.5 + 7 * Math.sin(u * Math.PI), `rgba(255,255,255,${0.85 * (1 - u * 0.6)})`); } } C(c, x, y, 11, '#ffffff'); } for (let i = 0; i < 14; i++) { const u = fr(t + i * 0.618); G(c, X0 - 100 + u * 1400, Y0 + 60 + (i * 173) % 780 - u * 60, 150, '#ffffff', 0.2 * Math.sin(u * Math.PI)); } c.restore(); pd(); c.strokeStyle = '#efeee6'; c.lineWidth = 12; c.stroke(); R(c, 470, -20, 74, 1130, 0, '#c8c4b6'); for (let i = 0; i < 12; i++) R(c, 503, fr(0) + i * 100, 8, 50, 2, '#f4f2ea'); const tr = (x: number, y: number, r: number) => { C(c, x + 14, y + 18, r, '#4a604066'); for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU; C(c, x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5, r * 0.56, k % 2 ? '#4f8a54' : '#5c9a5e'); } C(c, x - r * 0.2, y - r * 0.24, r * 0.46, '#7ab474'); }; for (const [x, y, r] of [[96, 130, 62], [210, 60, 44], [70, 940, 70], [200, 1010, 52], [380, 980, 44], [1890, 560, 34], [390, 70, 40]]) tr(x, y, r); const cy = fr(t) * 1400 - 160; R(c, 500 + 14, cy, 22, 44, 7, '#e8f0f4', '#6a7478', 3); R(c, 517, cy + 11, 16, 12, 3, '#3f5a66'); GR(c, 0.08);
};

export const Z0191SprayLagoon: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
