import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ombak besar berbuih jadi burung dan titik: ombak bergulung, burung terbang. Teknik: ukiyo-e. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f3e4c4', '#efd6ab', '#e3b98a'); for (let i = 0; i < 40; i++) L(c, [[0, i * 28 + 6], [W, i * 28 + 2 + (i % 3) * 3]], '#c99f6a22', 3); C(c, 1450, 330, 150, '#d8462f'); for (let i = 0; i < 5; i++) { const x = fr(i / 5 + t) * 2600 - 400, y = 210 + i * 74; R(c, x, y, 420, 15, 8, '#f9efd8'); R(c, x + 90, y + 22, 300, 11, 6, '#f9efd8'); }
  P(c, [[1100, 800], [1420, 560], [1500, 600], [1560, 575], [1900, 800]], '#6b86a5'); P(c, [[1330, 628], [1420, 560], [1500, 600], [1560, 575], [1610, 612], [1560, 640], [1500, 622], [1450, 660], [1400, 622]], '#f9efd8');
  const back = (y: number, a: number, k: string, s: number, kk: number) => { P(c, [[-20, H + 20], ...A(70, (i) => { const x = i * 28 - 10; return [x, y - a * Math.pow(0.5 + 0.5 * Math.sin(x * (TAU / 640) + TAU * (s - t * kk)), 1.7)]; }), [W + 20, H + 20]], k, '#12254a', 6); }; back(850, 70, '#5a7fa8', 0.1, 1); back(930, 90, '#345f96', 0.4, 2);
  const b = 14 * wave(t, 1), X0 = -60, sw = (x: number, y: number) => [x + b * (1 - y / 1100) * 1.6, y + b * 0.7]; const O = [[X0, 300], [120, 210], [330, 150], [560, 170], [740, 270], [840, 410], [850, 520]].map((p) => sw(p[0], p[1])), In = [[850, 520], [790, 470], [690, 440], [590, 470], [520, 570], [500, 700], [560, 850], [700, 980], [900, 1100]].map((p) => sw(p[0], p[1])); const spl = (p: number[][], n = 9) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], q = p[i], e = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (let j = 0; j < n; j++) { const u = j / n, f = (k: number) => 0.5 * (2 * q[k] + (e[k] - a[k]) * u + (2 * a[k] - 5 * q[k] + 4 * e[k] - d[k]) * u * u + (3 * q[k] - a[k] - 3 * e[k] + d[k]) * u ** 3); o.push([f(0), f(1)]); } } o.push(p[p.length - 1]); return o; }; const so = spl(O), si = spl(In); P(c, [...so, ...si, [-80, 1120]], '#1f4480', '#12254a', 8); c.save(); c.beginPath(); [...so, ...si, [-80, 1120]].forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.clip();
  for (let i = -2; i < 11; i++) { const q = (i + 2 * fr(t)) / 11; if (q <= 0 || q >= 1) continue; const p = A(40, (j) => { const u = j / 39, a = so[Math.floor((1 - u) * (so.length - 1))], e = si[Math.floor(u * 0 + Math.min(si.length - 1, (1 - u) * 20 + 0))]; void e; const g = [-80 + u * 0, 1120]; void g; const m = si[Math.floor(u * (si.length - 1))], z = so[Math.floor((1 - u * 0.96) * (so.length - 1))]; void a; return [mx(m[0], z[0] - 60 * u, q), mx(m[1], z[1] + 40 + 300 * u, q)]; }); L(c, p, i % 2 ? '#8fb6d8' : '#f3e9d2', (i % 2 ? 15 : 7) * Math.sin(q * Math.PI)); } c.restore(); L(c, so, '#12254a', 8); L(c, si, '#12254a', 8);
  for (let i = 0; i < 46; i++) { const u = i / 45, p = so[Math.floor((0.28 + u * 0.72) * (so.length - 1))], r = (17 + (i * 13) % 17) * (0.7 + u * 0.7) * (1 + 0.1 * wave(t, 2, i * 0.13)); C(c, p[0] + 8, p[1] + (i % 3) * 13 - 6, r, '#fbf3df', '#12254a', 5); } for (let i = 0; i < 46; i++) { const u = i / 45, p = so[Math.floor((0.28 + u * 0.72) * (so.length - 1))]; C(c, p[0] + 2, p[1] + 20 + (i % 4) * 8, 15 + (i * 7) % 12, '#fbf3df'); } for (let i = 0; i < 9; i++) { const p = si[Math.floor(2 + i * 2.3)], a = 1.4 + i * 0.16 + 0.2 * wave(t, 2, i * 0.15); Q(c, `M${p[0] - 16} ${p[1] - 14}Q${p[0] + Math.cos(a) * 36 - 18} ${p[1] + Math.sin(a) * 30} ${p[0] + Math.cos(a) * 64} ${p[1] + Math.sin(a) * 64}Q${p[0] + Math.cos(a) * 30 + 18} ${p[1] + Math.sin(a) * 20} ${p[0] + 18} ${p[1] - 10}Z`, '#fbf3df', '#12254a', 5); }
  for (let i = 0; i < 26; i++) { const u = fr(t + i * 0.618), x = 800 + u * 1180, y = 340 - 260 * Math.sin(u * 1.9) + ((i * 67) % 260 - 60) * u + 30, s = (0.5 + (i % 4) * 0.16) * Math.min(1, u * 5), fb = 26 * wave(t, 12 + (i % 3), i * 0.2), m = sm(u * 4); if (m < 0.4) { C(c, x, y, 22 * s, '#fbf3df', '#12254a', 4); continue; } if (i % 4 === 3) { P(c, A(8, (j) => { const r = j % 2 ? 6 : 24, a = j * 0.785; return [x + Math.cos(a) * r * s * 1.5, y + Math.sin(a) * r * s * 1.5]; }), '#d8462f'); continue; } T(c, x, y, -0.16, s * 1.15, () => { Q(c, `M-46 ${-fb}Q-20 ${-fb * 0.3 - 12} 0 0Q20 ${-fb * 0.3 - 12} 46 ${-fb}Q22 ${-fb * 0.2 + 2} 6 12L0 20L-6 12Q-22 ${-fb * 0.2 + 2} -46 ${-fb}Z`, '#fbf3df', '#12254a', 4); }); }
  back(1040, 70, '#1f4480', 0.7, 2); for (let i = 0; i < 24; i++) { const x = fr(i / 24 + t) * 2100 - 90; C(c, x, 1030 - 42 * Math.pow(0.5 + 0.5 * Math.sin(x * (TAU / 640) + TAU * (0.7 - t * 2)), 1.7), 8 + (i % 3) * 5, '#fbf3df', '#12254a', 4); } GR(c, 0.12);
};

export const Z0049SparkWave: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
