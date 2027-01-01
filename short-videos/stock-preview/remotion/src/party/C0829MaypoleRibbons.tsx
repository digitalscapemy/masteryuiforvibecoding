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
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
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
type Cam = {x: number; y: number; s: number; rx: number; ry?: number; d?: number};
const cam3 = (k: Cam) => { const a = ry(k.ry ?? 0), b = rx(k.rx), d = k.d ?? 12; return (p: V3): V3 => { const q = b(a(p)), f = d / (d - q[2]); return [k.x + q[0] * k.s * f, k.y - q[1] * k.s * f, q[2]]; }; };

/** tiang pesta musim bunga dengan pita beranyam; pita berputar dan menganyam */
const MD = bake((c) => { full(c, lg(c, 0, 0, 0, 700, '0 #8fd0f2,1 #e6f6ee')); soft(c, (o) => { [[300, 190, 1], [820, 130, 0.7], [1640, 230, 1.1]].forEach(([x, y, s]) => [[0, 0, 110], [90, 16, 80], [-95, 20, 76], [30, -42, 78]].forEach(([a, b, q]) => E(o, x + a * s, y + b * s, q * s, q * s * 0.55, '#ffffffcc'))); }, 2, 5); P(c, 'M0 640C300 540 640 600 960 560C1300 520 1600 600 1920 540V1080H0Z', '#9fcf8a'); P(c, 'M0 720C400 640 800 720 1200 660C1500 620 1700 680 1920 650V1080H0Z', lg(c, 0, 640, 0, 1080, '0 #86c16b,1 #4f9a48')); const r = mulberry32(13); for (let i = 0; i < 900; i++) { const y = 740 + r() * 340, s = (y - 640) / 300; P(c, `M${r() * W} ${y}l${(r() - 0.5) * 10 * s} ${-24 * s}`, null, mix('#3f8a3f', '#b9dd7a', r()), 2.4 * s); } for (let i = 0; i < 150; i++) { const y = 760 + r() * 310, s = (y - 640) / 340, x = r() * W; for (let p = 0; p < 5; p++) E(c, x + 7 * s * Math.cos(p * 1.257), y + 6 * s * Math.sin(p * 1.257), 5 * s, 5 * s, ['#ffffff', '#ff9dbd', '#ffe27a'][i % 3]); E(c, x, y, 4 * s, 4 * s, '#f0a92a'); } });
export const C0829MaypoleRibbons: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    MD(c); const k: Cam = {x: 1260, y: 930, s: 96, rx: 0.16, d: 20}, pr = cam3(k), N = 12, K = ['#ffffff', '#ff8fb5', '#ffd76a', '#8fdcc0']; shadow(c, 1330, 940, 420, 60, 0.3, '#1a3a1a');
    type Sg = {z: number; f: () => void}; const S: Sg[] = []; for (let i = 0; i < N; i++) { const a0 = (i * TAU) / N + (TAU / 3) * t * 1, M = 46, pts = arr(M + 1, (j) => { const u = j / M, sag = Math.sin(u * Math.PI), a = a0 + 0.9 * (1 - u) * 1 + 0.07 * Math.sin(TAU * (u * 2 - t * 3) + (i % 4) * 1.6), R = 0.12 + u * 4.3 + 0.0; return {p: [R * Math.cos(a), 7.7 - u * 5.9 - sag * 1.1 + 0.3 * u * Math.sin(TAU * (u * 1.6 - t * 3) + (i % 4) * 1.7), R * Math.sin(a)] as V3, tw: Math.sin(TAU * (u * 1.5 - t * 2) + (i % 4) * 1.6)}; });
      for (let j = 0; j < M; j++) { const a = pts[j], b = pts[j + 1], w = 0.17, A = pr([a.p[0], a.p[1] + w, a.p[2]]), C = pr([a.p[0], a.p[1] - w, a.p[2]]), D = pr([b.p[0], b.p[1] - w, b.p[2]]), F = pr([b.p[0], b.p[1] + w, b.p[2]]), q = mix(mix(K[i % 4], '#7a4a6a', 0.3), mix(K[i % 4], '#ffffff', 0.5), 0.5 + 0.5 * a.tw); S.push({z: A[2], f: () => L(c, [A, F, D, C], q, 1.3, true, q)}); } }
    const pole = pr([0, 0, 0]), top = pr([0, 7.9, 0]); S.push({z: 0, f: () => { B(c, top[0] - 15, top[1], 30, pole[1] - top[1], 8, lg(c, top[0] - 15, 0, top[0] + 15, 0, '0 #c99a6a,0.35 #fff3dc,1 #a87444')); c.save(); c.beginPath(); c.rect(top[0] - 15, top[1], 30, pole[1] - top[1]); c.clip(); for (let i = -4; i < 30; i++) { const y = top[1] + i * 46 + mod(t * 4) * 46; P(c, `M${top[0] - 18} ${y + 30}L${top[0] + 18} ${y}V${y + 15}L${top[0] - 18} ${y + 45}Z`, i % 2 ? '#ff8fb5' : '#ff8fb5'); } c.restore(); }}); S.sort((a, b) => a.z - b.z).forEach((q) => q.f());
    const fl = arr(20, (i) => { const a = (i * TAU) / 20 + (TAU / 5) * t; return {p: pr([0.85 * Math.cos(a), 7.75 + (i % 2) * 0.16, 0.85 * Math.sin(a)]), i}; }).sort((a, b) => a.p[2] - b.p[2]); fl.forEach(({p, i}) => { E(c, p[0] + 12, p[1] + 8, 19, 11, '#4f9a48', undefined, 0, i % 4); const q = ['#ff8fb5', '#ffffff', '#ffd76a', '#ff5f8f'][i % 4]; for (let j = 0; j < 5; j++) E(c, p[0] + 13 * Math.cos(j * 1.257 + (i % 4)), p[1] + 13 * Math.sin(j * 1.257 + (i % 4)), 11, 11, q, '#7a4a6a33', 1); E(c, p[0], p[1], 8, 8, '#f0a92a'); }); const h = pr([0, 8.35, 0]); E(c, h[0], h[1], 22, 22, rg(c, h[0], h[1], 24, '0 #fff6d0,0.6 #f0b93a,1 #b9781a', h[0] - 7, h[1] - 8));
    const r = mulberry32(40); for (let i = 0; i < 22; i++) { const u = mod(r() + t), x = r() * W + 90 * Math.sin(TAU * (u + r())), y = 120 + u * 820, a = Math.sin(u * Math.PI); at(c, x, y, TAU * (u * 2 + r()), a, a * 0.6, () => E(c, 0, 0, 12, 8, i % 2 ? '#ffb3cb' : '#ffffff')); } grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
