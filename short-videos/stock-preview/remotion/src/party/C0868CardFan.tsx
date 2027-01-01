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
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** dek kad corak suit; membuka kipas dan menutup */
const ST = ['M0 40C-60 -6 -46 -46 -20 -44C-8 -43 -2 -34 0 -26C2 -34 8 -43 20 -44C46 -46 60 -6 0 40Z', 'M0 -46C50 -6 50 26 22 28C12 28 6 22 4 16L12 44H-12L-4 16C-6 22 -12 28 -22 28C-50 26 -50 -6 0 -46Z', 'M0 -46L34 0L0 46L-34 0Z', 'M0 -44A20 20 0 0 1 17 -12A20 20 0 1 1 6 14L12 42H-12L-6 14A20 20 0 1 1 -17 -12A20 20 0 0 1 0 -44Z'], KL = ['#d0213a', '#1a1a26', '#d0213a', '#1a1a26'];
const PP = [[[0, 0]], [[0, -90], [0, 90]], [[0, -100], [0, 0], [0, 100]], [[-46, -94], [46, -94], [-46, 94], [46, 94]], [[-46, -94], [46, -94], [0, 0], [-46, 94], [46, 94]], [[-46, -98], [46, -98], [-46, 0], [46, 0], [-46, 98], [46, 98]], [[-46, -98], [46, -98], [0, -50], [-46, 0], [46, 0], [-46, 98], [46, 98]]];
const card = (c: C2, i: number) => { const s = i % 4, n = (i * 3) % 7; B(c, -116, -168, 232, 336, 18, lg(c, -116, -168, 116, 168, '0 #ffffff,1 #eee8dc'), '#00000033', 2); PP[n].forEach(([x, y]) => at(c, x, y, y > 0 ? Math.PI : 0, n ? 0.72 : 1.9, n ? 0.72 : 1.9, () => P(c, ST[s], KL[s]))); for (const q of [0, Math.PI]) at(c, 0, 0, q, 1, 1, () => at(c, -92, -138, 0, 0.34, 0.34, () => P(c, ST[s], KL[s]))); B(c, -106, -158, 212, 316, 12, null, '#d8cfba', 2); };
const FE = bake((c) => { full(c, rg(c, 960, 500, 1200, '0 #1f8a58,0.6 #146a42,1 #0a3f28')); const r = mulberry32(5); for (let i = 0; i < 30000; i++) { c.fillStyle = al(i % 2 ? '#ffffff' : '#00150a', 0.05 + r() * 0.07); c.fillRect(r() * W, r() * H, 1.5 + r() * 3, 1.2); } c.strokeStyle = '#e8c46a88'; c.lineWidth = 5; c.strokeRect(60, 60, W - 120, H - 120); [[60, 60], [W - 60, 60], [60, H - 60], [W - 60, H - 60]].forEach(([x, y], i) => { E(c, x, y, 50, 50, '#12603c', '#e8c46a', 5); at(c, x, y, 0, 0.66, 0.66, () => P(c, ST[i], '#e8c46a')); }); });
export const C0868CardFan: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    FE(c); const n = 17, v = mod(t + 0.5), o = 0.03 + 0.97 * sm(0.04, 0.46, v) * (1 - sm(0.56, 0.96, v)), px = 960, py = 1120, R = 620, sp = 2.1; const draw1 = (i: number, sh: boolean, q: C2) => { const u = i / (n - 1) - 0.5, lag = clamp(o * 1.35 - Math.abs(u) * 0.7, 0.02, 1), a = u * sp * lag + 0.02 * wave(t, 2, i / n) * o; const lift = Math.sin(Math.PI * clamp((o - 0.02) * 1.1)) * 14; at(q, px + (sh ? 14 + lift : 0), py + (sh ? 20 + lift : 0), a, 1, 1, () => { q.translate(0, -R + 20 * (1 - o)); if (sh) B(q, -116, -168, 232, 336, 18, '#02140c'); else card(q, i); }); }; soft(c, (q) => { for (let i = 0; i < n; i++) draw1(i, true, q); }, 4, 5, 'source-over', 0.55); for (let i = 0; i < n; i++) draw1(i, false, c);
    const r = mulberry32(8); for (let i = 0; i < 22; i++) { const a = -Math.PI / 2 + (r() - 0.5) * 2.5, d = 820 + r() * 240, g = pulse(v, 0.3 + r() * 0.4, 0.05), x = px + d * Math.cos(a), y = py + d * Math.sin(a); if (g > 0.04) P(c, star(x, y, 34 * g, 4 * g, 4), al('#ffe9a8', g)); } c.globalCompositeOperation = 'lighter'; full(c, rg(c, 700, 300, 800, '0 #ffe9b0 0.14,1 #ffe9b0 0')); c.globalCompositeOperation = 'source-over'; vig(c, 0.4, '#02140c'); grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
