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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** kepingan terrazzo; hanyut dan berputar perlahan */
const CH = (() => { const r = mulberry32(63), o: {x: number; y: number; q: number; p: number[][]; k: number; a: number; n: number; f: number; v: number[][]}[] = []; for (let i = 0; i < 4200 && o.length < 330; i++) { const x = -60 + r() * 2040, y = -60 + r() * 1200, q = o.length < 46 ? 58 + r() * 34 : o.length < 150 ? 24 + r() * 20 : 7 + r() * 11; if (o.some((z) => Math.hypot(z.x - x, z.y - y) < (z.q + q) * 0.98 + 10)) continue; const n = 5 + Math.floor(r() * 4), p = Array.from({length: n}, (_, j) => { const a = ((j + (r() - 0.5) * 0.5) / n) * 6.283, d = q * (0.72 + r() * 0.3); return [d * Math.cos(a), d * Math.sin(a)]; }); o.push({x, y, q, p, k: Math.floor(r() * 7), a: r() * 6.28, n: r() > 0.5 ? 1 : -1, f: r(), v: Array.from({length: 3}, () => [(r() - 0.5) * q, (r() - 0.5) * q, (r() - 0.5) * q * 1.4, (r() - 0.5) * q * 1.4])}); } return o; })();
export const C0978TerrazzoDrift: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#f6f0e6'); const r = mulberry32(5); for (let i = 0; i < 900; i++) { c.fillStyle = ['#d8cbb8', '#c9a890', '#b8c4b0', '#a89a8c'][i % 4]; c.globalAlpha = 0.7; c.fillRect(r() * W, r() * H, 2 + r() * 4, 2 + r() * 3); } c.globalAlpha = 1; const KS = ['#c9694a', '#e09a78', '#8fa88a', '#5f7f68', '#ffffff', '#d9b48a', '#4a4440']; for (const s of CH) { const x = s.x + 26 * Math.sin(TAU * (t + s.x / 1900 + s.y / 1500)) , y = s.y + 20 * Math.cos(TAU * (t + s.x / 1700 - s.y / 1900)), a = s.a + (s.q > 50 ? 0.34 * wave(t, 1, s.f) : s.q > 20 ? 0.7 * wave(t, 1, s.f) : TAU * t * s.n), k = KS[s.k]; at(c, x, y, a, 1, 1, () => { L(c, s.p, mix(k, '#4a3a30', 0.16), 3, true, k); if (s.q > 20) { c.save(); c.beginPath(); s.p.forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.clip(); L(c, [[0, 0], [s.q * 1.2, -s.q * 0.5], [s.q, s.q * 1.2]], '', 0, true, al(mix(k, '#4a3a30', 0.5), 0.12)); for (const v of s.v) L(c, [[v[0] * 2, v[1] * 2], [v[2], v[3]], [-v[0] * 2, v[3] * 1.4]], al(s.k === 4 ? '#a8a49c' : '#ffffff', 0.34), s.q > 50 ? 3 : 2); c.restore(); } }); } full(c, lg(c, 0, 0, W, H, '0 #ffffff 0.2,0.5 #ffffff 0,1 #6a4a3a 0.12')); grain(c, 0.07);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
