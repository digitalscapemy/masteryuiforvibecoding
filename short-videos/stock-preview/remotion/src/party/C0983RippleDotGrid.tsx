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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** grid titik 3D beriak; riak sepusat merambat */

export const C0983RippleDotGrid: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #0a1030,0.4 #1a1c50,1 #0a0c28')); c.globalCompositeOperation = 'lighter'; at(c, 960, 430, 0, 1, 0.22, () => E(c, 0, 0, 1200, 1200, rg(c, 0, 0, 1200, '0 #ff5a8a 0.55,1 #ff5a8a 0'))); c.globalCompositeOperation = 'source-over'; const gs = Array.from({length: 12}, () => new Path2D()), KS = ['#ff3f8f', '#ff5f7a', '#ff8a4a', '#ffc06a']; for (let j = 0; j < 90; j++) { const z = 1.55 + (89 - j) * 0.19, f = 900 / z; for (let i = -72; i <= 72; i++) { const X = i * 0.17, x = 960 + X * f; if (x < -20 || x > W + 20) continue; const d = Math.hypot(X, z - 6.2), e = Math.hypot(X - 3.6, z - 9.5), h = 0.42 * Math.sin(TAU * (d / 2.3 - t * 3)) * Math.exp(-d * 0.16) + 0.24 * Math.sin(TAU * (e / 1.9 - t * 2)) * Math.exp(-e * 0.2), y = 420 + (1.35 - h * 0.8) * f, q = clamp(0.0205 * f * (1 + h * 1.5), 0.7, 16), fa = clamp((z - 1.4) / 1) * clamp((18.5 - z) / 9); if (y > H + 20) continue; const b = Math.min(3, Math.max(0, Math.floor((h + 0.42) * 4.8))), a = fa > 0.66 ? 2 : fa > 0.33 ? 1 : 0; gs[b * 3 + a].moveTo(x + q, y); gs[b * 3 + a].arc(x, y, q, 0, TAU); } } gs.forEach((g, i) => { c.fillStyle = al(KS[Math.floor(i / 3)], [0.35, 0.65, 1][i % 3]); c.fill(g); }); const r = mulberry32(5); for (let i = 0; i < 60; i++) E(c, r() * W, r() * 380, 1.4 + r() * 1.6, 1.4 + r() * 1.6, al('#ffd0e0', 0.15 + 0.6 * pulse(t, r(), 0.1))); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
