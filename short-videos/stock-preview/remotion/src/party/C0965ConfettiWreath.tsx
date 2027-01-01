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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** bingkai bulat kepingan bercampur; beralun mengelilingi pusat kosong */

export const C0965ConfettiWreath: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, rg(c, 960, 540, 1200, '0 #ffffff,0.7 #faf8f6,1 #ece6e2')); const KC = ['#f25a6a', '#ffb83a', '#3fb8c8', '#8a6ae0', '#5fc07a', '#ff8fb8', '#2f6fd0', '#ffd75a'], r = mulberry32(44), N = 560; for (let i = 0; i < N; i++) { const a0 = (i / N) * TAU * 7 + r() * 0.12, g = (r() + r() + r() - 1.5) / 1.5, tp = Math.floor(r() * 7), k = KC[Math.floor(r() * 8)], q = 13 + r() * 15, ro = r() * TAU, ph = Math.sin(a0 * 3 - TAU * t * 2), a = a0 + 0.05 * Math.sin(a0 * 2 - TAU * t) + 0.02 * ph, sq = 1 + 0.03 * ph + 0.022 * Math.sin(a0 * 5 + TAU * t), x = 960 + (630 + g * 190) * sq * Math.cos(a), y = 540 + (372 + g * 130) * sq * Math.sin(a), b = ro + 0.5 * Math.sin(a0 * 3 - TAU * t * 2 + r()), lf = 3 + 4 * (0.5 + 0.5 * ph), dr = (kk: string) => { if (tp === 0) E(c, 0, 0, q * 0.72, q * 0.72, kk); else if (tp === 1) P(c, star(0, 0, q * 1.15, q * 0.5), kk); else if (tp === 2) { c.fillStyle = kk; c.fillRect(-q, -q * 0.42, q * 2, q * 0.84); } else if (tp === 3) P(c, `M${-q} ${q * 0.7}H${q}L0 ${-q}Z`, kk); else if (tp === 4) P(c, arr(30, (j) => `${j ? 'L' : 'M'}${(-q * 2.1 + j * q * 0.145).toFixed(1)} ${(q * 0.5 * Math.sin(j * 0.72 + TAU * t)).toFixed(1)}`).join(''), null, kk, 6); else if (tp === 5) E(c, 0, 0, q * 0.66, q * 0.66, null, kk, 7); else P(c, `M0 ${q * 0.9}C${-q * 1.5} ${-q * 0.3} ${-q * 0.7} ${-q * 1.2} 0 ${-q * 0.4}C${q * 0.7} ${-q * 1.2} ${q * 1.5} ${-q * 0.3} 0 ${q * 0.9}Z`, kk); }; at(c, x + lf * 0.7, y + lf * 1.2, b, 1, 1, () => dr('#7a5a6a33')); at(c, x, y, b, 1, 1, () => dr(k)); if (tp < 4 && i % 3 === 0) at(c, x, y, b, 0.5, 0.5, () => dr(mix(k, '#ffffff', 0.45))); } grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
