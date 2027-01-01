import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };

const draw = (c: CanvasRenderingContext2D, t: number) => {
  const nx = 640, ny = 360, im = c.createImageData(nx, ny), a = TAU * t, P = [[10, 62, 48], [18, 104, 76], [236, 214, 170], [176, 24, 42], [110, 10, 30], [224, 176, 84], [250, 240, 220], [14, 44, 40]], n = P.length, C = [[420, 300, 1, 240], [1380, 260, -1, 280], [960, 760, 1, 300], [180, 860, -1, 220], [1720, 840, 1, 240]];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { let x = (i + 0.5) * 3, y = (j + 0.5) * 3; for (let k = 0; k < 5; k++) { const [cx, cy, s, R] = C[k], dx = x - cx - Math.cos(a + k) * 40, dy = y - cy - Math.sin(a + k * 2) * 40, d = Math.sqrt(dx * dx + dy * dy), q = s * (3.1 + 0.5 * Math.sin(a + k * 1.7)) * Math.exp(-d / R), co = Math.cos(q), si = Math.sin(q); x = cx + dx * co - dy * si; y = cy + dx * si + dy * co; } const u = x * 0.0058 + 0.5 * Math.sin(y * 0.0072 + 1.1 * Math.sin(x * 0.004 + a)) + 0.16 * Math.sin(y * 0.021 + a + x * 0.006), w = mod(u * 1.35 + t, 1) * n, m = Math.floor(w), f = w - m, e = f < 0.9 ? 0 : (f - 0.9) / 0.1, A = P[m % n], B = P[(m + 1) % n], v = 0.93 + 0.1 * Math.sin(x * 0.05 + y * 0.03) * 0.4 + 0.1 * (0.5 - Math.abs(f - 0.5)), line = f > 0.95 || f < 0.03 ? 0.8 : 1, o = (j * nx + i) * 4; im.data[o] = lerp(A[0], B[0], e) * v * line; im.data[o + 1] = lerp(A[1], B[1], e) * v * line; im.data[o + 2] = lerp(A[2], B[2], e) * v * line; im.data[o + 3] = 255; }
  const f = document.createElement('canvas'); f.width = nx; f.height = ny; f.getContext('2d')!.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(f, 0, 0, W, H);
  c.globalCompositeOperation = 'lighter'; rng(8, 120, (r, i) => { const x = r() * W + wave(t, 1, r()) * 30, y = r() * H + wave(t, 1, r()) * 30, k = Math.max(0, wave(t, 1 + (i % 4), r())) ** 3, s = 3 + r() * 9; if (k > 0.05) dot(c, x, y, s * 2 * k, rad(c, x, y, s * 2 * k, [[0, 'rgba(255,236,180,0.9)'], [0.3, 'rgba(255,214,130,0.4)'], [1, 'rgba(255,200,90,0)']])); }); c.globalCompositeOperation = 'source-over'; c.fillStyle = rad(c, 960, 540, 1180, [[0.5, 'rgba(0,0,0,0)'], [1, 'rgba(6,10,8,0.42)']]); c.fillRect(0, 0, W, H);
};
export const X0496MarbledInk: React.FC = () => <Cv d={draw} />;
