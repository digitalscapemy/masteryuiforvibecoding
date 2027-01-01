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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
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
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** sisik separuh bulat; gelombang warna melintas */

export const C0979ScallopScales: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#0b3a40'); const R = 96, dy = R * 0.52; for (let j = -1; j < 25; j++) for (let i = -1; i < 12; i++) { const x = i * R * 2 + (j % 2 ? R : 0), y = (j - 1) * dy, w = Math.sin(TAU * (x / 1700 + y / 1300 - t * 2)), w2 = Math.sin(TAU * (x / 1100 - y / 900 + t)), v = clamp(0.5 + 0.38 * w + 0.2 * w2), k = mix(mix('#0a4a52', '#1fa39a', clamp(v * 1.5)), '#8fe0cc', clamp(v * 2 - 1.25)), gl = mix('#8a6420', '#ffe9a8', Math.pow(v, 1.6)); E(c, x, y + 7, R, R, '#04202466'); E(c, x, y, R - 1, R - 1, gl); E(c, x, y, R - 7, R - 7, rg(c, x, y, R - 7, `0 ${mix(k, '#04202a', 0.5)},0.6 ${k},1 ${mix(k, '#ffffff', 0.16)}`)); for (const q of [0.7, 0.46]) E(c, x, y, R * q, R * q, null, al(gl, 0.9), q > 0.6 ? 4 : 3); for (let a = 0; a < 7; a++) { const b = Math.PI * (0.14 + a * 0.12); L(c, [[x + R * 0.5 * Math.cos(b), y + R * 0.5 * Math.sin(b)], [x + R * 0.66 * Math.cos(b), y + R * 0.66 * Math.sin(b)]], al(gl, 0.85), 3); } E(c, x, y + R * 0.8, 5, 5, gl); } for (let i = 0; i < 46; i++) { const r = mulberry32(i + 7), x = Math.floor(r() * 21) * R, y = (Math.floor(r() * 24) - 1) * dy + R * 0.96, a = pulse(t, r(), 0.04); if (a > 0.05) { E(c, x, y, 40 * a, 40 * a, rg(c, x, y, 40 * a, '0 #fff2c0 0.7,1 #ffd97a 0')); P(c, star(x, y, 34 * a, 3, 4), '#fffbe8'); } } vig(c, 0.3, '#021a20', 1150); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
