import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Belon udara diisi haba dari bumbung pelayan: belon mengembang dan naik berayun. Teknik: gradien pastel. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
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
  BG(c, '#c8b8ec', '#f4c8d4', '#ffe4bc'); C(c, 330, 560, 130, '#fff3d0'); G(c, 330, 560, 480, '#fff3d0', 0.8); for (let i = 0; i < 5; i++) { const x = fr(i / 5 + t) * 2600 - 340, y = [150, 330, 90, 430, 250][i]; for (const [a, b, r] of [[0, 0, 42], [56, -20, 56], [118, 2, 44]]) C(c, x + a, y + b, r, '#ffffff88'); R(c, x - 42, y, 204, 46, 23, '#ffffff88'); } const sk = (y: number, k: string, s: number, n: number) => { for (let i = 0; i < n; i++) { const x = (i / n) * W, w = W / n + 2, h = 60 + fr(Math.sin(i * 12.9 + s) * 437.5) * 190; R(c, x, y - h, w, h + 500, 0, k); } }; sk(800, '#d8b4dc', 1, 22); sk(880, '#c49ad0', 5, 15); const bal = (x: number, y: number, s: number, k: string[], sw: number) => { T(c, x, y, sw, s, () => { L(c, [[-34, 118], [-22, 168]], '#7a5a7a', 3); L(c, [[34, 118], [22, 168]], '#7a5a7a', 3); R(c, -26, 166, 52, 38, 8, '#c8925a', '#8a5a3a', 3); R(c, -30, 162, 60, 10, 5, '#a8703f'); Q(c, 'M-36 118C-70 60 -124 20 -124 -36C-124 -106 -66 -150 0 -150C66 -150 124 -106 124 -36C124 20 70 60 36 118Z', k[0]); c.save(); c.beginPath(); c.clip(new Path2D('M-36 118C-70 60 -124 20 -124 -36C-124 -106 -66 -150 0 -150C66 -150 124 -106 124 -36C124 20 70 60 36 118Z')); Q(c, 'M-22 120C-44 40 -74 -10 -70 -60C-66 -120 -30 -150 0 -150C30 -150 66 -120 70 -60C74 -10 44 40 22 120Z', k[1]); Q(c, 'M-9 120C-16 40 -28 -10 -26 -60C-24 -120 -12 -150 0 -150C12 -150 24 -120 26 -60C28 -10 16 40 9 120Z', k[0]); E(c, -60, -76, 30, 56, 0.5, '#ffffff44'); Q(c, 'M124 -36C124 20 70 60 36 118H130V-150H60C110 -120 124 -90 124 -36Z', '#7a4a8a22'); c.restore(); R(c, -38, 112, 76, 14, 5, k[1]); G(c, 0, 138, 60, '#ffcf7a', 0.5 + 0.4 * Math.pow(os(t, 3, sw + x * 0.001), 2)); }); }; const CO = [['#ff9a7a', '#fff0d8'], ['#8f7cd0', '#f4d8f0'], ['#ffc24a', '#fff6d8'], ['#f27a9a', '#ffe0d8'], ['#6ab4c4', '#eef8f0']]; for (let i = 0; i < 5; i++) { const u = fr(t + i * 0.2), x = [560, 1010, 1420, 760, 1690][i] + 70 * Math.sin(u * 5 + i), y = mx(800, -330, u), s = (0.16 + 0.72 * sm(u * 4)) * [0.85, 1, 0.9, 0.75, 0.8][i]; bal(x, y, s, CO[i], 0.07 * Math.sin(u * 14 + i)); } const BX = [560, 1010, 1420, 760, 1690], tb = (x: number, y: number, w: number, k: string, i: number) => { const gx = BX[i] + 70 * Math.sin(i); void gx; R(c, x - w / 2, y, w, 500, 6, LG(c, x - w / 2, 0, x + w / 2, 0, k, M(k, '#5a3a7a', 0.3))); R(c, x - w / 2 - 8, y - 6, w + 16, 18, 5, '#fff3e4'); for (let a = 0; a < Math.floor(w / 36); a++) for (let b = 0; b < 6; b++) { R(c, x - w / 2 + 14 + a * 36, y + 34 + b * 34, 24, 18, 3, M('#8a68b0', '#ffe9a8', Math.pow(os(t, 1 + ((a + b) % 3), fr(a * 0.37 + b * 0.61 + i * 0.2)), 2))); } for (const d of [-1, 1]) { const q = x + d * w * 0.24; R(c, q - 26, y - 40, 52, 36, 5, '#8f7ab0'); E(c, q, y - 40, 26, 8, 0, '#5a4680'); for (let m = 0; m < 3; m++) { const u = fr(t * 2 + m / 3 + i * 0.13); L(c, A(9, (z) => [q + (m - 1) * 13 + 9 * Math.sin(z * 0.8 + u * 7), y - 52 - u * 90 - z * 7]), `rgba(255,170,110,${0.85 * Math.sin(u * Math.PI)})`, 7); } } }; tb(560, 850, 250, '#f0a8a8', 0); tb(1010, 830, 290, '#b89adc', 1); tb(1420, 860, 260, '#f4c08a', 2); tb(780, 930, 210, '#e690b4', 3); tb(1700, 845, 240, '#a890d8', 4); tb(250, 900, 280, '#d8a0c8', 5); tb(1215, 950, 200, '#f0a8a8', 6); GR(c, 0.07);
};

export const Z0197HeatBalloons: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
