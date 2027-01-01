import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sarang burung berisi mentol lampu: mentol menyala bergilir, daun bergoyang. Teknik: kolaj kertas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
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
  BG(c, '#bcd9e6', '#dbeaf0'); for (let i = 0; i < 5; i++) { const x = fr(i / 5 + t) * 2500 - 300, y = 110 + (i * 83) % 290; Q(c, `M${x - 120} ${y + 40}A46 46 0 0 1 ${x - 80} ${y - 24}A64 64 0 0 1 ${x + 36} ${y - 46}A54 54 0 0 1 ${x + 116} ${y + 40}Z`, '#8fb3c533'); Q(c, `M${x - 126} ${y + 34}A46 46 0 0 1 ${x - 86} ${y - 30}A64 64 0 0 1 ${x + 30} ${y - 52}A54 54 0 0 1 ${x + 110} ${y + 34}Z`, '#ffffffcc'); }
  const X = 960, Y = 700, leaf = (x: number, y: number, a: number, s: number, k: string) => { T(c, x + 7, y + 10, a, s, () => Q(c, 'M0 0C34 -62 140 -70 210 0C140 60 34 50 0 0Z', '#1f3d4a33')); T(c, x, y, a, s, () => { Q(c, 'M0 0C34 -62 140 -70 210 0C140 60 34 50 0 0Z', k); L(c, [[8, 0], [192, 0]], '#ffffff66', 4); for (let i = 1; i < 5; i++) { L(c, [[i * 38, 0], [i * 38 + 24, -24]], '#ffffff44', 3); L(c, [[i * 38, 0], [i * 38 + 24, 24]], '#ffffff44', 3); } }); };
  Q(c, 'M-20 1010C300 900 620 960 960 900C1300 850 1600 920 1940 780V900C1600 1010 1300 960 960 1010C620 1060 300 1010 -20 1110Z', '#4a3326'); Q(c, 'M-20 1000C300 890 620 950 960 890C1300 840 1600 910 1940 770V800C1600 940 1300 880 960 930C620 985 300 930 -20 1030Z', '#7d5a41');
  ([[240, 930, -2.2, 1, '#6fa377'], [330, 950, -0.9, 1.2, '#4d8a63'], [150, 960, -1.5, 0.9, '#8fbf86'], [1620, 880, -2, 1.1, '#4d8a63'], [1720, 850, -0.8, 1.2, '#6fa377'], [1660, 900, -1.4, 0.9, '#8fbf86']] as const).forEach((l, i) => leaf(l[0], l[1], l[2] + 0.07 * wave(t, 2, i * 0.19), l[3], l[4]));
  const r = mulberry32(6), tw = (n: number, y: number, rx: number, ry: number, ks: string[], sd: number) => { const q = mulberry32(sd); for (let i = 0; i < n; i++) { const a = q() * TAU, d = 0.82 + q() * 0.3, x = X + Math.cos(a) * rx * d, z = y + Math.sin(a) * ry * d, b = Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) + (q() - 0.5) * 0.7, l = 60 + q() * 90; L(c, [[x - Math.cos(b) * l, z - Math.sin(b) * l + 5], [x + Math.cos(b) * l, z + Math.sin(b) * l + 5]], '#2b1c1244', 11); L(c, [[x - Math.cos(b) * l, z - Math.sin(b) * l], [x + Math.cos(b) * l, z + Math.sin(b) * l]], ks[i % ks.length], 6 + q() * 6); } };
  E(c, X, Y + 90, 440, 190, 0, '#5f442c'); tw(70, Y + 10, 400, 84, ['#8a6540', '#a67c4e', '#6e4f31'], 4); E(c, X, Y + 20, 350, 70, 0, '#3f2c1c');
  ([[-205, 0, -0.34], [205, 0, 0.34], [0, -18, 0.02], [-104, 34, -0.16], [108, 34, 0.15]] as const).forEach((b, i) => { const g = Math.pow(os(t, 1, i * 0.2), 1.6), x = X + b[0], y = Y - 60 + b[1]; G(c, x, y - 110, 300, '#ffe58a', 0.85 * g); T(c, x, y, b[2], 1, () => { R(c, -38, 36, 76, 84, 12, '#8c98a3'); for (let k = 0; k < 4; k++) R(c, -42, 42 + k * 19, 84, 11, 5, k % 2 ? '#aab5be' : '#c9d2d9'); Q(c, 'M-36 40C-40 -6 -104 -40 -104 -116A104 104 0 0 1 104 -116C104 -40 40 -6 36 40Z', M('#eef3ee', '#fff0a8', g), '#ffffff', 8); Q(c, 'M-22 36L-34 -70L-12 -100L0 -66L12 -100L34 -70L22 36', undefined, M('#9a8f78', '#ff9a1f', g), 6); c.beginPath(); c.arc(0, -116, 80, 3.4, 4.3); c.strokeStyle = '#ffffff'; c.lineWidth = 11; c.stroke(); }); });
  tw(120, Y + 120, 410, 108, ['#a67c4e', '#c49a66', '#8a6540', '#d9b47f'], 9); c.save(); c.beginPath(); c.rect(0, Y + 50, W, 400); c.clip(); E(c, X, Y + 60, 420, 200, 0, '#8a6540'); tw(170, Y + 125, 300, 92, ['#a67c4e', '#c49a66', '#8a6540', '#d9b47f', '#6e4f31'], 12); tw(110, Y + 90, 400, 66, ['#c49a66', '#a67c4e', '#e3c08c'], 15); c.restore(); r(); GR(c, 0.1);
};

export const Z0038BulbNest: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
