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
type V3 = [number, number, number];
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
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
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

/** percikan cat pendarfluor bawah lampu UV; percikan berkembang dan menitis bercahaya */

export const C0986UvPaintSplatter: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #140a3a,0.6 #0c0626,1 #060314')); const r0 = mulberry32(2); for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { B(c, i * 180 - (j % 2) * 90, j * 92, 172, 84, 5, al(mix('#2a1a6a', '#1a0f48', r0()), 0.5)); } const S = [[330, 300, 1.15, '#1f8aff', 0], [820, 220, 0.95, '#ff7a1a', 0.3], [1290, 330, 1.25, '#3dff5a', 0.62], [1690, 210, 0.9, '#ff3fd0', 0.14], [1050, 480, 0.62, '#1fe8ff', 0.8], [580, 520, 0.55, '#e8ff2a', 0.48], [1620, 540, 0.6, '#1f8aff', 0.74]] as [number, number, number, string, number][]; const blob = (o: C2, x: number, y: number, s: number, k: string, p: number, i: number, gl: number) => { const u = mod(t + p), g = 1 - Math.pow(1 - clamp(u / 0.075), 3), fd = 1 - sm(0.84, 0.99, u), q = mulberry32(i * 31 + 5), n = 30; if (g <= 0 || fd <= 0) return; o.globalAlpha = fd; const R = arr(n, (j) => (j % 2 ? 62 + q() * 26 : 100 + q() * 90) * s * g + gl), pt = arr(n, (j) => { const a = (j / n) * TAU; return [x + R[j] * Math.cos(a), y + R[j] * Math.sin(a)]; }); let d = ''; for (let j = 0; j < n; j++) { const a = pt[j], b = pt[(j + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += j ? `Q${a[0]} ${a[1]} ${m[0]} ${m[1]}` : `M${m[0]} ${m[1]}`; } { const a = pt[0], b = pt[1]; d += `Q${a[0]} ${a[1]} ${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}`; } P(o, d + 'Z', k); for (let j = 0; j < 34; j++) { const a = q() * TAU, ds = (120 + q() * 190) * s * g, z = (3 + q() * q() * 21) * s * g + gl * 0.5, x1 = x + ds * Math.cos(a), y1 = y + ds * Math.sin(a); E(o, x1, y1, z * (1.2 + q() * 0.7), z, k, undefined, 0, a); } for (let j = 0; j < 6; j++) { const dx = (q() - 0.5) * 170 * s, ln = (90 + q() * 250) * s * sm(0.07 + q() * 0.06, 0.6 + q() * 0.2, u), w = (6 + q() * 8) * s + gl; if (ln < 3) continue; L(o, [[x + dx, y + 40 * s], [x + dx, y + 70 * s + ln]], k, w); E(o, x + dx, y + 72 * s + ln, w * 0.8, w * 1.05, k); } o.globalAlpha = 1; }; soft(c, (o) => S.forEach(([x, y, s, k, p], i) => blob(o, x, y, s, k, p, i, 22)), 8, 6, 'lighter', 0.75); S.forEach(([x, y, s, k, p], i) => { blob(c, x, y, s, k, p, i, 0); const u = mod(t + p), fd = (1 - sm(0.84, 0.99, u)) * clamp(u / 0.06); c.globalAlpha = fd; E(c, x - 10 * s, y - 8 * s, 92 * s, 84 * s, rg(c, x - 10 * s, y - 8 * s, 92 * s, `0 #ffffff 0.55,1 ${k} 0`)); P(c, `M${x - 46 * s} ${y - 14 * s}C${x - 44 * s} ${y - 40 * s} ${x - 20 * s} ${y - 54 * s} ${x + 4 * s} ${y - 54 * s}`, null, '#ffffffcc', 8 * s); c.globalAlpha = 1; if (u < 0.1) for (let j = 0; j < 16; j++) { const a = j * 0.3927 + i, d = (140 + 340 * (u / 0.1)) * s; E(c, x + d * Math.cos(a), y + d * Math.sin(a), 9 * s * (1 - u / 0.1), 9 * s * (1 - u / 0.1), k); } }); grain(c, 0.055); vig(c, 0.35, '#020108', 1150);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
