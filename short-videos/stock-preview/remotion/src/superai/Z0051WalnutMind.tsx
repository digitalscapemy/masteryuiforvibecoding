import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Walnut terbelah dengan isi berlekuk seperti fikiran: dua belah terbuka, isi berdenyut. Teknik: still life realistik. */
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
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };
const rk = mulberry32(5), WR = A(44, (i) => { const y = -1 + (2 * (i % 11)) / 10, s = Math.floor(i / 11); return {y: y * 0.86 + (rk() - 0.5) * 0.05, s, a: rk() * 6, f: 2.4 + rk() * 2}; }), GV = A(60, () => [rk() * TAU, Math.sqrt(rk()), 20 + rk() * 60, rk() * 3]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#4a2f1d', '#6b4529', '#3a2415'); G(c, 500, 260, 1100, '#e0a765', 0.5); R(c, 0, 760, W, 340, 0, LG(c, 0, 760, 0, H, '#8d5f38', '#5b3a20')); for (let i = 0; i < 15; i++) { c.beginPath(); for (let x = 0; x <= W; x += 40) c.lineTo(x, 775 + i * 21 + Math.sin(x * 0.004 + i * 1.7) * 8 + i * i * 0.3); c.strokeStyle = i % 3 ? '#4d2f1955' : '#b9854f55'; c.lineWidth = 2 + (i % 3); c.stroke(); }
  const X = 700, Y = 610, o = sm(os(t)), b = os(t, 3), gap = 40 + 190 * o; E(c, X, 880, 470 + 90 * o, 50, 0, '#1c0f0788');
  const shell = (d: number, back: boolean) => T(c, X + d * (gap + 120), Y + 20 + 20 * o, d * (0.1 + 0.42 * o), 1, () => { Q(c, `M0 -275C${d * 190} -270 ${d * 262} -120 ${d * 250} 30C${d * 236} 190 ${d * 130} 268 0 262C${-d * 34} 90 ${-d * 30} -110 0 -275Z`, RG(c, d * 130, -100, 420, '#e0b27a', '#b27c46', '#74471f', '#40240f'), '#2c170a', 5); c.save(); c.clip(new Path2D(`M0 -275C${d * 190} -270 ${d * 262} -120 ${d * 250} 30C${d * 236} 190 ${d * 130} 268 0 262C${-d * 34} 90 ${-d * 30} -110 0 -275Z`)); for (let i = 0; i < 9; i++) { c.beginPath(); for (let j = 0; j <= 20; j++) { const u = j / 20; c.lineTo(d * (20 + i * 27) * Math.sin(0.3 + u * 2.5) + Math.sin(u * 17 + i * 2) * 8, -270 + u * 535); } c.strokeStyle = i % 2 ? '#5d361788' : '#f0cf9a55'; c.lineWidth = i % 2 ? 8 : 4; c.stroke(); } for (const g of GV) L(c, [[d * (110 + Math.cos(g[0]) * g[1] * 130), Math.sin(g[0]) * g[1] * 240], [d * (110 + Math.cos(g[0]) * g[1] * 130) + Math.cos(g[3]) * g[2] * 0.4, Math.sin(g[0]) * g[1] * 240 + Math.sin(g[3]) * g[2] * 0.4]], '#56311566', 5); c.restore(); E(c, 0, -6, 62 + 62 * o, 268, 0, LG(c, 0, -260, 0, 260, '#7d5230', '#caa06c', '#6a4224'), '#f0d09a', 7); E(c, d * 8, -4, (62 + 62 * o) * 0.82, 244, 0, RG(c, 0, 0, 260, '#4a2b16', '#2c170a')); void back; });
  shell(-1, true); shell(1, true); G(c, X, Y, 560, '#ffcf6a', (0.25 + 0.4 * b) * (0.25 + 0.75 * o));
  T(c, X, Y + 6, 0, mx(0.8, 1, o) * (1 + 0.014 * b), () => { for (const d of [-1, 1]) { const q = `M${d * 10} -228C${d * 66} -262 ${d * 130} -236 ${d * 150} -186C${d * 202} -168 ${d * 214} -108 ${d * 194} -68C${d * 226} -20 ${d * 216} 46 ${d * 184} 72C${d * 190} 130 ${d * 150} 176 ${d * 112} 176C${d * 90} 226 ${d * 36} 232 ${d * 10} 204Z`; Q(c, q, RG(c, d * 70, -90, 330, '#ffeec4', M('#eebd7c', '#ffd88c', b), '#b8763a', '#7a4519'), '#5d3312', 6); c.save(); c.clip(new Path2D(q)); for (const w of WR) { if (w.s > 1) continue; const p = A(26, (j) => { const u = j / 25; return [d * (6 + u * 215), w.y * 235 + Math.sin(u * 8 * w.f * 0.5 + w.a) * 21 + (w.s ? 14 : 0)]; }); L(c, p, '#8a501f', 11); L(c, p.map((z) => [z[0], z[1] + 7]), '#fff2cc', 4); const u = fr(t * 2 + w.a), m = DP(p, u); G(c, m[0], m[1], 34, '#fff6c0', 0.8 * o * Math.sin(u * Math.PI)); } c.restore(); } R(c, -9, -214, 18, 410, 9, '#7a4519'); });
  for (let i = 0; i < 24; i++) { const u = fr(t * 1 + i * 0.618), a = i * 2.4; C(c, X + Math.cos(a) * 240 * (0.4 + u), Y - 80 - u * 460, 4.5 * Math.sin(u * Math.PI) * o, '#ffe6a0'); } GR(c, 0.07);
};

export const Z0051WalnutMind: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
