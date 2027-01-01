import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
type V3 = [number, number, number];
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** reben cahaya beralun; alunan melintang */

export const C0951RibbonWaves: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #2a0838,0.5 #1a0630,1 #0c0420')); soft(c, (o) => { E(o, 500, 260, 800, 800, rg(o, 500, 260, 800, '0 #c0207a 0.55,1 #c0207a 0')); E(o, 1500, 420, 760, 760, rg(o, 1500, 420, 760, '0 #f0702a 0.42,1 #f0702a 0')); }, 0, 8); c.globalCompositeOperation = 'lighter'; const RB = [[300, 150, 90, 1, 0, '#ff2f8f', '#ff9a3a'], [400, 120, 120, -1, 0.3, '#a03aff', '#ff4f9a'], [500, 170, 70, 1, 0.55, '#ff7a2a', '#ffd06a'], [350, 200, 60, -1, 0.8, '#ff4fb8', '#7a3aff']] as [number, number, number, number, number, string, string][]; for (const [y0, A, tw, d, p, k1, k2] of RB) { const N = 46, f = (x: number, v: number) => { const a = TAU * (x / 1500 - d * t + p), b = TAU * (x / 820 + d * t * 2 + p * 2), e = Math.sin(TAU * (x / 1900 - d * t + p * 3)); return y0 + A * Math.sin(a) + A * 0.32 * Math.sin(b) + (v - 0.5) * tw * 2.4 * e + 26 * Math.sin(a * 2 + v * 3); }; const g = lg(c, 0, 0, W, 0, `0 ${k1},0.5 ${k2},1 ${k1}`), xs = arr(66, (i) => -20 + i * 30); const top = xs.map((x) => [x, f(x, 0)]), bot = xs.map((x) => [x, f(x, 1)]); c.globalAlpha = 0.2; L(c, [...top, ...bot.reverse()], '', 0, true, g); for (let j = 0; j <= N; j++) { const v = j / N, e = j === 0 || j === N; c.globalAlpha = e ? 0.95 : 0.1 + 0.3 * Math.pow(0.5 + 0.5 * Math.sin(v * 17 - TAU * t * d * 2), 3); L(c, xs.map((x) => [x, f(x, v)]), g as unknown as string, e ? 4.5 : 2); } for (const v of [0, 1]) { c.globalAlpha = 0.12; for (const w of [14, 30]) L(c, xs.map((x) => [x, f(x, v)]), g as unknown as string, w); } } c.globalAlpha = 1; for (let i = 0; i < 90; i++) { const r = mulberry32(i + 2), u = mod(r() + t * (1 + (i % 2))), x = u * 2000 - 40, y = 140 + r() * 520 + 90 * Math.sin(u * 7 + i), a = Math.sin(u * Math.PI) * (0.4 + 0.6 * pulse(t, r(), 0.1)), q = 2 + r() * 4; E(c, x, y, q * 4, q * 4, rg(c, x, y, q * 4, `0 #ffc08a ${(a * 0.6).toFixed(3)},1 #ff7ab0 0`)); E(c, x, y, q * 0.7, q * 0.7, al('#fff0e0', a)); } c.globalCompositeOperation = 'source-over'; full(c, lg(c, 0, 640, 0, H, '0 #0c0420 0,1 #0c0420 0.75')); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
