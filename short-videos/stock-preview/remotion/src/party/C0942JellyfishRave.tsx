import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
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

/** obor-obor bercahaya menari ikut rentak; mengembang, cahaya bertukar */

export const C0942JellyfishRave: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #0c0a3a,0.5 #0a0626,1 #030210')); soft(c, (o) => { for (let i = 0; i < 6; i++) { const a = 0.12 * wave(t, 1, i / 6) + (i - 2.5) * 0.16, x = 960 + (i - 2.5) * 260; P(o, `M${x - 30} -20L${x + 30} -20L${x + 200 + Math.sin(a) * 1100} 1100H${x - 200 + Math.sin(a) * 1100}Z`, lg(o, 0, 0, 0, 1000, `0 ${i % 2 ? '#8a4aff' : '#2ad0ff'} 0.28,1 #2ad0ff 0`)); } for (let i = 0; i < 5; i++) E(o, 200 + i * 400, 1000 + 40 * wave(t, 1, i / 5), 360, 180, al(i % 2 ? '#5a1aa0' : '#0a4a80', 0.4)); }, 8, 8, 'lighter'); const sn = mulberry32(4); for (let i = 0; i < 110; i++) { const u = mod(sn() + t * (1 + (i % 2))), x = sn() * W + 30 * wave(t, 1, sn()), y = 1100 - u * 1140, z = 1 + sn() * 2.6; E(c, x, y, z, z, al(i % 3 ? '#9fe8ff' : '#e0a8ff', 0.5 * Math.sin(u * Math.PI))); }
    const J = [[420, 400, 1.05, 0, 0], [980, 330, 1.45, 0.33, 1], [1520, 460, 1.15, 0.6, 2], [180, 760, 0.55, 0.2, 2], [700, 800, 0.62, 0.8, 0], [1290, 830, 0.56, 0.45, 1], [1790, 780, 0.6, 0.1, 0], [1220, 120, 0.4, 0.7, 2], [700, 130, 0.42, 0.5, 2]].sort((a, b) => a[2] - b[2]); const KK = ['#2ad8ff', '#c05aff', '#ff4ac0']; for (const [x0, y0, s, p, ci] of J) { const bt = wave(t, 4, p), k = mix(KK[ci], KK[(ci + 1) % 3], 0.5 + 0.5 * wave(t, 2, p)), k2 = mix(k, '#ffffff', 0.6), x = x0 + 40 * wave(t, 1, p), y = y0 + 46 * wave(t, 1, p + 0.3) - 16 * wave(t, 4, p + 0.12), w = 130 * (1 + 0.16 * bt), h = 126 * (1 - 0.15 * bt), dim = 0.45 + 0.55 * clamp(s); at(c, x, y, 0.13 * wave(t, 1, p + 0.15), s, s, () => { c.globalCompositeOperation = 'lighter'; c.globalAlpha = dim; const g = 300 + 40 * bt; E(c, 0, 10, g, g, rg(c, 0, 10, g, `0 ${k} 0.42,0.5 ${k} 0.12,1 ${k} 0`)); for (let i = 0; i < 15; i++) { const u0 = (i / 14) * 2 - 1, ln = 330 + 110 * Math.sin(i * 2.7), n = 22, pp = arr(n + 1, (j) => { const v = j / n; return [u0 * w * 0.86 * (1 - v * 0.3) + 34 * v * Math.sin(TAU * (v * 1.3 - t * 4 + i * 0.09 + p)) + 20 * v * v * Math.sin(TAU * (v - t * 2 + i * 0.21)), 14 + v * ln]; }); for (let j = 0; j < n; j += 2) L(c, pp.slice(j, j + 3), al(k, 0.55 * (1 - j / n)), 3.4); for (let j = 3; j < n; j += 4) { const a = 0.5 + 0.5 * Math.sin(TAU * (j / n - t * 4 + i * 0.13)); E(c, pp[j][0], pp[j][1], 3.4, 3.4, al(k2, a * (1 - j / n))); } } for (let i = 0; i < 4; i++) { const n = 18, u0 = (i - 1.5) * 34, A: number[][] = [], B1: number[][] = []; for (let j = 0; j <= n; j++) { const v = j / n, cx = u0 * (1 - v * 0.2) + 30 * v * Math.sin(TAU * (v * 1.1 - t * 4 + p + i * 0.1)), ww = (17 + 7 * Math.sin(v * 24 - TAU * t * 4 + i)) * (1 - v * 0.8); A.push([cx - ww, 10 + v * 250]); B1.push([cx + ww, 10 + v * 250]); } L(c, [...A, ...B1.reverse()], '', 0, true, lg(c, 0, 0, 0, 260, `0 ${k2} 0.5,1 ${k} 0`)); } const bell = `M${-w} 16C${-w * 1.06} ${-h * 0.9} ${-w * 0.5} ${-h * 1.35} 0 ${-h * 1.35}C${w * 0.5} ${-h * 1.35} ${w * 1.06} ${-h * 0.9} ${w} 16`; let rim = ''; for (let i = 0; i < 8; i++) { const a = w - (i + 1) * (w / 4); rim += `Q${a + w / 8} ${34 + 8 * bt} ${a} 16`; } P(c, bell + rim + 'Z', rg(c, 0, -20, w * 1.3, `0 ${k} 0.1,0.55 ${k} 0.3,1 ${k2} 0.9`, 0, 10)); c.globalCompositeOperation = 'source-over'; P(c, bell + rim + 'Z', al(mix(k, '#0a0630', 0.55), 0.35), al(k2, 0.95), 4); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const a = (i - 1.5) * 0.42; E(c, w * 0.62 * Math.sin(a), -h * 0.56 - 12 * Math.cos(a), 23, 34, al(k2, 0.3 + 0.18 * bt), al(k2, 0.6), 2.5, a * 0.7); } for (let i = 0; i < 18; i++) { const q = mulberry32(i + 3), a = (q() - 0.5) * 2.2, d = 0.5 + q() * 0.7; E(c, w * 0.8 * d * Math.sin(a), -h * 1.1 * d * Math.cos(a), 3.5, 3.5, al('#ffffff', 0.3 + 0.7 * pulse(t, q(), 0.09))); } P(c, `M${-w * 0.66} ${-h * 0.62}C${-w * 0.5} ${-h * 1.06} ${-w * 0.2} ${-h * 1.2} 0 ${-h * 1.2}`, null, al('#ffffff', 0.65), 6); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }); } vig(c, 0.5, '#000008', 1150); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
