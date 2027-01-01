import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** rumah api dibina daripada timbunan buku; alur cahaya menyapu, ombak halaman bergolek. Teknik: papercut. */
const BG = (c: any) => {
  fill(c, lin(c, 0, 0, 0, H, '#0f4a54', [0.55, '#2c8c88'], '#f3c892'));
  drop(c, 0.28, 20, 0, 6); circ(c, 1560, 250, 110, '#fbe9c4'); [[900, 300, 1], [1500, 420, 0.8], [1120, 150, 0.6]].forEach(([x, y, s]) => at(c, x, y, 0, s, () => path(c, 'M-160 30 Q-150 -20 -90 -18 Q-70 -70 -10 -60 Q40 -90 80 -40 Q150 -40 160 30 Z', '#eaf3e6')));
  undrop(c); grain(c, 5000, '#08343a', 0.12, 2);
};
const DR = (c: any, t: number) => {
  const x = 560, top = 268, a = 0.5 * wave(t, 1), k = Math.cos(TAU * t);
  for (const s of [1, -1]) { const L = 1700, m = s * (0.25 + 0.75 * Math.abs(k)); poly(c, [[x, top - 10], [x + L * m, top - 150 + a * 160], [x + L * m, top + 190 + a * 160], [x, top + 10]], lin(c, x, 0, x + L * m, 0, al('#fff0b8', s * k > 0 ? 0.85 : 0.35), al('#fff0b8', 0))); }
  const COL = ['#e2672f', '#f6e6c8', '#1f6f74', '#f0b04a', '#b43f34', '#8fc4b4'], r = mulberry32(4);
  drop(c, 0.35, 14, 5, 6);
  for (let i = 0; i < 15; i++) { const w = 330 - i * 11.5 + r() * 46, h = 40, y = 905 - i * 40, o = (r() - 0.5) * 34, h0 = COL[i % 6]; at(c, x + o, y, (r() - 0.5) * 0.03, 1, () => { rr(c, -w / 2, -h, w, h - 3, 7, h0); rr(c, -w / 2 + (i % 2 ? 0 : 16), -h + 7, w - 16, h - 17, 3, '#fbf1da'); for (let q = 0; q < 3; q++) line(c, [[-w / 2 + 20, -h + 13 + q * 6], [w / 2 - 20, -h + 13 + q * 6]], '#dcc9a0', 1.5); }); }
  rr(c, x - 105, top + 32, 210, 18, 6, '#b43f34'); rr(c, x - 62, top - 52, 124, 86, 8, '#fff0b8'); undrop(c); glow(c, x, top - 8, 190, '#ffe08a', 0.9); for (const q of [-62, -22, 18, 58]) rr(c, x + q - 2, top - 52, 8, 86, 2, '#1c4f54'); drop(c, 0.3, 10, 3, 5); poly(c, [[x - 92, top - 48], [x + 92, top - 48], [x, top - 130]], '#e2672f'); circ(c, x, top - 136, 11, '#f6e6c8');
  // ombak halaman
  for (let l = 0; l < 5; l++) { const y = 800 + l * 62, A = 20 + l * 5, P = W / (5 - (l >> 1)), ph = (l % 2 ? -1 : 1) * t * P, p: any[] = [[-20, H + 40]]; for (let q = -20; q <= W + 20; q += 16) { const u = ((q + ph) / P) * TAU; p.push([q, y + Math.sin(u) * A - Math.abs(Math.sin(u / 2 + l)) * A * 0.9 + A]); } p.push([W + 20, H + 40]); drop(c, 0.3, 16, 0, -6); poly(c, p, ['#cfe3d4', '#f8ecd2', '#8cc5bd', '#fdf5e2', '#e9d9b4'][l]); undrop(c); for (let m = 1; m < 4; m++) line(c, p.slice(1, -1).map((v) => [v[0], v[1] + m * 13]), al('#3c7f80', 0.22), 2); }
};
export const Z0402BookLighthouse: React.FC = () => <Scene bg={BG} draw={DR} />;
