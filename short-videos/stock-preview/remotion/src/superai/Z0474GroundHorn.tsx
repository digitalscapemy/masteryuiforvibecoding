import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const hills = (c: any, y: number, amp: number, n: number, ph: number, f: any, seed = 1, base = H) => { const r = mulberry32(seed), a = r() * 6, b = r() * 6; c.beginPath(); c.moveTo(0, base); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + amp * (Math.sin((x / W) * TAU * n + a + ph) * 0.6 + Math.sin((x / W) * TAU * (n * 2 + 1) + b + ph * 2) * 0.4)); c.lineTo(W, base); c.closePath(); paint(c, f); };
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** corong pendengar di atas tanah mendengar lapisan bumi; gelombang naik, batu bergetar. Teknik: keratan rentas. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, 480, '#a8d4e8', '#f6ecd0')); hills(c, 420, 50, 2, 2, '#a8b88a', 5, 480); hills(c, 446, 30, 3, 4, '#8aa06a', 9, 490); const L = [[470, '#9a6a3a'], [560, '#c98a3a'], [660, '#8a3a34'], [770, '#b8603a'], [880, '#4a3a5a'], [985, '#2f4a7a']] as any[]; L.forEach(([y, h], i) => { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, i ? y + 14 * Math.sin(x * 0.006 + i * 2) + 8 * Math.sin(x * 0.017 + i) : y); c.lineTo(W, H); paint(c, h); const r = mulberry32(i + 4); for (let k = 0; k < 90; k++) { const x = r() * W, yy = y + 24 + r() * 90; i % 2 ? line(c, [[x, yy], [x + 16 + r() * 40, yy]], al('#ffffff', 0.16), 3) : circ(c, x, yy, 2 + r() * 8, al(r() > 0.5 ? '#ffffff' : '#000000', 0.13)); } }); c.fillStyle = '#6a8a3a'; c.fillRect(0, 462, W, 16); for (let i = 0; i < 240; i++) { const r = mulberry32(i + 50), x = r() * W; poly(c, [[x - 5, 466], [x + 5, 466], [x + r() * 16 - 8, 446 - r() * 14]], r() > 0.5 ? '#6a8a3a' : '#8aaa4a'); } };
const DR = (c: any, t: number) => {
  const X = 560; clip(c, () => { c.beginPath(); c.rect(0, 478, W, H); }, () => { for (let i = 0; i < 7; i++) { const u = fr(t * 2 + i / 7), R = (1 - u) * 1150 + 30; c.beginPath(); c.arc(X + 620 * (1 - u) * 0.9, 560 + (1 - u) * 470, 40 + R * 0.55, Math.PI + 0.2, Math.PI * 1.5 + 0.3); paint(c, null, al('#ffe9b0', 0.75 * Math.sin(u * Math.PI)), 5 + 5 * u); } for (let i = 0; i < 26; i++) { const r = mulberry32(i + 30), x = r() * W, y = 590 + r() * 440, d = Math.hypot(x - 1250, y - 1050), a = Math.sin(TAU * (t * 2 + d / 420)), s = 20 + r() * 34; smooth(c, ngon(x + a * 5, y + a * 4, 6, s, r() * 6), mix(['#d8b88a', '#a89a9a', '#6a5a6a'][i % 3], '#ffe9b0', 0.3 * Math.max(0, a)), al('#1a1020', 0.25), 3); } });
  // sumber getaran: gelembung magma
  for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4); circ(c, 1250, 1050, 50 + u * 170, null, al('#ffb04a', 0.8 * (1 - u)), 8); } glow(c, 1250, 1060, 260, '#ff8a3a', 0.9); circ(c, 1250, 1060, 62 + 7 * wave(t, 2), '#ffc05a'); circ(c, 1250, 1060, 36, '#fff0b8');
  // corong pendengar
  rr(c, X - 12, 470, 24, 270, 6, lin(c, X - 12, 0, X + 12, 0, '#e0b85a', '#8a6220')); ell(c, X, 744, 46, 20, 0, '#e0b85a', '#6a4a18', 4); for (let i = 0; i < 3; i++) { const u = fr(t * 4 + i / 3); circ(c, X, 740 - u * 300, 9 * Math.sin(u * Math.PI), '#fff6cf'); } const v = 3 * wave(t, 20) * (0.5 + 0.5 * wave(t, 2)); at(c, X, 470, 0.02 * wave(t, 2), 1, () => { path(c, `M-20 0 Q-26 -90 20 -130 Q110 -170 180 -250 L420 ${-420 + v} Q520 -300 470 ${-130 - v} L230 -150 Q120 -96 60 -50 Q24 -30 22 0Z`, lin(c, 0, -400, 200, 0, '#f6dc96', [0.5, '#c9963a'], '#7a5418'), '#5a3c10', 5); at(c, 452, -276, 0.28, 1, () => { ell(c, 0, 0, 46, 152, 0, '#5a3c10'); ell(c, 4, 0, 34, 134, 0, lin(c, 0, -130, 0, 130, '#3a2408', '#a8762a')); for (let i = 0; i < 3; i++) { const u = fr(t * 3 + i / 3); ell(c, 10 + u * 190, 0, 36 + u * 44, 134 + u * 90, 0, null, al('#fff6cf', 0.85 * (1 - u)), 6); } }); for (let i = 0; i < 4; i++) path(c, `M${100 + i * 70} ${-150 - i * 46} Q${130 + i * 76} ${-130 - i * 24} ${124 + i * 86} ${-106 - i * 12}`, null, al('#5a3c10', 0.5), 4); rr(c, -74, -22, 148, 34, 10, '#7a4a2a', '#3a2010', 4); circ(c, 0, -62, 25, '#f6ecd0', '#5a3c10', 5); const g = -Math.PI / 2 + 0.9 * wave(t, 2) + 0.2 * wave(t, 9); line(c, [[0, -62], [Math.cos(g) * 19, -62 + Math.sin(g) * 19]], '#c8402c', 4); });
  for (const s of [-1, 1]) line(c, [[X + s * 50, 462], [X + s * 110, 486]], '#5a3c10', 9); for (let i = 0; i < 3; i++) { const u = fr(t + i / 3); at(c, -220 + u * 2360, 90 + i * 56, 0, 0.55 + i * 0.14, () => path(c, 'M-130 24 Q-120 -14 -70 -10 Q-50 -52 0 -44 Q50 -60 72 -14 Q130 -16 130 24Z', al('#ffffff', 0.9))); }
};
export const Z0474GroundHorn: React.FC = () => <Scene bg={BG} draw={DR} />;
