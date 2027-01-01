import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Gasing berpusing mencari imbangan: gasing berputar dan mengelilingi. Teknik: flat grafik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#ffd75e'); const X = 960, Y = 690; for (let i = 7; i >= 0; i--) E(c, X, Y, 190 + i * 130, (190 + i * 130) * 0.5, 0, ['#ffe58f', '#ffd75e', '#ffcb3d'][i % 3]); for (let i = 0; i < 3; i++) { c.setLineDash([26, 22]); c.lineDashOffset = -t * 48 * (4 + i * 2); E(c, X, Y, 250 + i * 190, (250 + i * 190) * 0.5, 0, undefined, '#ffffff', 5); c.setLineDash([]); }
  const top = (x: number, y: number, s: number, k: string[], p: number, n: number) => { const ti = 0.2 * Math.cos(TAU * (t * n + p)), ti2 = 0.09 * Math.sin(TAU * (t * n + p)); E(c, x + 44 * s, y + 8 * s, 124 * s, 34 * s, 0, '#c9862044'); for (let i = 0; i < 3; i++) { const u = fr(t * 4 + i / 3 + p); E(c, x, y, 130 * s * u + 20 * s, (130 * s * u + 20 * s) * 0.4, 0, undefined, `rgba(255,255,255,${1 - u})`, 7 * s * (1 - u) + 1); } T(c, x, y, ti, s, () => { Q(c, 'M0 0L-118 -130C-120 -160 -60 -176 0 -176C60 -176 120 -160 118 -130Z', k[0]); Q(c, 'M0 0L118 -130C120 -160 60 -176 0 -176Z', k[1]); for (let i = 0; i < 3; i++) { const h = 40 + i * 36, w = h * 0.9; c.beginPath(); c.ellipse(0, -h, w, w * 0.26, 0, 0, Math.PI); c.strokeStyle = k[2]; c.lineWidth = 9; c.stroke(); } E(c, 0, -140, 119, 34 + ti2 * 60, 0, k[3]); for (let i = 0; i < 6; i++) { const a = TAU * (t * 12 + i / 6), b = a + 0.52; c.beginPath(); c.moveTo(0, -140); for (let j = 0; j < 9; j++) { const h = mx(a, b, j / 8); c.lineTo(Math.cos(h) * 119, -140 + Math.sin(h) * (34 + ti2 * 60)); } c.fillStyle = k[2]; c.fill(); } E(c, 0, -142, 40, 12, 0, k[1]); R(c, -13, -236, 26, 96, 13, k[0]); R(c, 2, -236, 11, 96, 6, k[1]); E(c, -66, -120, 11, 26, 0.6, '#ffffff66'); }); };
  const TP = [['#e8412f', '#b92a20', '#fff3d6', '#ff7a5c'], ['#1fa39a', '#147a74', '#ffe58f', '#4fd0c4'], ['#3a4fc4', '#28368f', '#ffb13d', '#6f86f0'], ['#f07a2a', '#c4571a', '#fff3d6', '#ffa65c'], ['#8a3fb0', '#642a84', '#9ff0d8', '#b873d8']]; const ps = TP.map((k, i) => { const r = i < 1 ? 0 : i < 3 ? 400 : 640, a = i < 1 ? 0 : TAU * ((i < 3 ? t : -t) + i * 0.5 + (i > 2 ? 0.15 : 0)); return {x: X + Math.cos(a) * r + (i ? 0 : 30 * wave(t, 2)), y: Y + Math.sin(a) * r * 0.5 + (i ? 0 : 14 * wave(t, 2, 0.25)), k, i}; }).sort((a, b) => a.y - b.y); ps.forEach((p) => top(p.x, p.y + 40, 0.62 + (p.y / H) * 0.62, p.k, p.i * 0.21, 5 + p.i));
};

export const Z0060SpinningTops: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
