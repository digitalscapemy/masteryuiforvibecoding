import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const R3 = (p: any, ry: number, rx = 0) => { const a = Math.cos(ry), b = Math.sin(ry), x = p[0] * a + p[2] * b, z = -p[0] * b + p[2] * a, e = Math.cos(rx), g = Math.sin(rx); return [x, p[1] * e - z * g, p[1] * g + z * e]; };
const V3 = (p: any, d: number, f: number, cx: number, cy: number) => { const k = f / Math.max(0.05, d + p[2]); return [cx + p[0] * k, cy - p[1] * k, k, p[2]]; };
const ball = (c: any, x: number, y: number, r: number, h: string, hi = 0.6) => circ(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, mix(h, '#ffffff', hi)); g.addColorStop(0.45, h); g.addColorStop(1, mix(h, '#08061a', 0.5)); return g; })());
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** rak perpustakaan berbentuk gelang mengelilingi teras cahaya; gelang rak berputar. Teknik: 3D canvas. */
const N = 64, Q = N / 4, COL = ['#e8a23c', '#c9583f', '#3f7fa8', '#d9c9a0', '#5b4a8a', '#2f9a8c', '#f0d48a'];
const BG = (c: any) => { fill(c, rad(c, 1120, 560, 1250, '#1d3a66', [0.4, '#0f2146'], '#050a1c')); grain(c, 900, '#cfe2ff', 0.7, 2.2); };
const DR = (c: any, t: number) => {
  const F: any[] = [], cx = 1150, cy = 560;
  [2.5, 3.3, 4.1, 3.3, 2.5].forEach((R, k) => {
    const dir = k % 2 ? -1 : 1, y0 = (2 - k) * 1.28 - 0.5 + 0.08 * wave(t, 1, k * 0.2);
    for (let i = 0; i < N; i++) {
      const r = mulberry32((i % Q) * 31 + k * 977 + 5), a = ((i + dir * t * Q) / N) * TAU, b = a + TAU / N;
      const P = (u: number, y: number, q = R) => V3(R3([Math.cos(u) * q, y, Math.sin(u) * q], 0, -0.42), 12, 1750, cx, cy);
      F.push([P((a + b) / 2, y0)[3], () => {
        const back = Math.sin(a) > 0.1, lit = back ? 1 : 0.5 + 0.3 * Math.abs(Math.cos(a));
        poly(c, [P(a, y0 - 0.08), P(b, y0 - 0.08), P(b, y0 + 0.92), P(a, y0 + 0.92)], back ? '#3a2416' : '#1a1020');
        for (let j = 0; j < 4; j++) { const h = 0.52 + r() * 0.3, u0 = lerp(a, b, j / 4 + 0.02), u1 = lerp(a, b, (j + 0.9) / 4), k2 = COL[(r() * COL.length) | 0]; poly(c, [P(u0, y0), P(u1, y0), P(u1, y0 + h), P(u0, y0 + h)], mix('#0c1024', k2, lit)); if (h > 0.6) line(c, [P(u0, y0 + h * 0.75), P(u1, y0 + h * 0.75)], al('#fff2c8', 0.55 * lit), 2); }
        poly(c, [P(a, y0 + 0.92), P(b, y0 + 0.92), P(b, y0 + 0.92, R + 0.22), P(a, y0 + 0.92, R + 0.22)], mix('#201428', '#b98142', lit));
        poly(c, [P(a, y0 - 0.08), P(b, y0 - 0.08), P(b, y0), P(a, y0)], mix('#201428', '#d99a50', lit));
      }]);
    }
  });
  F.push([0, () => { const g = 1 + 0.08 * wave(t, 2); glow(c, cx, cy, 460 * g, '#ffc766', 0.95); ball(c, cx, cy, 92 * g, '#ffb640', 0.9); for (let i = 0; i < 40; i++) { const r = mulberry32(i + 70), u = fr(r() + t * (1 + (i % 2))), a = r() * TAU + u * 2, d = 90 + u * 330; circ(c, cx + Math.cos(a) * d, cy - u * 360 * (r() - 0.3) + Math.sin(a) * d * 0.4, 5 * Math.sin(u * Math.PI), '#ffe9b0'); } }]);
  F.sort((a, b) => b[0] - a[0]).forEach((f) => f[1]());
};
export const Z0401OrbitLibrary: React.FC = () => <Scene bg={BG} draw={DR} />;
