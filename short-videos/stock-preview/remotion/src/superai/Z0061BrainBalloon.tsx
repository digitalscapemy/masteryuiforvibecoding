import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Belon udara panas berlekuk seperti korteks: naik turun, awan lalu. Teknik: kolaj kertas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#8fd0ea', '#cdeaf0', '#f8ecd2'); const cl0 = (x: number, y: number, s: number, k: string, sh: string) => { for (const [dx, dy, q] of [[8, 12, sh], [0, 0, k]] as const) Q(c, `M${x - 150 * s + dx} ${y + dy}A${44 * s} ${44 * s} 0 0 1 ${x - 104 * s + dx} ${y - 58 * s + dy}A${66 * s} ${66 * s} 0 0 1 ${x + 18 * s + dx} ${y - 88 * s + dy}A${58 * s} ${58 * s} 0 0 1 ${x + 112 * s + dx} ${y - 56 * s + dy}A${40 * s} ${40 * s} 0 0 1 ${x + 150 * s + dx} ${y + dy}Z`, q); };
  C(c, 1560, 250, 110, '#ffe3a0'); C(c, 1560, 250, 84, '#ffd06e'); for (let i = 0; i < 6; i++) cl0(fr(i / 6 + t) * 2600 - 340, 250 + (i * 97) % 330, 0.7 + (i % 3) * 0.2, '#ffffff', '#5a9db844');
  for (let k = 0; k < 3; k++) { const p = A(30, (i) => [i * 70 - 20, 880 + k * 62 - 46 * Math.sin(i * 0.33 + k * 1.9) ]); P(c, [[-20, H], ...p.map((q) => [q[0], q[1] - 9]), [W + 90, H]], '#00000018'); P(c, [[-20, H], ...p, [W + 90, H]], ['#a8d3a0', '#7dba86', '#4f9a70'][k]); }
  T(c, 720 + 26 * wave(t, 1), 430 + 34 * wave(t, 1, 0.25), 0.045 * wave(t, 1, 0.1), 1, () => {
    for (const x of [-118, -44, 44, 118]) L(c, [[x, 236], [x * 0.5, 432]], '#7a4a34', 5); const fl = 1 + 0.25 * wave(t, 9); Q(c, `M-20 330C-34 300 -10 290 0 ${262 - 22 * fl}C10 290 34 300 20 330Z`, '#ffb13a'); Q(c, `M-10 330C-16 312 -4 306 0 ${290 - 12 * fl}C4 306 16 312 10 330Z`, '#fff1b0'); Q(c, 'M-76 430H76L60 530C58 544 -58 544 -60 530Z', '#b87a4a', '#7a4a34', 5); for (let i = 0; i < 4; i++) L(c, [[-70 + i * 3, 452 + i * 22], [70 - i * 3, 452 + i * 22]], '#e0aa74', 6); R(c, -84, 418, 168, 22, 10, '#7a4a34'); for (const d of [-1, 1]) E(c, d * 84, 482, 22, 30, 0, '#e8c48a', '#7a4a34', 4);
    const out = 'M-16 250C-90 262 -150 240 -190 196C-262 196 -312 140 -300 74C-352 20 -340 -70 -282 -104C-276 -176 -206 -224 -138 -210C-96 -262 -28 -262 0 -224C40 -268 118 -262 150 -208C222 -222 290 -168 288 -98C344 -62 352 24 302 74C312 140 262 200 192 196C150 242 90 262 16 250Z'; c.save(); c.translate(12, 18); Q(c, out, '#3a5a6a33'); c.restore(); Q(c, out, LG(c, -300, -200, 300, 200, '#ffb9c8', '#f58aa4', '#d9607f')); c.save(); c.clip(new Path2D(out)); for (const d of [-1, 1]) for (const [q, w] of [['M20 -190C70 -160 60 -100 110 -96C160 -92 150 -160 200 -150', 15], ['M26 -60C70 -84 96 -30 60 0C30 30 80 60 120 40C170 14 150 -50 210 -50C260 -50 250 10 300 10', 15], ['M24 90C60 70 90 110 70 140C50 176 100 190 130 160C160 130 190 160 230 120', 15], ['M150 -10C190 20 190 70 150 92', 13], ['M110 -230C100 -190 150 -190 160 -130', 13], ['M240 -120C220 -80 260 -70 280 -40', 13], ['M30 200C60 190 90 210 100 240', 13]] as const) { c.save(); c.scale(d, 1); c.save(); c.translate(0, 8); Q(c, q, undefined, '#ffd6df', w * 0.7); c.restore(); Q(c, q, undefined, '#b8456a', w); c.restore(); } L(c, [[0, -230], [-6, -120], [7, 0], [-6, 120], [0, 250]], '#b8456a', 17); c.restore(); Q(c, out, undefined, '#fff4ee', 9); R(c, -128, 226, 256, 26, 12, '#ffd06e', '#7a4a34', 4);
  });
  for (let i = 0; i < 3; i++) cl0(fr(i / 3 + t) * 2900 - 480, 1010 + (i % 2) * 40, 1.5, '#fffdf6', '#2f6a5a44'); for (let i = 0; i < 7; i++) { const x = fr(t + i * 0.09) * 2400 - 200, y = 170 + (i % 4) * 34 + 20 * Math.sin(i), w = 15 * wave(t, 14, i * 0.2); Q(c, `M${x - 26} ${y - w}Q${x - 10} ${y - 6} ${x} ${y + 5}Q${x + 10} ${y - 6} ${x + 26} ${y - w}`, undefined, '#33566a', 5); } GR(c, 0.1);
};

export const Z0061BrainBalloon: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
