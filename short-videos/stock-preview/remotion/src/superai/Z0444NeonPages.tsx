import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** buku terbuka tiub neon berselak; halaman neon berganti nyala. Teknik: neon. */
const nl = (c: any, p: any[], h: string, a: number, w = 9) => { if (a < 0.02) { line(c, p, al('#3a2a34', 0.9), w * 0.7); return; } line(c, p, al(h, 0.1 * a), w * 7); line(c, p, al(h, 0.2 * a), w * 3.4); line(c, p, mix('#3a2a34', h, a), w); line(c, p, al('#ffffff', 0.85 * a), w * 0.38); };
const BG = (c: any) => { fill(c, '#241318'); for (let j = 0; j < 24; j++) for (let i = -1; i < 17; i++) { const r = mulberry32(j * 41 + i * 3); rr(c, i * 124 + (j % 2) * 62, j * 46, 118, 40, 3, mix('#3a1f22', '#5a2e2c', r())); } c.fillStyle = rad(c, 960, 560, 1050, al('#1a0a14', 0.1), al('#0a0408', 0.82)); c.fillRect(0, 0, W, H); rr(c, 900, 960, 120, 70, 8, '#15101a', '#3a3040', 3); line(c, [[960, 960], [960, 830]], '#15101a', 8); };
const DR = (c: any, t: number) => {
  const X = 960, Y = 800, M = '#ff3f9a', C = '#3fe0ff', Y2 = '#ffd24a', fl = 0.94 + 0.06 * wave(t, 13) * wave(t, 3); glow(c, X, 560, 760, M, 0.3); glow(c, X - 240, 560, 420, C, 0.16);
  const pg = (a: number) => { const ca = Math.cos(a), sa = Math.sin(a), tip = [X + 470 * ca, Y - 34 - 130 * sa], top = [tip[0], tip[1] - 420 - 40 * sa]; return [[X, Y], ...bez([X, Y], [X + 150 * ca, Y - 110 - 60 * sa], [X + 330 * ca, Y - 90 - 120 * sa], tip, 14), ...bez(top, [X + 330 * ca, top[1] - 56], [X + 150 * ca, top[1] - 76], [X, Y - 420], 14), [X, Y]]; };
  nl(c, [[X - 500, Y - 10], [X - 500, Y + 30], [X - 30, Y + 42], [X, Y + 26], [X + 30, Y + 42], [X + 500, Y + 30], [X + 500, Y - 10]], C, fl, 10);
  nl(c, pg(0), M, fl, 11); nl(c, pg(Math.PI), M, fl, 11);
  // halaman berselak: 7 posisi tiub, nyala berturut
  const n = 7; for (let i = 1; i < n; i++) { const a = (i / n) * Math.PI, g = [0, 1, 2].reduce((m, q) => Math.max(m, pulse(t, q / 3 + (i / n) * 0.2 + 0.05, 0.022)), 0); nl(c, pg(a), C, g, 7); }
  for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { const g = Math.min(1, pulse(t, k * 0.05 + (s > 0 ? 0.35 : 0.3), 0.22) + 0.35), y = Y - 420 + 40 + k * 66, x0 = X + s * 90, x1 = X + s * (390 - (k % 3) * 70); nl(c, bez([x0, y - 30], [x0 + s * 60, y - 46], [x1 - s * 60, y - 20], [x1, y + 4], 8), Y2, g * fl, 7); }
  for (let i = 0; i < 5; i++) { const u = fr(t + i / 5), g = Math.sin(u * Math.PI), x = X + [-420, -190, 20, 230, 440][i], y = 300 - u * 170; nl(c, i % 2 ? star(x, y, 4, 30, 10).concat([star(x, y, 4, 30, 10)[0]]) : ngon(x, y, 3 + i, 24, t * TAU).concat([ngon(x, y, 3 + i, 24, t * TAU)[0]]), [C, M, Y2, C, M][i], g, 5); }
};
export const Z0444NeonPages: React.FC = () => <Scene bg={BG} draw={DR} />;
