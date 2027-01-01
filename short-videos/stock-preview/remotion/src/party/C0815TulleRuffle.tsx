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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** skirt meja tulle beralun berlapis; lipatan lutsinar beralun */

export const C0815TulleRuffle: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, 420, '0 #f7effb,1 #e6d6f1')); soft(c, (o) => { const r = mulberry32(2); for (let i = 0; i < 20; i++) E(o, r() * W, r() * 330, 40 + r() * 60, 40 + r() * 60, al(['#ffffff', '#d9b8ee', '#ffd9ea'][i % 3], 0.35 + 0.25 * wave(t, 1, r()))); }, 4, 6);
    full(c, lg(c, 0, 400, 0, H, '0 #d9c2ea 0,0.02 #cdb2e2 1,1 #a98cc9 1'));
    for (let T = 3; T >= 0; T--) { const y0 = 410 + T * 150, h = 290, N = 240, nf = 15 + T * 2, ph = T * 0.37; for (let lay = 0; lay < 2; lay++) { const F = (x: number, v: number) => { const u = x / W; return Math.sin(TAU * (u * nf + ph + lay * 0.31) + 0.9 * Math.sin(TAU * (u * 3 - t + T * 0.2)) + v * 0.6 * Math.sin(TAU * (u * 2 - t * 2 + ph))); };
      const hem = (i: number) => { const x = (i / N) * (W + 60) - 30, f = F(x, 1); return [x + 16 * Math.cos(f * 2) * 0.6, y0 + h - lay * 18 + f * 13 + 9 * Math.sin(TAU * ((x / W) * 2 - t + ph))]; };
      for (let i = 0; i < N; i++) { const x = (i / N) * (W + 60) - 30, x1 = x + (W + 60) / N + 0.8, f = F(x, 0.5), d = F(x + 9, 0.5) - f, lit = clamp(0.5 + d * 1.7 + f * 0.18), a = hem(i), b = hem(i + 1); const k = mix(mix('#8a67b3', '#c9a8e2', lit * 1.4), '#ffffff', clamp(lit * 1.3 - 0.45)); c.fillStyle = lg(c, 0, y0, 0, y0 + h, `0 ${mix(k, '#5d3f86', 0.35)} 0.95,0.16 ${k} 0.8,1 ${mix(k, '#ffffff', 0.35)} 0.42`); c.beginPath(); c.moveTo(x, y0); c.lineTo(x1, y0); c.lineTo(b[0] + 0.8, b[1]); c.lineTo(a[0], a[1]); c.fill(); }
      L(c, arr(N + 1, hem), al('#ffffff', 0.75), 3.5); } B(c, -10, y0 - 13, W + 20, 26, 6, lg(c, 0, y0 - 13, 0, y0 + 13, '0 #fbf3ff,0.5 #c9a4e4,1 #8f68b8')); }
    c.fillStyle = lg(c, 0, 352, 0, 420, '0 #ffffff,0.75 #f3e6fb,1 #c9aade'); c.fillRect(0, 352, W, 62); c.fillStyle = '#5d3f8633'; c.fillRect(0, 414, W, 12);
    const r = mulberry32(17); for (let i = 0; i < 90; i++) { const x = r() * W, y = 450 + r() * 610, a = pulse(t * 1, r(), 0.05); if (a > 0.04) { P(c, star(x, y, 17 * a, 2.5, 4), al('#ffffff', a)); } E(c, x, y, 2.2, 2.2, '#ffffff99'); }
    grain(c, 0.035);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
