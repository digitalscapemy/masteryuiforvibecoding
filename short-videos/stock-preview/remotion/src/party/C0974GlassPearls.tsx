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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

/** sfera kaca warna terapung; naik dan berlegar perlahan */

export const C0974GlassPearls: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #fff3ec,0.5 #f6e9f8,1 #dfe8fb')); soft(c, (o) => { E(o, 1380, 420, 620, 480, rg(o, 1380, 420, 620, '0 #ffffff 0.9,1 #ffffff 0')); E(o, 1500, 1000, 700, 190, al('#c9c0e8', 0.5)); }, 8, 8); const S = [[1330, 500, 190, 0, 0], [1680, 330, 120, 1, 0.3], [1020, 330, 92, 2, 0.55], [1610, 740, 150, 2, 0.15], [1090, 780, 118, 1, 0.75], [1850, 590, 84, 0, 0.5], [860, 620, 50, 0, 0.9], [1420, 180, 60, 1, 0.65], [1330, 880, 56, 2, 0.4], [1790, 940, 74, 1, 0.05], [1190, 140, 34, 0, 0.2], [760, 860, 30, 2, 0.6], [1500, 560, 40, 2, 0.35]] as number[][], KK = [['#ffb59a', '#ff7f6a', '#ffe2d0'], ['#d0b0f4', '#9a6fe0', '#f0e4ff'], ['#a4ccf8', '#5a94e8', '#e0f0ff']]; for (const [x0, y0, r, ki, p] of [...S].sort((a, b) => a[2] - b[2])) { const x = x0 + 22 * wave(t, 1, p + 0.2), y = y0 + 40 * wave(t, 1, p), [k, d, h] = KK[ki], a = 0.3 * wave(t, 1, p + 0.4); E(c, x + r * 0.2, y + r * 1.02, r * 1.1, r * 0.9, rg(c, x + r * 0.2, y + r * 1.02, r * 1.1, `0 ${d} 0.26,1 ${d} 0`)); E(c, x, y, r, r, rg(c, x, y, r, `0 ${h} 0.6,0.55 ${k} 0.55,0.85 ${k} 0.8,0.96 ${d} 0.9,1 ${d} 0.95`, x + r * 0.2, y + r * 0.3)); c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); E(c, x + r * 0.3, y + r * 0.42, r * 0.72, r * 0.5, rg(c, x + r * 0.3, y + r * 0.5, r * 0.72, '0 #ffffff 0.9,0.5 #ffffff 0.3,1 #ffffff 0'), undefined, 0, -0.5 + a); for (let i = 0; i < 3; i++) { const q = r * (0.72 - i * 0.16); c.beginPath(); c.ellipse(x, y, q, q * (0.34 + 0.1 * i), 0.5 + i * 0.7 + a * (i % 2 ? 1 : -1), 0, TAU); c.strokeStyle = al(i % 2 ? KK[(ki + 1) % 3][0] : '#ffffff', 0.12); c.lineWidth = r * 0.09; c.stroke(); } E(c, x - r * 0.2, y - r * 1.02, r * 1.05, r * 0.72, lg(c, 0, y - r, 0, y - r * 0.2, '0 #ffffff 0.55,1 #ffffff 0.02')); c.restore(); E(c, x - r * 0.4, y - r * 0.48, r * 0.24, r * 0.13, '#ffffffee', undefined, 0, -0.65); E(c, x - r * 0.64, y - r * 0.14, r * 0.05, r * 0.07, '#ffffffcc'); c.beginPath(); c.arc(x, y, r * 0.94, 0.3, 1.5); c.strokeStyle = '#ffffffaa'; c.lineWidth = r * 0.035; c.stroke(); E(c, x, y, r - 1, r - 1, null, al(h, 0.8), 2); } grain(c, 0.035);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
