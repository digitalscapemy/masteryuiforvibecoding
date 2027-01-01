import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Robot kotak dengan mata mula menyala: mata terbuka, meter bergerak, sinar berputar. Teknik: poster retro. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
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

const draw = (c: Ctx, t: number) => {
  BG(c, '#f4e3bf'); const X = 960, Y = 640; for (let i = 0; i < 32; i++) { const a = (i / 32) * TAU + (TAU / 16) * t * 2; if (i % 2) P(c, [[X, Y], [X + Math.cos(a) * 1500, Y + Math.sin(a) * 1500], [X + Math.cos(a + TAU / 32) * 1500, Y + Math.sin(a + TAU / 32) * 1500]], '#f0b25a'); } C(c, X, Y - 60, 470, '#e2553a'); C(c, X, Y - 60, 440, '#ee7350');
  const u = fr(t + 0.3), on = sm((u - 0.16) / 0.1) * (1 - sm((u - 0.9) / 0.07)), fl = u > 0.16 && u < 0.26 ? (Math.floor(u * 130) % 2 ? 1 : 0.5) : 1, e = on * fl, up = 26 * sm((u - 0.2) / 0.1) * (1 - sm((u - 0.9) / 0.08)), K = '#1e2f3d', T1 = '#3aa39a', T2 = '#25766f', CR = '#f9efd6';
  R(c, 0, 1000, W, 90, 0, K); P(c, [[X - 250, 1000], [X + 250, 1000], [X + 190, 950], [X - 190, 950]], T2);
  for (const d of [-1, 1]) { R(c, X + d * 110 - 52, 890, 104, 84, 12, K); const a = on * 0.5 * (0.6 + 0.4 * wave(t, 2)); T(c, X + d * 262, 660, -d * a, 1, () => { for (let i = 0; i < 5; i++) R(c, -31, 10 + i * 34, 62, 30, 13, i % 2 ? T2 : T1); R(c, -42, 180, 84, 44, 14, K); Q(c, `M-34 224A40 40 0 1 0 34 224L18 250A20 20 0 1 1 -18 250Z`, '#e2553a', K, 5); }); C(c, X + d * 246, 660, 44, K); C(c, X + d * 246, 660, 24, '#f0b25a'); }
  R(c, X - 220, 590, 440, 340, 30, K); R(c, X - 206, 600, 412, 316, 24, T1); R(c, X + 60, 600, 146, 316, 24, T2); R(c, X - 160, 640, 320, 150, 18, CR, K, 7); c.beginPath(); c.arc(X - 72, 764, 84, Math.PI, TAU); c.strokeStyle = K; c.lineWidth = 6; c.stroke(); for (let i = 0; i < 7; i++) { const a = Math.PI + (i / 6) * Math.PI; L(c, [[X - 72 + Math.cos(a) * 70, 764 + Math.sin(a) * 70], [X - 72 + Math.cos(a) * 84, 764 + Math.sin(a) * 84]], i > 4 ? '#e2553a' : K, 6); } const na = Math.PI * (1.08 + 0.78 * on) + 0.05 * wave(t, 9) * on; L(c, [[X - 72, 764], [X - 72 + Math.cos(na) * 66, 764 + Math.sin(na) * 66]], '#e2553a', 8); C(c, X - 72, 764, 11, K);
  for (let i = 0; i < 6; i++) { const b = on * (0.35 + 0.65 * os(t, 5, i * 0.21)); C(c, X + 64 + (i % 3) * 36, 684 + Math.floor(i / 3) * 48, 13, M('#c9b98f', ['#e2553a', '#f0b25a', '#3aa39a'][i % 3], b), K, 4); } for (let i = 0; i < 5; i++) R(c, X - 130 + i * 56, 830, 36, 52, 8, K); for (let i = 0; i < 5; i++) { const h = 40 * on * (0.3 + 0.7 * os(t, 4, i * 0.3)); R(c, X - 124 + i * 56, 876 - h, 24, h, 4, '#f0b25a'); }
  for (let i = 0; i < 3; i++) R(c, X - 58, 556 - up * (i / 3) + i * 13, 116, 15, 6, i % 2 ? T2 : K); T(c, X, 400 - up, 0.02 * wave(t, 2) * on, 1, () => { L(c, [[0, -170], [0, -250]], K, 13); G(c, 0, -268, 150, '#fff3b0', e * 0.9); C(c, 0, -268, 30, M('#a5432f', '#ffe27a', e), K, 7); for (const d of [-1, 1]) { R(c, d * 232 - 24, -70, 48, 120, 12, '#e2553a', K, 7); } R(c, -214, -172, 428, 336, 40, K); R(c, -200, -160, 400, 312, 32, T1); R(c, 90, -160, 110, 312, 32, T2); for (const d of [-1, 1]) { C(c, d * 92, -40, 74, K); if (e > 0.1) G(c, d * 92, -40, 190, '#fff3b0', 0.8 * e); C(c, d * 92, -40, 58, M('#4a5a5f', '#ffe27a', e)); C(c, d * 92 + 12 * wave(t, 1) * on, -40, 24, M('#35434a', '#e2553a', e)); C(c, d * 92 - 20, -60, 11, `rgba(255,255,255,${0.25 + 0.7 * e})`); const ld = 58 * (1 - on); if (ld > 1) { c.save(); c.beginPath(); c.arc(d * 92, -40, 60, 0, TAU); c.clip(); R(c, d * 92 - 60, -100, 120, ld * 2.1, 0, T2, K, 5); c.restore(); } } R(c, -110, 68, 220, 54, 14, K); for (let i = 0; i < 8; i++) { const b = on * (0.3 + 0.7 * os(t, 6, i * 0.17)); R(c, -100 + i * 25.4, 78, 20, 34, 5, M('#4a5a5f', '#f9efd6', b)); } }); GR(c, 0.14);
};

export const Z0045RobotWaking: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
