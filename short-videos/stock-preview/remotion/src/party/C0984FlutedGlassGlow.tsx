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
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** kaca bergalur memesong cahaya warna; bulatan cahaya bergerak di belakang kaca */
let OC: HTMLCanvasElement | null = null;
export const C0984FlutedGlassGlow: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    if (!OC) { OC = document.createElement('canvas'); OC.width = 480; OC.height = 270; } const o = OC.getContext('2d', {willReadFrequently: true})!; o.setTransform(0.25, 0, 0, 0.25, 0, 0); full(o, lg(o, 0, 0, W, H, '0 #1a1440,0.5 #2a1a58,1 #10204e')); for (const [x, y, R, k, p, q] of [[520, 420, 420, '#ff7a2a', 0, 1], [1320, 620, 480, '#ff4f9a', 0.35, 1], [980, 260, 330, '#3f8aff', 0.6, -1], [1700, 260, 300, '#ffb84a', 0.15, -1], [180, 900, 340, '#4f5aff', 0.8, 1]] as [number, number, number, string, number, number][]) { const X = x + q * 190 * wave(t, 1, p), Y = y + 130 * wave(t, 1, p + 0.25); E(o, X, Y, R, R, rg(o, X, Y, R, `0 ${mix(k, '#ffffff', 0.35)},0.45 ${k},0.72 ${k} 0.75,1 ${k} 0`)); } const FW = 60, n = 15; c.imageSmoothingQuality = 'high'; for (let i = 0; i < W / FW; i++) { const cx = i * FW + FW / 2; for (let j = 0; j < n; j++) { const u = (j + 0.5) / n * 2 - 1, sx = clamp(cx + Math.asin(u * 0.97) * 150, 2, W - 6), sy = 6 * u * u; c.drawImage(OC, sx * 0.25, sy * 0.25, 1, 270 - sy * 0.5, i * FW + (j * FW) / n, 0, FW / n + 0.6, H); } } for (let i = 0; i < W / FW; i++) { const x = i * FW; c.fillStyle = lg(c, x, 0, x + FW, 0, '0 #08041c 0.5,0.1 #08041c 0.16,0.24 #ffffff 0.2,0.34 #ffffff 0.03,0.7 #ffffff 0,0.9 #08041c 0.14,1 #08041c 0.46'); c.fillRect(x, 0, FW, H); c.fillStyle = '#ffffff33'; c.fillRect(x + 1, 0, 1.6, H); } full(c, lg(c, 0, 0, W, H, '0 #ffffff 0.07,0.5 #ffffff 0,1 #08041c 0.22')); grain(c, 0.055);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
