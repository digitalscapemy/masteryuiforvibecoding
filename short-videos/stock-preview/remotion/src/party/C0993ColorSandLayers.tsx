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

/** lapisan pasir warna dalam kaca; pasir mengalir membentuk gelombang lapisan */
const SG = (() => { const r = mulberry32(29); return Array.from({length: 15000}, () => ({x: r(), v: r(), l: Math.floor(r() * 10), s: 1.6 + r() * 2.8, k: Math.floor(r() * 3)})); })();
export const C0993ColorSandLayers: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    const KS = ['#1f4a8a', '#f7f0e2', '#d9a441', '#3f86c4', '#fbf7ee', '#fbf7ee', '#8fc0e0', '#d9a441', '#f7f0e2', '#1f4a8a'], B0 = [-60, 95, 200, 275, 385, 560, 700, 790, 870, 985, 1150], bd = (i: number, x: number) => B0[i] + (i === 0 || i === 10 ? 0 : (i === 5 ? 8 : 30) * Math.sin(TAU * (x / (i % 2 ? 960 : 640) + (i % 2 ? -t : t) + i * 0.27)) + (i === 5 ? 4 : 15) * Math.sin(TAU * (x / 480 + (i % 2 ? t : -t) * 2 + i * 0.4))); for (let l = 0; l < 10; l++) { const a = arr(97, (i) => [i * 20, bd(l, i * 20)]), b = arr(97, (i) => [i * 20, bd(l + 1, i * 20) + 2]).reverse(); L(c, [...a, ...b], '', 0, true, KS[l]); } const ps = arr(30, () => new Path2D()); for (const g of SG) { const d = g.l % 2 ? -1 : 1, x = mod(g.x + d * t * (1 + (g.l % 3 === 0 ? 1 : 0)) * 1) * W, a = bd(g.l, x), b = bd(g.l + 1, x), y = lerp(a, b, g.v); ps[g.l * 3 + g.k].rect(x, y, g.s, g.s); } ps.forEach((p, i) => { const k = KS[Math.floor(i / 3)]; c.fillStyle = [mix(k, '#ffffff', 0.45), mix(k, '#2a1a10', 0.3), mix(k, '#2a1a10', 0.14)][i % 3]; c.fill(p); }); for (let l = 1; l < 10; l++) { const r = mulberry32(l + 50), p = new Path2D(), d = l % 2 ? -1 : 1, q = new Path2D(); for (let i = 0; i < 700; i++) { const x = mod(r() + d * t) * W, y = bd(l, x) + (r() + r() - 1) * 13, s = 2 + r() * 2.6; (i % 2 ? p : q).rect(x, y, s, s); } c.fillStyle = KS[l]; c.fill(p); c.fillStyle = KS[l - 1]; c.fill(q); } full(c, lg(c, 0, 0, W, 0, '0 #1a2a4a 0.3,0.07 #1a2a4a 0.05,0.1 #ffffff 0.32,0.13 #ffffff 0.04,0.5 #ffffff 0,0.9 #1a2a4a 0.04,1 #1a2a4a 0.32')); grain(c, 0.08);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
