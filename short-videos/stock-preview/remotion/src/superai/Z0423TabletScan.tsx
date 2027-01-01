import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** papan batu berukir corak diimbas cahaya; garis cahaya menyapu, ukiran menyala. Teknik: ukiran batu timbul. */
const GL = (k: number) => [() => [[-1, 1], [-1, -1], [1, -1], [1, 0], [0, 0], [0, 1]], () => star(0, 0, 4, 1.1, 0.4), () => ngon(0, 0, 3, 1.1, -Math.PI / 2), () => ngon(0, 0, 24, 0.95), () => [[-1, -0.4], [0, -1], [1, -0.4], [0.5, 1], [-0.5, 1]], () => [[-1, -1], [1, 1], [1, -1], [-1, 1]]][k % 6]();
const tab = (c: any) => { c.beginPath(); c.moveTo(980, 1000); c.lineTo(960, 260); c.quadraticCurveTo(980, 90, 1300, 84); c.quadraticCurveTo(1630, 90, 1650, 250); c.lineTo(1668, 1000); c.closePath(); };
const each = (f: (x: number, y: number, k: number, s: number) => void) => { for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { const r = mulberry32(j * 11 + i * 3 + 5); f(1060 + i * 100 + (r() - 0.5) * 8, 250 + j * 104, (i * 5 + j * 7 + ((i * j) % 3)) % 6, 29 + r() * 5); } };
const BG = (c: any) => {
  fill(c, rad(c, 1300, 520, 1300, '#3a342e', [0.5, '#211d1b'], '#0c0a0b')); const r = mulberry32(3); for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H, s = 60 + r() * 220; smooth(c, ngon(x, y, 7, s, r() * 6).map((p) => [p[0] + (r() - 0.5) * s * 0.5, p[1] + (r() - 0.5) * s * 0.5]), al(r() > 0.5 ? '#4a4238' : '#0c0a0b', 0.16)); }
  drop(c, 0.8, 50, 24, 26); tab(c); paint(c, lin(c, 960, 84, 1668, 1000, '#d9bd90', [0.5, '#b8966a'], '#7d6144')); undrop(c);
  clip(c, () => tab(c), () => { for (let i = 0; i < 1500; i++) { const x = 940 + r() * 740, y = 70 + r() * 940; ell(c, x, y, 1 + r() * 4, 1 + r() * 2, r() * 3, al(r() > 0.5 ? '#6a4f34' : '#f2dcb4', 0.28)); } for (let i = 0; i < 9; i++) { let x = 950 + r() * 720, y = 80 + r() * 900; const p = [[x, y]]; for (let k = 0; k < 9; k++) { x += (r() - 0.5) * 60; y += r() * 40; p.push([x, y]); } line(c, p, al('#4a3420', 0.45), 2); } });
  each((x, y, k, s) => { const p = GL(k).map((q) => [x + q[0] * s, y + q[1] * s]); poly(c, p.map((q) => [q[0] + 3, q[1] + 4]), null, al('#fbe6bd', 0.75), 9); poly(c, p, '#8a6a46', '#4f381f', 9); }); tab(c); paint(c, null, al('#fbe6bd', 0.4), 4);
  rr(c, 900, 996, 830, 90, 10, lin(c, 0, 996, 0, 1080, '#6a543f', '#2f2620'));
};
const DR = (c: any, t: number) => {
  const sy = 60 + 960 * (0.5 - 0.5 * Math.cos(TAU * t)), v = Math.sin(TAU * t), pass = (y: number) => { const p = Math.acos(clamp(1 - (2 * (y - 60)) / 960, -1, 1)) / TAU; return Math.min(1, Math.exp(-fr(t - p) / 0.13) * ss(0, 0.015, fr(t - p)) + Math.exp(-fr(t + p) / 0.13) * ss(0, 0.015, fr(t + p))); };
  each((x, y, k, s) => { const g = pass(y); if (g > 0.03) { poly(c, GL(k).map((q) => [x + q[0] * s, y + q[1] * s]), al('#36e6ff', 0.25 * g), al('#58f0ff', g), 7); if (g > 0.5) poly(c, GL(k).map((q) => [x + q[0] * s, y + q[1] * s]), null, al('#e8fdff', g), 2.5); } });
  clip(c, () => tab(c), () => { c.fillStyle = lin(c, 0, sy - v * 190, 0, sy, al('#36e6ff', 0), al('#36e6ff', 0.34)); c.fillRect(940, Math.min(sy, sy - v * 190), 740, Math.abs(v) * 190); c.fillStyle = '#d6fbff'; c.fillRect(940, sy - 3, 740, 6); c.fillStyle = al('#36e6ff', 0.5); c.fillRect(940, sy - 11, 740, 22); });
  // pengimbas pada rel
  for (const x of [900, 1712]) { rr(c, x, 40, 20, 970, 8, '#1b2026'); rr(c, x + 6, 50, 4, 950, 2, '#3a4650'); } rr(c, 872, sy - 34, 76, 68, 12, '#2b343c', '#58f0ff', 2); rr(c, 1684, sy - 34, 76, 68, 12, '#2b343c', '#58f0ff', 2); circ(c, 910, sy, 12, '#8ff6ff'); circ(c, 1722, sy, 12, '#8ff6ff'); glow(c, 910, sy, 90, '#36e6ff', 0.8); glow(c, 1722, sy, 90, '#36e6ff', 0.8);
  // data terangkat ke kiri
  each((x, y, k, s) => { const q = fr(t + y * 0.01371 + x * 0.00713), e = ss(0, 1, q); at(c, lerp(880, 120 + ((Math.round(x + y) * 97) % 560), e), y + 40 * Math.sin(q * 5 + k), q * 2, 0.55 * Math.sin(q * Math.PI), () => poly(c, GL(k).map((m) => [m[0] * s, m[1] * s]), null, al('#58f0ff', 0.75 * Math.sin(q * Math.PI)), 5)); });
  for (let i = 0; i < 40; i++) { const r = mulberry32(i + 9), u = fr(t + r()); circ(c, 980 + r() * 700, 1000 - u * 900, 1.5 + r() * 2.5, al('#ffe6bb', 0.7 * Math.sin(u * Math.PI))); }
};
export const Z0423TabletScan: React.FC = () => <Scene bg={BG} draw={DR} />;
