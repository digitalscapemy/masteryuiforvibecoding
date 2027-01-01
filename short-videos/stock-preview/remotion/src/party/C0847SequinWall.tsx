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
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** dinding sequin berkilat; sequin berkibar ikut gelombang angin */
const SQ = (() => { const o: {x: number; y: number; r: number}[] = [], r = mulberry32(30), S = 43; for (let j = -1; j < 31; j++) for (let i = -1; i < 47; i++) o.push({x: i * S + (mod(j, 2) ? S / 2 : 0), y: j * S * 0.86, r: r()}); return o; })();
export const C0847SequinWall: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#7a3f3a'); for (const q of SQ) { const u = q.x / W, v = q.y / H, w = Math.sin(TAU * (u * 1.6 + v * 0.5 - t * 2)) * 0.55 + Math.sin(TAU * (u * -0.8 + v * 1.5 - t + 0.2)) * 0.45 + Math.sin(TAU * (u * 3.4 + v * 2.2 - t * 4)) * 0.28 + (q.r - 0.5) * 0.5, n = clamp(0.5 + w * 0.45), hi = Math.pow(clamp(1 - Math.abs(w - 0.55) * 1.9), 3), k = mix(n < 0.5 ? mix('#8a3f43', '#d98a80', n * 2) : mix('#d98a80', '#ffdcc4', n * 2 - 1), '#ffffff', hi * 0.85), h = 24 * (0.72 + 0.28 * Math.cos(w * 1.5)); E(c, q.x + 1, q.y + 5, 23, h, '#4a1a2055'); E(c, q.x, q.y, 22.5, h, k); c.strokeStyle = al('#ffffff', 0.16 + hi * 0.6); c.lineWidth = 1.8; c.beginPath(); c.ellipse(q.x, q.y, 20, h * 0.88, 0, 3.5, 5.6); c.stroke(); c.strokeStyle = '#5a202a44'; c.beginPath(); c.ellipse(q.x, q.y, 20.5, h * 0.92, 0, 0.5, 2.5); c.stroke(); E(c, q.x, q.y - h * 0.74, 2.2, 2.2, '#4a1a20aa'); if (hi > 0.93 && q.r > 0.72) P(c, star(q.x, q.y, 46 * (hi - 0.5), 3, 4), '#ffffff'); }
    soft(c, (o) => { for (let i = 0; i < 4; i++) { const x = mod(i / 4 + t) * 2700 - 400; o.fillStyle = lg(o, x - 200, 0, x + 200, 160, '0 #fff0e0 0,0.5 #fff0e0 0.24,1 #fff0e0 0'); o.fillRect(x - 320, 0, 640, H); } }, 2, 8, 'lighter'); vig(c, 0.5, '#2a0a14');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
