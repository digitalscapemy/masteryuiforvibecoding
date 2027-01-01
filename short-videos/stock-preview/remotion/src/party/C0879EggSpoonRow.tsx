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
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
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

/** telur atas sudu dalam lumba; sudu melintas, telur bergoyang */
const INK = '#2a3a2a', EK = [['#f6e7c8', '#e0603a'], ['#9fd0d8', '#fff8e8'], ['#f5c84a', '#c8402e'], ['#f2a8b4', '#fff8e8']];
export const C0879EggSpoonRow: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#f6edd6'); E(c, 1480, 300, 130, 130, '#f2b84a'); for (let i = 0; i < 16; i++) { const a = (i * TAU) / 16 + (TAU / 16) * 2 * t; L(c, [[1480 + 156 * Math.cos(a), 300 + 156 * Math.sin(a)], [1480 + 206 * Math.cos(a), 300 + 206 * Math.sin(a)]], '#f2b84a', 13); } const wr = (x: number, v: number, p: number) => mod(x - t * p * v, p) - 300; P(c, 'M0 640C260 560 520 620 800 580S1400 540 1920 620V1080H0Z', '#a8c88a'); for (let i = 0; i < 12; i++) { const x = wr(i * 210, 1, 2520), y = 600 + 12 * Math.sin(i * 2); L(c, [[x, y + 40], [x, y - 20]], INK, 8); E(c, x, y - 60, 46, 60, ['#5f9a5a', '#78b06a', '#4a8550'][i % 3]); for (let j = 0; j < 4; j++) P(c, `M${x - 24 + j * 4} ${y - 30 - j * 18}q20 12 ${44 - j * 8} 0`, null, '#f6edd6aa', 3.5); } P(c, 'M0 690Q480 650 960 690T1920 690V1080H0Z', '#78b06a'); P(c, 'M0 800Q480 770 960 800T1920 800V1080H0Z', '#5f9a5a'); P(c, 'M0 930Q480 905 960 930T1920 930V1080H0Z', '#4a8550'); for (let i = 0; i < 84; i++) { const q = i % 3, x = wr(i * 36 * 1.0, [1, 2, 3][q], 2520), y = [745, 868, 1010][q] + 24 * Math.sin(i * 3.3); P(c, `M${x} ${y}l-9 -26l12 16l5 -28l6 28l12 -16l-8 26Z`, ['#5f9a5a', '#4a8550', '#3a6f42'][q]); if (i % 7 === 0) { for (let p = 0; p < 5; p++) E(c, x + 40 + 10 * Math.cos(p * 1.257), y - 20 + 10 * Math.sin(p * 1.257), 7, 7, '#fff8e8'); E(c, x + 40, y - 20, 6, 6, '#f2b84a'); } }
    for (let i = 0; i < 9; i++) { const x = wr(i * 280, 1, 2520); L(c, [[x, 690], [x, 560]], INK, 7); P(c, `M${x} 562Q${x + 140} 620 ${x + 280} 562`, null, INK, 4); for (let j = 0; j < 4; j++) { const u = (j + 0.6) / 4.4, px = x + u * 280, py = 562 + 58 * 2 * u * (1 - u) * 1.0; P(c, `M${px - 21} ${py}h42l-21 ${40 + 4 * wave(t, 4, j * 0.2)}Z`, ['#e0603a', '#fff8e8', '#f5c84a', '#9fd0d8'][j]); } }
    [[1290, 745, 0.84, 0, 0], [640, 800, 0.96, 1, 0.3], [1540, 880, 1.1, 2, 0.55], [470, 965, 1.2, 3, 0.8]].forEach(([x0, y, s, id, p]) => { const x = x0 + 90 * wave(t, 1, p) + 24 * wave(t, 3, p), b = Math.abs(wave(t, 5, p)) * 24, tl = -0.1 + 0.07 * wave(t, 5, p + 0.1), eg = 0.34 * wave(t, 3, p) + 0.14 * wave(t, 7, p), jp = 18 * Math.max(0, wave(t, 5, p + 0.15)); E(c, x - 90 * s, y + 92 * s, 230 * s, 17 * s, '#2a4a2a55'); at(c, x, y - b, tl, s, s, () => { P(c, 'M-90 8L-470 26Q-500 30 -500 42Q-500 54 -470 54L-90 34Z', '#c98a4a', INK, 7); for (let j = 0; j < 5; j++) L(c, [[-440 + j * 70, 40], [-400 + j * 70, 38]], '#8a5a2a', 4); P(c, 'M-104 4H104C110 62 50 84 0 84C-50 84 -110 62 -104 4Z', '#d99a58', INK, 7); P(c, 'M-76 40Q0 84 76 40', null, '#8a5a2a', 5); at(c, eg * 60, -2 - jp, eg, 1, 1, () => { const [a, d] = EK[id], E0 = 'M0 -164C50 -164 78 -92 78 -44C78 6 42 30 0 30C-42 30 -78 6 -78 -44C-78 -92 -50 -164 0 -164Z'; P(c, E0, a); c.save(); c.clip(new Path2D(E0)); if (id % 2) for (let j = 0; j < 3; j++) for (let q = 0; q < 6; q++) E(c, -80 + q * 34 + (j % 2) * 17, -110 + j * 46, 11, 11, d); else for (let j = 0; j < 3; j++) { let z = `M-90 ${-104 + j * 44}`; for (let q = 0; q < 8; q++) z += `l12 ${q % 2 ? 18 : -18}l12 0`; P(c, z, null, d, 11); } for (let j = 0; j < 8; j++) L(c, [[44 - j * 2, -130 + j * 20], [84, -140 + j * 20]], '#2a3a2a55', 4); c.restore(); P(c, E0, null, INK, 7); E(c, -18, -62, 6, 8, INK); E(c, 18, -62, 6, 8, INK); P(c, eg > 0 ? 'M-9 -38Q0 -30 9 -38' : 'M-7 -36a7 8 0 1 0 14 0a7 8 0 1 0 -14 0', null, INK, 4); }); P(c, 'M-104 4H104C106 20 104 30 100 38C60 24 -60 24 -100 38C-104 30 -106 20 -104 4Z', '#d99a58', INK, 7); }); for (let j = 0; j < 3; j++) L(c, [[x - 560 * s - j * 26, y - 10 + j * 30], [x - 630 * s - j * 26 - 20 * wave(t, 5, p), y - 10 + j * 30]], '#fff8e8', 7); }); const r = mulberry32(6); for (let i = 0; i < 340; i++) { c.fillStyle = al(i % 2 ? '#f6edd6' : INK, 0.35); c.fillRect(r() * W, r() * H, 1 + r() * 9, 1.6); } grain(c, 0.13);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
