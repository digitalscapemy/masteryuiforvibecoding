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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** titik halftone berubah saiz; gelombang melintas */

export const C0960HalftoneWave: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #ff3f8f,0.5 #ff5a7a,1 #ff2f9a')); const G = 34, ca = Math.cos(0.42), sa = Math.sin(0.42), D = [new Path2D(), new Path2D(), new Path2D()], f = (x: number, y: number) => { const a = Math.sin(TAU * (x / 1150 + y / 1900 - t * 2)), b = Math.sin(TAU * (x / 1700 - y / 820 + t)), e = Math.sin(TAU * (Math.hypot(x - 1300, (y - 300) * 1.2) / 900 - t * 2)); return 0.5 + 0.24 * a + 0.16 * b + 0.2 * e; }; for (let j = -34; j < 36; j++) for (let i = -12; i < 64; i++) { const u = i * G + (j % 2 ? G / 2 : 0), v = j * G * 0.866, x = u * ca - v * sa + 120, y = u * sa + v * ca + 120; if (x < -30 || x > W + 30 || y < -30 || y > H + 30) continue; const s = clamp(f(x, y)), q = G * 0.64 * Math.pow(s, 0.8); D[0].moveTo(x + q + 5, y + 6); D[0].arc(x + 5, y + 6, q, 0, TAU); D[1].moveTo(x + q, y); D[1].arc(x, y, q, 0, TAU); const w = G * 0.4 * Math.pow(clamp((s - 0.62) / 0.38), 0.9); if (w > 0.8) { D[2].moveTo(x + w, y); D[2].arc(x, y, w, 0, TAU); } } c.fillStyle = '#c01f6f'; c.fill(D[0]); c.fillStyle = lg(c, 0, 0, W, H, '0 #ffe23a,1 #ffc81f'); c.fill(D[1]); c.fillStyle = '#ffffff'; c.fill(D[2]); grain(c, 0.06);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
