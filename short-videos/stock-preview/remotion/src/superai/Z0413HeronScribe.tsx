import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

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
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const hills = (c: any, y: number, amp: number, n: number, ph: number, f: any, seed = 1, base = H) => { const r = mulberry32(seed), a = r() * 6, b = r() * 6; c.beginPath(); c.moveTo(0, base); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + amp * (Math.sin((x / W) * TAU * n + a + ph) * 0.6 + Math.sin((x / W) * TAU * (n * 2 + 1) + b + ph * 2) * 0.4)); c.lineTo(W, base); c.closePath(); paint(c, f); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** burung pucung menulis corak dengan paruh berdakwat; leher menunduk, garis dakwat mengalir. Teknik: gouache. */
const BG = (c: any) => {
  fill(c, lin(c, 0, 0, 0, H, '#f3c9ae', [0.4, '#e9d6cb'], '#8fa9bb')); const r = mulberry32(5);
  for (let i = 0; i < 160; i++) { const y = r() * 620, x = r() * W; ell(c, x, y, 120 + r() * 240, 8 + r() * 18, 0, al(['#fbe3d0', '#e9a98f', '#c9c3cf', '#fff3e6'][(r() * 4) | 0], 0.16)); }
  circ(c, 1500, 330, 92, al('#fdf0dc', 0.95)); hills(c, 560, 60, 2, 1, '#9fb0bf', 4, 640); hills(c, 600, 40, 3, 2, '#7d93a6', 7, 660);
  c.fillStyle = lin(c, 0, 630, 0, H, '#c3c9cf', '#64839a'); c.fillRect(0, 630, W, 450); for (let i = 0; i < 260; i++) { const y = 640 + r() * 430; ell(c, r() * W, y, 40 + r() * 190 * (y / 800), 2 + r() * 5, 0, al(['#f3d5c0', '#e9eef0', '#4f7088'][(r() * 3) | 0], 0.3)); }
};
const DR = (c: any, t: number) => {
  // corak dakwat di air: gelung spiral dilukis ikut paruh
  const n = 260, dr = ss(0.1, 0.62, t), fade = 1 - ss(0.78, 0.97, t), cur = (u: number) => { const a = u * TAU * 4; return [960 - 360 * u + 92 * Math.sin(a), 872 - 34 * Math.cos(a) + 10 * u]; };
  const P: any[] = []; for (let i = 0; i <= n * dr; i++) P.push(cur(i / n)); if (P.length > 2) { for (let q = 0; q < P.length - 1; q++) { const w = 11 + 5 * Math.sin(q * 0.18); line(c, [P[q], P[q + 1]], al('#1b2233', 0.9 * fade), w); } for (let k = 0; k < 4; k++) { const e = P[Math.min(P.length - 1, Math.floor((k + 1) * n * 0.25))]; if (dr * 4 > k + 1) circ(c, e[0] - 6, e[1] + 62, 12, al('#1b2233', fade)); } }
  const down = ss(0.02, 0.1, t) * (1 - ss(0.64, 0.74, t)), tip = [lerp(1000, cur(dr)[0], down), lerp(470, cur(dr)[1] - 8, down)];
  const bx = 1270, by = 620; sh(c, bx, 930, 200, 26, 0.3, '#24384a');
  // kaki
  for (const o of [0, 46]) { line(c, [[bx - 20 + o, by + 70], [bx - 4 + o, by + 190], [bx - 24 + o, by + 306]], '#3c4450', 12); line(c, [[bx - 58 + o, by + 312], [bx - 24 + o, by + 304], [bx + 8 + o, by + 314]], '#3c4450', 8); } for (let q = 0; q < 2; q++) { const u = fr(t * 2 + q / 2); ell(c, bx, 922, 60 + u * 190, 10 + u * 26, 0, null, al('#f6efe8', 0.5 * (1 - u)), 4); }
  // leher: bezier dari badan ke kepala
  const hd = [tip[0] + 150, tip[1] - 62 - 20 * (1 - down)], N = bez([bx - 90, by - 20], [bx - 210 - 60 * down, by - 190 + 60 * down], [hd[0] + 170, hd[1] - 130 + 30 * down], [hd[0], hd[1]], 30); for (let i = 0; i < N.length - 1; i++) { line(c, [N[i], N[i + 1]], mix('#6f8496', '#dfe6ea', i / 30), 62 - i * 1.15); } for (let i = 2; i < 24; i += 3) line(c, [[N[i][0] - 10, N[i][1] + 12], [N[i + 2][0] - 10, N[i + 2][1] + 12]], '#2f3c4c', 6);
  smooth(c, [[bx - 130, by - 30], [bx - 40, by - 110], [bx + 130, by - 70], [bx + 330, by + 90], [bx + 200, by + 84], [bx + 40, by + 100], [bx - 110, by + 60]], '#6f8496'); for (let i = 0; i < 15; i++) { const u = i / 15, y = by - 50 + (i % 3) * 44; path(c, `M${bx - 60 + u * 190} ${y + u * 40} q90 ${10 + 4 * wave(t, 1, u)} 150 66 q-90 -6 -150 -66Z`, ['#5b7083', '#8ca0b0', '#465a6e'][i % 3]); }
  smooth(c, [[bx - 128, by - 20], [bx - 90, by + 60], [bx - 120, by + 130], [bx - 60, by + 90], [bx - 20, by + 60], [bx - 60, by - 10]], '#e8eef0');
  const A = Math.atan2(tip[1] - hd[1], tip[0] - hd[0]); at(c, hd[0], hd[1], A, 1, () => { ell(c, 0, 0, 50, 34, 0, '#dfe6ea'); poly(c, [[30, -16], [Math.hypot(tip[0] - hd[0], tip[1] - hd[1]), 0], [30, 18]], '#eaa23b'); const L = Math.hypot(tip[0] - hd[0], tip[1] - hd[1]); poly(c, [[L - 46, -5], [L, 0], [L - 46, 6]], '#1b2233'); circ(c, 14, A < -1.6 || A > 1.6 ? 8 : -8, 8, '#1b2233'); path(c, 'M-20 24 Q-90 30 -150 64 Q-90 60 -10 32Z', '#2f3c4c'); });
  if (t < 0.1 || t > 0.72) { const u = fr(t + 0.28) / 0.38; circ(c, tip[0], tip[1] + u * u * 380, 9 * (1 - u * 0.4), '#1b2233'); }
  for (let i = 0; i < 16; i++) { const r = mulberry32(i + 60), x = 1620 + r() * 300, h = 260 + r() * 330, s = 22 * wave(t, 1, r()); path(c, `M${x} ${H} Q${x + s * 0.3} ${H - h * 0.6} ${x + s} ${H - h}`, null, ['#4c6a55', '#6f8a5f', '#2f4a44'][i % 3], 9); if (i % 2) at(c, x + s, H - h, 0.05, 1, () => rr(c, -11, -60, 22, 84, 11, '#7a4a30')); }
};
export const Z0413HeronScribe: React.FC = () => <Scene bg={BG} draw={DR} />;
