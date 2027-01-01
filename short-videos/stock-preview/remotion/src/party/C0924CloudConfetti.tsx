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

/** awan tersenyum menurunkan pita kecil; terapung, menurunkan pita warna */
const BP = [[-250, 30, 120], [-130, -60, 150], [30, -110, 180], [190, -40, 145], [290, 40, 105], [-60, 60, 150], [120, 66, 150]];
export const C0924CloudConfetti: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #cfe4ff,0.5 #f0dcff,1 #ffdbe6')); soft(c, (o) => { for (let i = 0; i < 6; i++) { const x = mod(i * 400 + t * 2400, 2400) - 240, y = 700 + (i * 137) % 330; for (const [a, b, q] of BP) E(o, x + a * 0.6, y + b * 0.5, q * 0.6, q * 0.5, '#ffffff'); } }, 7, 6, 'source-over', 0.6); const rb = (X: number, Y: number, s: number, p: number) => { ['#ff9fb4', '#ffcf9a', '#fff0a8', '#b8ecc4', '#a8d4ff', '#cbb8ff'].forEach((k, i) => { c.strokeStyle = k; c.lineWidth = 25 * s; c.beginPath(); c.arc(X, Y, (470 - i * 25) * s + 4 * wave(t, 2, p + i * 0.05), Math.PI, TAU); c.stroke(); }); }; rb(1290, 560, 0.82, 0);
    const cl = (X: number, Y: number, s: number, p: number, hue: string, fc: boolean) => { const b = wave(t, 2, p), sq = 0.025 * wave(t, 4, p); at(c, X, Y + 16 * b, 0.02 * wave(t, 1, p), s * (1 + sq), s * (1 - sq), () => { soft(c, (o) => { o.setTransform(1, 0, 0, 1, 0, 0); }, 0, 20, 'source-over', 0); BP.forEach(([x, y, r], i) => { const q = r * (1 + 0.025 * wave(t, 2, p + i * 0.14)); E(c, x, y + 10, q + 5, q + 5, mix(hue, '#8a7ac8', 0.3)); }); BP.forEach(([x, y, r], i) => { const q = r * (1 + 0.025 * wave(t, 2, p + i * 0.14)); E(c, x, y, q, q, rg(c, x, y, q * 1.02, `0 #ffffff,0.55 #ffffff,1 ${hue} 0.9`, x - q * 0.25, y - q * 0.42)); }); E(c, 20, 20, 210, 120, '#ffffff'); E(c, 20, 40, 260, 110, rg(c, 20, 20, 270, '0 #ffffff 1,0.7 #ffffff 0.8,1 #ffffff 0')); if (fc) { const bl = 1 - pulse(t, mod(0.4 + p), 0.012); for (const q of [-1, 1]) { E(c, 20 + q * 80, 0, 19, 23 * bl + 2, '#4a3f6a'); E(c, 20 + q * 80 + 6, -8, 7, 7 * bl, '#fff'); E(c, 20 + q * 130, 38, 33, 21, '#ffb0c4bb'); } P(c, 'M-10 26Q20 66 50 26Z', '#c8506f'); E(c, 20, 44, 12, 7, '#ff9ab0'); } }); };
    const r = mulberry32(12), K = ['#ff8fae', '#ffc46a', '#8fd8c8', '#9ab8ff', '#c79bff', '#fff3b8']; for (let i = 0; i < 58; i++) { const cx = [660, 1290][i % 2], sp = [300, 210][i % 2], a = r(), u = mod(r() + t * (1 + (i % 2))), x = cx + (a - 0.5) * 2 * sp * (1 + u * 0.35) + 26 * wave(t, 2, r()), y = 430 + u * 720, al0 = sm(0, 0.09, u), s = 0.7 + r() * 0.6, ro = r() * 6 + u * 5, k = K[i % 6]; at(c, x, y, ro, s * al0, s * al0, () => { c.lineCap = 'round'; const n = 9; for (let j = 0; j < n * 4; j++) { const v = j / (n * 4), w = (v + 1 / (n * 4)), f = (z: number) => [(z - 0.5) * 84, 13 * Math.sin(z * TAU * 1.6 + u * 14)]; L(c, [f(v), f(w)], mix(k, Math.cos(v * TAU * 1.6 + u * 14) > 0 ? '#ffffff' : '#6a5aa0', 0.3 * Math.abs(Math.cos(v * TAU * 1.6 + u * 14))), 9); } }); } cl(1650, 250, 0.52, 0.3, '#ffd9ec', true); cl(1290, 470, 0.66, 0.6, '#d6e0ff', true); cl(660, 360, 1.16, 0, '#dcd2ff', true); for (let i = 0; i < 14; i++) { const q = mulberry32(i + 60), x = q() * W, y = q() * 400, g = 0.5 + 0.5 * wave(t, 2, q()); P(c, star(x, y, 20 * g, 6 * g, 4), '#ffffff'); } grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
