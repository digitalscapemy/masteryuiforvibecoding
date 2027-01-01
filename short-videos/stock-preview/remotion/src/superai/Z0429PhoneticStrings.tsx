import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const ball = (c: any, x: number, y: number, r: number, h: string, hi = 0.6) => circ(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, mix(h, '#ffffff', hi)); g.addColorStop(0.45, h); g.addColorStop(1, mix(h, '#08061a', 0.5)); return g; })());
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** gelombang bunyi dibina daripada benang dan paku; benang menggelombang. Teknik: seni benang. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, 0, '#6b4630', '#7d5439', '#5d3b28')); const r = mulberry32(4); for (let p = 0; p < 6; p++) { const y0 = p * 180; c.fillStyle = al(p % 2 ? '#000000' : '#ffffff', 0.05); c.fillRect(0, y0, W, 180); for (let i = 0; i < 34; i++) { const y = y0 + r() * 180; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(600, y + r() * 24 - 12, 1300, y + r() * 24 - 12, W, y); paint(c, null, al(r() > 0.5 ? '#3a2214' : '#a87850', 0.22), 1 + r() * 2); } line(c, [[0, y0], [W, y0]], '#38200f', 4); } c.fillStyle = rad(c, 960, 480, 1150, al('#000000', 0), al('#1a0c04', 0.65)); c.fillRect(0, 0, W, H); };
const DR = (c: any, t: number) => {
  const N = 72, T: any[] = [], B: any[] = []; for (let i = 0; i < N; i++) { const u = i / (N - 1), x = 150 + u * 1620, e = Math.sin(u * Math.PI) ** 0.7, a = 0.5 + 0.5 * Math.sin(TAU * (u * 3 - t)), b = 0.5 + 0.5 * Math.sin(TAU * (u * 5 + t * 2) + 1), h = 30 + e * (80 + 190 * a * (0.55 + 0.45 * b)); T.push([x, 430 - h]); B.push([x, 430 + h]); }
  const pal = ['#ff9a5a', '#ff5f8a', '#8f7bff', '#3fc7e8', '#7ff0c8'], col = (u: number) => { const q = clamp(u) * 3.999, k = Math.floor(q); return mix(pal[k], pal[k + 1], q - k); };
  const skip = [7, 13, 21]; skip.forEach((s, m) => { for (let i = 0; i + s < N; i++) { const A = m % 2 ? B[i] : T[i], D = m % 2 ? T[i + s] : B[i + s]; line(c, [[A[0] + 5, A[1] + 9], [D[0] + 5, D[1] + 9]], 'rgba(20,8,2,0.16)', 2.4); line(c, [A, D], al(col((i + s / 2) / N), 0.9 - m * 0.18), 2.1); } });
  line(c, T, al('#fff2dc', 0.9), 2.5); line(c, B, al('#fff2dc', 0.9), 2.5);
  for (const P of [T, B]) P.forEach((p) => { ell(c, p[0] + 5, p[1] + 7, 7, 5, 0.6, 'rgba(15,6,0,0.45)'); ball(c, p[0], p[1], 6.5, '#d9b25f', 0.9); });
};
export const Z0429PhoneticStrings: React.FC = () => <Scene bg={BG} draw={DR} />;
