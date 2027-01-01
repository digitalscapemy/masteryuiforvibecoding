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
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** permukaan lipat akordion pelangi; lipatan memampat dan mengembang */

export const C0980PleatedRainbow: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#fff'); const N = 34, RB = ['#ffb3ba', '#ffcfa8', '#fff0a8', '#c4f0b8', '#a8e8e0', '#b0ccff', '#d8b8ff', '#ffb8e0'], ys = arr(19, (j) => j * 60 + 0), px = (i: number, y: number) => -130 + i * (2180 / N) + 42 * Math.sin(TAU * (i / 17 - t * 2 + y / 2400)) + 46 * Math.sin(TAU * (y / 1500 + t + i / 34)) + (i % 2 ? 0 : 1) * 12 * Math.sin(TAU * (y / 900 - t * 2)); for (let i = 0; i < N; i++) { const a = ys.map((y) => [px(i, y), y]), b = ys.map((y) => [px(i + 1, y), y]), u = mod(i / N * 2) * 8, k = mix(RB[Math.floor(u) % 8], RB[(Math.floor(u) + 1) % 8], u % 1), w = b[9][0] - a[9][0], cp = clamp((w - 20) / 90), x0 = Math.min(a[0][0], a[9][0], a[18][0]), x1 = Math.max(b[0][0], b[9][0], b[18][0]); void x0; void x1; const lf = i % 2 === 0, dk = mix(k, '#7a4a8a', lf ? 0.06 : 0.34 - 0.14 * cp), lt = mix(k, '#ffffff', lf ? 0.5 : 0.05); L(c, [...a, ...[...b].reverse()], dk, 1.5, true, dk); const n = 7; for (let q = 0; q < n; q++) { const u0 = q / n; L(c, [...a.map((p, j) => [lerp(p[0], b[j][0], u0), p[1]]), ...[...b].reverse().map((p, j) => [lerp(a[18 - j][0], p[0], u0 + 1 / n + 0.02), p[1]])], '', 0, true, mix(dk, lt, lf ? Math.pow(u0, 0.9) : 1 - Math.pow(u0, 0.6))); } L(c, lf ? b : b, al(lf ? '#ffffff' : '#5a2a6a', lf ? 0.9 : 0.22), lf ? 3.5 : 5); } full(c, lg(c, 0, 0, 0, H, '0 #ffffff 0.18,0.5 #ffffff 0,1 #6a3a8a 0.14')); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
