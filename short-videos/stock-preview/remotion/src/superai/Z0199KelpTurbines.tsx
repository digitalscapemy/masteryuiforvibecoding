import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rumpai gergasi dengan turbin arus kecil: rumpai beralun, rotor berputar. Teknik: siluet. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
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
  BG(c, '#d8e88a', '#5fb89a', '#17686e', '#082f3a'); G(c, 960, -40, 900, '#fff9c0', 0.85); for (let i = 0; i < 11; i++) { const a = (i - 5) * 0.16 + 0.03 * wave(t, 1, i * 0.1), g = 0.1 + 0.08 * wave(t, 2, i * 0.23), w = 0.035 + (i % 3) * 0.012; P(c, [[960 + Math.sin(a - w) * 60, -80], [960 + Math.sin(a + w) * 60, -80], [960 + Math.sin(a + w) * 1400, 1200], [960 + Math.sin(a - w) * 1400, 1200]], LG(c, 0, 0, 0, 980, `rgba(255,255,200,${g * 2})`, 'rgba(255,255,200,0)')); } const kelp = (x: number, h: number, k: string, s: number, p: number) => { const n = 30, sp = A(n + 1, (i) => { const u = i / n; return [x + (70 * u * Math.sin(u * 3.2 + p - TAU * t) + 34 * u * Math.sin(u * 7 + p * 2 - TAU * t * 2)) * s, 1100 - u * h]; }); L(c, sp, k, 10 * s); for (let i = 3; i < n; i++) { const q = sp[i], d = i % 2 ? 1 : -1, u = i / n, a = d * (0.55 + 0.22 * Math.sin(u * 8 + p - TAU * t * 2)) + (d > 0 ? 0 : Math.PI), l = (118 - 46 * u) * s; C(c, q[0] + d * 10 * s, q[1], 8 * s, k); T(c, q[0] + d * 10 * s, q[1], a, 1, () => Q(c, `M0 0C${l * 0.3} ${-20 * s} ${l * 0.7} ${-14 * s} ${l} ${6 * s * d}C${l * 0.7} ${14 * s} ${l * 0.3} ${15 * s} 0 0Z`, k)); } }; const tur = (x: number, y: number, s: number, k: string, hi: string, p: number) => { P(c, [[x - 9 * s, y], [x + 9 * s, y], [x + 24 * s, 1120], [x - 24 * s, 1120]], k); R(c, x - 16 * s, y - 14 * s, 118 * s, 28 * s, 14 * s, k); P(c, [[x + 84 * s, y], [x + 138 * s, y - 34 * s], [x + 138 * s, y + 34 * s]], k); c.save(); c.translate(x - 20 * s, y); c.scale(0.42, 1); for (let m = 0; m < 3; m++) { c.save(); c.rotate(TAU * (t * 3 + p + m / 3)); Q(c, `M${-10 * s} 0C${-34 * s} ${-60 * s} ${-16 * s} ${-130 * s} ${6 * s} ${-146 * s}C${20 * s} ${-110 * s} ${16 * s} ${-50 * s} ${10 * s} 0Z`, k, hi, 3); c.restore(); } C(c, 0, 0, 20 * s, k, hi, 3); c.restore(); const g = os(t, 2, p); G(c, x + 40 * s, y, 70 * s, '#eaff9a', 0.7 * g); C(c, x + 40 * s, y, 6 * s, M('#5a7a4a', '#fdffd0', g)); }; for (let i = 0; i < 9; i++) kelp([60, 250, 430, 610, 1290, 1450, 1620, 1780, 1900][i], 1000 - (i % 3) * 90, '#3f9488', 0.62, i * 1.3); tur(760, 560, 0.66, '#2f8280', '#9fe0c0', 0.1); tur(1210, 500, 0.6, '#2f8280', '#9fe0c0', 0.5); for (let i = 0; i < 6; i++) kelp([130, 340, 520, 1400, 1640, 1830][i], 1120 - (i % 2) * 120, '#1c6468', 0.95, i * 1.9 + 0.4); for (let i = 0; i < 16; i++) { const u = fr(t + i * 0.618), x = W + 80 - u * 2100, y = 260 + (i * 83) % 420 + 20 * Math.sin(u * 11 + i), w = 7 * wave(t, 12, i * 0.2); T(c, x, y, 0, 0.6 + (i % 3) * 0.22, () => { Q(c, 'M-34 0C-16 -15 16 -13 28 0C16 13 -16 15 -34 0Z', '#135058'); P(c, [[24, 0], [48, -13 + w], [42, w * 0.6], [48, 13 + w]], '#135058'); }); } tur(560, 700, 1.05, '#0c4450', '#7fd0b0', 0.3); tur(1480, 660, 1.1, '#0c4450', '#7fd0b0', 0.8); for (let i = 0; i < 5; i++) kelp([-10, 190, 1690, 1850, 330][i], [1180, 860, 900, 1200, 560][i], '#062a36', 1.35, i * 2.3 + 1); S(c, [[-300, 1030], [300, 985], [800, 1032], [1300, 1000], [1800, 1036], [2300, 990], [2300, 1500], [-300, 1500]], '#041f2a'); for (let i = 0; i < 40; i++) { const u = fr(t + i * 0.618); C(c, (i * 173) % W + 20 * Math.sin(u * 8 + i), 1000 - u * 950, (2 + (i % 4)) * Math.sin(u * Math.PI), '#f4ffd088'); } GR(c, 0.08);
};

export const Z0199KelpTurbines: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
