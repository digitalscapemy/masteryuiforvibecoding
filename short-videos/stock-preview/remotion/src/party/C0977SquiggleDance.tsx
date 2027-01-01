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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** garis keriting tebal; menggeliang bergerak */

export const C0977SquiggleDance: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#d9c6f5'); const KS = ['#1f8a5a', '#ff7a2f', '#f7efdd', '#7a4fd0', '#1f8a5a', '#ff7a2f', '#3a1f5a', '#ffc23e'], S = [[180, 190, 0.3, 430, 62], [650, 130, -0.2, 360, 50], [1120, 220, 0.5, 440, 66], [1620, 170, -0.35, 460, 56], [370, 560, -0.5, 420, 58], [880, 560, 0.15, 480, 70], [1400, 570, -0.15, 430, 60], [1830, 590, 1.1, 360, 52], [120, 910, 0.75, 380, 54], [610, 930, 0.1, 460, 64], [1120, 930, -0.4, 430, 56], [1640, 920, 0.35, 470, 66]]; const sq = (i: number): number[][] => { const [x, y, a, l, w] = S[i], n = 60, cy = 1.9 + (i % 3) * 0.5, am = 52 + (i % 2) * 20 + 10 * wave(t, 2, i * 0.2), rt = a + 0.1 * wave(t, 1, i * 0.17); void w; return arr(n + 1, (j) => { const v = j / n - 0.5, e = Math.sin(TAU * (v * cy - t * (i % 2 ? 2 : -2) + i * 0.3)) * am * Math.pow(Math.cos(v * Math.PI * 0.72), 0.4), s = v * l; return [x + s * Math.cos(rt) - e * Math.sin(rt) + 14 * wave(t, 1, i * 0.31), y + s * Math.sin(rt) + e * Math.cos(rt) + 12 * wave(t, 1, i * 0.43)]; }); }; for (let i = 0; i < 46; i++) { const r = mulberry32(i + 5), x = r() * W, y = r() * H; if (i % 3) E(c, x, y, 9, 9, '#b79be6'); else at(c, x, y, r() * 3 + 0.4 * wave(t, 1, r()), 1, 1, () => P(c, 'M-15 0H15M0 -15V15', null, '#b79be6', 8)); } S.forEach((s, i) => { const p = sq(i), k = KS[i % 8], w = s[4]; L(c, p.map((q) => [q[0] + 10, q[1] + 15]), '#8a66c855', w); L(c, p, k, w); if (i % 4 === 1) { c.setLineDash([2, 34]); L(c, p, '#fff6e6', 13); c.setLineDash([]); } else if (i % 4 === 2) { c.setLineDash([26, 26]); L(c, p, al(mix(k, '#3a1f5a', 0.35), 0.9), 7); c.setLineDash([]); } else if (i % 4 === 3) L(c, p, mix(k, '#ffffff', 0.35), 8); }); grain(c, 0.09);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
