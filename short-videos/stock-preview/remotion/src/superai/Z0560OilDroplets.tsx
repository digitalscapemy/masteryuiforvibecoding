import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** titisan minyak bertukar warna sesama jiran; titisan bergerak dan berdenyut. Teknik: organik makro. */
const DP = Array.from({length: 58}, (_, i) => { const r = mulberry32(i * 3 + 7), R = i < 9 ? 120 + r() * 60 : i < 26 ? 50 + r() * 44 : 14 + r() * 26; return {x: r() * W, y: r() * H, R, p: r(), q: r(), k: 1 + Math.floor(r() * 2), ph: Math.floor(r() * 3)}; }); (() => { for (let n = 0; n < 240; n++) for (let i = 0; i < DP.length; i++) for (let j = i + 1; j < DP.length; j++) { const a = DP[i], b = DP[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, m = a.R + b.R + 16 - d; if (m > 0) { const wa = b.R / (a.R + b.R), wb = 1 - wa; a.x -= (dx / d) * m * wa * 0.5; a.y -= (dy / d) * m * wa * 0.5; b.x += (dx / d) * m * wb * 0.5; b.y += (dy / d) * m * wb * 0.5; } } })();
const PK = ['#12b8b0', '#f0b030', '#e02f8a'], pal3 = (v: number) => { const q = fr(v) * 3, k = Math.floor(q); return mix(PK[k], PK[(k + 1) % 3], ss(0.25, 0.75, q - k)); };
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#0a5a6a', [0.35, '#0f7a80'], [0.65, '#5a2a6a'], '#8a2a5a')); for (let i = 0; i < 40; i++) { const r = mulberry32(i + 3); const x = r() * W, y = r() * H; c.fillStyle = rad(c, x, y, 330, al(PK[i % 3], 0.2), al('#000000', 0)); c.fillRect(x - 330, y - 330, 660, 660); } };
const DR = (c: any, t: number) => {
  DP.forEach((d, i) => { const x = d.x + 11 * Math.sin(TAU * (t * d.k + d.p)), y = d.y + 11 * Math.cos(TAU * (t * d.k + d.q)), g = Math.max(pulse(t * 2, fr(Math.hypot(d.x - 960, d.y - 540) / 1300), 0.07), 0), R = d.R * (1 + 0.05 * g + 0.012 * wave(t, 3, d.p)), v = t - Math.hypot(d.x - 400, d.y - 800) / 2600 + 0.06 * (i % 2), K = pal3(v), K2 = pal3(v + 0.18), N = 26, B = Array.from({length: N}, (_, m) => { const a = (m / N) * TAU, r = R * (1 + 0.025 * Math.sin(a * 3 + TAU * t * 2 + i) + 0.018 * Math.sin(a * 2 - TAU * t * 3 + i * 2)); return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }); ell(c, x + R * 0.13, y + R * 0.17, R * 1.02, R * 1.0, 0, 'rgba(10,10,40,0.3)'); smooth(c, B, rad(c, x + R * 0.25, y + R * 0.3, R * 1.3, mix(K2, '#ffffff', 0.5), [0.35, K2], [0.72, K], mix(K, '#140a30', 0.55))); smooth(c, B, null, al('#ffffff', 0.35), Math.max(2, R * 0.03)); if (R > 46) { for (let q = 0; q < 3; q++) { const u = fr(t * 2 + q / 3 + d.p); circ(c, x + R * 0.08, y + R * 0.1, R * 0.86 * u, null, al(pal3(v + 0.4 + q * 0.1), 0.34 * (1 - u)), R * 0.06); } c.beginPath(); c.arc(x, y, R * 0.8, 2.6, 3.9); paint(c, null, al('#ffffff', 0.32), R * 0.05); } ell(c, x - R * 0.36, y - R * 0.44, R * 0.25, R * 0.14, -0.7, al('#ffffff', 0.9)); circ(c, x - R * 0.06, y - R * 0.62, R * 0.05, al('#ffffff', 0.8)); circ(c, x + R * 0.4, y + R * 0.5, R * 0.09, al('#ffffff', 0.45)); });
  // jambatan titisan kecil antara jiran besar
  for (let i = 0; i < 9; i++) for (let j = i + 1; j < 9; j++) { const a = DP[i], b = DP[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d > a.R + b.R + 190) continue; for (let q = 0; q < 2; q++) { const u = fr(t * 2 + q / 2 + i * 0.17 + j * 0.31), v = (a.R * 0.9 + u * (d - a.R * 0.9 - b.R * 0.9)) / d, x = lerp(a.x, b.x, v), y = lerp(a.y, b.y, v), s = 11 * Math.sin(u * Math.PI); circ(c, x + 2, y + 3, s, 'rgba(10,10,40,0.3)'); circ(c, x, y, s, '#fff6d8'); circ(c, x - s * 0.3, y - s * 0.3, s * 0.3, '#ffffff'); } }
};
export const Z0560OilDroplets: React.FC = () => <Scene bg={BG} draw={DR} />;
