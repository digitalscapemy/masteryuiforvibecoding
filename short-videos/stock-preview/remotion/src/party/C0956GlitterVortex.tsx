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
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

/** pusaran gliter; berputar masuk ke pusat */
const PT = (() => { const r = mulberry32(77); return Array.from({length: 4200}, (_, i) => { const arm = i % 4; return {u: r(), a: (arm * TAU) / 4 + (r() + r() + r() - 1.5) * 0.9, q: 2.6 + Math.pow(r(), 2.5) * 10, k: Math.floor(r() * 5), p: r(), n: 1 + (i % 2), h: r(), s: 2 + Math.floor(r() * 5)}; }); })();
export const C0956GlitterVortex: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, rg(c, 960, 540, 1150, '0 #3a1420,0.35 #1c0a12,1 #050203')); const KR = ['#f2b8a0', '#ffd9c4', '#d98a7a', '#ffe9c0', '#c46a6a'], X = 960, Y = 540, A0 = -0.0; c.globalCompositeOperation = 'lighter'; soft(c, (o) => { for (let i = 0; i < 4; i++) { const n = 40, pp = arr(n + 1, (j) => { const v = j / n, R = 250 + 950 * v, a = (i * TAU) / 4 + (1 - v) * 4.4 - TAU * t; return [X + R * Math.cos(a), Y + R * 0.72 * Math.sin(a)]; }); for (const [w, q] of [[190, 0.1], [110, 0.13], [50, 0.16]]) L(o, pp, al('#e88a7a', q), w); } }, 6, 6, 'lighter'); const pa = KR.map(() => [new Path2D(), new Path2D()]), sp: number[][] = []; for (const z of PT) { const v = mod(z.u + t * z.n), R = 190 + 1000 * Math.pow(1 - v, 1.35) + (z.h - 0.5) * 120, a = z.a + Math.pow(v, 0.9) * 4.4 + A0 - 0 * t, x = X + R * Math.cos(a - (z.n === 1 ? 0 : 0)), y = Y + R * 0.72 * Math.sin(a), fd = sm(0, 0.08, v) * (1 - sm(0.84, 1, v)), tw = 0.5 + 0.5 * Math.sin(TAU * (t * z.s * 3 + z.p)), q = z.q * (0.5 + 0.9 * tw) * fd * (0.45 + 0.75 * (1 - v)); if (q < 0.4 || x < -20 || x > W + 20 || y < -20 || y > H + 20) continue; const g = pa[z.k][tw > 0.5 ? 1 : 0], ro = z.p * 6 + TAU * t * z.s, c1 = Math.cos(ro) * q, s1 = Math.sin(ro) * q; g.moveTo(x + c1, y + s1); g.lineTo(x - s1, y + c1); g.lineTo(x - c1, y - s1); g.lineTo(x + s1, y - c1); g.closePath(); if (tw > 0.93 && z.q > 7) sp.push([x, y, z.q * fd * (tw - 0.93) * 14, z.k]); } pa.forEach((g, i) => { c.fillStyle = al(KR[i], 0.5); c.fill(g[0]); c.fillStyle = KR[i]; c.fill(g[1]); }); for (const [x, y, q, k] of sp) { E(c, x, y, q * 5, q * 5, rg(c, x, y, q * 5, `0 ${KR[k]} 0.5,1 ${KR[k]} 0`)); P(c, star(x, y, q * 5, q * 0.5, 4), '#fff4e8'); } E(c, X, Y, 420, 310, rg(c, X, Y, 420, '0 #ffb8a0 0.3,0.5 #ff9a8a 0.16,1 #ff9a8a 0')); c.globalCompositeOperation = 'source-over'; vig(c, 0.4, '#000000', 1180); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
