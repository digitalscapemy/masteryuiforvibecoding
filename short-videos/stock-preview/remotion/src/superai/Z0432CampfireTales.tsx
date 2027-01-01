import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** asap unggun membentuk kapal, istana dan paus; asap naik, api menari. Teknik: gouache. */
const SP = ['#e8b48a', '#c98fa0', '#8f86c0'];
const ship = 'M-130 30 Q-100 84 -60 86 L70 86 Q112 80 134 24 L20 34 L20 20 L96 14 Q84 -70 14 -120 L14 34 L2 34 L2 -96 Q-70 -60 -84 14 L0 20 L0 34Z', cas = 'M-130 90 L-130 -20 L-144 -20 L-144 -52 L-124 -52 L-124 -38 L-108 -38 L-108 -52 L-88 -52 L-88 -38 L-72 -38 L-72 -20 L-50 -20 L-50 -70 L-60 -70 L0 -150 L60 -70 L50 -70 L50 -20 L72 -20 L72 -38 L88 -38 L88 -52 L108 -52 L108 -38 L124 -38 L124 -52 L144 -52 L144 -20 L130 -20 L130 90 L26 90 L26 40 Q0 10 -26 40 L-26 90Z', wh = 'M-160 0 Q-120 -76 0 -76 Q96 -74 130 0 Q150 -10 176 -54 Q186 -20 212 -30 Q196 24 140 34 Q90 74 -30 74 Q-130 70 -160 0Z', bird = 'M0 20 Q-60 -60 -180 -70 Q-120 -30 -90 10 Q-50 50 0 56 Q50 50 90 10 Q120 -30 180 -70 Q60 -60 0 20Z';
const BG = (c: any) => {
  fill(c, lin(c, 0, 0, 0, H, '#151233', [0.6, '#2c2456'], '#4a2f4c')); const r = mulberry32(4); for (let i = 0; i < 230; i++) circ(c, r() * W, r() * 700, 1 + r() * 2.4, al('#fff0d0', 0.2 + r() * 0.7)); for (let i = 0; i < 60; i++) ell(c, r() * W, r() * 600, 120 + r() * 200, 14 + r() * 24, -0.1, al(['#3a2f6c', '#241d4a', '#56386a'][i % 3], 0.16));
  for (let l = 0; l < 3; l++) for (let i = 0; i < 26; i++) { const x = i * 80 + r() * 50 - 40, h = 260 + r() * 210 - l * 50, y = 800 + l * 40, k = ['#231d48', '#1a1638', '#120f28'][l]; if (l === 2 && x > 520 && x < 1380) continue; for (let q = 0; q < 5; q++) { const w = 24 + q * 17; poly(c, [[x - w, y - h + q * h * 0.2 + h * 0.26], [x, y - h + q * h * 0.17], [x + w, y - h + q * h * 0.2 + h * 0.26]], k); } c.fillStyle = k; c.fillRect(x - 6, y - 40, 12, 70); }
  c.fillStyle = '#1c1228'; c.fillRect(0, 820, W, 260); c.fillStyle = rad(c, 960, 900, 720, al('#f08a3a', 0.55), al('#c0502a', 0.2), al('#c0502a', 0)); c.beginPath(); c.ellipse(960, 930, 760, 150, 0, 0, TAU); c.fill(); for (let i = 0; i < 120; i++) { const x = 960 + (r() - 0.5) * 1300, y = 850 + r() * 210; ell(c, x, y, 20 + r() * 60, 3 + r() * 5, 0, al(['#e0783a', '#7a3a3a', '#3a2036'][i % 3], 0.2)); }
};
const DR = (c: any, t: number) => {
  const shp = [[ship, 560, 250, 0], [cas, 980, 190, 0.25], [wh, 1380, 270, 0.5], [bird, 860, 350, 0.75]] as any[];
  // asap: gumpalan naik, kemudian membentuk cerita
  for (let i = 0; i < 46; i++) { const r = mulberry32(i + 7), u = fr(t * 2 + r()), x = 960 + Math.sin(u * 5 + i + TAU * t) * (20 + 190 * u) + (r() - 0.5) * 200 * u, y = 800 - u * 560; circ(c, x, y, 16 + 56 * u, al(SP[i % 3], 0.17 * Math.sin(u * Math.PI))); }
  shp.forEach(([d, x, y, ph], k) => { const g = pulse(t, ph, 0.13), s = 0.8 + 0.35 * g; if (g < 0.02) return; const yy = y + (1 - g) * 90 + 10 * wave(t, 2, ph); for (let q = 0; q < 5; q++) at(c, x + Math.sin(q * 2 + TAU * t * 2) * 10 * (1.3 - g), yy + Math.cos(q * 3 + TAU * t) * 8 * (1.3 - g), 0.04 * wave(t, 1, ph), s * (1 + q * 0.035), () => path(c, d, al(['#ffe0b8', '#f0b890', '#c98fa0', '#8f86c0', '#fff0d8'][q], 0.2 * g + (q === 0 ? 0.35 * g : 0)))); for (let q = 0; q < 12; q++) { const a = q * 0.52 + TAU * t; circ(c, x + Math.cos(a) * 190 * s, yy + Math.sin(a * 2) * 90, 4 * g, al('#ffd890', g)); } });
  glow(c, 960, 830, 430, '#ff9a3a', 0.6 + 0.07 * wave(t, 7));
  for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; ell(c, 960 + Math.cos(a) * 190, 925 + Math.sin(a) * 34, 36, 24, 0, Math.sin(a) > 0 ? '#5a4a5a' : '#3a2c40'); }
  for (const [a, x] of [[0.24, -20], [-0.24, 20], [0.05, 0]]) at(c, 960 + x, 905, a, 1, () => { rr(c, -150, -18, 300, 36, 18, '#5a2f22'); circ(c, 150, 0, 17, '#c98a5a'); circ(c, 150, 0, 9, '#8a5030'); });
  [['#e0482a', 1, 150], ['#f58a2e', 0.76, 118], ['#ffc64a', 0.52, 84], ['#fff0b0', 0.28, 50]].forEach(([h, s, w]: any, k) => { const p: any[] = [[960 - w, 896]]; for (let i = 0; i <= 10; i++) { const u = i / 10, e = Math.sin(u * Math.PI), f = 1 + 0.24 * Math.sin(TAU * (t * (6 + (i % 3)) + i * 0.37 + k * 0.2)); p.push([960 - w + u * w * 2 + 12 * Math.sin(TAU * t * 5 + i), 896 - e * (i % 2 ? 340 : 230) * s * f]); } p.push([960 + w, 896]); smooth(c, p, h); });
  for (let i = 0; i < 34; i++) { const r = mulberry32(i + 33), u = fr(t * 3 + r()); circ(c, 960 + (r() - 0.5) * 220 + Math.sin(u * 7 + i) * 60 * u, 800 - u * (300 + r() * 300), 4 * (1 - u), '#ffd070'); }
};
export const Z0432CampfireTales: React.FC = () => <Scene bg={BG} draw={DR} />;
