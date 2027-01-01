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

/** lajur kiub naik turun macam muzik; gelombang ketinggian */

export const C0968VoxelEqualizer: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #07051a,0.6 #160c38,1 #0a0620')); at(c, 960, 800, 0, 1, 0.45, () => E(c, 0, 0, 1000, 1000, rg(c, 0, 0, 1000, '0 #7a2fd0 0.5,1 #7a2fd0 0'))); const S = 38, N = 20, ca = 0.866 * S, sa = 0.5 * S, bt = Math.pow(0.5 + 0.5 * wave(t, 8, 0.05), 2), X = 960, Y = 640; for (let d = 0; d < N * 2 - 1; d++) for (let i = Math.max(0, d - N + 1); i <= Math.min(N - 1, d); i++) { const j = d - i, x = X + (i - j) * ca, y = Y + (i + j) * sa - N * sa * 0.72, rr = Math.hypot(i - 9.5, j - 9.5), h0 = 0.5 + 0.5 * Math.sin(rr * 0.75 - TAU * t * 4), h1 = 0.5 + 0.5 * Math.sin(i * 0.9 + TAU * t * 3) * Math.cos(j * 0.7 - TAU * t * 2), v = clamp(h0 * 0.55 + h1 * 0.55) * (0.72 + 0.28 * bt), h = 12 + v * 220 * Math.exp(-rr * 0.055), k = mix(mix('#1fd8ff', '#8a3aff', clamp(v * 1.5)), '#ff3aa8', clamp(v * 2 - 0.9)), q = 0.93, a = ca * q, b = sa * q, vh = S * 0.8; const face = (s: number, dk: number) => { const n = Math.ceil(h / vh); for (let e = 0; e < n; e++) { const y0 = y - e * vh, y1 = y - Math.min(h, (e + 1) * vh - 4); if (y0 - y1 < 1) continue; const kk = mix(mix('#1f7ad8', k, (e + 1) / n), '#0a0422', dk); L(c, [[x, y0 + b], [x + s * a, y0], [x + s * a, y1], [x, y1 + b]], '', 0, true, kk); } }; face(-1, 0.3); face(1, 0.52); const yt = y - h; L(c, [[x, yt - b], [x + a, yt], [x, yt + b], [x - a, yt]], '', 0, true, mix(k, '#ffffff', 0.3 + 0.3 * v)); L(c, [[x - a, yt], [x, yt + b], [x + a, yt]], al('#ffffff', 0.5), 2); } c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 80; i++) { const r = mulberry32(i + 4), u = mod(r() + t * (1 + (i % 2))), x = r() * W, y = 900 - u * 800, a = Math.sin(u * Math.PI) * 0.7, q = 4 + r() * 6; P(c, `M${x} ${y - q}L${x + q} ${y - q * 0.5}V${y + q * 0.5}L${x} ${y + q}L${x - q} ${y + q * 0.5}V${y - q * 0.5}Z`, al(['#1fd8ff', '#ff3aa8', '#8a3aff'][i % 3], a)); } c.globalCompositeOperation = 'source-over'; grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
