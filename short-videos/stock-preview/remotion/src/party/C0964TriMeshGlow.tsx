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
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** jejaring segi tiga beralun; permukaan berombak, warna bertukar */

export const C0964TriMeshGlow: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #1c0b3a,0.3 #4a1668,0.42 #d8487a,0.46 #ffa25a')); const r = mulberry32(9); for (let i = 0; i < 70; i++) E(c, r() * W, r() * 330, 1.5 + r() * 2, 1.5 + r() * 2, al('#ffe0f0', 0.2 + 0.7 * pulse(t, r(), 0.1))); const NX = 30, NZ = 22, pt: number[][][] = []; for (let j = 0; j <= NZ; j++) { const row: number[][] = []; for (let i = 0; i <= NX; i++) { const jx = (r() - 0.5) * 0.6, jz = (r() - 0.5) * 0.6, x = (i + jx - NX / 2) * 1.0, z = j + jz, h = 0.9 * Math.sin(TAU * (x / 9 + z / 14 - t * 2)) + 0.55 * Math.sin(TAU * (x / 6 - z / 8 + t * 2) + 1) + 0.3 * Math.sin(TAU * (z / 5 - t * 3)), d = 2.7 + (NZ - z) * 0.66, f = 1180 / d; row.push([960 + x * f * 0.9, 430 + (3.3 - h * 0.62) * f * 0.66, h, z, x]); } pt.push(row); } for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = pt[j][i], b = pt[j][i + 1], e = pt[j + 1][i + 1], g = pt[j + 1][i]; for (const q of (i + j) % 2 ? [[a, b, g], [b, e, g]] : [[a, b, e], [a, e, g]]) { if (Math.max(q[0][0], q[1][0], q[2][0]) < -10 || Math.min(q[0][0], q[1][0], q[2][0]) > W + 10) continue; const sl = (q[1][2] - q[0][2]) * 0.5 + (q[2][2] - q[0][2]) * 0.32, h = (q[0][2] + q[1][2] + q[2][2]) / 3, z = q[0][3] / NZ, u = 0.5 + 0.5 * Math.sin(TAU * (q[0][4] / 20 + z * 0.7 - t)), k0 = mix(mix('#5a1fb0', '#ff3f8f', u), '#ff9a3a', clamp(h * 0.45 + 0.1)), k = mix(mix(k0, '#160632', clamp(0.42 + sl * 0.55)), '#ff9a6a', 0.4 * (1 - z) ** 3), p = q.map((v) => [v[0], v[1]]); L(c, p, al(mix(k0, '#ffd9f0', 0.45), 0.4), 1.6, true, k); } } c.globalCompositeOperation = 'lighter'; at(c, 960, 446, 0, 1, 0.13, () => E(c, 0, 0, 1300, 1300, rg(c, 0, 0, 1300, '0 #ff9a5a 0.6,1 #ff5a8a 0'))); for (let j = 1; j <= NZ; j += 1) for (let i = (j * 3) % 4; i <= NX; i += 4) { const v = pt[j][i], a = pulse(t, mod(i * 0.37 + j * 0.23), 0.08), q = (6 + (j / NZ) * 16) * a; if (a > 0.05) { E(c, v[0], v[1], q * 2, q * 2, rg(c, v[0], v[1], q * 2, '0 #ffc0e0 0.8,1 #ff7ab0 0')); E(c, v[0], v[1], q * 0.3, q * 0.3, '#ffffff'); } } c.globalCompositeOperation = 'source-over'; grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
