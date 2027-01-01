import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** barisan bendera tiub neon; nyala berlari */
const BR = bake((c) => { full(c, '#150f22'); const r = mulberry32(7); for (let y = 0; y < 24; y++) for (let x = -1; x < 17; x++) { const v = r(); B(c, x * 124 + (y % 2) * 62, y * 46, 117, 40, 3, mix('#2a1f3a', '#3c2b4a', v)); B(c, x * 124 + (y % 2) * 62 + 3, y * 46 + 2, 110, 6, 3, '#ffffff0a'); } full(c, lg(c, 0, 0, 0, H, '0 #0a0614 0.2,1 #0a0614 0.7')); });
const K = ['#ff4fa3', '#36e6ff', '#b06bff'], TR = 'M-92 -96H92L0 96Z', IN = ['M0 -66L14 -40L42 -36L21 -17L26 11L0 -2L-26 11L-21 -17L-42 -36L-14 -40Z', 'M-48 -66H48M-36 -40H36M-24 -14H24M-12 12H12', 'M-34 -50A34 34 0 1 0 34 -50A34 34 0 1 0 -34 -50'];
export const C0818NeonPennants: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    BR(c); const N = 9, pos = arr(N, (i) => { const u = (i + 0.5) / N; return {x: u * (W + 160) - 80, y: 250 + 190 * 4 * u * (1 - u), a: (0.5 - u) * 0.5, b: 0.3 + 0.7 * Math.max(pulse(mod(t * 3), i / N, 0.17), 0.55 * (0.5 + 0.5 * wave(t, 12, i * 0.4)) * (i % 4 === 1 ? 1 : 0.35))}; });
    const cord = (o: C2, w: number, k: string) => { o.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60; o.lineTo(u * (W + 160) - 80, 250 - 104 + 190 * 4 * u * (1 - u)); } o.strokeStyle = k; o.lineWidth = w; o.stroke(); };
    const draw1 = (o: C2, w: number, hot: boolean) => pos.forEach((p, i) => at(o, p.x, p.y, p.a, 1, 1, () => { const k = mix('#2b1c3d', hot ? mix(K[i % 3], '#ffffff', 0.72) : K[i % 3], p.b); P(o, TR, null, k, w); P(o, IN[i % 3], null, mix('#2b1c3d', hot ? '#fff6ff' : K[(i + 1) % 3], p.b), w * 0.7); }));
    soft(c, (o) => pos.forEach((p, i) => E(o, p.x, p.y, 280, 280, rg(o, p.x, p.y, 280, `0 ${K[i % 3]} ${0.5 * p.b},1 ${K[i % 3]} 0`))), 0, 8, 'lighter'); cord(c, 10, '#08040f'); cord(c, 4, '#5f4a7a');
    soft(c, (o) => draw1(o, 30, false), 7, 4, 'lighter', 0.9); pos.forEach((p) => at(c, p.x + 12, p.y + 16, p.a, 1, 1, () => P(c, TR, null, '#00000066', 12))); draw1(c, 13, false); draw1(c, 5.5, true);
    c.fillStyle = lg(c, 0, 900, 0, H, '0 #0a0614 0,1 #0a0614 0.9'); c.fillRect(0, 900, W, 180);
    soft(c, (o) => pos.forEach((p, i) => E(o, p.x, 1060, 190, 30, al(K[i % 3], 0.3 * p.b))), 5, 8, 'lighter'); grain(c, 0.06);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
