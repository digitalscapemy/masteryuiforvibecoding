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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** bentuk minimal memancar dari titik; bulatan, garis, segi tiga memancar */

export const C0996ShapeFirecracker: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#fff3e2'); const KS = ['#ffc02e', '#2f6fe0', '#ff6a55', '#1f2f5a', '#5fc4c0'], bu = (X: number, Y: number, R: number, p: number, sd: number, n: number, a0: number, a1: number) => { const u = mod(t * 3 + p), r = mulberry32(sd), eo = (v: number) => 1 - Math.pow(1 - clamp(v), 4); const rr = eo(u / 0.5); if (u < 0.62) { E(c, X, Y, R * 0.42 * rr, R * 0.42 * rr, null, KS[sd % 3], Math.max(0.1, R * 0.15 * (1 - clamp(u / 0.55)))); E(c, X, Y, R * 0.66 * eo(u / 0.6), R * 0.66 * eo(u / 0.6), null, KS[(sd + 1) % 3], Math.max(0.1, R * 0.05 * (1 - clamp(u / 0.6)))); } for (let i = 0; i < n; i++) { const a = lerp(a0, a1, (i + 0.5) / n) + (r() - 0.5) * 0.12, tp = i % 4, dl = r() * 0.06, v = clamp((u - dl) / (0.9 - dl)), d = R * (0.35 + r() * 0.85) * eo(v), s = (20 + r() * 24) * (R / 500) * sm(0, 0.12, v) * (1 - sm(0.62, 1, v)), x = X + d * Math.cos(a), y = Y + d * Math.sin(a) + 50 * v * v, k = KS[Math.floor(r() * 5)], ro = a + v * (r() > 0.5 ? 2.6 : -2.6); if (s < 0.5) continue; if (tp === 0) E(c, x, y, s, s, k); else if (tp === 1) at(c, x, y, ro, 1, 1, () => P(c, `M0 ${-s * 1.2}L${s * 1.1} ${s * 0.8}H${-s * 1.1}Z`, k)); else if (tp === 2) at(c, x, y, a, 1, 1, () => B(c, -s * 2, -s * 0.28, s * 4, s * 0.56, s * 0.28, k)); else if (i % 8 === 3) E(c, x, y, s, s, null, k, s * 0.5); else at(c, x, y, ro, 1, 1, () => P(c, `M${-s * 1.5} 0Q${-s} ${-s} ${-s * 0.5} 0T${s * 0.5} 0T${s * 1.5} 0`, null, k, s * 0.42)); } for (let i = 0; i < 18; i++) { const a = lerp(a0, a1, (i + 0.5) / 18), q0 = eo(u / 0.55) * R * 0.95, q1 = eo((u - 0.1) / 0.5) * R * 0.95; if (u < 0.6 && q0 - q1 > 4) L(c, [[X + q1 * Math.cos(a), Y + q1 * Math.sin(a)], [X + q0 * Math.cos(a), Y + q0 * Math.sin(a)]], KS[(i + sd) % 5], 9 * (R / 500)); } }; for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) E(c, i * 126 + 15, j * 126 + 30, 3.5, 3.5, '#f0d9b8'); bu(1400, 760, 760, 0.3, 4, 64, 0, TAU); bu(800, 880, 330, 0.72, 8, 26, 0, TAU); bu(1700, 270, 330, 0.97, 12, 26, 0, TAU); bu(1180, 420, 230, 0.55, 3, 18, 0, TAU); grain(c, 0.055);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
