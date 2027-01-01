import React, {useLayoutEffect, useRef} from 'react';
import {H, useT, W} from '../lib';

/** Papan neon tunas dengan dua daun: tiub menyala dari akar ke daun. Teknik: neon. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const TB: [string, string, number][] = [['M430 830H900', '#ff5fa8', 0], ['M470 830C490 920 560 950 665 950C770 950 840 920 860 830', '#ff5fa8', 0.06], ['M665 830C655 720 680 620 665 520', '#5dff9c', 0.16], ['M665 620C560 640 440 590 410 450C550 430 655 500 665 620Z', '#5dff9c', 0.26], ['M665 540C670 400 770 300 930 300C940 450 830 560 665 540Z', '#5dff9c', 0.34], ['M470 490C540 510 610 550 650 600', '#c8ffd9', 0.4], ['M880 345C810 380 740 440 690 520', '#c8ffd9', 0.44], ['M640 890L690 890L655 925', '#ffe066', 0.5]];

const draw = (c: Ctx, t: number) => {
  BG(c, '#101a38'); const on = (p: number) => { const u = fr(t + 0.5), a = sm((u - p * 0.55) / 0.02) * (1 - sm((u - 0.95) / 0.02)), fl = u - p * 0.55 < 0.07 && u > p * 0.55 ? (Math.floor(u * 260) % 3 ? 1 : 0.35) : 1; return 0.07 + 0.93 * a * fl; };
  const gl = TB.reduce((s, q) => s + on(q[2]), 0) / TB.length;
  for (let y = 0; y < 14; y++) for (let x = -1; x < 14; x++) { const px = x * 160 + (y % 2) * 80, py = y * 80, d = Math.hypot(px + 80 - 665, py + 40 - 620), b = Math.exp(-d / 420) * gl, v = ((x * 7 + y * 13) % 5) / 5; R(c, px + 4, py + 4, 152, 72, 7, LG(c, px, py, px, py + 76, M(M('#22315e', '#2c3d70', v), '#4f9c98', b * 0.75), M(M('#172348', '#1e2b56', v), '#31706f', b * 0.7))); L(c, [[px + 14, py + 11], [px + 144, py + 11]], `rgba(190,230,255,${0.07 + b * 0.3})`, 3); }
  const v0 = c.createRadialGradient(700, 600, 300, 800, 560, 1300); v0.addColorStop(0, '#00000000'); v0.addColorStop(1, '#040716cc'); c.fillStyle = v0; c.fillRect(0, 0, W, H);
  for (const [x, y] of [[665, 300], [430, 790], [900, 790]]) L(c, [[x, y], [x, -10]], '#05081566', 5);
  for (const [d, k, p] of TB) { const b = on(p); c.save(); c.translate(14, 20); Q(c, d, undefined, '#03061288', 14); c.restore(); if (b > 0.1) for (const [w, a] of [[130, 0.035], [92, 0.05], [62, 0.08], [38, 0.16], [26, 0.25]]) { c.globalAlpha = a * b; Q(c, d, undefined, k, w); } c.globalAlpha = 1; Q(c, d, undefined, M('#39465f', k, b), 15); c.globalAlpha = b; Q(c, d, undefined, '#ffffff', 6); c.globalAlpha = 1; }
  for (const [x, y] of [[430, 830], [900, 830], [665, 510], [410, 450], [930, 300]]) { R(c, x - 9, y - 9, 18, 18, 5, '#0b1024', '#4a5675', 2); }
};

export const Z0025NeonSprout: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
