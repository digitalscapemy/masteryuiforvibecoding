import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Paus terbang di langit mimpi berbintang: ekor mengayun, awan lalu. Teknik: flat comel. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const rz = mulberry32(51), STZ = A(150, () => [rz() * W, rz() * 900, 2 + rz() * 5, rz()]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#1a1c52', '#34348a', '#7a6ac4', '#c9a6e0'); for (const s of STZ) { const r = s[2] * (0.5 + 0.7 * os(t, 2, s[3])); P(c, A(8, (i) => { const q = i % 2 ? r * 0.35 : r * 1.5, a = i * 0.785; return [s[0] + Math.cos(a) * q, s[1] + Math.sin(a) * q]; }), s[3] > 0.7 ? '#ffe9a0' : '#dfe2ff'); } C(c, 1560, 250, 118, '#ffeeb0'); C(c, 1510, 222, 102, '#2b2c78'); G(c, 1590, 265, 320, '#ffeeb0', 0.28);
  const cloud = (x: number, y: number, s: number, k: string) => { for (const [dx, dy, r] of [[-130, 0, 62], [-60, -36, 78], [30, -54, 92], [120, -18, 74], [190, 8, 50]]) C(c, x + dx * s, y + dy * s, r * s, k); R(c, x - 190 * s, y - 10 * s, 430 * s, 74 * s, 37 * s, k); }; for (let i = 0; i < 5; i++) cloud(fr(i / 5 - t) * 2700 - 380, 760 + (i * 61) % 110, 0.9, '#8f82d466');
  const by = 30 * wave(t, 2), tl = 0.3 * wave(t, 2, 0.3); T(c, 860, 520 + by, 0.05 * wave(t, 2, 0.15), 1.12, () => {
    T(c, 330, 10, tl, 1, () => { Q(c, 'M-60 40C20 30 70 0 110 -44C96 -110 130 -150 190 -166C188 -120 176 -84 150 -58C196 -60 232 -50 262 -18C214 6 166 6 124 -18C90 40 30 84 -60 92Z', '#3f5fc0'); });
    Q(c, 'M-420 40C-430 -110 -270 -190 -90 -180C90 -170 230 -80 380 20C330 110 180 170 -40 178C-250 186 -410 160 -420 40Z', LG(c, 0, -180, 0, 180, '#5f86e6', '#3f5fc0')); c.save(); c.clip(new Path2D('M-420 40C-430 -110 -270 -190 -90 -180C90 -170 230 -80 380 20C330 110 180 170 -40 178C-250 186 -410 160 -420 40Z')); Q(c, 'M-460 60C-300 80 -60 90 60 130C40 210 -400 240 -460 160Z', '#e8ecff'); for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-430, 92 + i * 17); c.quadraticCurveTo(-200, 104 + i * 18, 20 - i * 26, 140 + i * 15); c.strokeStyle = '#b9c2f0'; c.lineWidth = 5; c.stroke(); } for (let i = 0; i < 16; i++) C(c, -260 + (i * 67) % 470, -140 + (i * 41) % 110, 4 + (i % 4) * 3, '#9fb8ff66'); c.restore();
    T(c, -90, 110, 0.35 + 0.35 * wave(t, 2, 0.1), 1, () => Q(c, 'M-30 -10C0 60 70 130 160 150C150 80 90 10 40 -20Z', '#3450a8')); const bk = Math.max(pulse(t, 0.3, 0.014), pulse(t, 0.8, 0.014)); E(c, -300, 24, 15, 15 * (1 - 0.9 * bk), 0, '#1a1c52'); if (bk < 0.5) C(c, -305, 18, 5, '#ffffff'); E(c, -268, 62, 26, 13, 0, '#ff9fc088'); c.beginPath(); c.moveTo(-418, 66); c.quadraticCurveTo(-380, 90, -330, 74); c.strokeStyle = '#1a1c52'; c.lineWidth = 6; c.stroke();
    for (let i = 0; i < 16; i++) { const u = fr(t * 2 + i / 16), a = -Math.PI / 2 + ((i * 7) % 16 - 7.5) * 0.085, x = -170 + Math.cos(a) * u * 250, y = -182 - Math.sin(-a) * 250 * u + 190 * u * u; P(c, A(10, (k) => { const q = (k % 2 ? 0.45 : 1) * 15 * Math.sin(u * Math.PI), h = k * 0.628 + u * 3; return [x + Math.cos(h) * q, y + Math.sin(h) * q]; }), i % 3 ? '#ffe9a0' : '#ffb8d8'); } });
  for (let i = 0; i < 4; i++) cloud(fr(i / 4 - t * 2) * 3200 - 560, 1010 + (i * 37) % 50, 1.5, '#f0dcf8'); for (let i = 0; i < 5; i++) cloud(fr(i / 5 - t * 2 + 0.1) * 3200 - 560, 1090, 1.3, '#ffffff'); GR(c, 0.06);
};

export const Z0081DreamWhale: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
