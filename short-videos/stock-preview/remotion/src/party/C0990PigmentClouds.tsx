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
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

/** gumpalan pigmen berwarna; mengembang lembut bertembung */
const PF = (() => { const r = mulberry32(19), C = [[130, 430, 430, 420, 0], [330, 860, 380, 260, 0], [1780, 330, 430, 400, 1], [1620, 120, 400, 220, 1], [1500, 960, 520, 250, 2], [900, 1060, 480, 150, 2], [640, 20, 460, 130, 0], [1840, 760, 300, 300, 2]]; return Array.from({length: 620}, (_, i) => { const q = C[i % 8], a = r() * 6.283, d = Math.sqrt(r()); return {x: q[0] + Math.cos(a) * d * q[2], y: q[1] + Math.sin(a) * d * q[3], R: 34 + (1 - d) * 90 + r() * 46, k: q[4], p: r(), h: r(), d, n: r() > 0.6 ? 2 : 1}; }).sort((a, b) => a.h - b.h); })();
export const C0990PigmentClouds: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#fffdfb'); const KS = [['#ff4f9a', '#ff9ac8', '#e0307a'], ['#7a4fe0', '#b89aff', '#5a2fc0'], ['#ffc02e', '#ffe48a', '#ff9a2e']]; soft(c, (o) => { for (const f of PF) { const w = TAU * (f.x / 1500 + f.y / 1100), x = f.x + 62 * Math.sin(TAU * t + w) + 24 * Math.sin(TAU * (t * 2 + f.p)), y = f.y + 52 * Math.cos(TAU * t + w * 1.3) + 20 * Math.cos(TAU * (t * 2 + f.p)), R = f.R * (1 + 0.2 * Math.sin(TAU * (t * f.n + f.p))), [k, l, d] = KS[f.k], kk = f.h > 0.66 ? l : f.h < 0.26 ? d : k, a = 0.34 * (1 - f.d * 0.45); E(o, x, y, R, R, rg(o, x, y, R, `0 ${kk} ${a.toFixed(3)},0.5 ${kk} ${(a * 0.62).toFixed(3)},1 ${kk} 0`)); } for (const f of PF) if (f.h > 0.74) { const w = TAU * (f.x / 1500 + f.y / 1100), x = f.x + 62 * Math.sin(TAU * t + w) - f.R * 0.25, y = f.y + 52 * Math.cos(TAU * t + w * 1.3) - f.R * 0.35, R = f.R * 0.55; E(o, x, y, R, R, rg(o, x, y, R, '0 #ffffff 0.34,1 #ffffff 0')); } }, 1, 4); for (let i = 0; i < 260; i++) { const f = PF[(i * 7) % PF.length], r = mulberry32(i + 3), u = mod(r() + t), a = r() * TAU, d = 20 + u * 120, x = f.x + d * Math.cos(a) + 50 * Math.sin(TAU * t + i), y = f.y + d * Math.sin(a) + 30 * u; E(c, x, y, 1.5 + r() * 3.4, 1.5 + r() * 3.4, al(KS[f.k][i % 3], 0.75 * Math.sin(u * Math.PI))); } E(c, 960, 540, 520, 520, rg(c, 960, 540, 520, '0 #fffdfb 0.9,0.5 #fffdfb 0.6,1 #fffdfb 0')); grain(c, 0.06);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
