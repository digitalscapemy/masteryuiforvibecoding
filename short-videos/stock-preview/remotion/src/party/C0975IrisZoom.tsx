import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** bilah iris bersarang membuka; bilah berputar dan zum tanpa henti */

export const C0975IrisZoom: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    const KS = ['#ffc92e', '#7a3ae0', '#ff5fa8'], X = 960, Y = 540, N = 9, G = 1.36, f = t * 3, big = 2600; full(c, '#fff0c2'); for (let i = -7; i < 9; i++) { const z = i + f, R = 190 * Math.pow(G, z), a = z * 0.42, k = KS[mod(i, 3)]; if (z < -3.99 || R > 3200) continue; const v = (q: number) => { const b = a + (q * TAU) / N; return [X + R * Math.cos(b), Y + R * Math.sin(b)]; }, d = (q: number) => { const p = v(q), e = v(q + 1), l = Math.hypot(e[0] - p[0], e[1] - p[1]); return [(e[0] - p[0]) / l, (e[1] - p[1]) / l]; }, o = clamp((z + 4) / 1.6); c.globalAlpha = o; if (z > -2.4) { c.beginPath(); c.rect(-100, -100, W + 200, H + 200); for (let q = 0; q < N; q++) { const p = v(q), s = 1.0; c[q ? 'lineTo' : 'moveTo'](X + (p[0] - X) * s + 5, Y + (p[1] - Y) * s + 12); } c.closePath(); c.strokeStyle = '#2a0a4a2e'; c.lineWidth = 20 * Math.min(1.6, R / 300); c.stroke(); } for (let q = 0; q < N; q++) { const p = v(q), e = v(q + 1), d0 = d(q - 1), d1 = d(q), li = 0.5 + 0.5 * Math.cos(a + ((q + 0.5) * TAU) / N + 2.2), kk = li > 0.5 ? mix(k, '#ffffff', (li - 0.5) * 0.5) : mix(k, '#2a0a4a', (0.5 - li) * 0.6); L(c, [p, e, [e[0] + d1[0] * big, e[1] + d1[1] * big], [p[0] + d0[0] * big, p[1] + d0[1] * big]], kk, 1.5, true, kk); } for (let q = 0; q < N; q++) { const e = v(q + 1), p = v(q), d1 = d(q); L(c, [p, e, [e[0] + d1[0] * big, e[1] + d1[1] * big]], al('#2a0a4a', 0.28), 3 * Math.min(1.5, R / 300)); } } c.globalAlpha = 1; E(c, X, Y, 150, 150, rg(c, X, Y, 150, '0 #fff6dc 0.9,1 #fff6dc 0')); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
