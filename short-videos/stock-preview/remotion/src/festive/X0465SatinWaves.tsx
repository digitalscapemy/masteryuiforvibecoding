import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  const nx = 384, ny = 216, im = c.createImageData(nx, ny), h = (x: number, y: number) => { const a = x * 1.9 + y * 3.1, b = x * 3.3 - y * 1.7; return 0.55 * Math.sin(a * 2.2 + 1.3 * Math.sin(b * 1.1 + TAU * t) - TAU * t) + 0.3 * Math.sin(b * 2.1 + 1.6 * Math.sin(a * 0.9 - TAU * t) + TAU * t) + 0.16 * Math.sin(a * 5 + b * 1.4 + 2 * Math.sin(b + TAU * t) - TAU * 2 * t); };
  const ramp: [number, number[]][] = [[0, [46, 2, 12]], [0.3, [122, 8, 24]], [0.52, [190, 20, 38]], [0.72, [226, 52, 62]], [0.88, [255, 140, 138]], [1, [255, 226, 218]]]; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = (i / nx) * 1.78, y = j / ny, e = 0.006, dx = (h(x + e, y) - h(x - e, y)) / (2 * e), dy = (h(x, y + e) - h(x, y - e)) / (2 * e), l = 1 / Math.hypot(dx * 0.085, dy * 0.085, 1), d = clamp((-dx * 0.085 * 0.5 - dy * 0.085 * 0.62 + 0.6) * l), sp = Math.pow(clamp((-dx * 0.085 * 0.42 - dy * 0.085 * 0.5 + 0.76) * l), 14), v = clamp(0.02 + d * 0.8 + sp * 0.34); let q = 0; while (q < ramp.length - 2 && v > ramp[q + 1][0]) q++; const k = clamp((v - ramp[q][0]) / (ramp[q + 1][0] - ramp[q][0])), o = (j * nx + i) * 4; for (let m = 0; m < 3; m++) im.data[o + m] = lerp(ramp[q][1][m], ramp[q + 1][1][m], k); im.data[o + 3] = 255; }
  const f = document.createElement('canvas'); f.width = nx; f.height = ny; f.getContext('2d')!.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; const g = document.createElement('canvas'); g.width = 960; g.height = 540; const gc = g.getContext('2d')!; gc.imageSmoothingQuality = 'high'; gc.drawImage(f, 0, 0, 960, 540); c.drawImage(g, -8, -8, W + 16, H + 16);
  rng(5, 46, (r, i) => { const x = r() * W, y = r() * H, k = Math.max(0, wave(t, 1 + (i % 4), r())) ** 3, s = 8 + r() * 14; if (k > 0.05) { c.fillStyle = rgba('#fff3d6', k * 0.9); c.fill(new Path2D(star(x, y, s * k, 4, 0.14))); dot(c, x, y, s * 1.6 * k, rad(c, x, y, s * 1.6 * k, [[0, rgba('#fff0cc', 0.5 * k)], [1, 'rgba(255,240,200,0)']])); } });
};
export const X0465SatinWaves: React.FC = () => <Cv d={draw} />;
