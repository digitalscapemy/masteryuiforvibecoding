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
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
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
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** hiasan tirai kapur, bow dan bintang atas papan hitam; garisan kapur dilukis berulang */
const BB = bake((c) => { full(c, '#232a2a'); const r = mulberry32(5); soft(c, (o) => { for (let i = 0; i < 46; i++) { const x = r() * W, y = r() * H, a = -0.5 + r(); L(o, [[x, y], [x + 500 * Math.cos(a), y + 500 * Math.sin(a)]], al('#dfe8e4', 0.03 + r() * 0.05), 60 + r() * 130); } }, 9, 6); for (let i = 0; i < 2600; i++) { c.fillStyle = al('#ffffff', r() * 0.09); c.fillRect(r() * W, r() * H, 2, 2); } const w = 34; c.lineWidth = w; c.strokeStyle = '#8a5a34'; c.strokeRect(w / 2, w / 2, W - w, H - w); c.lineWidth = 5; c.strokeStyle = '#b98352'; c.strokeRect(6, 6, W - 12, H - 12); c.strokeStyle = '#4a2c16'; c.strokeRect(w, w, W - 2 * w, H - 2 * w); });
const HO = (() => { let o: HTMLCanvasElement | null = null; return () => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 512; const g = o.getContext('2d')!, r = mulberry32(66); g.fillStyle = '#000'; for (let i = 0; i < 26000; i++) { g.globalAlpha = 0.35 + r() * 0.65; g.fillRect(r() * 512, r() * 512, 1 + r() * 2.2, 1 + r() * 1.6); } } return o; }; })();
export const C0849ChalkSwag: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    BB(c); const o = document.createElement('canvas'); const q = Math.min(2, window.devicePixelRatio); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; const u = mod(t + 0.5), fo = 1 - sm(0.9, 0.98, u); const dr = (d: string, k: string, w: number, a: number, L0: number, len = 0.16) => { const p = clamp((u - a) / len); if (p <= 0) return; g.setLineDash([p * L0, L0 * 3]); P(g, d, null, k, w); g.setLineDash([]); };
    const n = 4, sw = 440; for (const top of [1, 0]) for (let i = 0; i < n; i++) { const x = 80 + i * sw, b = top ? 90 : 0, a0 = i * 0.05 + (top ? 0 : 0.28); if (top) { for (let j = 0; j < 7; j++) dr(`M${x + 6} ${b + 4}C${x + 70 + j * 6} ${b + 40 + j * 30} ${x + sw - 70 - j * 6} ${b + 40 + j * 30} ${x + sw - 6} ${b + 4}`, j === 6 ? '#ffffff' : ['#f7a8b8', '#ffd98a', '#9fdcc8', '#a8c8f2'][i], j === 6 ? 9 : 6, a0 + j * 0.012, 720); } else { const yy = 985, xx = x + sw / 2; P(g, '', null); dr(star(xx, yy - 30, 46, 20), '#ffd98a', 7, a0, 520); dr(`M${xx - 170} ${yy - 30}Q${xx - 120} ${yy - 70} ${xx - 66} ${yy - 30}M${xx + 66} ${yy - 30}Q${xx + 120} ${yy + 10} ${xx + 170} ${yy - 30}`, '#ffffff', 6, a0 + 0.05, 260); } }
    for (let i = 0; i <= n; i++) { const x = 80 + i * sw, y = 94, a = 0.12 + i * 0.05, k = i % 2 ? '#a8c8f2' : '#f7a8b8'; dr(`M${x} ${y}C${x - 30} ${y - 50} ${x - 90} ${y - 50} ${x - 84} ${y}C${x - 90} ${y + 50} ${x - 30} ${y + 50} ${x} ${y}C${x + 30} ${y - 50} ${x + 90} ${y - 50} ${x + 84} ${y}C${x + 90} ${y + 50} ${x + 30} ${y + 50} ${x} ${y}`, k, 9, a, 620); dr(`M${x - 6} ${y + 12}Q${x - 40} ${y + 90} ${x - 62} ${y + 168}L${x - 34} ${y + 158}L${x - 20} ${y + 184}Q${x} ${y + 100} ${x + 6} ${y + 12}Q${x + 36} ${y + 90} ${x + 60} ${y + 168}`, k, 7, a + 0.04, 640); }
    for (const s of [-1, 1]) for (let j = 0; j < 4; j++) { const x = 960 + s * 800, y = 420 + j * 140; dr(j % 2 ? `M${x - 30} ${y}H${x + 30}M${x} ${y - 30}V${y + 30}M${x - 20} ${y - 20}L${x + 20} ${y + 20}M${x + 20} ${y - 20}L${x - 20} ${y + 20}` : star(x, y, 36, 16), ['#9fdcc8', '#ffd98a', '#f7a8b8', '#ffffff'][j], 6, 0.3 + j * 0.05, 420); }
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-out'; g.fillStyle = g.createPattern(HO(), 'repeat')!; g.fillRect(0, 0, o.width, o.height); c.globalAlpha = 0.3 * fo; c.drawImage(o, 3, 4, W, H); c.globalAlpha = 0.95 * fo; c.drawImage(o, 0, 0, W, H); c.globalAlpha = 1; const r = mulberry32(2); for (let i = 0; i < 50; i++) { const v = mod(r() + t), x = 60 + r() * 1800; E(c, x + 14 * wave(t, 1, r()), 200 + v * 800, 1.8, 1.8, al('#ffffff', 0.5 * Math.sin(v * Math.PI))); } vig(c, 0.35);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
