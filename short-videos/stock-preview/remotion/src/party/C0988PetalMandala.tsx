import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** mandala kelopak berlapis; lapisan berputar berlawanan */

export const C0988PetalMandala: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, rg(c, 960, 540, 1150, '0 #5a0f4a,0.55 #300a34,1 #14041c')); const X = 960, Y = 540, GD = '#f2c65a', ring = (n: number, R: number, l: number, w: number, k: string, k2: string, dir: number, tp: number) => { const a0 = dir * (TAU / n) * 2 * t, br = 1 + 0.025 * wave(t, 2, R / 700); for (let i = 0; i < n; i++) at(c, X, Y, a0 + (i * TAU) / n, br, br, () => { const d = tp === 0 ? `M0 ${-R}C${-w} ${-R - l * 0.35} ${-w * 0.8} ${-R - l * 0.75} 0 ${-R - l}C${w * 0.8} ${-R - l * 0.75} ${w} ${-R - l * 0.35} 0 ${-R}Z` : tp === 1 ? `M0 ${-R}C${-w * 1.3} ${-R - l * 0.2} ${-w * 1.2} ${-R - l * 0.9} 0 ${-R - l}C${w * 1.2} ${-R - l * 0.9} ${w * 1.3} ${-R - l * 0.2} 0 ${-R}Z` : `M${-w * 0.5} ${-R}L0 ${-R - l}L${w * 0.5} ${-R}Z`; P(c, d, lg(c, 0, -R, 0, -R - l, `0 ${mix(k, '#14041c', 0.4)},0.6 ${k},1 ${mix(k, '#ffffff', 0.25)}`), GD, 3.5); at(c, 0, -R - l * 0.16, 0, 0.56, 0.56, () => at(c, 0, R, 0, 1, 1, () => P(c, d, k2, al(GD, 0.8), 3))); E(c, 0, -R - l * 0.58, w * 0.13, w * 0.13, GD); E(c, 0, -R - l - 11, 5.5, 5.5, '#ffe9a8'); }); }, dots = (n: number, R: number, q: number, dir: number) => { E(c, X, Y, R, R, null, al(GD, 0.9), 3); for (let i = 0; i < n; i++) { const a = dir * (TAU / n) * 3 * t + (i * TAU) / n, b = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - i / n * 3)); E(c, X + R * Math.cos(a), Y + R * Math.sin(a), q * (0.8 + 0.4 * b), q * (0.8 + 0.4 * b), mix(GD, '#ffffff', b * 0.7)); } }; E(c, X, Y, 620, 620, rg(c, X, Y, 620, '0 #ff4fb0 0.35,1 #ff4fb0 0')); ring(24, 335, 138, 52, '#0f7f86', '#d9308a', 1, 0); ring(24, 330, 84, 40, '#d9308a', '#f2c65a', -1, 2); dots(72, 330, 6, 1); ring(16, 212, 124, 62, '#d9308a', '#1fb0a8', -1, 1); dots(48, 214, 6, -1); ring(12, 120, 104, 52, '#1fa8a4', '#f2c65a', 1, 0); dots(32, 122, 5.5, 1); ring(8, 34, 92, 46, '#f0559a', '#7a1a6a', -1, 1); E(c, X, Y, 40, 40, GD); E(c, X, Y, 31, 31, '#b01f6a'); for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8 + (TAU / 8) * 2 * t; E(c, X + 19 * Math.cos(a), Y + 19 * Math.sin(a), 5, 5, '#ffe9a8'); } E(c, X, Y, 9, 9, '#ffe9a8'); for (let i = 0; i < 70; i++) { const r = mulberry32(i + 8), a = r() * TAU, u = mod(r() + t), d = 500 + u * 640; E(c, X + d * Math.cos(a), Y + d * Math.sin(a) * 0.9, 2 + r() * 3, 2 + r() * 3, al(i % 2 ? GD : '#ff8fd0', Math.sin(u * Math.PI) * 0.8)); } grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
