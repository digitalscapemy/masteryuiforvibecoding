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
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** ribuan jarum kecil ikut medan; berpusing menghala titik bergerak */

export const C0982NeedleCompassField: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #16306a,1 #0c1e48')); const G = 52, A = [960 + 640 * wave(t, 1), 540 + 330 * wave(t, 2)], B1 = [960 - 700 * wave(t, 1, 0.2), 540 + 340 * wave(t, 1, 0.45)]; for (const [q, k] of [[A, '#ff5a4a'], [B1, '#8fc0ff']] as [number[], string][]) E(c, q[0], q[1], 420, 420, rg(c, q[0], q[1], 420, `0 ${k} 0.3,1 ${k} 0`)); const sh = new Path2D(), rd = new Path2D(), rd2 = new Path2D(), wh = new Path2D(), wh2 = new Path2D(), cp = new Path2D(), rg1 = new Path2D(); for (let j = -1; j < 22; j++) for (let i = -1; i < 38; i++) { const x = i * G + (j % 2 ? G / 2 : 0) + 8, y = j * G + 20, d1 = [A[0] - x, A[1] - y], d2 = [x - B1[0], y - B1[1]], w1 = 1 / (d1[0] ** 2 + d1[1] ** 2 + 9000), w2 = 0.75 / (d2[0] ** 2 + d2[1] ** 2 + 9000), vx = d1[0] * w1 + d2[0] * w2 + 1e-7, vy = d1[1] * w1 + d2[1] * w2, a = Math.atan2(vy, vx), ca = Math.cos(a), sa = Math.sin(a), L0 = 23, w = 5.2, T = (g: Path2D, u: number, v: number, ox = 0, oy = 0, m = false) => g[m ? 'moveTo' : 'lineTo'](x + u * ca - v * sa + ox, y + u * sa + v * ca + oy); rg1.moveTo(x + 24, y); rg1.arc(x, y, 24, 0, TAU); T(sh, L0, 0, 3, 5, true); T(sh, 0, w, 3, 5); T(sh, -L0, 0, 3, 5); T(sh, 0, -w, 3, 5); sh.closePath(); T(rd, L0, 0, 0, 0, true); T(rd, 0, w); T(rd, 0, 0); rd.closePath(); T(rd2, L0, 0, 0, 0, true); T(rd2, 0, -w); T(rd2, 0, 0); rd2.closePath(); T(wh, -L0, 0, 0, 0, true); T(wh, 0, w); T(wh, 0, 0); wh.closePath(); T(wh2, -L0, 0, 0, 0, true); T(wh2, 0, -w); T(wh2, 0, 0); wh2.closePath(); cp.moveTo(x + 2.6, y); cp.arc(x, y, 2.6, 0, TAU); } c.strokeStyle = '#ffffff14'; c.lineWidth = 1.6; c.stroke(rg1); for (const [g, k] of [[sh, '#04102e88'], [rd, '#ff4a3c'], [rd2, '#c92a2c'], [wh, '#ffffff'], [wh2, '#b8c8e8'], [cp, '#ffd27a']] as [Path2D, string][]) { c.fillStyle = k; c.fill(g); } vig(c, 0.35, '#040c24', 1150); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
