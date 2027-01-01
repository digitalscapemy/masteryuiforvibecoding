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
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

/** kalungan bunga kemboja bulat; berputar di atas air, riak */
const PT = 'M0 0C-46 -18 -70 -74 -40 -116C-16 -138 34 -128 44 -92C50 -56 30 -18 0 0Z';
export const C0850PlumeriaLei: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, rg(c, 960, 540, 1200, '0 #5fe0da,0.6 #22b5c4,1 #0c83a6')); soft(c, (o) => { const N = 15; o.lineWidth = 9; for (let q = 0; q < 2; q++) { o.strokeStyle = al('#e6ffff', q ? 0.4 : 0.6); for (let j = -1; j < N; j++) for (let i = -1; i < 24; i++) { const p = (a: number, b: number) => [a * 88 + 34 * Math.sin(TAU * (t + a * 0.31 + b * 0.47 + q * 0.3)) + 20 * Math.sin(TAU * (t * 2 + a * 0.7 - b * 0.2)), b * 80 + 34 * Math.cos(TAU * (t + b * 0.37 - a * 0.23 + q * 0.5)) + 18 * Math.sin(TAU * (t * 2 - b * 0.6))], A = p(i, j), D = p(i + 1, j), F = p(i, j + 1); o.beginPath(); o.moveTo(A[0], A[1]); o.quadraticCurveTo((A[0] + D[0]) / 2 + 14, (A[1] + D[1]) / 2 - 20, D[0], D[1]); o.moveTo(A[0], A[1]); o.quadraticCurveTo((A[0] + F[0]) / 2 - 18, (A[1] + F[1]) / 2, F[0], F[1]); o.stroke(); } } }, 1.6, 4, 'source-over', 0.55);
    for (let i = 0; i < 3; i++) { const u = mod(t * 2 + i / 3); E(c, 960, 540, 470 + u * 330, 470 + u * 330, null, al('#ffffff', 0.5 * (1 - u)), 9 * (1 - u) + 0.1); E(c, 960, 540, 330 - u * 200, 330 - u * 200, null, al('#ffffff', 0.35 * (1 - u)), 6 * (1 - u) + 0.1); }
    const A = (TAU / 7) * t, n = 42, ps = arr(n, (i) => { const a = (i * TAU) / n + A, k = mod(i, 6), R = 388 + [-34, 26, -6, 36, -26, 8][k] + 7 * Math.sin(TAU * t * 2 + k); return {x: 960 + R * Math.cos(a), y: 540 + R * Math.sin(a), r: a + k * 1.1 + 0.07 * wave(t, 2, k / 6), s: 0.88 + [0.1, -0.06, 0.16, 0, 0.08, -0.1][k], k}; });
    soft(c, (o) => ps.forEach((p) => E(o, p.x + 36, p.y + 56, 92, 92, '#04506a')), 6, 6, 'source-over', 0.5); ps.forEach((p) => { if (p.k % 2 === 0) at(c, p.x, p.y, p.r + 0.6, 1, 1, () => { P(c, 'M0 0C40 -50 50 -130 0 -180C-50 -130 -40 -50 0 0Z', lg(c, -40, 0, 40, 0, '0 #2f8a4c,0.5 #57b36a,0.51 #3f9a58,1 #1f6f3f')); P(c, 'M0 0V-168', null, '#b9e6a8', 3); }); });
    ps.forEach((p) => at(c, p.x, p.y, p.r, p.s * 0.78, p.s * 0.78, () => { const pk = p.k === 1 || p.k === 4; for (let j = 0; j < 5; j++) at(c, 0, 0, (j * TAU) / 5, 1, 1, () => { at(c, 5, 8, 0, 1, 1, () => P(c, PT, '#0a405033')); P(c, PT, rg(c, 0, -8, 126, pk ? '0 #ffb02e,0.3 #ff8fa0,0.75 #ffd0da,1 #fff2f5' : '0 #ffb52a,0.32 #ffe27a,0.62 #fffdf2,1 #ffffff')); P(c, 'M44 -92C34 -128 -16 -138 -40 -116', null, pk ? '#ff9fb4aa' : '#e6eef0', 4); P(c, 'M0 -10Q-14 -60 -8 -100', null, '#e0a04033', 4); }); }));
    c.globalCompositeOperation = 'lighter'; const r = mulberry32(6); for (let i = 0; i < 40; i++) { const x = r() * W, y = r() * H, a = pulse(t, r(), 0.04), d = Math.hypot(x - 960, y - 540); if (a > 0.05 && (d > 520 || d < 260)) P(c, star(x, y, 34 * a, 3 * a, 4), al('#ffffff', a)); } c.globalCompositeOperation = 'source-over'; grain(c, 0.035);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
