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
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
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

/** tali tarik dengan reben tengah; tali ditarik ke kiri ke kanan */
const GR = bake((c) => { full(c, '#3f7a34'); const r = mulberry32(2); for (let i = 0; i < 15000; i++) { const x = r() * W, y = r() * H, a = -Math.PI / 2 + (r() - 0.5) * 1.9, l = 12 + r() * 24; c.strokeStyle = mix(['#2c5f28', '#5a9a42', '#7cb957', '#3f7a34'][i % 4], '#dff08a', r() * 0.16); c.lineWidth = 1.5 + r() * 2.4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l * 0.5 * Math.cos(a), y + l * 0.5 * Math.sin(a), x + l * Math.cos(a + 0.3), y + l * Math.sin(a + 0.3)); c.stroke(); } for (let i = 0; i < 30; i++) { const x = r() * W, y = r() * H; if (Math.abs(y - 640) < 130) continue; for (let p = 0; p < 9; p++) E(c, x + 11 * Math.cos(p * 0.7), y + 11 * Math.sin(p * 0.7), 7, 4.5, '#ffffff', undefined, 0, p * 0.7); E(c, x, y, 6, 6, '#f2b832'); } c.globalAlpha = 0.85; c.fillStyle = '#ffffff'; for (const x of [560, 960, 1360]) for (let i = 0; i < 900; i++) { c.globalAlpha = 0.3 + r() * 0.5; c.fillRect(x - 13 + r() * 26, r() * H, 4, 9); } c.globalAlpha = 1; });
export const C0880TugRope: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    GR(c); const pull = 190 * (0.62 * wave(t, 1) + 0.38 * wave(t, 2, 0.1)) + 10 * wave(t, 9), yy = (x: number) => 640 + 7 * Math.sin(x / 210 + TAU * t * 4) * Math.abs(Math.cos(TAU * t * 2)) + 3 * wave(t, 20, x / 900), PT = 74, HW = 50; soft(c, (o) => { o.strokeStyle = '#0c2408'; o.lineWidth = 112; o.beginPath(); for (let i = 0; i <= 40; i++) o.lineTo(i * 50 - 40, yy(i * 50 - 40) + 30); o.stroke(); }, 4, 5, 'source-over', 0.6);
    for (let i = -2; i < 31; i++) { const x = i * PT + mod(pull, PT) - PT, id = i - Math.floor(pull / PT), y = yy(x), sd = Math.abs(id * 37) % 7, S = `M${x - 18} ${y + HW}C${x + 24} ${y + HW + 8} ${x + 34} ${y - 4} ${x + 78} ${y - HW}C${x + 126} ${y - HW - 10} ${x + 148} ${y - HW + 20} ${x + 112} ${y - 8}C${x + 82} ${y + 26} ${x + 66} ${y + HW + 14} ${x - 18} ${y + HW}Z`; P(c, S, lg(c, x + 20, y - 30, x + 90, y + 40, `0 ${mix('#f2d6a0', '#e0b878', sd / 7)},0.45 #c99a58,1 #6f4a22`), '#4a2e12', 2.5); c.save(); c.clip(new Path2D(S)); for (let j = 0; j < 11; j++) { const q = j * 7 - 30; P(c, `M${x - 14 + q} ${y + HW + 6}C${x + 30 + q} ${y + HW} ${x + 40 + q} ${y} ${x + 88 + q} ${y - HW - 6}`, null, j % 3 === 0 ? '#fff0c855' : j % 3 === 1 ? '#5a381866' : '#8a5f2e66', 2.4); } c.restore(); for (let j = 0; j < 3; j++) { const fx = x + 30 + j * 24 + sd * 3, s = j % 2 ? 1 : -1; P(c, `M${fx} ${y + s * HW * 0.85}q${10 + sd} ${s * 12} ${22 + sd * 2} ${s * (16 + sd * 2)}`, null, '#e6c890bb', 1.7); } }
    const X = 960 + pull, Y = yy(X), fl = (a: number) => wave(t, 3, a); for (const [s, a0] of [[-1, 0], [1, 0.3]] as const) { const d = `M${X + s * 12} ${Y + 44}C${X + s * 30} ${Y + 110} ${X + s * (70 + 20 * fl(a0))} ${Y + 150} ${X + s * (60 + 40 * fl(a0 + 0.1))} ${Y + 236}L${X + s * (98 + 40 * fl(a0 + 0.1))} ${Y + 214}L${X + s * (122 + 40 * fl(a0 + 0.1))} ${Y + 244}C${X + s * (136 + 20 * fl(a0))} ${Y + 150} ${X + s * 80} ${Y + 90} ${X + s * 44} ${Y + 40}Z`; at(c, 14, 20, 0, 1, 1, () => P(c, d, '#0c240866')); P(c, d, lg(c, X, Y, X + s * 130, Y + 200, '0 #a81220,0.4 #f0404c,0.7 #d01f30,1 #8a0c1a')); } B(c, X - 42, Y - 64, 84, 130, 20, lg(c, 0, Y - 64, 0, Y + 66, '0 #ff7a7a,0.35 #e02a3a,1 #8a0c1a')); for (let i = 0; i < 4; i++) L(c, [[X - 34 + i * 20, Y - 58], [X - 26 + i * 20, Y + 60]], '#8a0c1a66', 4); for (const s of [-1, 1]) { const d = `M${X} ${Y - 44}C${X + s * 50} ${Y - 120} ${X + s * 150} ${Y - 130} ${X + s * (146 + 8 * fl(0.2))} ${Y - 74}C${X + s * 140} ${Y - 26} ${X + s * 50} ${Y - 10} ${X} ${Y - 44}Z`; at(c, 10, 16, 0, 1, 1, () => P(c, d, '#0c240855')); P(c, d, lg(c, X, Y - 120, X + s * 150, Y - 20, '0 #c01a2a,0.5 #ff5a62,1 #b0162a')); P(c, `M${X + s * 20} ${Y - 54}Q${X + s * 70} ${Y - 84} ${X + s * 112} ${Y - 78}`, null, '#8a0c1a88', 5); } B(c, X - 27, Y - 68, 54, 48, 14, '#e02a3a', '#8a0c1a', 3); const r = mulberry32(9); for (let i = 0; i < 20; i++) { const u = mod(r() + t * 2), x = r() * W, a = Math.sin(u * Math.PI); P(c, `M${x + 60 * u} ${Y + 70 + r() * 60 - 90 * a}l10 -4l8 8l-12 4Z`, al(i % 2 ? '#8fc45a' : '#6a4a22', a)); } full(c, lg(c, 0, 0, W, H, '0 #fff6c0 0.22,0.5 #fff6c0 0,1 #06200a 0.35')); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
