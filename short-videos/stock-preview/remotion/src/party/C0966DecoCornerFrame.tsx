import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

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
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** bingkai sudut kipas geometri emas; garis memancar dari sudut */

export const C0966DecoCornerFrame: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, rg(c, 960, 540, 1150, '0 #1c1a1e,1 #08070a')); const GD = (x0: number, y0: number, x1: number, y1: number) => lg(c, x0, y0, x1, y1, '0 #8a5f1a,0.3 #ffe7a0,0.55 #d9a43a,0.8 #fff2c0,1 #9a6c20'); for (let j = 0; j < 9; j++) for (let i = 0; i < 15; i++) { const x = i * 140 - 20, y = j * 140 - 20; for (let q = 1; q < 4; q++) { c.beginPath(); c.arc(x + (j % 2) * 70, y, q * 22, Math.PI, TAU); c.strokeStyle = al('#d9a43a', 0.07 + 0.05 * Math.sin(TAU * (t * 2 - (i + j) / 8))); c.lineWidth = 2.5; c.stroke(); } } for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) { c.save(); c.translate(sx > 0 ? 0 : W, sy > 0 ? 0 : H); c.scale(sx, sy); const g = GD(0, 0, 620, 420); P(c, 'M0 0H560A560 400 0 0 1 0 400Z', '#0c0b0e'); const n = 17; for (let i = 0; i <= n; i++) { const a = (i / n) * (Math.PI / 2), w = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - i / n)), l = (i % 2 ? 0.74 : 0.92) + 0.1 * w, ex = 560 * Math.cos(a), ey = 400 * Math.sin(a); L(c, [[ex * 0.3, ey * 0.3], [ex * l, ey * l]], g as unknown as string, i % 2 ? 4 : 7); E(c, ex * (l + 0.035), ey * (l + 0.035), i % 2 ? 5 : 8, i % 2 ? 5 : 8, g); const sp = pulse(t * 1, mod(i / n * 0.5 + 0.1), 0.04) + pulse(t, mod(i / n * 0.5 + 0.6), 0.04); if (sp > 0.05) { E(c, ex * l, ey * l, 34 * sp, 34 * sp, rg(c, ex * l, ey * l, 34 * sp, '0 #fff0b0 0.8,1 #ffd25a 0')); P(c, star(ex * l, ey * l, 32 * sp, 3, 4), '#fffbe6'); } } for (const [q, w] of [[0.3, 9], [0.25, 3.5], [0.18, 6]]) { c.beginPath(); c.ellipse(0, 0, 560 * q, 400 * q, 0, 0, Math.PI / 2); c.strokeStyle = g; c.lineWidth = w; c.stroke(); } P(c, `M0 0H${560 * 0.13}A${560 * 0.13} ${400 * 0.13} 0 0 1 0 ${400 * 0.13}Z`, g); c.restore(); } for (const s of [0, 1]) { const y = s ? H - 42 : 42, d = s ? -1 : 1, g = GD(600, 0, 1320, 0); for (const [o, w] of [[0, 7], [16, 3]]) L(c, [[640 + o, y + d * o], [900, y + d * o], [960, y + d * (o + 40)], [1020, y + d * o], [1280 - o, y + d * o]], g as unknown as string, w); P(c, `M960 ${y - d * 16}L984 ${y + d * 8}L960 ${y + d * 32}L936 ${y + d * 8}Z`, g); const x = s ? W - 42 : 42, e = s ? -1 : 1, g2 = GD(0, 430, 0, 650); for (const [o, w] of [[0, 7], [16, 3]]) L(c, [[x + e * o, 440 + o], [x + e * o, 500], [x + e * (o + 36), 540], [x + e * o, 580], [x + e * o, 640 - o]], g2 as unknown as string, w); P(c, `M${x - e * 14} 540L${x + e * 8} 518L${x + e * 30} 540L${x + e * 8} 562Z`, g2); } for (let i = 0; i < 70; i++) { const r = mulberry32(i + 2), u = mod(r() + t), x = r() * W, y = H - u * H, a = Math.sin(u * Math.PI) * (0.15 + 0.85 * pulse(t, r(), 0.08)) * 0.8; E(c, x, y, 2.4, 2.4, al('#ffe08a', a)); } grain(c, 0.055);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
