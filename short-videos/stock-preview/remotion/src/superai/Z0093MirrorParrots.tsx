import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kakak tua dan kakak tua robot saling meniru: kepala dan kepak bergerak serentak. Teknik: flat comel. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
  BG(c, '#a8e0c8', '#d4f0d4', '#f6f2c8'); C(c, 960, 430, 330, '#fff8d8'); const lf = (x: number, y: number, a: number, s: number, k: string, k2: string) => T(c, x, y, a, s, () => { for (let i = 0; i < 9; i++) { const u = i / 9; for (const d of [-1, 1]) Q(c, `M${u * 420} 0C${u * 420 + 40} ${d * 30} ${u * 420 + 70} ${d * (130 - u * 70)} ${u * 420 + 110} ${d * (170 - u * 110)}C${u * 420 + 80} ${d * 60} ${u * 420 + 70} ${d * 20} ${u * 420 + 52} 0Z`, i % 2 ? k : k2); } L(c, [[0, 0], [440, 0]], k2, 9); }); [[-60, 200, 0.5, 1.1], [-40, 620, -0.2, 1], [120, -60, 1.2, 1]].forEach((q, i) => { lf(q[0], q[1], q[2] + 0.05 * wave(t, 1, i * 0.3), q[3], '#3fa06a', '#2f8558'); T(c, W, 0, 0, -1, () => lf(q[0], q[1], q[2] + 0.05 * wave(t, 1, i * 0.3 + 0.1), q[3], '#3fa06a', '#2f8558'), 1); });
  Q(c, 'M-20 850C400 800 900 870 1300 820C1600 790 1800 830 1940 800V870C1800 890 1600 850 1300 884C900 930 400 870 -20 920Z', '#8a5a3a'); Q(c, 'M-20 850C400 800 900 870 1300 820C1600 790 1800 830 1940 800V822C1800 850 1600 812 1300 842C900 890 400 824 -20 872Z', '#b07a50');
  const lag = 0.06, prt = (x: number, d: number, rb: boolean, tt: number) => T(c, x, 840, 0, d, () => { const hd = 0.3 * Math.pow(wave(tt, 2), 3), wg = Math.pow(Math.max(0, wave(tt, 1, 0.1)), 2), bk = 0.5 + 0.5 * wave(tt, 8), op = (Math.max(0, wave(tt, 2, 0.35)) > 0.3 ? bk : 0) * 0.3, K = rb ? ['#a9bcc8', '#7d94a4', '#5fd0d8', '#dfeaf0', '#4a6070'] : ['#e8412f', '#b92a24', '#2f86d8', '#ffc93c', '#5a1a1a'], bb = 8 * wave(tt, 4); T(c, 0, 0, 0, 1, () => {
    for (let i = 0; i < 4; i++) T(c, -62, -20, 0.34 + i * 0.07 + 0.05 * wave(tt, 2), 1, () => { R(c, -19, 0, 38, 230 - i * 30, 18, [K[1], K[2], K[0], K[3]][i]); if (rb) for (let j = 0; j < 4; j++) C(c, 0, 50 + j * 40, 5, K[4]); });
    for (const q of [-18, 34]) { L(c, [[q, -20], [q, 16]], rb ? K[4] : '#e0a070', 15); for (const s of [-1, 0, 1]) L(c, [[q, 12], [q + s * 17, 24]], rb ? K[4] : '#e0a070', 11); } T(c, 0, -bb, 0, 1, () => { Q(c, 'M-96 -40C-116 -190 -60 -300 20 -310C100 -300 130 -180 96 -70C76 -10 -60 10 -96 -40Z', K[0]); Q(c, 'M30 -270C96 -240 110 -150 84 -70C66 -24 10 -16 -10 -24C50 -80 60 -180 30 -270Z', rb ? K[3] : '#ff7a5c'); if (rb) for (let i = 0; i < 5; i++) { C(c, 54 + Math.sin(i) * 8, -220 + i * 36, 8, '#5fd0d8', K[4], 3); }
      T(c, -36, -232, 0.1 + wg * 1.9 + 0.12 * wave(tt, 12) * wg, 1, () => { const f = [[K[2], 200], [rb ? '#3aa8b0' : '#ffc93c', 150], [rb ? K[3] : K[1], 100]] as const; f.forEach(([k, l]) => Q(c, `M-34 -14C-64 ${l * 0.4} -50 ${l * 0.85} -10 ${l}C30 ${l * 0.8} 46 ${l * 0.35} 30 -14Z`, k)); if (rb) { L(c, [[0, 0], [-8, 170]], K[4], 5); C(c, 0, 0, 15, K[3], K[4], 5); } });
      T(c, 24, -296, hd, 1, () => { if (rb) { L(c, [[-10, -84], [-22, -136]], K[4], 7); const g = os(tt, 4); G(c, -22, -142, 60, '#ffd23f', g); C(c, -22, -142, 12, '#ffd23f', K[4], 4); } else for (let i = 0; i < 3; i++) Q(c, `M-30 -70C${-60 - i * 10} ${-110 + i * 26} ${-86 - i * 4} ${-110 + i * 34} ${-96 - i * 2} ${-92 + i * 38}C-76 ${-80 + i * 26} -50 ${-60 + i * 14} -30 -50Z`, [K[1], K[0], K[1]][i]); Q(c, 'M-72 0C-80 -70 -30 -102 20 -96C76 -90 96 -40 76 6C40 40 -50 40 -72 0Z', K[0]); Q(c, 'M14 -66C60 -70 84 -40 72 -4C50 14 14 8 2 -18C-4 -44 0 -60 14 -66Z', rb ? K[3] : '#fff4e6'); T(c, 64, -18, op, 1, () => Q(c, 'M-8 22C20 20 34 30 30 48C14 52 -6 42 -8 22Z', rb ? K[4] : '#3a2a2a')); Q(c, 'M56 -46C110 -52 136 -10 122 44C112 20 90 6 58 8Z', rb ? '#ffc93c' : '#4a3636'); C(c, 30, -38, 15, rb ? '#14333a' : '#ffffff'); C(c, 33, -38, 9, rb ? '#7ff6ff' : '#1a1a22'); C(c, 30, -42, 3.5, '#ffffff'); }); }); }); });
  prt(600, 1.18, false, t); c.save(); c.translate(1920, 0); c.scale(-1, 1); prt(600, 1.18, true, t - lag); c.restore(); for (let k = 0; k < 2; k++) for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3 + k * 0.06), x = k ? 1150 - u * 120 : 770 + u * 120; c.beginPath(); c.arc(x, 400, 20 + u * 46, k ? Math.PI - 0.6 : -0.6, k ? Math.PI + 0.6 : 0.6); c.strokeStyle = (k ? '#2f9aa8' : '#e8412f') + Math.round(Math.sin(u * Math.PI) * 220).toString(16).padStart(2, '0'); c.lineWidth = 9; c.stroke(); } GR(c, 0.06);
};

export const Z0093MirrorParrots: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
