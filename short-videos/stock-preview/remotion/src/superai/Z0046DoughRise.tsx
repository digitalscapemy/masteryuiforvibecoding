import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Doh roti bertoreh litar mengembang: doh naik turun, wap, kilau ketuhar. Teknik: realistik gradien. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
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
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#2a1510', '#3c1e14', '#1c0d09'); const X = 960, Y = 760, g = sm(os(t)), fk = 0.85 + 0.15 * wave(t, 5) * wave(t, 2);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 12; i++) { const x = i * 180 - 90 + (j % 2) * 90, y = j * 96 - 20; R(c, x, y, 172, 88, 16, M('#4a281b', '#7a4a30', ((i * 7 + j * 5) % 6) / 8), '#1c0d09', 4); } c.fillStyle = '#0000003a'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 17; i++) { const a = Math.PI + ((i + 0.5) / 17) * Math.PI; T(c, X + Math.cos(a) * 760, 900 + Math.sin(a) * 720, a + Math.PI / 2, 1, () => R(c, -62, -62, 124, 124, 14, LG(c, 0, 62, 0, -62, '#b0613a', '#7a4128'), '#1c0d09', 5)); }
  c.save(); c.beginPath(); c.ellipse(X, 900, 690, 650, 0, Math.PI, TAU); c.closePath(); c.fillStyle = RG(c, X, 860, 800, '#ffb24a', '#e0661e', '#7a2410', '#2a0c08'); c.fill(); c.clip(); for (let i = 0; i < 34; i++) { const x = X - 660 + i * 40, h = (130 + (i * 47) % 130) * (1 + 0.3 * wave(t, 3 + (i % 3), i * 0.17)) * (Math.abs(x - X) / 520 + 0.25); Q(c, `M${x - 42} 860C${x - 30} ${860 - h * 0.5} ${x - 12 + 14 * wave(t, 3, i * 0.2)} ${860 - h * 0.7} ${x + 10 * wave(t, 4, i * 0.3)} ${860 - h}C${x + 20} ${860 - h * 0.6} ${x + 38} ${860 - h * 0.4} ${x + 42} 860Z`, i % 2 ? '#ffcf5acc' : '#ff8a2acc'); } for (let i = 0; i < 20; i++) { const x = X - 640 + i * 68; E(c, x, 862, 48, 22, 0, M('#3a140c', '#ff6a2a', 0.5 + 0.5 * wave(t, 2, i * 0.37))); } c.restore();
  R(c, 130, 880, 1660, 90, 16, LG(c, 0, 880, 0, 970, '#a8765a', '#5e3a2a')); R(c, 0, 965, W, 140, 0, '#2a1510'); R(c, X - 480, 868, 960, 34, 14, LG(c, 0, 868, 0, 902, '#d79a5e', '#8a5430')); R(c, X - 60, 880, 120, 240, 20, '#a86d40'); E(c, X, 872, 430, 20, 0, '#00000055');
  const w = mx(330, 410, g), h = mx(150, 330, g), cr = ['#ffe9b8', M('#f0cf98', '#e8a24e', g), M('#c9a06a', '#a85a24', g), '#6b3415']; const top = (x: number) => 868 - h * Math.pow(Math.max(0, 1 - (x / w) ** 2), 0.42); const sh = A(61, (i) => { const x = (i / 60) * 2 * w - w; return [X + x, top(x)]; }); P(c, [...sh, [X + w - 30, 876], [X - w + 30, 876]], RG(c, X - 90, 868 - h * 0.85, w * 1.25, ...cr)); c.save(); c.beginPath(); sh.forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.clip();
  for (let i = 0; i < 90; i++) { const a = (i * 0.618) % 1 * 2 - 1, v = (i * 0.377) % 1; C(c, X + a * w * 0.95, 868 - h * v, 2 + (i % 4) * 2, i % 3 ? '#fff3d633' : '#7a3d1a22'); }
  const gp = mx(5, 17, g), cut = (p: number[][]) => { const q = p.map(([a, b]) => [X + a * w * (1 - 0.18 * b * b), 868 - h * b * 0.96]); L(c, q, '#7a3c16', gp + 7); L(c, q, '#fff0cc', gp); L(c, q.map((z) => [z[0], z[1] + gp * 0.28]), '#e0b57a', gp * 0.3); const e = q[q.length - 1]; C(c, e[0], e[1], gp * 1.15 + 4, '#7a3c16'); C(c, e[0], e[1], gp * 1.15, '#fff0cc'); C(c, e[0], e[1], gp * 0.45, '#b8763c'); };
  for (const q of [[[-0.78, 0.2], [-0.5, 0.2], [-0.4, 0.34], [-0.4, 0.66]], [[-0.62, 0.42], [-0.24, 0.42], [-0.12, 0.58], [-0.12, 0.86]], [[0.1, 0.16], [0.1, 0.44], [0.22, 0.58], [0.22, 0.84]], [[0.1, 0.3], [0.44, 0.3], [0.52, 0.42], [0.52, 0.62]], [[0.34, 0.14], [0.66, 0.14], [0.76, 0.28]], [[-0.3, 0.12], [-0.14, 0.24], [-0.14, 0.34]]]) cut(q); const gl = fr(t * 2); void gl; c.restore(); G(c, X, 860, 620, '#ff9a3a', 0.14 * fk);
  for (let i = 0; i < 7; i++) { const x = X - 210 + i * 70, q = A(22, (j) => { const v = j / 21; return [x + Math.sin(v * 7 - TAU * t * 2 + i) * 32 * v, 868 - h - 14 - v * 260]; }); for (let j = 0; j < 21; j++) L(c, [q[j], q[j + 1]], `rgba(255,240,220,${0.2 * Math.sin((j / 21) * Math.PI) * (0.4 + 0.6 * g)})`, 20); } GR(c, 0.05);
};

export const Z0046DoughRise: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
