import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Helaian berkerut terbuka jadi rata: lipatan mengembang dan mengecut. Teknik: jaring 3D. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const X3 = (p: number[], a: number, b = 0) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f4f6fa', '#e3e8f1'); G(c, 500, 200, 1000, '#ffffff', 0.9); const X = 1180, Y = 560, o = sm(os(t) * 1.1 - 0.05), N = 46, M1 = 30, cr = 1 - o; E(c, X, 960, mx(330, 640, o), 46, 0, '#8fa3c444');
  const pt = A(M1 + 1, (j) => A(N + 1, (i) => { const u = (i / N - 0.5) * 2, v = (j / M1 - 0.5) * 2, sh = mx(0.5, 1, o), a = Math.sin(u * 7 + v * 3 + 1) * 0.5 + Math.sin(u * 3 - v * 8 + 2) * 0.5 + Math.sin(u * 13 + v * 11) * 0.28, b = Math.sin(u * 6 - v * 5) * 0.5 + Math.cos(u * 11 + v * 7 + 1) * 0.35; const cu = u * 1.9 * cr, R0 = 300; const bx = mx(u * 540, Math.sin(cu) * R0 * sh * 1.5, cr), bz = mx(0, (Math.cos(cu) - 0.5) * R0 * 0.9 * Math.cos(v * 1.2), cr); const p = [bx + b * 92 * cr, v * mx(330, 250, cr) + a * 74 * cr + o * 16 * Math.sin(u * 4 - TAU * t * 2), bz + (a + b) * 120 * cr + o * 24 * Math.sin(u * 5 + v * 3 - TAU * t * 2)]; const q = X3(p, -0.5 + 0.35 * wave(t, 1), -0.5), k = 1700 / (1700 - q[2]); return [X + q[0] * k, Y + q[1] * k, q[2], a + b]; })); const qs: number[][] = []; for (let j = 0; j < M1; j++) for (let i = 0; i < N; i++) qs.push([j, i, pt[j][i][2] + pt[j + 1][i + 1][2]]); qs.sort((a, b) => a[2] - b[2]);
  for (const [j, i] of qs) { const a = pt[j][i], b = pt[j][i + 1], d = pt[j + 1][i + 1], e = pt[j + 1][i], ux = d[0] - a[0], uy = d[1] - a[1], uz = d[2] - a[2], vx = e[0] - b[0], vy = e[1] - b[1], vz = e[2] - b[2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz) || 1, s = nz < 0 ? -1 : 1, li = cl(0.35 + 0.65 * ((-0.5 * nx - 0.6 * ny + 0.62 * nz) / l) * s), red = (i + j * 2) % 23 === 0; P(c, [a, b, d, e], red ? M('#b82a3a', '#ff7a7a', li) : M('#7f93ba', '#ffffff', li), red ? '#ffffff66' : '#4a6ab055', 1.3); } GR(c, 0.03);
};

export const Z0074CrumpledCortex: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
