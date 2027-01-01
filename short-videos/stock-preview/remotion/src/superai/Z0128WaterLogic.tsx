import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Litar logik air dalam tiub kaca: air warna mengalir dan bercampur. Teknik: cat air. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#fbf7ee', '#f3ecdc'); for (let i = 0; i < 14; i++) G(c, (i * 397) % W, (i * 263) % H, 190 + (i * 43) % 190, ['#8fe0ee', '#ffb0d8', '#ffe2a0'][i % 3], 0.16); const tb = (p: number[][], k: string, v: number, w = 44, f = 1) => { L(c, p, '#5a7a8a33', w + 12); L(c, p, '#ffffffcc', w + 2); c.globalAlpha = 0.3; L(c, p, k, w - 8); c.globalAlpha = 0.45; L(c, p.map((q) => [q[0] + 2, q[1] + 2]), k, w * 0.5); c.globalAlpha = 1; const l = p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0), n = Math.max(2, Math.round(l / 70)); for (let i = 0; i < n; i++) { const u = fr(i / n + t * v), m = DP(p, u), a = Math.sin(u * Math.PI) ** 0.4 * f; C(c, m[0] + 7 * Math.sin(i * 2.3), m[1] + 7 * Math.cos(i * 1.7), 7 + (i % 3) * 3, '#ffffffaa', k, 3); void a; } L(c, p, undefined as unknown as string, 0.001); L(c, p.map((q) => [q[0] - w * 0.27, q[1] - w * 0.27]), '#ffffffcc', 5); };
  const CYN = '#1fb0d0', MG = '#e0409a', YL = '#f0b020', VI = '#7a5ae0', GN = '#4ab86a', OR = '#f07a3a'; const fk = (x: number, k: string, p: number) => { const lv = 0.72 + 0.06 * wave(t, 1, p), y = 60, h = 190; S(c, [[x - 74, y + 70], [x - 40, y + 20], [x - 26, y - 30], [x + 26, y - 30], [x + 40, y + 20], [x + 74, y + 70], [x + 70, y + h], [x, y + h + 26], [x - 70, y + h]], '#ffffffaa', '#5a7a8a', 5); c.save(); c.beginPath(); c.ellipse(x, y + 118, 72, 92, 0, 0, TAU); c.clip(); c.globalAlpha = 0.55; P(c, [...A(12, (i) => [x - 80 + i * 14.6, y + 210 - lv * 170 + 5 * Math.sin(i * 0.9 - TAU * t * 2)]), [x + 90, y + 240], [x - 90, y + 240]], k); c.globalAlpha = 1; for (let i = 0; i < 7; i++) { const u = fr(t * 2 + i * 0.37 + p); C(c, x - 44 + i * 14, y + 200 - u * 120, 5, '#ffffffbb'); } c.restore(); }; tb([[330, 250], [330, 420], [480, 480]], CYN, 4); tb([[630, 250], [630, 420], [480, 480]], MG, 4); tb([[930, 250], [930, 560], [760, 640]], YL, 4); tb([[480, 480], [480, 590], [620, 640]], VI, 4, 50); tb([[620, 640], [760, 640]], VI, 6, 44); tb([[690, 640], [690, 760], [470, 820], [470, 950]], OR, 4, 48); tb([[690, 740], [900, 820], [900, 950]], GN, 4, 48); fk(330, CYN, 0); fk(630, MG, 0.3); fk(930, YL, 0.6);
  for (const [x, y, a, b, k] of [[480, 480, CYN, MG, VI], [690, 650, VI, YL, OR]] as const) { C(c, x, y, 84, '#ffffffdd', '#5a7a8a', 6); c.save(); c.beginPath(); c.arc(x, y, 78, 0, TAU); c.clip(); c.globalAlpha = 0.5; C(c, x, y, 80, k); c.globalAlpha = 0.6; for (let i = 0; i < 5; i++) { c.beginPath(); for (let j = 0; j < 30; j++) { const r = j * 2.9, h = j * 0.16 + TAU * t * 2 + i * 1.257; c.lineTo(x + Math.cos(h) * r, y + Math.sin(h) * r); } c.strokeStyle = i % 2 ? a : b; c.lineWidth = 15; c.stroke(); } c.restore(); c.globalAlpha = 1; c.beginPath(); c.arc(x, y, 64, 3.5, 4.4); c.strokeStyle = '#ffffff'; c.lineWidth = 9; c.stroke(); } for (const [x, k, p] of [[470, OR, 0], [900, GN, 0.5]] as const) { R(c, x - 90, 940, 180, 110, 18, '#ffffffaa', '#5a7a8a', 5); c.save(); c.beginPath(); c.roundRect(x - 86, 944, 172, 102, 15); c.clip(); c.globalAlpha = 0.6; P(c, [...A(14, (i) => [x - 96 + i * 15, 980 + 6 * Math.sin(i * 0.8 - TAU * (t * 3 + p))]), [x + 110, 1060], [x - 110, 1060]], k); c.restore(); } for (let i = 0; i < 20; i++) C(c, 1120 + (i * 191) % 760, (i * 277) % H, 3 + (i % 5) * 4, [CYN, MG, YL][i % 3] + '33'); GR(c, 0.1);
};

export const Z0128WaterLogic: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
