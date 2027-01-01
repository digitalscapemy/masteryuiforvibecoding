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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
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

/** hantu kecil comel berpesta dengan topi; terapung, berpegang bendera */

export const C0945GhostPals: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #2c1a5a,0.55 #5a3a9a,1 #9a76d0')); E(c, 1540, 230, 130, 130, '#f6eaff'); E(c, 1500, 200, 24, 20, '#dccbf2'); E(c, 1570, 260, 32, 27, '#dccbf2'); E(c, 1580, 180, 15, 13, '#dccbf2'); E(c, 1540, 230, 380, 380, rg(c, 1540, 230, 380, '0 #f6eaff 0.5,0.35 #e8d4ff 0.25,1 #e8d4ff 0')); const r = mulberry32(2); for (let i = 0; i < 80; i++) { const x = r() * W, y = r() * 720, q = 2 + r() * 4, a = 0.3 + 0.7 * pulse(t, r(), 0.1); if (i % 7) E(c, x, y, q * 0.7, q * 0.7, al('#f0e0ff', a)); else P(c, star(x, y, q * 3.6 * a + 2, q * 0.9, 4), al('#ffffff', a)); } soft(c, (o) => { for (let l = 0; l < 3; l++) for (let i = 0; i < 8; i++) E(o, mod(i * 300 + l * 110 + (l - 1) * 300 * t, 2400) - 240, 930 + l * 60, 240, 90 - l * 8, al(['#8a66c4', '#a684dc', '#c4a8ee'][l], 0.6)); }, 3, 5); const GX = [330, 690, 1060, 1420, 1690], GY = [420, 360, 430, 520, 760], gp = GX.map((x, i) => [x + 18 * wave(t, 1, i * 0.21), GY[i] + 34 * wave(t, 2, i * 0.17)]); const FK = ['#ffc2dc', '#c8f0e0', '#ffe6a8', '#bcd8ff', '#e0c8ff']; for (let i = 0; i < 3; i++) { const a = [gp[i][0] + 108, gp[i][1] + 30], b = [gp[i + 1][0] - 108, gp[i + 1][1] + 30], sg = 90 + 8 * wave(t, 2, i * 0.2), m = 5, f = (u: number) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + 4 * sg * u * (1 - u)]; for (let j = 0; j < m; j++) { const p = f((j + 0.5) / m), w = 0.12 * wave(t, 3, j * 0.1 + i * 0.2); at(c, p[0], p[1], w, 1, 1, () => { P(c, 'M-20 0H20L0 42Z', al(FK[(i * 2 + j) % 5], 0.95)); P(c, 'M-20 0H20L17 7H-17Z', '#ffffff66'); }); } L(c, arr(25, (j) => f(j / 24)), '#f6eaff', 4); }
    const gh = (i: number, s: number, hk: string, mood: number) => { const [x, y] = gp[i], p = i * 0.17, sw = wave(t, 2, p + 0.1); soft; at(c, x, y, 0.06 * wave(t, 1, p), s, s, () => { E(c, 0, 30, 260, 250, rg(c, 0, 30, 260, '0 #e8dcff 0.35,1 #e8dcff 0')); let d = 'M-104 130C-116 20 -112 -130 0 -130C112 -130 116 20 104 130'; for (let j = 0; j < 4; j++) { const x0 = 104 - j * 52, dy = 16 * Math.sin(TAU * (t * 3 + p + j * 0.25)); d += `C${x0 - 4} ${178 + dy} ${x0 - 40} ${180 + dy} ${x0 - 52} ${134 + dy * (j < 3 ? 0.3 : 0)}`; } d += 'Z'; P(c, d, lg(c, 0, -130, 0, 190, '0 #ffffff 0.96,0.55 #f2eaff 0.82,1 #d8c4ff 0.4')); P(c, d, null, '#ffffffcc', 4); c.save(); c.clip(new Path2D(d)); E(c, 78, 30, 70, 190, '#b89af044'); E(c, -60, -70, 20, 42, '#ffffffcc', undefined, 0, 0.5); c.restore(); for (const q of [-1, 1]) at(c, q * 96, 20 + 6 * sw, q * (0.3 + 0.14 * sw), q, 1, () => P(c, 'M-20 -22C20 -30 44 -12 40 8C36 26 0 26 -20 20Z', '#f8f2ff', '#ffffff', 3)); const b = 1 - pulse(t, mod(0.2 + i * 0.23), 0.015) - pulse(t, mod(0.66 + i * 0.23), 0.013); for (const q of [-1, 1]) { if (mood === 1) P(c, `M${q * 38 - 14} -26Q${q * 38} -46 ${q * 38 + 14} -26`, null, '#4a3478', 8); else { E(c, q * 38, -30, 14, 18 * b + 2, '#4a3478'); E(c, q * 38 + 5, -37, 5, 6 * b, '#ffffff'); } E(c, q * 66, 0, 18, 11, '#ffaccc99'); } if (mood === 2) E(c, 0, 14, 12, 15 + 3 * sw, '#4a3478'); else P(c, 'M-18 2Q0 32 18 2Z', '#4a3478', '#4a3478', 5); at(c, 4, -122, 0.1 * sw + 0.08, 1, 1, () => { P(c, 'M-46 8L0 -112L46 8Q0 26 -46 8Z', hk); c.save(); c.clip(new Path2D('M-46 8L0 -112L46 8Q0 26 -46 8Z')); for (let j = 0; j < 4; j++) L(c, [[-60, -6 - j * 32], [60, -38 - j * 32]], '#ffffff99', 9); c.restore(); E(c, 0, -116, 17, 17, '#fff6c8'); }); }); }; gh(0, 1.05, '#ff9ac8', 0); gh(1, 1.15, '#8fe0c8', 1); gh(2, 1.08, '#ffd27a', 2); gh(3, 0.94, '#9ac4ff', 0); gh(4, 0.6, '#ff9ac8', 1); for (let i = 0; i < 26; i++) { const q = mulberry32(i + 41), u = mod(q() + t), x = q() * W, y = 1000 - u * 900; E(c, x + 20 * Math.sin(u * 9 + i), y, 5, 5, al(FK[i % 5], 0.8 * Math.sin(u * Math.PI))); } grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
