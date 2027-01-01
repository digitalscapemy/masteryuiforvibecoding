import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kepompong kupu-kupu bersayap cahaya di dalam: berayun pada ranting, sayap bergerak. Teknik: gouache. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const r3 = mulberry32(31), BK = A(46, () => [r3() * W, r3() * H, 30 + r3() * 120, r3(), r3()]);
const leaf = (c: Ctx, x: number, y: number, a: number, s: number, k: string, k2: string) => T(c, x, y, a, s, () => { Q(c, 'M0 0C40 -60 150 -80 240 0C150 70 40 50 0 0Z', k); Q(c, 'M0 0C60 -6 150 -14 240 0C150 70 40 50 0 0Z', k2); L(c, [[6, 0], [225, 0]], '#f5e6c055', 4); });

const draw = (c: Ctx, t: number) => {
  BG(c, '#a9ab72', '#7d8a55', '#4c5c3c'); G(c, 520, 560, 900, '#ffd9ae', 0.85);
  for (const b of BK) C(c, b[0] + 18 * wave(t, 1, b[3]), b[1] + 14 * wave(t, 1, b[4]), b[2], b[4] > 0.5 ? '#f6e0b020' : '#35492f22');
  for (let i = 0; i < 9; i++) leaf(c, 900 + i * 130, 1120 - (i % 3) * 50, -1.2 - i * 0.09 + 0.05 * wave(t, 1, i * 0.2), 1.5, '#52683f', '#43593a');
  c.beginPath(); c.moveTo(-40, 120); c.bezierCurveTo(300, 190, 700, 90, 1200, 160); c.bezierCurveTo(1500, 200, 1700, 120, 1980, 60); c.strokeStyle = '#4a3322'; c.lineWidth = 46; c.stroke(); c.strokeStyle = '#7a5636'; c.lineWidth = 20; c.stroke(); c.strokeStyle = '#b98a58'; c.lineWidth = 5; c.stroke();
  [[240, 160, 0.9], [330, 150, -0.6], [900, 120, 0.7], [1060, 130, -0.5], [1330, 180, 1.1], [1480, 170, -0.4], [1640, 130, 0.8]].forEach((l, i) => leaf(c, l[0], l[1], l[2] + 0.06 * wave(t, 2, i * 0.17), 1.05, i % 2 ? '#8ea356' : '#7b944c', i % 2 ? '#a9bb66' : '#91a858'));
  T(c, 620, 132, 0.055 * wave(t, 1), 1, () => {
    const b = os(t, 2); L(c, [[0, -4], [0, 66]], '#3b2818', 12); E(c, 0, 62, 24, 14, 0, '#5a3b22');
    G(c, 0, 400, 430, '#ffdf9a', 0.55 + 0.25 * b);
    const d = 'M0 60C70 70 120 130 138 230C158 340 130 470 70 600C40 660 18 720 0 745C-18 720 -40 660 -70 600C-130 470 -158 340 -138 230C-120 130 -70 70 0 60Z';
    Q(c, d, RG(c, 0, 380, 380, M('#fff1c4', '#ffffff', b), '#ffcf8e', '#c99a54', '#7c7a3e')); c.save(); c.clip(new Path2D(d));
    for (const s of [-1, 1]) { Q(c, `M0 190C${s * 90} 170 ${s * 150} 260 ${s * 140} 400C${s * 130} 540 ${s * 50} 600 0 650C${s * 30} 480 ${s * 20} 330 0 190Z`, s < 0 ? '#d4573fcc' : '#e2703fcc'); for (let i = 0; i < 7; i++) c.beginPath(), c.moveTo(s * 6, 230 + i * 26), c.quadraticCurveTo(s * (60 + i * 4), 300 + i * 30, s * (134 - i * 14), 300 + i * 48), c.strokeStyle = '#4a1f2a', c.lineWidth = 5, c.stroke(); for (let i = 0; i < 6; i++) C(c, s * (118 - i * 11), 330 + i * 44, 8 + 3 * b, '#fff0c2'); }
    for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(0, 590 + i * 24, 92 - i * 14, 14, 0, 0, Math.PI); c.strokeStyle = '#6b5a2c88'; c.lineWidth = 6; c.stroke(); }
    c.restore(); Q(c, 'M-96 190C-112 280 -108 380 -84 470', undefined, '#fffbe6aa', 14); for (let i = 0; i < 5; i++) C(c, -60 + i * 30, 120 + Math.abs(i - 2) * 9, 6, '#f7c64c');
  });
  for (let i = 0; i < 26; i++) { const u = fr(t + i * 0.618), x = 620 + Math.sin(i * 3.1 + u * 4) * (120 + i * 12); C(c, x, 900 - u * 800, 5 * Math.sin(u * Math.PI), '#fff0bf'); }
  GR(c, 0.11);
};

export const Z0005ChrysalisLight: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
