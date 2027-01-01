import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#062a22'; c.fillRect(0, 0, W, H); const s = 150, h = s * 0.866, F = [['#0d5a44', '#e9c46a'], ['#137a58', '#fdf6e3'], ['#1f9a6c', '#c8323f'], ['#0a4436', '#f2d88e']];
  for (let j = -1; j < H / h + 1; j++) for (let i = -1; i < (W / s) * 2 + 2; i++) { const up = mod(i + j, 2) === 0, x = (i * s) / 2, y = j * h, cx = x + s / 2, cy = y + h * (up ? 0.667 : 0.333), d = Math.hypot(cx - 960, cy - 540) / 1100, p = mod(t * 2 - d + 0.03 * Math.sin(i * 2.1 + j)), k = p < 0.2 ? ss(0, 0.2, p) : p < 0.5 ? 1 : p < 0.7 ? 1 - ss(0.5, 0.7, p) : 0, a = Math.cos(Math.PI * k), f = F[mod(i * 3 + j * 5, 4)], col = a >= 0 ? f[0] : f[1], axis = mod(i + 2 * j, 3), V = up ? [[x, y + h], [x + s, y + h], [x + s / 2, y]] : [[x, y], [x + s, y], [x + s / 2, y + h]], A = V[axis], B = V[(axis + 1) % 3], C = V[(axis + 2) % 3], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], m = Math.max(0.02, Math.abs(a)), cen = [lerp(M[0], C[0], 0.5), lerp(M[1], C[1], 0.5)], T2 = (q: number[], z: number) => { const ux = B[0] - A[0], uy = B[1] - A[1], l = s, nx = -uy / l, ny = ux / l, dd = (q[0] - cen[0]) * nx + (q[1] - cen[1]) * ny; return [q[0] - nx * dd * (1 - m) + z, q[1] - ny * dd * (1 - m) + z * 1.4]; }, lift = 1 - m; const tri = (z: number, fill: any, g: number) => { c.fillStyle = fill; c.beginPath(); [A, B, C].forEach((q, n) => { const e = T2([lerp(q[0], cx, g), lerp(q[1], cy, g)], z); n ? c.lineTo(e[0], e[1]) : c.moveTo(e[0], e[1]); }); c.closePath(); c.fill(); }; tri(6 + lift * 16, 'rgba(0,15,12,0.4)', 0.03); const li = 0.5 + 0.5 * Math.cos(axis * 2.1 + (up ? 0 : 1.2)); tri(0, lin(c, x, y, x + s, y + h, [[0, mix(mix(col, '#ffffff', 0.1 + li * 0.16), '#02140f', lift * 0.4)], [1, mix(mix(col, '#02140f', 0.2), '#02140f', lift * 0.4)]]), 0.03); }
  c.fillStyle = rad(c, 960, 540, 1180, [[0, 'rgba(255,255,255,0.06)'], [0.6, 'rgba(0,0,0,0)'], [1, 'rgba(0,10,8,0.5)']]); c.fillRect(0, 0, W, H);
};
export const X0468TriangleFlip: React.FC = () => <Cv d={draw} />;
