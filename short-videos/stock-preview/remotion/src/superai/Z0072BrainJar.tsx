import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Otak dalam balang kaca makmal lama: buih naik, otak terapung, lampu kelip. Teknik: poster retro. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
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

const draw = (c: Ctx, t: number) => {
  BG(c, '#3a1f5c', '#5a2f7a', '#2a1446'); const X = 640, Y = 500; for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU + (TAU / 13) * t; P(c, [[X, Y], [X + Math.cos(a) * 1700, Y + Math.sin(a) * 1700], [X + Math.cos(a + TAU / 52) * 1700, Y + Math.sin(a + TAU / 52) * 1700]], '#7a4a9a44'); } for (let i = 0; i < 60; i++) for (let j = 0; j < 12; j++) C(c, i * 34, 700 + j * 32, 1.5 + j * 0.85, '#1c0c3466'); R(c, 0, 900, W, 200, 0, '#1c0c34'); R(c, 0, 900, W, 14, 0, '#f08a2e');
  R(c, 1180, 560, 620, 340, 20, '#14233a'); R(c, 1196, 572, 588, 316, 14, '#2f6f7a'); R(c, 1224, 600, 250, 150, 14, '#0c1f26', '#14233a', 6); L(c, A(50, (i) => { const u = i / 49, e = Math.exp(-(((fr(u - t * 2) - 0.5) / 0.06) ** 2)); return [1236 + u * 226, 675 - e * 52 * Math.sin(u * 60) - 6 * Math.sin(u * 20 - TAU * t * 2)]; }), '#8fff6a', 5); for (let i = 0; i < 8; i++) { const b = os(t, 2 + (i % 3), i * 0.23); C(c, 1515 + (i % 4) * 66, 626 + Math.floor(i / 4) * 58, 19, M('#3a2a2a', ['#ff5a3c', '#ffd23f', '#8fff6a', '#5fd8ff'][i % 4], b), '#14233a', 5); } for (let i = 0; i < 3; i++) { const x = 1290 + i * 190; c.beginPath(); c.arc(x, 842, 56, Math.PI, TAU); c.closePath(); FS(c, '#f7ecd0', '#14233a', 6); const a = Math.PI + 0.4 + 2.3 * os(t, 1 + i, i * 0.3); L(c, [[x, 842], [x + Math.cos(a) * 44, 842 + Math.sin(a) * 44]], '#e2452f', 6); }
  for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(850, 850 - k * 26); c.bezierCurveTo(980, 830 - k * 70, 1050, 820 - k * 40, 1190, 700 + k * 50); c.strokeStyle = '#14122a'; c.lineWidth = 19; c.stroke(); c.strokeStyle = ['#f08a2e', '#5fd8ff', '#e2452f'][k]; c.lineWidth = 10; c.stroke(); }
  P(c, [[X - 290, 900], [X + 290, 900], [X + 240, 800], [X - 240, 800]], '#14233a'); P(c, [[X - 268, 890], [X + 268, 890], [X + 226, 812], [X - 226, 812]], '#c9a04a'); for (let i = 0; i < 9; i++) C(c, X - 212 + i * 53, 852, 11, '#7a5a1c', '#14233a', 3); const jar = `M${X - 215} 806V330C${X - 215} 120 ${X + 215} 120 ${X + 215} 330V806Z`; Q(c, jar, LG(c, X - 215, 0, X + 215, 0, '#3f9a4a', '#a8f070', '#5fc85a', '#2a7a42')); c.save(); c.clip(new Path2D(jar)); G(c, X, 500, 330, '#eaffb0', 0.6); for (let i = 0; i < 40; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = X - 190 + (i * 97) % 380 + 12 * Math.sin(u * 12 + i), r = 5 + (i * 7) % 15; C(c, x, 810 - u * 600, r * Math.min(1, u * 5), '#eaffc844', '#ffffffaa', 3); } P(c, [[X - 220, 100], ...A(20, (i) => [X - 220 + i * 23.2, 226 + 8 * Math.sin(i * 0.7 - TAU * t * 2)]), [X + 220, 100]], '#dff7e855');
  T(c, X, 510 + 20 * wave(t, 1), 0.06 * wave(t, 1, 0.25), 1.02, () => { for (const d of [-1, 1]) { const o = `M${d * 6} -142C${d * 56} -176 ${d * 112} -150 ${d * 126} -110C${d * 168} -92 ${d * 178} -40 ${d * 158} -10C${d * 176} 34 ${d * 150} 78 ${d * 112} 84C${d * 80} 118 ${d * 34} 116 ${d * 6} 92Z`; Q(c, o, '#f29ab0', '#5a1c3a', 9); c.save(); c.clip(new Path2D(o)); for (const q of [`M${d * 20} -110C${d * 70} -120 ${d * 50} -70 ${d * 100} -84`, `M${d * 20} -50C${d * 50} -70 ${d * 76} -20 ${d * 40} -4C${d * 30} 20 ${d * 70} 34 ${d * 90} 10C${d * 110} -20 ${d * 130} 0 ${d * 160} -20`, `M${d * 110} -60C${d * 130} -40 ${d * 120} -24 ${d * 150} -50`, `M${d * 24} 54C${d * 60} 40 ${d * 70} 80 ${d * 50} 100`, `M${d * 90} 50C${d * 110} 40 ${d * 120} 60 ${d * 110} 80`]) Q(c, q, undefined, '#b8456a', 11); E(c, d * 70, -118, 34, 11, d * 0.4, '#ffd6e0'); c.restore(); } Q(c, 'M-22 90C-18 130 -10 150 -14 190H14C10 150 18 130 22 90Z', '#f29ab0', '#5a1c3a', 8); });
  c.restore(); for (const d of [-1, 1]) { L(c, [[X + d * 215, 430], [X + d * 176, 470 + 20 * wave(t, 1)]], '#14233a', 11); const z = Math.max(0, wave(t, 5, d * 0.2)); G(c, X + d * 170, 474 + 20 * wave(t, 1), 80 * z, '#fff6a0', 0.9); } Q(c, jar, undefined, '#14233a', 13); Q(c, `M${X - 178} 350C${X - 176} 260 ${X - 140} 220 ${X - 110} 206`, undefined, '#ffffffcc', 16); L(c, [[X - 180, 400], [X - 180, 560]], '#ffffffaa', 14); P(c, [[X - 92, 176], [X + 92, 176], [X + 74, 128], [X - 74, 128]], '#c9a04a', '#14233a', 8); R(c, X - 26, 84, 52, 48, 8, '#e2452f', '#14233a', 7); GR(c, 0.13);
};

export const Z0072BrainJar: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
