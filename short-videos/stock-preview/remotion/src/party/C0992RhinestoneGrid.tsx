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
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** grid batu permata berfaset; kilau menyapu serong */

export const C0992RhinestoneGrid: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#2a1626'); const R = 66, dx = R * 2.02, dy = R * 1.76, lx = Math.cos(TAU * t), ly = Math.sin(TAU * t), sp: number[][] = []; for (let j = -1; j < 11; j++) for (let i = -1; i < 16; i++) { const x = i * dx + (j % 2 ? dx / 2 : 0) + 10, y = j * dy + 20, pk = (i * 2 + j * 3 + 30) % 5 === 0 || (i + j * 2 + 40) % 7 === 0, b0 = pk ? '#ff7ab8' : '#d4dae8', dk = pk ? '#7a1448' : '#4a5270', r = mulberry32((i + 2) * 97 + (j + 2) * 13), sw = Math.pow(0.5 + 0.5 * Math.sin(TAU * (x / 1900 + y / 1400 - t * 2)), 5); E(c, x + 4, y + 8, R * 0.98, R * 0.98, '#0c040caa'); E(c, x, y, R * 0.97, R * 0.97, mix(dk, '#ffffff', 0.25)); const n = 8, g = (q: number, a: number) => [x + R * q * Math.cos(a), y + R * q * Math.sin(a)]; const fc = (p: number[][], a: number, tl: number, ph: number) => { const li = Math.cos(a) * lx * 0.6 + Math.sin(a) * ly * 0.6 - Math.sin(a) * 0.35 - Math.cos(a) * 0.25, v = clamp(0.42 + li * tl + 0.34 * Math.sin(TAU * (t * 2 + ph)) * tl + sw * 0.5), k = v > 0.6 ? mix(b0, '#ffffff', (v - 0.6) * 2.5) : mix(dk, b0, v / 0.6); L(c, p, al('#ffffff', 0.28), 1.1, true, k); }; for (let q = 0; q < n; q++) { const a = (q / n) * TAU + 0.39, h = Math.PI / n; fc([g(0.95, a - h), g(0.95, a), g(0.66, a)], a - h * 0.5, 0.6, r()); fc([g(0.95, a), g(0.95, a + h), g(0.66, a)], a + h * 0.5, 0.6, r()); fc([g(0.66, a), g(0.95, a + h), g(0.66, a + 2 * h), g(0.46, a + h)], a + h, 0.5, r()); fc([g(0.66, a), g(0.46, a + h), g(0.46, a - h)], a, 0.45, r()); } L(c, arr(8, (q) => g(0.46, (q / n) * TAU + 0.39 + Math.PI / n)), al('#ffffff', 0.5), 1.5, true, mix(b0, '#ffffff', 0.25 + 0.6 * sw)); L(c, [g(0.4, 3.5), g(0.4, 4.3), g(0.1, 4.9), g(0.3, 3.0)], '', 0, true, al('#ffffff', 0.35 + 0.5 * sw)); for (let q = 0; q < 4; q++) { const a = q * 1.571 + 0.78, v = g(0.99, a); E(c, v[0], v[1], 6.5, 6.5, mix('#8a8fa8', '#ffffff', 0.3 + sw * 0.6)); } const tw = pulse(t, r(), 0.035); if (tw > 0.05 && r() > 0.45) sp.push([x + (r() - 0.5) * R, y + (r() - 0.5) * R, tw]); } c.globalCompositeOperation = 'lighter'; for (const [x, y, a] of sp) { E(c, x, y, 62 * a, 62 * a, rg(c, x, y, 62 * a, '0 #ffffff 0.9,0.3 #ffd0e8 0.3,1 #ffd0e8 0')); P(c, star(x, y, 78 * a, 3.5, 4), '#ffffff'); } c.globalCompositeOperation = 'source-over'; grain(c, 0.035);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
