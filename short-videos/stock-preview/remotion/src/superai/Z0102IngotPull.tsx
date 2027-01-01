import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jongkong hablur silikon ditarik dari leburan: jongkong berputar dan naik. Teknik: keratan rentas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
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
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#23262e', '#2f333d', '#1a1c22'); for (let i = 0; i < 20; i++) for (let j = 0; j < 12; j++) C(c, 48 + i * 96, 48 + j * 96, 3, '#ffffff0c'); const X = 640; G(c, X, 760, 900, '#ff7a2a', 0.28); Q(c, `M${X - 430} 1040V330C${X - 430} 180 ${X - 180} 170 ${X - 110} 120V-20H${X + 110}V120C${X + 180} 170 ${X + 430} 180 ${X + 430} 330V1040Z`, '#5a6070', '#8f97a8', 6); Q(c, `M${X - 386} 1000V350C${X - 386} 220 ${X - 150} 200 ${X - 72} 140V-20H${X + 72}V140C${X + 150} 200 ${X + 386} 220 ${X + 386} 350V1000Z`, LG(c, 0, 0, 0, 1000, '#1a1216', '#3a1a12', '#7a2c10'));
  for (const d of [-1, 1]) for (let i = 0; i < 7; i++) { const g = 0.75 + 0.25 * wave(t, 2, i * 0.13); R(c, X + d * 326 - 17, 540 + i * 62, 34, 46, 10, M('#a83a10', '#ffb04a', g)); G(c, X + d * 326, 563 + i * 62, 80, '#ff8a2a', 0.3 * g); } Q(c, `M${X - 292} 590V860C${X - 292} 960 ${X + 292} 960 ${X + 292} 860V590H${X + 262}V850C${X + 262} 920 ${X - 262} 920 ${X - 262} 850V590Z`, '#e8dcd0', '#a8988a', 4);
  const ly = 690; Q(c, `M${X - 262} ${ly}V850C${X - 262} 920 ${X + 262} 920 ${X + 262} 850V${ly}Z`, LG(c, 0, ly, 0, 920, '#fff2b0', '#ffb43a', '#f2701a')); for (let i = 0; i < 4; i++) for (const d of [-1, 1]) { const u = fr(t * 2 + i / 4), a = u * TAU; C(c, X + d * (150 + Math.cos(a) * 82), 790 + Math.sin(a) * 62 * d, 6, '#fff8d8'); C(c, X + d * (150 + Math.cos(a - 0.3) * 82), 790 + Math.sin(a - 0.3) * 62 * d, 3.5, '#fff8d8aa'); } E(c, X, ly, 262, 32, 0, LG(c, X - 262, 0, X + 262, 0, '#ffd06a', '#fffbe0', '#ffc04a'));
  const len = 430, top = ly - len - 30, w = 128, lp = Math.pow(1, 1); void lp; L(c, [[X, -20], [X, top - 92]], '#c9d0dc', 11); R(c, X - 22, top - 110, 44, 64, 6, '#8f97a8', '#3a3f4a', 3); const sh = [[X - 13, top - 50], [X + 13, top - 50], [X + 15, top - 30], [X + w, top + 52], [X + w, ly - 26], [X + w - 12, ly], [X - w + 12, ly], [X - w, ly - 26], [X - w, top + 52], [X - 15, top - 30]]; P(c, sh, LG(c, X - w, 0, X + w, 0, '#4a5262', '#dfe6f0', '#8f9bb0', '#f6f9fd', '#5f687a', '#3a404e')); c.save(); c.beginPath(); sh.forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.clip(); for (let i = 0; i < 4; i++) { const a = TAU * (t * 2 + i / 4), x = Math.sin(a) * w; if (Math.cos(a) > -0.1) { L(c, [[X + x, top - 30], [X + x, ly]], '#ffffffbb', 2 + 8 * Math.max(0, Math.cos(a))); L(c, [[X + x + 7, top - 30], [X + x + 7, ly]], '#2a2f3a55', 5 * Math.max(0, Math.cos(a))); } } for (let i = 0; i < 26; i++) { const y = top + 60 + fr(i / 26 - t * 2) * (len - 60); c.beginPath(); c.ellipse(X, y, w, 15, 0, 0, Math.PI); c.strokeStyle = '#ffffff22'; c.lineWidth = 2.5; c.stroke(); } c.fillStyle = LG(c, 0, ly - 230, 0, ly, '#ff8a2a00', '#ff8a2acc', '#ffe08a'); c.fillRect(X - w, ly - 230, w * 2, 232); c.restore(); E(c, X, ly, w - 6, 15, 0, undefined, '#ffffff', 5); G(c, X, ly, 320, '#ffd06a', 0.6 + 0.1 * wave(t, 3));
  for (let i = 0; i < 2; i++) { const a = -0.4 + i * Math.PI, r = 74; c.beginPath(); c.ellipse(X, 44, r, 20, 0, a + TAU * t, a + TAU * t + 2); c.strokeStyle = '#8fd0ff'; c.lineWidth = 6; c.stroke(); } for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3), y = 260 - u * 110; L(c, [[X + 250, y + 22], [X + 274, y], [X + 298, y + 22]], `rgba(143,208,255,${Math.sin(u * Math.PI)})`, 7); } GR(c, 0.06);
};

export const Z0102IngotPull: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
