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
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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

/** anak itik berbut hujan melompat lopak; melompat, percikan */

export const C0931DucklingBoots: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #8fa6b8,0.55 #c3d0d6,1 #7f95a4')); soft(c, (o) => { const r = mulberry32(5); for (let i = 0; i < 9; i++) { const x = i * 230 - 40, h = 300 + r() * 260; o.fillStyle = ['#8a9fb0', '#9cafbc', '#7f94a6'][i % 3]; o.fillRect(x, 740 - h, 210, h); o.fillStyle = '#9cafbc'; o.beginPath(); o.moveTo(x - 12, 740 - h); o.lineTo(x + 105, 740 - h - 90); o.lineTo(x + 222, 740 - h); o.fill(); for (let j = 0; j < 6; j++) if (r() > 0.35) { o.fillStyle = '#ffe2a0'; o.fillRect(x + 30 + (j % 2) * 90, 790 - h + Math.floor(j / 2) * 100, 46, 56); } } }, 3, 4); for (const x of [250, 1660]) { B(c, x - 7, 330, 14, 470, 6, '#4a5a6a'); P(c, `M${x - 34} 330L${x - 24} 260H${x + 24}L${x + 34} 330Z`, '#ffe9b0', '#4a5a6a', 6); P(c, `M${x - 36} 262H${x + 36}L${x} 226Z`, '#4a5a6a'); E(c, x, 296, 240, 240, rg(c, x, 296, 240, '0 #ffe9b0 0.5,1 #ffe9b0 0')); } c.fillStyle = lg(c, 0, 740, 0, H, '0 #8797a3,0.2 #76889a,1 #566a7c'); c.fillRect(0, 740, W, 340); c.fillStyle = '#a9b6bf'; c.fillRect(0, 740, W, 15); for (const [x, y, rx0] of [[960, 940, 330], [380, 890, 230], [1540, 890, 240], [60, 1030, 220], [1840, 1030, 230]]) { E(c, x, y, rx0, rx0 * 0.17, '#a8c0d0'); E(c, x, y + 4, rx0 * 0.96, rx0 * 0.15, lg(c, 0, y - 50, 0, y + 50, '0 #cfe0ea,1 #8fb0c6')); E(c, x - rx0 * 0.2, y - 6, rx0 * 0.4, 6, '#ffffff88'); } const r = mulberry32(9); for (let i = 0; i < 40; i++) { const u = mod(r() + t * 6), x = r() * W, y = 780 + r() * 290; E(c, x, y, 5 + u * 30, 2 + u * 7, null, al('#e6f2f8', 0.7 * (1 - u)), 2.5); }
    const duck = (x: number, y: number, s: number, p: number, bc: string) => { const u = mod(t * 5 + p), jy = u < 0.6 ? Math.sin((u / 0.6) * Math.PI) * 150 : 0, air = u < 0.6, sq = air ? -0.05 * Math.sin((u / 0.6) * Math.PI) : 0.13 * Math.exp(-(u - 0.6) * 13) * Math.cos((u - 0.6) * 30), fl = air ? Math.abs(Math.sin(u * 34)) : 0.1; E(c, x, y + 2, (96 - jy * 0.25) * s, 12 * s, al('#3a5266', 0.5 - jy * 0.0016)); at(c, x, y - jy * s, 0.05 * wave(t, 5, p), s * (1 + sq), s * (1 - sq), () => { for (const q of [-1, 1]) { const k = air ? 15 * Math.sin((u / 0.6) * Math.PI) : 0; at(c, q * 40, -6 - k * 0.3, q * -0.02 * k, 1, 1, () => { P(c, 'M-24 -62H22V-22C30 -18 46 -14 48 2Q48 12 38 12H-20Q-28 10 -26 -6Z', lg(c, -26, 0, 46, 0, `0 ${mix(bc, '#ffffff', 0.35)},0.5 ${bc},1 ${mix(bc, '#3a0a1a', 0.35)}`)); B(c, -28, -70, 54, 15, 7, mix(bc, '#ffffff', 0.3)); B(c, -28, 7, 76, 9, 4, mix(bc, '#3a0a1a', 0.45)); E(c, -12, -34, 5, 13, '#ffffff88'); }); } for (const q of [-1, 1]) at(c, q * 92, -150, q * (-0.4 - 1.1 * fl), q, 1, () => P(c, 'M-20 -14C30 -24 70 0 84 40C60 40 50 54 40 50C20 50 -10 34 -20 -14Z', '#f7c43a')); P(c, 'M-108 -120C-112 -200 -60 -236 0 -236C60 -236 112 -200 108 -120C104 -70 60 -50 0 -50C-60 -50 -104 -70 -108 -120Z', rg(c, 0, -140, 130, '0 #fff0a0,0.5 #ffdb56,1 #f2b93a', -34, -186)); at(c, 0, -262, 0.07 * wave(t, 5, p + 0.15), 1, 1, () => { E(c, 0, 0, 92, 86, rg(c, 0, 0, 98, '0 #fff3b0,0.55 #ffe066,1 #f5c03e', -28, -32)); P(c, 'M-10 -82Q-30 -116 -4 -124Q0 -104 6 -100Q12 -124 30 -120Q28 -100 14 -82Z', '#ffdb56'); P(c, 'M-36 4Q0 -18 36 4Q40 20 0 30Q-40 20 -36 4Z', '#ff9a3c'); if (air) P(c, 'M-28 16Q0 52 28 16Q0 30 -28 16Z', '#e0703a'); for (const q of [-1, 1]) { const b = 1 - pulse(t, mod(0.3 + p * 0.6), 0.013); E(c, q * 44, -18, 11, 13 * b + 1, '#2f2a3a'); E(c, q * 44 + 4, -23, 4, 4 * b, '#fff'); E(c, q * 62, 8, 17, 11, '#ff9a8a88'); } }); }); if (u > 0.58 && u < 0.95) { const g = (u - 0.58) / 0.37; for (let i = 0; i < 15; i++) { const a = -Math.PI / 2 + (i - 7) * 0.2, v = (190 + (i % 4) * 66) * s, px = x + Math.cos(a) * v * g * 1.5, py = y + Math.sin(a) * v * g * 1.4 + 300 * g * g * s, q = (15 - (i % 3) * 3) * (1 - g) * s; if (q > 0.5) P(c, `M${px} ${py - q * 1.6}C${px + q} ${py} ${px + q} ${py + q} ${px} ${py + q}C${px - q} ${py + q} ${px - q} ${py} ${px} ${py - q * 1.6}Z`, '#d6ecf6', '#8fb8cc', 2); } E(c, x, y + 6, (90 + g * 180) * s, (16 + g * 26) * s, null, al('#f2faff', 1 - g), 6); } }; duck(380, 880, 0.92, 0.33, '#e8483f'); duck(1540, 880, 0.92, 0.66, '#3f8fd0'); duck(960, 935, 1.2, 0, '#e8483f'); for (let i = 0; i < 120; i++) { const u = mod(r() + t * (7 + (i % 3))), x = r() * 2050 - 60, y = u * 1160 - 40; L(c, [[x, y], [x - 7, y + 34 + (i % 3) * 12]], al('#eef6fb', 0.3 + (i % 3) * 0.1), 2 + (i % 3)); } grain(c, 0.05); vig(c, 0.25, '#2a3a4a');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
