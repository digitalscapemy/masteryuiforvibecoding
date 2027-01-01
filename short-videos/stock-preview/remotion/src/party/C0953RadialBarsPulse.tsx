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
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** bar jejari berdenyut macam muzik; panjang bar beralun */

export const C0953RadialBarsPulse: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, rg(c, 960, 540, 1100, '0 #14082a,0.55 #07040f,1 #020105')); const X = 960, Y = 540, N = 144, bt = Math.pow(0.5 + 0.5 * wave(t, 8, 0.1), 2), f = (a: number, q: number) => { const v = 0.5 + 0.5 * Math.sin(a * 3 - TAU * t * 2) * Math.cos(a * 5 + TAU * t * 3) + 0.35 * Math.sin(a * 11 + TAU * t * 5 + q) * Math.sin(a * 2 - TAU * t); return clamp(v * 0.8 + 0.12) * (0.62 + 0.38 * bt); }; c.globalCompositeOperation = 'lighter'; E(c, X, Y, 620, 620, rg(c, X, Y, 620, `0 #2ad8ff 0,0.45 #2ad8ff 0,0.5 #c03aff ${(0.2 + 0.2 * bt).toFixed(3)},1 #ff3a9a 0`)); for (let i = 0; i < N; i++) { const a = (i / N) * TAU - Math.PI / 2 + (TAU / N) * 6 * t, a2 = a, h = f(a, 0) * 190 + 10, h2 = f(a + 1.3, 2) * 70 + 6, k = mix('#1fe0ff', '#ff3aa0', 0.5 + 0.5 * Math.sin(a * 2 + TAU * t)), R = 292, cs = Math.cos(a2), sn = Math.sin(a2), sg = 11, seg = Math.floor(h / sg); L(c, [[X + R * cs, Y + R * sn], [X + (R + h) * cs, Y + (R + h) * sn]], al(k, 0.16), 20); c.lineCap = 'butt'; for (let j = 0; j <= seg; j++) { const q = R + j * sg, e = Math.min(sg - 3, h - j * sg); if (e < 1) continue; c.strokeStyle = al(mix(k, '#ffffff', clamp(j / 17) * 0.55), 0.92); c.lineWidth = 8.4; c.beginPath(); c.moveTo(X + q * cs, Y + q * sn); c.lineTo(X + (q + e) * cs, Y + (q + e) * sn); c.stroke(); } const pk = R + h + 16 + 8 * bt; c.fillStyle = '#ffffff'; E(c, X + pk * cs, Y + pk * sn, 3.4, 3.4, mix(k, '#ffffff', 0.6)); c.strokeStyle = al(k, 0.6); c.lineWidth = 6; c.beginPath(); c.moveTo(X + 276 * cs, Y + 276 * sn); c.lineTo(X + (276 - h2 * 0.5) * cs, Y + (276 - h2 * 0.5) * sn); c.stroke(); c.lineCap = 'round'; } for (let i = 0; i < 3; i++) { const u = mod(t * 4 + i / 3); E(c, X, Y, 330 + u * 620, 330 + u * 620, null, al(i % 2 ? '#ff3aa0' : '#1fe0ff', (1 - u) * 0.3), 3 + 5 * (1 - u)); } E(c, X, Y, 284, 284, null, '#ffffffcc', 3); for (let i = 0; i < 100; i++) { const r = mulberry32(i + 9), u = mod(r() + t * (1 + (i % 2))), a = r() * TAU, d = 480 + u * 720; E(c, X + d * Math.cos(a), Y + d * Math.sin(a), 2.5 + r() * 2, 2.5 + r() * 2, al(i % 2 ? '#8ff0ff' : '#ff9ad0', Math.sin(u * Math.PI) * 0.8)); } c.globalCompositeOperation = 'source-over'; grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
