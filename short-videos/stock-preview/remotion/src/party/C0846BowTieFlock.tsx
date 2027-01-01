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
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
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

/** kumpulan bow tie terbang macam rama-rama; mengepak dan melayang */
const WP = bake((c) => { full(c, '#8fcfc6'); for (let j = 0; j < 7; j++) for (let i = 0; i < 13; i++) { const x = i * 160 + (j % 2) * 80, y = j * 150; P(c, `M${x} ${y - 66}Q${x + 14} ${y - 12} ${x + 54} ${y}Q${x + 14} ${y + 12} ${x} ${y + 66}Q${x - 14} ${y + 12} ${x - 54} ${y}Q${x - 14} ${y - 12} ${x} ${y - 66}Z`, (i + j) % 2 ? '#a9ddd5' : '#7fc2b9'); E(c, x, y, 9, 9, '#f8ecd2'); } c.fillStyle = '#f8ecd2'; c.fillRect(0, 838, W, 20); c.fillStyle = '#5f9f97'; c.fillRect(0, 858, W, 222); for (let i = 0; i < 12; i++) { B(c, i * 170 + 20, 884, 134, 160, 6, null, '#4b8981', 5); } full(c, lg(c, 0, 0, W, 0, '0 #fff6df 0.35,1 #1f4a50 0.25')); });
const BT = [[1290, 430, 1.5, '#e2483d', 0], [900, 250, 0.85, '#f5b93c', 0.2], [1660, 220, 0.9, '#2f5f8f', 0.45], [1000, 660, 0.95, '#2f5f8f', 0.6], [1690, 680, 1.05, '#f8ecd2', 0.75], [620, 430, 0.6, '#e2483d', 0.9], [1330, 850, 0.7, '#f5b93c', 0.3], [1480, 90, 0.5, '#f8ecd2', 0.1]] as [number, number, number, string, number][];
const WNG = 'M14 0C40 -66 130 -110 190 -84C214 -50 214 50 190 84C130 110 40 66 14 0Z';
export const C0846BowTieFlock: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    WP(c); const bow = (q: C2, k: string, i: number, fl: number, flat?: string) => { for (const s of [-1, 1]) q.save(), q.scale(s * (0.34 + 0.66 * Math.abs(fl)), 1), q.transform(1, -fl * 0.26, 0, 1, 0, 0), (() => { if (flat) { P(q, WNG, flat); return; } P(q, WNG, lg(q, 14, 0, 200, 0, `0 ${mix(k, '#1a1030', 0.45)},0.35 ${k},0.8 ${mix(k, '#ffffff', 0.25)},1 ${mix(k, '#1a1030', 0.1)}`)); q.save(); q.clip(new Path2D(WNG)); const d = mix(k, k === '#f8ecd2' ? '#e2483d' : '#ffffff', 0.8); if (i % 3 === 0) for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) E(q, 30 + a * 34, -90 + b * 36 + (a % 2) * 18, 7.5, 7.5, d); else if (i % 3 === 1) for (let a = -4; a < 8; a++) P(q, `M${a * 40} -110l90 220h16l-90 -220Z`, d); else { for (let a = 0; a < 6; a++) { q.fillStyle = al(d, 0.55); q.fillRect(20 + a * 34, -110, 12, 220); q.fillRect(0, -100 + a * 36, 220, 12); } } q.restore(); P(q, 'M30 -6Q80 -36 130 -40M30 8Q80 34 120 44', null, mix(k, '#1a1030', 0.45), 5); })(), q.restore(); };
    BT.slice().sort((a, b) => a[2] - b[2]).forEach(([x0, y0, s, k, ph], i) => { const x = x0 + 46 * wave(t, 1, ph) + 16 * wave(t, 2, ph), y = y0 + 40 * wave(t, 2, ph + 0.2) - 10 * wave(t, 8, ph), a = 0.16 * wave(t, 1, ph + 0.3), fl = Math.cos(TAU * (8 * t + ph)) * 0.5 + 0.5; soft(c, (o) => at(o, x + 60 * s, y + 90 * s, a, s, s, () => bow(o, k, i, fl, '#143a3e')), 5, 6, 'source-over', 0.32); at(c, x, y, a, s, s, () => { bow(c, k, i, fl); B(c, -26, -34, 52, 68, 16, lg(c, -26, 0, 26, 0, `0 ${mix(k, '#1a1030', 0.25)},0.4 ${mix(k, '#ffffff', 0.3)},1 ${mix(k, '#1a1030', 0.4)}`)); P(c, 'M-8 -28Q-12 0 -6 28M8 -28Q12 0 6 28', null, mix(k, '#1a1030', 0.35), 3); for (const q of [-1, 1]) P(c, `M${q * 6} -32Q${q * 12} -64 ${q * 34} -74`, null, '#3a2a34', 4); }); }); grain(c, 0.08); vig(c, 0.22, '#0f3a3e');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
