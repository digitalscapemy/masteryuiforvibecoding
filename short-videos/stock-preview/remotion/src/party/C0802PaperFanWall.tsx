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
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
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

/** kipas kertas lipat jadi roset; membuka dan menutup berperingkat */
const F = [[1380, 470, 300, 30, '#c8553d', '#f6e3d0', 0], [960, 300, 170, 22, '#f0a58f', '#fff4ea', 0.2], [1740, 190, 190, 24, '#f2c9a8', '#c8553d', 0.35], [1010, 760, 210, 24, '#8f3b2c', '#f0a58f', 0.5], [1720, 820, 230, 26, '#f0a58f', '#8f3b2c', 0.65], [1340, 930, 130, 20, '#fff4ea', '#c8553d', 0.8], [1215, 130, 110, 18, '#8f3b2c', '#fff4ea', 0.9]] as [number, number, number, number, string, string, number][];
const fan = (c: C2, r: number, n: number, k: string, k2: string, o: number, flat?: string) => { const A = TAU * o, st = A / (n * 2); for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 - A / 2 + i * st, b = a + st * 1.02, m = (a + b) / 2, l = Math.cos(m + 2.3) * (i % 2 ? 1 : -1); const q = (x: number, s: number) => `${(Math.cos(x) * s).toFixed(1)} ${(Math.sin(x) * s).toFixed(1)}`; const R = i % 2 ? [r, r * 0.95] : [r * 0.95, r];
  P(c, `M0 0L${q(a, R[0])}L${q(b, R[1])}Z`, flat ?? mix(k, l > 0 ? '#ffffff' : '#3a1208', Math.abs(l) * 0.24)); if (!flat) { P(c, `M${q(a, r * 0.72)}L${q(b, r * 0.72)}L${q(b, r * 0.8)}L${q(a, r * 0.8)}Z`, mix(k2, l > 0 ? '#ffffff' : '#3a1208', Math.abs(l) * 0.2)); P(c, `M${q(a, r * 0.66)}L${q(b, r * 0.66)}L${q(b, r * 0.685)}L${q(a, r * 0.685)}Z`, k2); } } };
export const C0802PaperFanWall: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #f7e7d6,1 #e9c9b0'));
    c.fillStyle = '#ffffff30'; for (let i = 0; i < 9; i++) c.fillRect(i * 240, 0, 4, H);
    const st = F.map((f) => ({f, o: 0.07 + 0.93 * sm(0.08, 0.62, 0.5 - 0.5 * Math.cos(TAU * (t - f[6] * 0.55))), w: wave(t, 1, f[6]) * 0.12}));
    [...st].reverse().forEach(({f, o, w}) => { soft(c, (x) => at(x, f[0] + 20, f[1] + 30, w, 1, 1, () => fan(x, f[2], f[3], '', '', o, '#6b2a18')), 4, 6, 'source-over', 0.42);
      at(c, f[0], f[1], w, 1, 1, () => { fan(c, f[2], f[3], f[4], f[5], o); const r = f[2] * 0.19; E(c, 3, 6, r, r, '#3a120844'); P(c, star(0, 0, r * 1.1, r * 0.92, 14), f[5]); E(c, 0, 0, r * 0.7, r * 0.7, f[4]); E(c, -r * 0.16, -r * 0.18, r * 0.34, r * 0.3, '#ffffff33'); }); });
    grain(c, 0.07); vig(c, 0.22, '#5a2412', 500, 400);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
