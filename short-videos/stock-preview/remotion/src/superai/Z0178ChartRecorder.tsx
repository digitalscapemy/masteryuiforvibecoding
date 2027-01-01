import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Perekam carta bulat beban kuasa: kertas berputar, pena melukis lengkung. Teknik: retro still life. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#8fa894', '#7d9883', '#6a8571'); for (let i = 0; i < 260; i++) C(c, (i * 197) % W, (i * 311) % H, 1 + (i % 3), i % 2 ? '#ffffff12' : '#2a3a2c14'); L(c, [[1230, 0], [1230, H]], '#4f6a56', 7); L(c, [[1236, 0], [1236, H]], '#a8c0ac', 3); for (const [x, y] of [[50, 50], [1180, 50], [50, 1030], [1180, 1030], [1286, 50], [1870, 50], [1286, 1030], [1870, 1030]]) { C(c, x, y, 18, LG(c, x - 14, y - 14, x + 14, y + 14, '#e4e8de', '#8a958a'), '#3f5244', 3); L(c, [[x - 10, y - 7], [x + 10, y + 7]], '#3f5244', 5); } const X = 620, Y = 545, rd = (a: number) => 205 + 62 * Math.sin(a * 2 + 0.6) + 30 * Math.sin(a * 5 + 1.2) + 13 * Math.sin(a * 11), th = TAU * t, pa = -0.5; C(c, X + 14, Y + 22, 462, '#2a3a2c55'); C(c, X, Y, 460, LG(c, X - 400, Y - 400, X + 400, Y + 400, '#e9e6da', '#9aa094', '#d4d4c6'), '#2a3a2c', 6); C(c, X, Y, 424, '#1f2a22'); T(c, X, Y, th, 1, () => { C(c, 0, 0, 412, RG(c, 0, 0, 412, '#fdf7e4', '#f6ecd0')); for (let k = 0; k < 13; k++) C(c, 0, 0, 110 + k * 23, undefined, k % 3 ? '#8fb89a77' : '#4f8a62aa', k % 3 ? 2 : 3); for (let k = 0; k < 24; k++) { c.beginPath(); for (let j = 0; j <= 20; j++) { const r = 110 + j * 14.2, a = (k / 24) * TAU + 0.0016 * (r - 110) * 0.6; c[j ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.strokeStyle = k % 6 ? '#8fb89a77' : '#4f8a62'; c.lineWidth = k % 6 ? 2 : 4; c.stroke(); } L(c, A(361, (i) => { const a = (i / 360) * TAU; return [Math.cos(a) * rd(a), Math.sin(a) * rd(a)]; }), '#c8321e', 5); L(c, A(361, (i) => { const a = (i / 360) * TAU, r = 330 + 18 * Math.sin(a * 3) + 9 * Math.sin(a * 8 + 1); return [Math.cos(a) * r, Math.sin(a) * r]; }), '#2f5f8a', 4); }); for (let k = 0; k < 40; k++) { const a0 = pa - 0.02 - k * 0.03, q = (a: number) => [X + Math.cos(a) * rd(a - th), Y + Math.sin(a) * rd(a - th)]; L(c, [q(a0), q(a0 - 0.032)], `rgba(150,20,10,${0.9 * (1 - k / 40)})`, 7.5); } C(c, X, Y, 64, LG(c, X - 50, Y - 50, X + 50, Y + 50, '#e9e4d0', '#8f8a78'), '#2a2a22', 5); T(c, X, Y, th, 1, () => { C(c, 0, 0, 40, '#c8a24a', '#4a3a14', 4); R(c, -30, -6, 60, 12, 3, '#6a5220'); }); const arm = (a: number, r: number, bx: number, by: number, k: string) => { const px = X + Math.cos(a) * r, py = Y + Math.sin(a) * r; L(c, [[bx + 8, by + 12], [px + 8, py + 12]], '#00000033', 12); L(c, [[bx, by], [(bx + px) / 2 - 20, (by + py) / 2 - 24], [px, py]], '#2f362f', 11); L(c, [[bx, by], [(bx + px) / 2 - 20, (by + py) / 2 - 24], [px, py]], '#aab4a8', 5); const an = Math.atan2(py - by, px - bx); T(c, px, py, an, 1, () => P(c, [[-66, -12], [-20, -12], [0, 0], [-20, 12], [-66, 12]], k, '#2a1a14', 3)); C(c, bx, by, 24, '#d8d8c8', '#2a3a2c', 5); C(c, bx, by, 9, '#3f4a42'); }; arm(pa, rd(pa - th), 1046, 300, '#c8321e'); const b2 = 0.62; arm(b2, 330 + 18 * Math.sin((b2 - th) * 3) + 9 * Math.sin((b2 - th) * 8 + 1), 1030, 850, '#2f5f8a'); c.beginPath(); c.arc(X, Y, 400, 3.5, 4.5); c.strokeStyle = '#ffffff44'; c.lineWidth = 26; c.stroke();
  for (let i = 0; i < 3; i++) { const x = 1390 + i * 170, y = 850, g = Math.pow(os(t, 2, -i / 3), 3); C(c, x, y, 50, '#d8d8c8', '#2a3a2c', 5); C(c, x, y, 36, RG(c, x - 8, y - 10, 46, M(['#7a2418', '#7a5a14', '#1f5a34'][i], '#ffffff', g * 0.8), M(['#7a2418', '#7a5a14', '#1f5a34'][i], ['#ff6a4a', '#ffcf4a', '#6fe08a'][i], g), ['#4a140c', '#4a360c', '#123a20'][i])); G(c, x, y, 120, ['#ff6a4a', '#ffcf4a', '#6fe08a'][i], g * 0.6); } GR(c, 0.12);
};

export const Z0178ChartRecorder: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
